'use strict'
import GitAdapter, {
  type DiffScopeVerdict,
  type DiffSpec,
} from '../adapter/GitAdapter.js'
import { TAB } from '../constant/cliConstants.js'
import { ADDITION, DELETION, RENAMED } from '../constant/gitConstants.js'
import { MetadataRepository } from '../metadata/MetadataRepository.js'
import type { Config } from '../types/config.js'
import { NO_RELOCATIONS, type RelocatedNames } from '../types/runContext.js'

import { comparisonName } from './comparisonName.js'
import { isKept } from './componentMove.js'
import { isUnionLabelsFile } from './containerUnion.js'
import { additionLineOf, lineOf, pathOfLine } from './gitLine.js'
import { buildIgnoreHelper, type IgnoreHelper } from './ignoreHelper.js'
import { Logger, lazy } from './LoggingService.js'

export type RenamePathPair = Readonly<{ fromPath: string; toPath: string }>

export type HeldAdditionProbeFailure = Readonly<{ candidateCount: number }>

export type DeferredDeletion = Readonly<{ line: string; name: string }>

// Filled while the diff streams and resolved only once it is drained: a D
// line can be classified only against every addition name in the diff.
type PendingCancellation = Readonly<{
  additionNames: Set<string>
  heldAdditionNames: Set<string>
  heldLabelsNames: Set<string>
  deferredDeletions: DeferredDeletion[]
  departures: DeferredDeletion[]
}>

export default class RepoGitDiff {
  protected readonly gitAdapter: GitAdapter
  private renamePairs: RenamePathPair[] = []
  private cancelledDeletions: DeferredDeletion[] = []
  private relocatedNames: RelocatedNames = NO_RELOCATIONS
  // The field initialiser only zeroes this once, at construction.
  // getLines() can be called more than once on the same instance (see the
  // renamePairs reset below), so the verdict is reset explicitly at the
  // start of every call rather than relying on the initialiser alone.
  private readonly diffScopeVerdict: DiffScopeVerdict = {
    changesSeen: 0,
    linesYielded: 0,
  }

  // Set when the `to` listing could not be read while held additions were
  // still pending, so the run can tell the user its move detection was
  // degraded instead of silently falling back to the uncancelled output.
  // Reset per getLines() call, like the verdict above, and read after the
  // diff is drained.
  private probeFailure: HeldAdditionProbeFailure | undefined

  constructor(
    protected readonly config: Config,
    protected readonly metadata: MetadataRepository
  ) {
    this.gitAdapter = GitAdapter.getInstance(this.config)
  }

  /**
   * Streams the filtered, rename-expanded diff lines. Yields A/M lines as
   * they arrive from git so handlers can start working immediately; D
   * lines are buffered until upstream EOF because the deleted-renamed
   * cancellation rule needs the full A-name set — including ignored
   * additions, which are held and resolved against the `to` tree at EOF —
   * before any D line can be classified.
   *
   * Rename pairs are captured along the way and exposed via
   * getRenamePairs() once iteration completes.
   */
  public async *getLines(): AsyncGenerator<string> {
    this._resetRunState()
    const ignoreHelper = await buildIgnoreHelper(this.config)
    const pending: PendingCancellation = {
      additionNames: new Set<string>(),
      heldAdditionNames: new Set<string>(),
      heldLabelsNames: new Set<string>(),
      deferredDeletions: [],
      // Stryker disable next-line ArrayDeclaration -- equivalent: a seeded string entry has no name, so no addition name matches it and it settles nothing
      departures: [],
    }

    for await (const rawLine of this.gitAdapter.streamDiffLines({
      spec: this.diffSpec(),
      verdict: this.diffScopeVerdict,
      scopes: this.config.source,
    })) {
      for (const expanded of this._expandRename(rawLine)) {
        const streamable = this._routeLine(expanded, ignoreHelper, pending)
        if (streamable !== undefined) yield streamable
      }
    }

    yield* this._drainDeferred(pending, ignoreHelper)
  }

  private async *_drainDeferred(
    pending: PendingCancellation,
    ignoreHelper: IgnoreHelper
  ): AsyncGenerator<string> {
    const vouched = await this._vouchedDeletions(pending, ignoreHelper)
    for (const deletion of pending.deferredDeletions) {
      if (pending.additionNames.has(deletion.name)) {
        this.cancelledDeletions.push(deletion)
      } else if (!vouched.has(deletion)) {
        yield deletion.line
      }
    }
    this._settleDepartures(pending, ignoreHelper)
  }

