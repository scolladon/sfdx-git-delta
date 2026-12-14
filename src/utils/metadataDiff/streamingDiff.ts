'use strict'
import type { Writable } from 'node:stream'

import type { ManifestElement } from '../../types/handlerResult.js'
import type {
  InFileAttribute,
  InFileAttributes,
  KeyedInFileAttribute,
} from '../../types/metadata.js'
import type { XmlContent } from '../xmlHelper.js'
import { deepEqualJson } from './deepEqualJson.js'
import type { RootCapture, SubTypeElementHandler } from './xmlEventReader.js'
import { writeXmlDocument } from './xmlWriter.js'

const ARRAY_SPECIAL_KEY = '<array>'
const OBJECT_SPECIAL_KEY = '<object>'
export const CARDINALITY_SAFETY_LIMIT = 100_000

export type CompareEntry = Pick<ManifestElement, 'type' | 'member'>

export type StreamingDiffResult = {
  added: CompareEntry[]
  modified: CompareEntry[]
  deleted: CompareEntry[]
  // True when the to-side has any surviving add or modify, in any bucket
  // (keyed, array, object, keyless, or unknown). Drives InFileHandler's
  // container manifest decision AND gates the per-file writer — one flag,
  // not two. Independent of generateDelta. A delete-only file leaves this
  // false — the parent must not be re-listed in package.xml because
  // nothing deployable remains.
  hasPackageContent: boolean
  writer?: (out: Writable) => Promise<void>
}

type PassTwoBuckets = {
  toArrays: Map<string, XmlContent[]>
  // Object-keyed elements are buffered with their stringify fingerprint
  // pre-computed so drain doesn't re-stringify every element a second time.
  toObjectFingerprints: Map<string, Array<[XmlContent, string]>>
  toKeyless: Map<string, XmlContent[]>
  toUnknown: Map<string, XmlContent[]>
}

type KeyedIndex = {
  readonly attribute: KeyedInFileAttribute
  readonly elements: Map<string, XmlContent>
}

type PassOneBuckets = {
  fromKeyed: Map<string, KeyedIndex>
  fromArrays: Map<string, XmlContent[]>
  fromObjectFingerprints: Map<string, Set<string>>
  fromKeyless: Map<string, XmlContent[]>
  fromUnknown: Map<string, XmlContent[]>
}

/**
 * Two-pass streaming diff engine. Pass 1 consumes from-side elements into
 * per-bucket indexes; Pass 2 classifies to-side elements, emitting manifest
 * entries (added/modified/deleted) and retaining survivors in prunedBySubType
 * for later writer-driven output. Deferred buckets (array / object / keyless
 * / unknown) drain at end of pass.
 *
 * Memory bound, per DESIGN.md \xc2\xa75.3: keyed subType indexes shrink during
 * Pass 2 as matches drain, so peak on that bucket is O(changed_keyed_count).
 * Deferred buckets (array/object/keyless/unknown) hold every to-side element
 * of those subTypes until end-of-pass — they are O(element_count) per
 * subType, capped by CARDINALITY_SAFETY_LIMIT. In MetadataDiff.run the
 * from-side children, `<object>`-keyed ones included (Pass 1 keeps only their
 * fingerprint), stay referenced by the run's recorded children until the
 * to-side parse ends, and to-side survivors may be the very objects the from
 * side parsed. The writer closure then
 * captures prunedBySubType and keeps it reachable until the IOExecutor
 * invokes the writer or the HandlerResult is GC'd.
 *
 * The writer closure is not thread-safe against reuse: run() instantiates a
 * fresh StreamingDiff per call and the writer is expected to fire at most
 * once. Calling it twice is safe but produces the same bytes.
 */
export class StreamingDiff {
  private readonly passOne: PassOneBuckets = {
    fromKeyed: new Map(),
    fromArrays: new Map(),
    fromObjectFingerprints: new Map(),
    fromKeyless: new Map(),
    fromUnknown: new Map(),
  }
  private readonly passTwo: PassTwoBuckets = {
    toArrays: new Map(),
    toObjectFingerprints: new Map(),
    toKeyless: new Map(),
    toUnknown: new Map(),
  }
  private readonly prunedBySubType = new Map<string, XmlContent[]>()
  // Tracks first-seen-in-to order across all subTypes (keyed + deferred)
  // so buildWriter emits root children in the same order legacy's
  // JsonTransformer produced (document order from to-side).
  // Stryker disable next-line ArrayDeclaration -- equivalent: an injected initial element has no prunedBySubType entry (a subType name comes from an XML element name, which cannot hold spaces), so collectRootChildren skips it via the prunedBySubType.get guard
  private readonly toSubTypeOrder: string[] = []
  private readonly seenSubTypes = new Set<string>()
  private readonly added: CompareEntry[] = []
  private readonly modified: CompareEntry[] = []
  private readonly deleted: CompareEntry[] = []
  private hasSurvivingChange = false

  constructor(
    private readonly attributes: InFileAttributes,
    private readonly generateDelta: boolean
  ) {}

