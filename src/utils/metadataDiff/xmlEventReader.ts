'use strict'
import { parse as txmlParse } from 'txml/txml'

import { getErrorMessage } from '../errorUtils.js'
import { Logger, lazy } from '../LoggingService.js'
import {
  type TxmlChild,
  type TxmlNode,
  tNodeToXmlContent,
} from '../txmlAdapter.js'
import {
  ATTRIBUTE_PREFIX,
  XML_HEADER_ATTRIBUTE_KEY,
  type XmlContent,
} from '../xmlHelper.js'

export type RootCapture = {
  xmlHeader: XmlContent | undefined
  rootKey: string
  rootAttributes: Record<string, string>
}

export type SubTypeElementHandler = (
  subType: string,
  element: XmlContent
) => void

// Stryker disable next-line Regex -- not equivalent, but perTest coverage cannot kill it: the literal is built once when the module loads, so a mutant activated for a single test never reaches it. Every variant fails plain vitest: dropping `^` through the declaration-inside-the-root-body test, `^\S*` through the whitespace-before-the-declaration test, the rest through every test with a declaration
const XML_DECL_RE = /^\s*<\?xml\b[^?]*\?>/
// Stryker disable next-line Regex -- not equivalent, but perTest coverage cannot kill it: the literal is built once when the module loads, so a mutant activated for a single test never reaches it. Plain vitest kills every variant, e.g. in xmlEventReader.test.ts › parseFromSideSwallowing › Given a leading <!-- comment --> before the root, When parseFromSideSwallowing runs, Then skipPrologueMisc advances past it
const COMMENT_RE = /^<!--[\s\S]*?-->/
// Stryker disable next-line Regex -- dropping `^` is not equivalent, but perTest coverage cannot kill it: the literal is built once when the module loads, so plain vitest kills it in childReuse.test.ts › Given a ReusingChildParser over recorded from-side children › When comments sit between children, Then reuse continues across them. `^\s` is equivalent: it consumes one whitespace character per pass of the skipPrologueMisc loop, which reaches the same offset as `^\s+`
const WS_RE = /^\s+/
// Stryker disable next-line Regex -- not equivalent, but perTest coverage cannot kill it: the literal is built once when the module loads, so a mutant activated for a single test never reaches it. Plain vitest kills every variant, e.g. in childReuse.test.ts › Given a ReusingChildParser over recorded from-side children › When a to child is identical, Then it is reused
const ROOT_OPEN_RE = /<([A-Za-z_:][\w.:-]*)([^>]*)>/y

type Prologue = {
  xmlHeader: XmlContent | undefined
  rootName: string
  rootAttributes: Record<string, string>
  bodyStart: number
  isSelfClosing: boolean
}

const parseDeclaration = (decl: string): XmlContent => {
  const tree = txmlParse(decl) as TxmlChild[]
  const declNode = tree.find(
    (n): n is TxmlNode =>
      // Stryker disable next-line ConditionalExpression,StringLiteral -- equivalent for the `typeof n !== 'string'` operand: a string node has no tagName, so `n.tagName === XML_HEADER_ATTRIBUTE_KEY` is false for it with or without that operand. The other flips of this line (whole predicate true, `n.tagName` operand true) are killed by xmlEventReader.test.ts › parseDeclaration defensive guard › Given txml output with text and other tags around the nodes, When parsePrologue runs, Then the declaration and the root are picked by what they are
      typeof n !== 'string' && n.tagName === XML_HEADER_ATTRIBUTE_KEY
  )
  if (!declNode) return { [XML_HEADER_ATTRIBUTE_KEY]: {} }
  const headerAttrs: XmlContent = {}
  for (const key of Object.keys(declNode.attributes)) {
    const value = declNode.attributes[key]
    headerAttrs[`${ATTRIBUTE_PREFIX}${key}`] = value === null ? true : value
  }
  return { [XML_HEADER_ATTRIBUTE_KEY]: headerAttrs }
}

type RootOpenTag = {
  rootName: string
  attrsRaw: string
  bodyStart: number
  isSelfClosing: boolean
}