  private async _vouchedDeletions(
    pending: PendingCancellation,
    ignoreHelper: IgnoreHelper
  ): Promise<ReadonlySet<DeferredDeletion>> {
    const withHeldAddition = pending.deferredDeletions.filter(deletion =>
      this._hasHeldAddition(deletion, pending)
    )
    const vouching = await this._vouchingHeldNames(
      withHeldAddition,
      pending.additionNames,
      ignoreHelper
    )
    return new Set(withHeldAddition.filter(({ name }) => vouching.has(name)))
  }

  // The name of a labels file does not identify the labels it holds. Between
  // two labels files the union compares, the union decides per label, so the
  // held one vouches only for a deletion the union cannot judge.
  private _hasHeldAddition(
    deletion: DeferredDeletion,
    pending: PendingCancellation
  ): boolean {
    if (pending.heldAdditionNames.has(deletion.name)) return true
    return (
      pending.heldLabelsNames.has(deletion.name) &&
      !isUnionLabelsFile(pathOfLine(deletion.line))
    )
  }

  private _resetRunState(): void {
    this.renamePairs = []
    this.cancelledDeletions = []
    this.relocatedNames = NO_RELOCATIONS
    this.diffScopeVerdict.changesSeen = 0
    this.diffScopeVerdict.linesYielded = 0
    this.probeFailure = undefined
  }

  // Returns the line when it streams right away, and records what the
  // cancellation rule needs into `pending`: every addition name (held when
  // ignored) and every kept deletion. Routing and recording share one pass
  // because the generator must decide per line whether to yield it now.
  private _routeLine(
    expanded: string,
    ignoreHelper: IgnoreHelper,
    pending: PendingCancellation
  ): string | undefined {
    if (!this.metadata.has(expanded)) return undefined
    if (expanded.startsWith(ADDITION)) {
      return this._routeAddition(expanded, ignoreHelper, pending)
    }
    if (!ignoreHelper.keep(expanded)) return this._dropped(expanded, pending)
    if (!expanded.startsWith(DELETION)) return expanded
    // Defer: the D line might cancel against an A line we haven't
    // seen yet (rename-collapse case).
    pending.deferredDeletions.push({
      line: expanded,
      name: this._extractComparisonName(expanded),
    })
    return undefined
  }

  // A deletion the ignore files drop may still be half of a move: it is kept
  // aside until the drained diff tells whether its component was re-added.
  private _dropped(line: string, pending: PendingCancellation): undefined {
    if (line.startsWith(DELETION)) {
      pending.departures.push({ line, name: this._extractComparisonName(line) })
    }
    return undefined
  }

  // A departure whose component a kept addition re-registered was relocated.
  // It is judged as a move only when the global ignore keeps its source: the
  // tool deployed it, so a move that changed nothing redeploys nothing.
  private _settleDepartures(
    pending: PendingCancellation,
    ignoreHelper: IgnoreHelper
  ): void {
    const moved = pending.departures.filter(({ name }) =>
      pending.additionNames.has(name)
    )
    this.cancelledDeletions.push(
      ...moved.filter(({ line }) => isKept(pathOfLine(line), ignoreHelper))
    )
    this.relocatedNames = new Set(
      [...this.cancelledDeletions, ...moved].map(({ name }) => name)
    )
  }

  // An ignored addition is held rather than dropped: it may be the
  // destination of a move into the ignore set, which can only be
  // told from a stale copy once the whole diff has been seen.
  private _routeAddition(
    addition: string,
    ignoreHelper: IgnoreHelper,
    pending: PendingCancellation
  ): string | undefined {
    const name = this._extractComparisonName(addition)
    if (ignoreHelper.keep(addition)) {
      pending.additionNames.add(name)
      return addition
    }
    const held = isUnionLabelsFile(pathOfLine(addition))
      ? pending.heldLabelsNames
      : pending.heldAdditionNames
    held.add(name)
    return undefined
  }

  public getRenamePairs(): readonly RenamePathPair[] {
    return this.renamePairs
  }

  // Meaningful only once the diff is drained, like getUnmatchedSourceScopes().
  public getCancelledDeletions(): readonly DeferredDeletion[] {
    return this.cancelledDeletions
  }

  // Meaningful only once the diff is drained, like getUnmatchedSourceScopes().
  public getRelocatedNames(): RelocatedNames {
    return this.relocatedNames
  }

  // Meaningful only once the diff is drained, like getUnmatchedSourceScopes().
  public getHeldAdditionProbeFailure(): HeldAdditionProbeFailure | undefined {
    return this.probeFailure
  }