  public onFromElement: SubTypeElementHandler = (subType, element) => {
    const attribute = this.attributes.get(subType)
    if (attribute === undefined) {
      this.appendBounded(this.passOne.fromUnknown, subType, element)
      return
    }
    if (attribute.key === undefined) {
      this.appendBounded(this.passOne.fromKeyless, subType, element)
      return
    }
    const keyField = attribute.key
    if (keyField === ARRAY_SPECIAL_KEY) {
      this.appendBounded(this.passOne.fromArrays, subType, element)
      return
    }
    if (keyField === OBJECT_SPECIAL_KEY) {
      const set =
        this.passOne.fromObjectFingerprints.get(subType) ?? new Set<string>()
      set.add(JSON.stringify(element))
      this.passOne.fromObjectFingerprints.set(subType, set)
      this.guardCardinality(set.size, subType)
      return
    }
    const key = element[keyField] as string | undefined
    if (key === undefined) return
    const index = this.passOne.fromKeyed.get(subType) ?? {
      attribute,
      elements: new Map<string, XmlContent>(),
    }
    index.elements.set(key, element)
    this.passOne.fromKeyed.set(subType, index)
    this.guardCardinality(index.elements.size, subType)
  }

  public onToElement: SubTypeElementHandler = (subType, element) => {
    this.trackToOrder(subType)
    const attribute = this.attributes.get(subType)
    if (attribute === undefined) {
      this.appendBounded(this.passTwo.toUnknown, subType, element)
      return
    }
    if (attribute.key === undefined) {
      this.appendBounded(this.passTwo.toKeyless, subType, element)
      return
    }
    if (attribute.key === ARRAY_SPECIAL_KEY) {
      this.appendBounded(this.passTwo.toArrays, subType, element)
      return
    }
    if (attribute.key === OBJECT_SPECIAL_KEY) {
      this.appendObjectFingerprint(subType, element)
      return
    }
    this.classifyKeyedElement(subType, element, attribute)
  }

  private trackToOrder(subType: string): void {
    if (this.seenSubTypes.has(subType)) return
    this.seenSubTypes.add(subType)
    this.toSubTypeOrder.push(subType)
  }

  public finalize(): Pick<
    StreamingDiffResult,
    'added' | 'modified' | 'deleted' | 'hasPackageContent'
  > {
    this.drainArrays()
    this.drainObjectFingerprints()
    this.drainWholeBucket(this.passTwo.toKeyless, this.passOne.fromKeyless)
    this.drainWholeBucket(this.passTwo.toUnknown, this.passOne.fromUnknown)
    this.drainDeletions()
    return {
      added: this.added,
      modified: this.modified,
      deleted: this.deleted,
      hasPackageContent: this.hasSurvivingChange,
    }
  }

  public buildWriter(rootCapture: RootCapture | null) {
    if (!this.generateDelta || !this.hasSurvivingChange || !rootCapture) {
      return undefined
    }
    const rootChildren = this.collectRootChildren(rootCapture)
    return async (out: Writable) => {
      // Per-file pruned XML retains the legacy trailing newline (matches
      // convertJsonToXml output). Manifest writer (PackageBuilder) uses the
      // trimmed variant — see DESIGN.md \xc2\xa75.5.1.
      await writeXmlDocument(out, rootCapture, rootChildren)
    }
  }

  private collectRootChildren(_rootCapture: RootCapture) {
    const entries: [string, unknown][] = []
    for (const subType of this.toSubTypeOrder) {
      const elements = this.prunedBySubType.get(subType)
      if (!elements) continue
      entries.push([subType, elements])
    }
    return entries
  }

  private classifyKeyedElement(
    subType: string,
    element: XmlContent,
    attribute: KeyedInFileAttribute
  ): void {
    const key = element[attribute.key] as string | undefined
    if (key === undefined) return
    const fromMap = this.passOne.fromKeyed.get(subType)?.elements
    const fromElem = fromMap?.get(key)
    // Stryker disable next-line ConditionalExpression -- equivalent for the flip of the first operand to false: fromElem is read through fromMap?.get, so it is undefined whenever fromMap is, and the second operand already routes that case; every other flip is killed by the added/modified classification tests of streamingDiff.test.ts
    if (fromMap === undefined || fromElem === undefined) {
      this.recordAdded(attribute, key)
      this.retainSubTypeElement(subType, element)
      return
    }
    fromMap.delete(key)
    if (deepEqualJson(fromElem, element)) return
    this.recordModified(attribute, key)
    this.retainSubTypeElement(subType, element)
  }

  private recordAdded(attribute: InFileAttribute, member: string): void {
    if (attribute.excluded) return
    this.added.push({ type: attribute.xmlName, member })
  }

  private recordModified(attribute: InFileAttribute, member: string): void {
    if (attribute.excluded) return
    this.modified.push({ type: attribute.xmlName, member })
  }