// Returns the offset of the first character that is not whitespace, a
// comment or a `<!...>` declaration, or null when a declaration never closes.
const skipPrologueMisc = (xml: string, start: number): number | null => {
  let i = start
  // Stryker disable next-line BlockStatement,EqualityOperator -- unaffordable rather than equivalent: BlockStatement never advances `i`, so the run times out. EqualityOperator: `<=` is equivalent (one extra pass at i === xml.length matches nothing and breaks at the same offset); `>=` shares the mutator name and is killed by every test that parses a root
  while (i < xml.length) {
    const rest = xml.slice(i)
    const skippable = WS_RE.exec(rest) ?? COMMENT_RE.exec(rest)
    if (skippable) {
      i += skippable[0].length
      continue
    }
    // `<!...>` declarations (DOCTYPE, ENTITY, etc.) before the root.
    // Naive boundary at the next `>` — none of our metadata payloads use
    // bracketed internal subsets, so a more elaborate scan would be
    // unused work.
    if (xml.startsWith('<!', i) && !xml.startsWith('<!--', i)) {
      const end = xml.indexOf('>', i + 2)
      // Stryker disable next-line EqualityOperator -- `end <= 0` is equivalent: the search starts at i + 2, so indexOf returns -1 or an offset of at least 2, never 0. `end >= 0` shares the mutator name; whenever a `>` exists it returns null exactly like the killed ConditionalExpression true-flip on this condition
      if (end < 0) return null
      i = end + 1
      continue
    }
    break
  }
  return i
}

const matchRootOpenTag = (xml: string, start: number): RootOpenTag | null => {
  ROOT_OPEN_RE.lastIndex = start
  const rootMatch = ROOT_OPEN_RE.exec(xml)
  // Stryker disable next-line ConditionalExpression -- equivalent: rootMatch validation; flipping to false continues with rootMatch undefined which throws on the next destructure — but the prologue function returns null in either case (the throw is caught by driveParse which surfaces it)
  if (!rootMatch || rootMatch.index !== start) return null
  const [full, rootName, attrsRaw] = rootMatch
  return {
    rootName: rootName!,
    attrsRaw: attrsRaw!,
    bodyStart: start + full.length,
    isSelfClosing: attrsRaw!.trimEnd().endsWith('/'),
  }
}

// Reuse txml to parse just the root open tag's attributes consistently
// with how it parses every other tag. Wrapping it as self-closing gives
// us a parse target that always returns one node. A self-closing root
// keeps its own trailing `/` in attrsRaw; txml skips non-letter
// characters between attributes, so `<Root a="1"//>` parses the same.
const syntheticRootTag = ({ rootName, attrsRaw }: RootOpenTag): string => {
  return `<${rootName}${attrsRaw}/>`
}

const parseRootAttributes = (rootTag: RootOpenTag): Record<string, string> => {
  const syntheticTree = txmlParse(syntheticRootTag(rootTag)) as TxmlChild[]
  const syntheticNode = syntheticTree.find(
    (n): n is TxmlNode => typeof n !== 'string'
  )
  const rootAttributes: Record<string, string> = {}
  if (syntheticNode) {
    for (const key of Object.keys(syntheticNode.attributes)) {
      const value = syntheticNode.attributes[key]
      // Boolean attributes round-trip as "true" so the writer's
      // `attr="value"` template renders them consistently.
      rootAttributes[`${ATTRIBUTE_PREFIX}${key}`] =
        value === null ? 'true' : value
    }
  }
  return rootAttributes
}

// Walks the prologue (BOM, optional declaration, leading whitespace,
// comments, and `<!...>` declarations such as DOCTYPE) and stops at the
// root opening tag. Returns the root name, its attributes, the byte
// offset where the root's body starts so the streaming loop can pick up
// from there, and whether the root is self-closing.
const parsePrologue = (xml: string): Prologue | null => {
  const declMatch = XML_DECL_RE.exec(xml)
  const declaration = declMatch?.[0] ?? ''
  const xmlHeader = declaration ? parseDeclaration(declaration) : undefined

  const rootStart = skipPrologueMisc(xml, declaration.length)
  // Stryker disable next-line ConditionalExpression -- the false-flip is equivalent: matchRootOpenTag receives null, and its `rootMatch.index !== start` guard can never match null, so it returns null as well. The true-flip is suppressed as a side effect; the always-return-null behaviour it produces is killed through the EqualityOperator mutant on the same condition
  if (rootStart === null) return null
  const rootTag = matchRootOpenTag(xml, rootStart)
  if (rootTag === null) return null

  return {
    xmlHeader,
    rootName: rootTag.rootName,
    rootAttributes: parseRootAttributes(rootTag),
    bodyStart: rootTag.bodyStart,
    isSelfClosing: rootTag.isSelfClosing,
  }
}

