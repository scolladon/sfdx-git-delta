'use strict'
import type { Writable } from 'node:stream'
import GitAdapter from '../../adapter/GitAdapter.js'
import { TAB } from '../../constant/cliConstants.js'
import type { Config } from '../../types/config.js'
import type { InFileAttributes } from '../../types/metadata.js'
import type { UnionOutcomes } from '../../types/runContext.js'
import { eachLimit } from '../concurrency/index.js'
import { getConcurrencyThreshold } from '../concurrencyUtils.js'
import { ShieldReadError, type UnreadableFile } from '../errorUtils.js'
import { readPathFromGit } from '../fsHelper.js'
import { log } from '../LoggingDecorator.js'
import type { XmlContent } from '../xmlHelper.js'
import {
  RecordedChildren,
  RecordingChildParser,
  ReusingChildParser,
} from './childReuse.js'
import { type CompareEntry, StreamingDiff } from './streamingDiff.js'
import {
  parseFromSideSwallowing,
  parseToSidePropagating,
  type RootCapture,
} from './xmlEventReader.js'

export type DiffOutcome = {
  manifests: {
    added: CompareEntry[]
    modified: CompareEntry[]
    deleted: CompareEntry[]
  }
  // True when the to-side has any surviving add or modify, in any bucket.
  // Independent of generateDelta. See StreamingDiff.hasPackageContent for
  // the full contract.
  hasPackageContent: boolean
  writer?: (out: Writable) => Promise<void>
}

export type UnionDiffInput = Readonly<{
  additionBasePaths: readonly string[]
  deletionBasePaths: readonly string[]
  shieldPaths: readonly string[]
  memberPaths: readonly string[]
  // Deleted base files that carry the deletions when no member does.
  carrierPaths: readonly string[]
}>

type ReaderPort = Pick<GitAdapter, 'getStringContent'>

type RecordedElement = readonly [string, XmlContent]

const entryKey = (entry: CompareEntry): string => {
  return `${entry.type}${TAB}${entry.member}`
}

const replay = (
  engine: StreamingDiff,
  elements: readonly RecordedElement[]
): void => {
  for (const [subType, element] of elements) {
    engine.onFromElement(subType, element)
  }
}

const commonEntries = (
  lists: readonly (readonly CompareEntry[])[]
): CompareEntry[] => {
  // Stryker disable next-line ArrayDeclaration -- equivalent: lists is empty only when there is no shield outcome, and runUnion then returns an empty map whatever this yields
  const [first = [], ...rest] = lists
  const others = rest.map(list => new Set(list.map(entryKey)))
  return first.filter(entry => others.every(keys => keys.has(entryKey(entry))))
}

// A union deletes what every to-side file lacks, among what the from side
// may delete.
const deletedEverywhere = (
  outcomes: ReadonlyMap<string, DiffOutcome>,
  deletable: ReadonlySet<string>
): CompareEntry[] =>
  commonEntries(
    [...outcomes.values()].map(outcome => outcome.manifests.deleted)
  ).filter(entry => deletable.has(entryKey(entry)))

const withDeleted = (
  outcome: DiffOutcome,
  deleted: CompareEntry[]
): DiffOutcome => ({
  ...outcome,
  manifests: { ...outcome.manifests, deleted },
})

const carrierOutcome = (deleted: CompareEntry[]): DiffOutcome => ({
  manifests: { added: [], modified: [], deleted },
  hasPackageContent: false,
})

const outcomeOf = (
  engine: StreamingDiff,
  rootCapture: RootCapture | null
): DiffOutcome => {
  const outcome = engine.finalize()
  const writer = engine.buildWriter(rootCapture)
  return {
    manifests: {
      added: outcome.added,
      modified: outcome.modified,
      deleted: outcome.deleted,
    },
    hasPackageContent: outcome.hasPackageContent,
    ...(writer ? { writer } : {}),
  }
}

/**
 * Streaming metadata diff engine. `run(path)` parses both revisions of
 * the given file via the streaming xmlEventReader, runs the two-pass
 * StreamingDiff engine, and returns manifests + an optional writer
 * closure that emits pruned XML on demand.
 */
export default class MetadataDiff {
  constructor(
    private readonly config: Config,
    private readonly inFileAttributes: InFileAttributes,
    private readonly reader: ReaderPort = GitAdapter.getInstance(config)
  ) {}

  @log
  async run(path: string): Promise<DiffOutcome> {
    // Ordering mirrors the historical compare() behavior (to first, then
    // from) so tests relying on mockResolvedValueOnce sequencing keep
    // working and so readPathFromGit retries stay consistent under the same
    // GitAdapter queue discipline.
    const toSource = await readPathFromGit(
      { path, oid: this.config.to },
      this.config
    )
    const fromSource = await readPathFromGit(
      { path, oid: this.config.from },
      this.config
    )

    const engine = new StreamingDiff(
      this.inFileAttributes,
      this.config.generateDelta
    )
    const rootCapture = await this._parseBothSides(engine, fromSource, toSource)
    return outcomeOf(engine, rootCapture)
  }