  private retainSubTypeElement(subType: string, element: XmlContent): void {
    this.hasSurvivingChange = true
    // Stryker disable next-line ConditionalExpression -- equivalent for the flip to false (never return early): it only fills prunedBySubType under generateDelta=false, which is unobservable because buildWriter returns undefined first; the flip to true is killed by the pruned-XML assertions of streamingDiff.test.ts
    if (!this.generateDelta) return
    let existing = this.prunedBySubType.get(subType)
    if (existing === undefined) {
      existing = []
      this.prunedBySubType.set(subType, existing)
    }
    existing.push(element)
  }

  private drainArrays(): void {
    for (const [subType, toArr] of this.passTwo.toArrays.entries()) {
      // Stryker disable next-line ArrayDeclaration -- equivalent: toArr comes from appendBounded so it is never empty, and an injected default never deep-equals it, so the change-detected outcome is identical
      const fromArr = this.passOne.fromArrays.get(subType) ?? []
      if (!deepEqualJson(fromArr, toArr)) {
        this.hasSurvivingChange = true
        // Stryker disable next-line ConditionalExpression -- equivalent for the flip to true: it only fills prunedBySubType under generateDelta=false, which is unobservable because buildWriter returns undefined first; the flip to false is killed by the pruned-XML assertions of streamingDiff.test.ts
        if (this.generateDelta) this.prunedBySubType.set(subType, toArr)
      }
    }
  }

  private drainObjectFingerprints(): void {
    for (const [
      subType,
      toArr,
    ] of this.passTwo.toObjectFingerprints.entries()) {
      const fromSet =
        this.passOne.fromObjectFingerprints.get(subType) ?? new Set<string>()
      const retained: XmlContent[] = []
      for (const [element, fingerprint] of toArr) {
        if (!fromSet.has(fingerprint)) retained.push(element)
      }
      if (retained.length > 0) {
        this.hasSurvivingChange = true
        // Stryker disable next-line ConditionalExpression -- equivalent for the flip to true: it only fills prunedBySubType under generateDelta=false, which is unobservable because buildWriter returns undefined first; the flip to false is killed by the pruned-XML assertions of streamingDiff.test.ts
        if (this.generateDelta) this.prunedBySubType.set(subType, retained)
      }
    }
  }

  private drainWholeBucket(
    toBucket: Map<string, XmlContent[]>,
    fromBucket: Map<string, XmlContent[]>
  ): void {
    for (const [subType, toArr] of toBucket.entries()) {
      // Stryker disable next-line ArrayDeclaration -- equivalent: toArr comes from appendBounded so it is never empty, and an injected default never deep-equals it, so the change-detected outcome is identical
      const fromArr = fromBucket.get(subType) ?? []
      // An empty fromArr never deep-equals a non-empty toArr, so the
      // absent-bucket case needs no dedicated guard.
      const changed = !deepEqualJson(fromArr, toArr)
      if (changed) this.hasSurvivingChange = true
      // The pruned file must carry the container's scalar/identity tags
      // alongside whichever children changed, otherwise the emitted XML is
      // not deployable — so retention is unconditional even when the bucket
      // content is byte-identical.
      // Stryker disable next-line ConditionalExpression -- equivalent for the flip to true: it only fills prunedBySubType under generateDelta=false, which is unobservable because buildWriter returns undefined first; the flip to false is killed by the pruned-XML assertions of streamingDiff.test.ts
      if (this.generateDelta) this.prunedBySubType.set(subType, toArr)
    }
  }

  private drainDeletions(): void {
    for (const { attribute, elements } of this.passOne.fromKeyed.values()) {
      // Stryker disable next-line ConditionalExpression -- equivalent for the flip to false: with size===0 the inner for-of iterates nothing, so the continue is a fast path with no observable effect; the flip to true is killed by the deletion tests of streamingDiff.test.ts
      if (elements.size === 0) continue
      if (attribute.excluded) continue
      for (const element of elements.values()) {
        this.recordDeleted(attribute, element[attribute.key] as string)
      }
    }
  }

  private recordDeleted(attribute: InFileAttribute, member: string): void {
    this.deleted.push({ type: attribute.xmlName, member })
  }

  private appendBounded(
    bucket: Map<string, XmlContent[]>,
    subType: string,
    element: XmlContent
  ): void {
    let list = bucket.get(subType)
    if (list === undefined) {
      list = []
      bucket.set(subType, list)
    }
    list.push(element)
    this.guardCardinality(list.length, subType)
  }

  private appendObjectFingerprint(subType: string, element: XmlContent): void {
    let list = this.passTwo.toObjectFingerprints.get(subType)
    if (list === undefined) {
      list = []
      this.passTwo.toObjectFingerprints.set(subType, list)
    }
    list.push([element, JSON.stringify(element)])
    this.guardCardinality(list.length, subType)
  }

  private guardCardinality(size: number, subType: string): void {
    if (size > CARDINALITY_SAFETY_LIMIT) {
      throw new Error(`cardinality safety limit exceeded for ${subType}`)
    }
  }
}