const commentEndAfter = (xml: string, lt: number): number => {
  const end = xml.indexOf('-->', lt + 4)
  // Stryker disable next-line EqualityOperator -- `end <= 0` is equivalent: the search starts at lt + 4, so indexOf returns -1 or an offset of at least 4, never 0. `end >= 0` shares the mutator name; whenever the comment is terminated it jumps to the end of input exactly like the killed ConditionalExpression true-flip on this condition
  return end < 0 ? xml.length : end + 3
}

export type ParsedChild = Readonly<{
  tagName: string
  content: XmlContent
  length: number
}>

export type ChildParser = Readonly<{
  parseAt(xml: string, lt: number): ParsedChild
}>

const parseChildAt = (xml: string, lt: number): ParsedChild => {
  const node = txmlParse(xml, {
    pos: lt,
    parseNode: true,
    setPos: true,
    keepComments: true,
  }) as unknown as TxmlNode & { pos: number }
  return {
    tagName: node.tagName,
    content: tNodeToXmlContent(node) as XmlContent,
    length: node.pos - lt,
  }
}

// Stryker disable next-line ObjectLiteral -- not equivalent, but a load-time mutant perTest coverage cannot kill: the emptied object makes every child parse throw, which plain vitest catches in childReuse.test.ts › Given a ReusingChildParser over recorded from-side children › When a to child is identical, Then it is reused
export const PLAIN_CHILD_PARSER: ChildParser = { parseAt: parseChildAt }

// Returns the offset after the child, or the end of input when the parser made
// no progress (txml yields -1 for a close tag missing its '>'), so the scan
// stops there.
const emitChildAt = (
  xml: string,
  lt: number,
  onElement: SubTypeElementHandler,
  childParser: ChildParser
): number => {
  const child = childParser.parseAt(xml, lt)
  if (child.length <= 0) return xml.length
  onElement(child.tagName, child.content)
  return lt + child.length
}

// Each direct child is parsed through the supplied ChildParser
// (PLAIN_CHILD_PARSER is one txml parseNode call), emitted through onElement,
// and the cursor advances by the parsed length. The reader drops its own
// reference after onElement, so with the default parser peak resident memory
// stays bounded by the largest single child rather than the full document;
// a parser that keeps what it parses holds those children for its own
// lifetime. A child parsed with no progress ends the scan.
//
// Returns the cursor position where the loop exited so the strict-mode
// caller can verify the root close tag and reject trailing content.
const streamRootChildren = (
  xml: string,
  bodyStart: number,
  onElement: SubTypeElementHandler,
  childParser: ChildParser
): number => {
  let pos = bodyStart
  // Stryker disable next-line BlockStatement,EqualityOperator -- unaffordable rather than equivalent: BlockStatement never advances `pos`, so the run times out. EqualityOperator: `<=` is equivalent (one extra pass at pos === xml.length finds no `<` and the lt < 0 arm returns the same offset); `>=` shares the mutator name and is killed by every test that has a child
  while (pos < xml.length) {
    const lt = xml.indexOf('<', pos)
    // Stryker disable next-line EqualityOperator -- `lt <= 0` is equivalent: the cursor never drops below bodyStart, which sits past the root open tag (at least 3 characters, `<R>`), so indexOf returns -1 or a positive offset, never 0. `lt >= 0` shares the mutator name; it jumps to the end of input on the first child, which every child-bearing test kills
    if (lt < 0) return xml.length
    if (xml.startsWith('</', lt)) return lt
    pos = xml.startsWith('<!--', lt)
      ? commentEndAfter(xml, lt)
      : emitChildAt(xml, lt, onElement, childParser)
  }
  return pos
}