  // The from-side children are recorded so identical to-side children reuse
  // them instead of being parsed again; both sides then share those objects,
  // which is safe because nothing downstream mutates parsed content.
  private async _parseBothSides(
    engine: StreamingDiff,
    fromSource: string,
    toSource: string
  ): Promise<RootCapture | null> {
    const recorded = new RecordedChildren()
    await parseFromSideSwallowing(
      fromSource,
      engine.onFromElement,
      new RecordingChildParser(recorded)
    )
    // Deleted files have an empty to-side; legacy parseXmlFileToJson
    // silently returned {}, so MetadataComparator saw "no children" and
    // emitted every from-side element as deleted. The strict to-side
    // parser throws on empty input, so we short-circuit here: an empty
    // toSource means there are no children to classify, and the engine's
    // drainDeletions pass naturally records every from-side element as
    // deleted. No rootCapture is produced — InFileHandler doesn't need
    // one for a delete-only file and the writer is gated internally.
    return toSource
      ? parseToSidePropagating(
          toSource,
          engine.onToElement,
          new ReusingChildParser(recorded)
        )
      : null
  }

  @log
  async runUnion(input: UnionDiffInput): Promise<UnionOutcomes> {
    const recorded = await this._readBase(input.additionBasePaths)
    const deletable = this._deletableKeys(recorded, input.deletionBasePaths)
    const members = new Set(input.memberPaths)
    const outcomes = await this._diffShieldFiles(
      input.shieldPaths,
      members,
      recorded
    )
    const deleted = deletedEverywhere(outcomes, deletable)
    const memberOutcomes = [...outcomes]
      .filter(([path]) => members.has(path))
      .map(([path, outcome]): [string, DiffOutcome] => [
        path,
        withDeleted(outcome, deleted),
      ])
    const carrierOutcomes = input.carrierPaths.map(
      (path): [string, DiffOutcome] => [path, carrierOutcome(deleted)]
    )
    return new Map([...memberOutcomes, ...carrierOutcomes])
  }

  private async _diffShieldFiles(
    shieldPaths: readonly string[],
    members: ReadonlySet<string>,
    recorded: ReadonlyMap<string, readonly RecordedElement[]>
  ): Promise<Map<string, DiffOutcome>> {
    const outcomes = new Map<string, DiffOutcome>()
    const failures = new Map<string, unknown>()
    await eachLimit(shieldPaths, getConcurrencyThreshold(), async path => {
      const engine = members.has(path)
        ? this._memberEngine()
        : this._shieldOnlyEngine()
      try {
        outcomes.set(path, await this._diffShieldFile(path, recorded, engine))
      } catch (cause) {
        failures.set(path, cause)
      }
    })
    // Thrown once every file is read and in path order, so the report does not
    // depend on which read ends first.
    const unreadable: readonly UnreadableFile[] = shieldPaths
      .filter(path => failures.has(path))
      .map(path => ({ path, cause: failures.get(path) }))
    if (unreadable.length > 0) throw new ShieldReadError(unreadable)
    return outcomes
  }

  private _memberEngine(): StreamingDiff {
    return new StreamingDiff(this.inFileAttributes, this.config.generateDelta)
  }

  private _shieldOnlyEngine(): StreamingDiff {
    return new StreamingDiff(this.inFileAttributes, false)
  }

  private async _readBase(
    paths: readonly string[]
  ): Promise<Map<string, RecordedElement[]>> {
    const recorded = new Map<string, RecordedElement[]>()
    await eachLimit(paths, getConcurrencyThreshold(), async path => {
      const source = await this.reader.getStringContent({
        path,
        oid: this.config.from,
      })
      const elements: RecordedElement[] = []
      await parseFromSideSwallowing(source, (subType, element) => {
        elements.push([subType, element])
      })
      recorded.set(path, elements)
    })
    // Read completion order is nondeterministic; replay order decides which
    // duplicate element wins, so it follows the sorted path order instead.
    // Stryker disable next-line EqualityOperator -- equivalent: Map keys are unique, so two compared paths are never equal
    return new Map([...recorded].sort(([a], [b]) => (a < b ? -1 : 1)))
  }

  private _deletableKeys(
    recorded: ReadonlyMap<string, readonly RecordedElement[]>,
    deletionPaths: readonly string[]
  ): ReadonlySet<string> {
    const deletionBase = new Set(deletionPaths)
    // Stryker disable next-line BooleanLiteral -- equivalent: generateDelta only feeds buildWriter, which this engine never calls; only finalize().deleted is read
    const engine = new StreamingDiff(this.inFileAttributes, false)
    for (const [path, elements] of recorded) {
      if (deletionBase.has(path)) replay(engine, elements)
    }
    return new Set(engine.finalize().deleted.map(entryKey))
  }

  private async _diffShieldFile(
    path: string,
    recorded: ReadonlyMap<string, readonly RecordedElement[]>,
    engine: StreamingDiff
  ): Promise<DiffOutcome> {
    for (const elements of recorded.values()) replay(engine, elements)
    const toSource = await this.reader.getStringContent({
      path,
      oid: this.config.to,
    })
    const rootCapture: RootCapture | null = toSource
      ? await parseToSidePropagating(toSource, engine.onToElement)
      : null
    return outcomeOf(engine, rootCapture)
  }
}