  public getUnmatchedSourceScopes(): readonly string[] {
    return this.gitAdapter.getUnmatchedSourceScopes(
      this.diffScopeVerdict,
      this.config.source
    )
  }

  // git emits `R<score>\tfrom\tto` when -M detects a rename. Each rename is
  // expanded into the equivalent D/A pair so every downstream handler keeps
  // operating on a (status, path) tuple; the rename pair is captured for
  // ChangeSet to re-group into its Rename bucket.
  protected *_expandRename(line: string): Iterable<string> {
    if (!line.startsWith(RENAMED)) {
      yield line
      return
    }
    const parts = line.split(TAB)
    if (parts.length < 3) {
      yield line
      return
    }
    const fromPath = parts[1]!
    const toPath = parts[2]!
    this.renamePairs.push({ fromPath, toPath })
    yield lineOf(DELETION, fromPath)
    yield additionLineOf(toPath)
  }

  protected _extractComparisonName(line: string) {
    return comparisonName(this.metadata, line)
  }

  // A held name vouches for its component only when nothing of that
  // component is visible at `to`: a component still alive under an
  // unignored path keeps its deletions, because the ignored copy is then a
  // stale duplicate rather than a move into the ignore set.
  protected async _vouchingHeldNames(
    withHeldAddition: readonly DeferredDeletion[],
    registered: ReadonlySet<string>,
    ignoreHelper: IgnoreHelper
  ): Promise<ReadonlySet<string>> {
    // A name a kept addition already registered is cancelled whatever the
    // tree says, so excluding it keeps the read to the names whose answer
    // can still change an outcome.
    const candidates = new Set(
      withHeldAddition
        .map(({ name }) => name)
        .filter(name => !registered.has(name))
    )
    if (candidates.size === 0) return candidates
    const visible = await this._visibleNamesAtTo(candidates, ignoreHelper)
    const vouching = new Set([...candidates].filter(name => !visible.has(name)))
    if (vouching.size > 0) {
      // A cancelled deletion appears in neither manifest, so without this
      // line a debug run cannot explain why a destructive entry is missing.
      Logger.debug(
        lazy`getLines: held addition(s) '${[...vouching].join("', '")}' survive only under ignored paths at '${this.config.to}', cancelling their deletions`
      )
    }
    return vouching
  }

  // Visibility is decided by the global ignore, never the destructive one:
  // the question is whether sgd would still treat a file of the component
  // as live source, which is the A/M routing.
  protected async _visibleNamesAtTo(
    candidates: ReadonlySet<string>,
    ignoreHelper: IgnoreHelper
  ): Promise<ReadonlySet<string>> {
    const listing = await this._listFilesAt(this.config.to)
    if (!listing) {
      // Fail closed: a tree that cannot be read lets nothing vouch, so a
      // read failure keeps the uncancelled output rather than silently
      // suppressing a real deletion. Recorded so the run can warn — a
      // degraded result the user never sees is the failure worth avoiding.
      this.probeFailure = { candidateCount: candidates.size }
      Logger.debug(
        lazy`_visibleNamesAtTo: '${this.config.to}' could not be listed, ${candidates.size} candidate component(s) cannot vouch`
      )
      return candidates
    }
    const visible = new Set<string>()
    for (const path of listing) {
      const line = additionLineOf(path)
      if (!this.metadata.has(line)) continue
      const name = this._extractComparisonName(line)
      if (candidates.has(name) && ignoreHelper.keep(line)) visible.add(name)
    }
    return visible
  }

  // The one seam that touches git. `undefined` is buildTreeIndex's own
  // failure signal and passes through untouched. Protected so a benchmark
  // can drive the visibility pass over a synthetic listing without a
  // repository, the way the cancellation-key bench reaches the key.
  protected async _listFilesAt(
    revision: string
  ): Promise<readonly string[] | undefined> {
    const index = await this.gitAdapter.buildTreeIndex(
      revision,
      this.config.source
    )
    return index?.getFilesPath(this.config.source)
  }

  // Built fresh on every getLines() call (not cached at construction) so a
  // later rewrite of config.from (ConfigValidator resolves SHAs after
  // RepoGitDiff may already exist) is still visible when the diff runs.
  private diffSpec(): DiffSpec {
    return {
      from: this.config.from,
      to: this.config.to,
      detectRenames: Boolean(this.config.changesManifest),
      ignoreWhitespace: this.config.ignoreWhitespace,
    }
  }
}