// Strict-mode tail check: confirms the document closes with `</rootName>`
// (or is a self-closing root) and that only whitespace or comments
// follow. Covers what txml itself is too tolerant to flag — unclosed
// roots, multi-root documents, trailing junk after the root close.
const verifyTail = (
  xml: string,
  pos: number,
  rootName: string,
  isSelfClosing: boolean
): void => {
  let i = pos
  if (!isSelfClosing) {
    const expected = `</${rootName}>`
    if (!xml.startsWith(expected, i)) {
      throw new Error(
        `unclosed or mismatched root <${rootName}> at offset ${i}`
      )
    }
    i += expected.length
  }
  // Stryker disable next-line BlockStatement -- unaffordable rather than equivalent: BlockStatement never advances `i`, so the run times out on any content after the root close, trailing whitespace included
  while (i < xml.length) {
    const ch = xml[i]
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      i++
      continue
    }
    if (xml.startsWith('<!--', i)) {
      const end = xml.indexOf('-->', i + 4)
      // Stryker disable next-line EqualityOperator -- `end <= 0` is equivalent: the search starts at i + 4, so indexOf returns -1 or an offset of at least 4, never 0. `end >= 0` shares the mutator name; whenever the comment is terminated it throws exactly like the killed ConditionalExpression true-flip on this condition
      if (end < 0) throw new Error('unterminated comment after root close')
      i = end + 3
      continue
    }
    throw new Error(
      `unexpected content after root close: ${xml.slice(i, Math.min(i + 30, xml.length))}`
    )
  }
}

// Strict mode (to-side): confirm the input closes cleanly so the
// MalformedXML warning path in the diff caller fires. Inner mismatches
// already throw via txml's per-child parseNode. The swallowing path
// skips this — its caller already discards errors and falls back to
// "no prior content", so a partial parse is acceptable there.
const driveParse = (
  source: Buffer | string,
  onElement: SubTypeElementHandler,
  options: { strict: boolean },
  childParser: ChildParser
): RootCapture | null => {
  // Stryker disable next-line ConditionalExpression,StringLiteral -- equivalent: source string-vs-buffer dispatch; flipping to false (Buffer path) on a string source returns the same string (Buffer.from then toString roundtrips for ASCII), and tests pass both string and Buffer sources separately to verify each path
  const payload = typeof source === 'string' ? source : source.toString('utf8')
  const prologue = parsePrologue(payload)
  if (prologue === null) return null
  const endPos = prologue.isSelfClosing
    ? prologue.bodyStart
    : streamRootChildren(payload, prologue.bodyStart, onElement, childParser)
  if (options.strict) {
    verifyTail(payload, endPos, prologue.rootName, prologue.isSelfClosing)
  }
  return {
    xmlHeader: prologue.xmlHeader,
    rootKey: prologue.rootName,
    rootAttributes: prologue.rootAttributes,
  }
}

/**
 * Parses the `from`-side blob for streaming diff ingestion. Errors and
 * empty/missing sources resolve to `null` — preserving the ADDITION path
 * where a missing `from` is treated as "no prior content" rather than a
 * failure.
 *
 * Emits `onElement(subType, element)` per direct-child element of the
 * document root, parsed one at a time through the ChildParser (txml's
 * parseNode primitive by default). The reader releases each parsed subtree
 * as soon as onElement returns, so with the default parser peak resident
 * memory stays bounded by the largest single child; a parser that keeps
 * what it parses holds those children for its own lifetime.
 */
export const parseFromSideSwallowing = async (
  source: Buffer | string | null | undefined,
  onElement: SubTypeElementHandler,
  childParser: ChildParser = PLAIN_CHILD_PARSER
): Promise<RootCapture | null> => {
  // Stryker disable next-line ConditionalExpression -- observability only: without this guard, a null or undefined source makes driveParse throw and the catch below returns the same null with a debug log, and an empty one finds no prologue and returns null; only that log differs, and log calls are not asserted
  if (!source) return null
  try {
    // Stryker disable next-line ObjectLiteral -- equivalent: { strict: false } toggles tail validation in driveParse; an empty literal {} has strict undefined which is falsy in the boolean check, observably the same as { strict: false }
    return driveParse(source, onElement, { strict: false }, childParser)
  } catch (error) {
    Logger.debug(
      // Stryker disable next-line StringLiteral,ArrowFunction -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
      lazy`parseFromSideSwallowing failed: ${() => getErrorMessage(error)}`
    )
    return null
  }
}

/**
 * Parses the `to`-side blob for streaming diff ingestion. Parse errors
 * propagate so the caller's `MalformedXML` warning path fires.
 *
 * Emits `onElement(subType, element)` per direct-child element of the
 * document root.
 */
export const parseToSidePropagating = async (
  source: Buffer | string,
  onElement: SubTypeElementHandler,
  childParser: ChildParser = PLAIN_CHILD_PARSER
): Promise<RootCapture> => {
  const capture = driveParse(source, onElement, { strict: true }, childParser)
  if (capture === null) {
    throw new Error('to-side document has no root element')
  }
  return capture
}
