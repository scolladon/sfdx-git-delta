'use strict'
import { promises as fsPromises } from 'node:fs'
import { dirname, join } from 'node:path/posix'
import { pipeline } from 'node:stream/promises'

import type { Config } from '../types/config.js'
import type { FileGitRef } from '../types/git.js'
import type {
  AugmentedContentOperation,
  CopyOperation,
  StreamedContentOperation,
} from '../types/handlerResult.js'
import { CopyOperationKind } from '../types/handlerResult.js'
import type { RunContext } from '../types/runContext.js'
import {
  expandComponentCopies,
  type FileCopyOperation,
} from '../utils/componentCopies.js'
import { eachLimit } from '../utils/concurrency/index.js'
import { getConcurrencyThreshold } from '../utils/concurrencyUtils.js'
import { getErrorMessage, OutputWriteError } from '../utils/errorUtils.js'
import { isSubDir, outputFile, readFile } from '../utils/fsUtils.js'
import { buildIgnoreHelper, type IgnoreHelper } from '../utils/ignoreHelper.js'
import { Logger, lazy } from '../utils/LoggingService.js'
import {
  asOutputWrite,
  type StreamProducer,
  writeStreamed,
} from '../utils/streamedWrite.js'
import { expandTypeDirCompanionCopies } from '../utils/typeDirCompanionCopies.js'
import GitAdapter from './GitAdapter.js'
import {
  EscalateToStreamingSignal,
  GIT_ARCHIVE_DIR_THRESHOLD,
  type GitBlobReader,
} from './gitBlobReader.js'

const TMP_SUFFIX = '.tmp'

type BaseCopyOperation = Exclude<FileCopyOperation, AugmentedContentOperation>

type PartitionedCopies = {
  bases: BaseCopyOperation[]
  augments: AugmentedContentOperation[]
}

const partitionAugments = (
  ops: readonly FileCopyOperation[]
): PartitionedCopies => {
  const partitioned: PartitionedCopies = { bases: [], augments: [] }
  for (const op of ops) {
    if (op.kind === CopyOperationKind.AugmentedContent) {
      partitioned.augments.push(op)
    } else {
      partitioned.bases.push(op)
    }
  }
  return partitioned
}

export default class IOExecutor {
  protected readonly processedPaths: Set<string> = new Set()
  // processedPaths records what an operation claimed; a claimed write can
  // still fail. Only destinations whose write completed land here; those
  // whose output write failed land in failedDestinations.
  protected readonly writtenDestinations: Set<string> = new Set()
  private readonly failedDestinations: Set<string> = new Set()
  private readonly outputWarnings: OutputWriteError[] = []
  protected ignoreHelper!: IgnoreHelper

  constructor(
    protected readonly ctx: RunContext,
    protected readonly blobReader: GitBlobReader = GitAdapter.getInstance(
      ctx.config
    )
  ) {}

  protected get config(): Config {
    return this.ctx.config
  }

  public warnings(): readonly Error[] {
    return [...this.outputWarnings]
  }

  public async execute(copies: readonly CopyOperation[]): Promise<void> {
    this.ignoreHelper = await buildIgnoreHelper(this.config)
    const { trees } = this.ctx
    const fileCopies = expandComponentCopies(
      expandTypeDirCompanionCopies(copies, trees),
      trees
    )
    const { bases, augments } = partitionAugments(fileCopies)
    await this._executeConcurrently(bases, op => this._executeOperation(op))
    await this._executeConcurrently(augments, op => this._executeAugment(op))
  }

  protected async _executeConcurrently<T>(
    ops: readonly T[],
    execute: (op: T) => Promise<void>
  ): Promise<void> {
    await eachLimit(ops, getConcurrencyThreshold(), execute)
  }

  protected async _executeAugment(
    op: AugmentedContentOperation
  ): Promise<void> {
    if (this.ignoreHelper.globalIgnore.ignores(op.path)) {
      return
    }
    const dst = join(this.config.output, op.path)
    // A base whose output write failed must not be replaced by a file holding
    // only the augmented content: the warning says that path was not written.
    if (this.failedDestinations.has(dst)) {
      return
    }
    await this._executeStreamedContent({
      path: op.path,
      writer: async out => op.writer(out, await this._readWrittenThisRun(dst)),
    })
  }

  // Only this run's own completed output is handed over: a file another run
  // left in the output directory must never leak into this delta.
  protected async _readWrittenThisRun(
    dst: string
  ): Promise<string | undefined> {
    if (!this.writtenDestinations.has(dst)) {
      return undefined
    }
    return await readFile(dst)
  }

  protected async _outputFile(dst: string, content: Buffer): Promise<void> {
    try {
      await asOutputWrite(dst, () => outputFile(dst, content))
      this.writtenDestinations.add(dst)
    } catch (error) {
      this._onCopyFailure(dst, error)
    }
  }

  protected async _executeOperation(op: BaseCopyOperation): Promise<void> {
    if (this.processedPaths.has(op.path)) {
      return
    }
    this.processedPaths.add(op.path)

    if (this.ignoreHelper.globalIgnore.ignores(op.path)) {
      return
    }

    switch (op.kind) {
      case CopyOperationKind.GitCopy:
        await this._executeGitFileCopy(op)
        break
      case CopyOperationKind.GitDirCopy:
        await this._executeGitDirCopy(op)
        break
      case CopyOperationKind.StreamedContent:
        await this._executeStreamedContent(op)
        break
    }
  }

  // Defense-in-depth shared by every copy path: reject any destination that
  // resolves outside `config.output` (zip-slip). Tree paths from the object
  // store should never contain '..', but a crafted store must not be able to
  // write outside the output directory. Path-relative comparison (not string
  // prefixing) keeps '.' and trailing-slash outputs correct.
  private _isWithinOutput(dst: string): boolean {
    return isSubDir(this.config.output, dst)
  }

  protected async _executeGitFileCopy(op: {
    path: string
    revision: string
  }): Promise<void> {
    const ref: FileGitRef = { path: op.path, oid: op.revision }
    const dst = join(this.config.output, op.path)
    if (!this._isWithinOutput(dst)) {
      // Stryker disable next-line StringLiteral,CallExpression -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
      Logger.debug(lazy`IOExecutor gitFileCopy out-of-output dst ${dst}`)
      return
    }
    try {
      const content = await this.blobReader.getBufferContentOrEscalate(ref)
      await this._outputFile(dst, content)
    } catch (error) {
      if (error instanceof EscalateToStreamingSignal) {
        await this._streamCopyWithAtomicRename(this.blobReader, ref, dst)
        return
      }
      // Stryker disable next-line CallExpression -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
      Logger.debug(
        // Stryker disable next-line StringLiteral,ArrowFunction -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
        lazy`IOExecutor gitFileCopy failed for ${op.path}: ${() => getErrorMessage(error)}`
      )
    }
  }

  protected async _streamCopyWithAtomicRename(
    reader: GitBlobReader,
    ref: FileGitRef,
    dst: string
  ): Promise<void> {
    await this._writeAtomicallyViaTmp(dst, async ws => {
      await pipeline(reader.streamContent(ref), ws, { end: false })
    })
  }

  protected async _executeGitDirCopy(op: {
    path: string
    revision: string
  }): Promise<void> {
    try {
      const filePaths = this.ctx.trees.filesUnder(op.revision, op.path)
      if (filePaths.length > GIT_ARCHIVE_DIR_THRESHOLD) {
        await this._executeGitDirCopyViaArchive(this.blobReader, op, filePaths)
        return
      }
      for (const filePath of filePaths) {
        if (this.ignoreHelper.globalIgnore.ignores(filePath)) {
          continue
        }
        const dst = join(this.config.output, filePath)
        if (!this._isWithinOutput(dst)) {
          // Stryker disable next-line StringLiteral,CallExpression -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
          Logger.debug(lazy`IOExecutor gitDirCopy out-of-output dst ${dst}`)
          continue
        }
        const content = await this.blobReader.getBufferContent({
          path: filePath,
          oid: op.revision,
        })
        await this._outputFile(dst, content)
        this.processedPaths.add(filePath)
      }
    } catch (error) {
      // Stryker disable next-line CallExpression -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
      Logger.debug(
        // Stryker disable next-line StringLiteral,ArrowFunction -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
        lazy`IOExecutor gitDirCopy failed for ${op.path}: ${() => getErrorMessage(error)}`
      )
    }
  }

  /**
   * Streams a directory via the adapter's per-blob `streamArchive`. The
   * emitter is `ContainedDecomposedHandler` (PermissionSet decomposed
   * dirs). Each entry pipes directly into a sibling .tmp + rename; a
   * per-entry processedPaths.has check matches today's dedup contract. A
   * skipped entry is `destroy()`ed, not read, so it costs no read and
   * cannot error.
   */
  private async _executeGitDirCopyViaArchive(
    gitAdapter: GitBlobReader,
    op: { path: string; revision: string },
    filePaths: string[]
  ): Promise<void> {
    const wanted = new Set(filePaths)
    for await (const entry of gitAdapter.streamArchive(op.path, op.revision)) {
      const dst = this._archiveEntryDestination(entry.path, wanted)
      if (dst === undefined) {
        entry.stream.destroy()
        continue
      }
      this.processedPaths.add(entry.path)
      await this._writeAtomicallyViaTmp(dst, async ws => {
        await pipeline(entry.stream, ws, { end: false })
      })
    }
  }

  private _archiveEntryDestination(
    path: string,
    wanted: ReadonlySet<string>
  ): string | undefined {
    if (!wanted.has(path)) return undefined
    if (this.processedPaths.has(path)) return undefined
    if (this.ignoreHelper.globalIgnore.ignores(path)) return undefined
    const dst = join(this.config.output, path)
    return this._isWithinOutput(dst) ? dst : undefined
  }

  protected async _executeStreamedContent(
    op: Pick<StreamedContentOperation, 'path' | 'writer'>
  ): Promise<void> {
    const dst = join(this.config.output, op.path)
    if (!this._isWithinOutput(dst)) {
      // Stryker disable next-line StringLiteral,CallExpression -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
      Logger.debug(lazy`IOExecutor streamedContent out-of-output dst ${dst}`)
      return
    }
    await this._writeAtomicallyViaTmp(dst, op.writer)
  }

  private _warnWriteFailure(dst: string, failure: OutputWriteError): void {
    // Stryker disable next-line StringLiteral,CallExpression -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
    Logger.warn(lazy`${failure.message}`)
    this.failedDestinations.add(dst)
    this.outputWarnings.push(failure)
  }

  private _onCopyFailure(dst: string, error: unknown): void {
    if (error instanceof OutputWriteError) {
      this._warnWriteFailure(dst, error)
      return
    }
    // Stryker disable next-line CallExpression -- observability only: log emission; no return value, warning or written byte depends on it, and log calls are not asserted
    Logger.debug(
      // Stryker disable next-line StringLiteral,ArrowFunction -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
      lazy`IOExecutor copy failed for ${dst}: ${() => getErrorMessage(error)}`
    )
  }

  // Writes `producer` output to a sibling `.tmp` file, then atomically renames
  // on success. Same-directory tmp avoids EXDEV on cross-filesystem moves
  // (Docker-on-CI overlayfs + tmpfs /tmp scenario). On failure the tmp is
  // unlinked; a failure to write the output becomes a run warning, while a
  // failure on the read or producer side is only logged at debug.
  protected async _writeAtomicallyViaTmp(
    dst: string,
    producer: StreamProducer
  ): Promise<void> {
    const tmp = `${dst}${TMP_SUFFIX}`
    try {
      await asOutputWrite(dst, () =>
        fsPromises.mkdir(dirname(dst), { recursive: true })
      )
      await writeStreamed(tmp, producer)
      await asOutputWrite(dst, () => fsPromises.rename(tmp, dst))
      this.writtenDestinations.add(dst)
    } catch (error) {
      await this._discardTmp(tmp)
      this._onCopyFailure(dst, error)
    }
  }

  private async _discardTmp(tmp: string): Promise<void> {
    await fsPromises.unlink(tmp).catch(
      // Stryker disable next-line ArrowFunction -- observability only: the handler only logs the cleanup failure, and `() => undefined` swallows it the same way; log calls are not asserted
      (error: unknown) =>
        // Stryker disable next-line CallExpression -- observability only: log emission; no return value, warning or written byte depends on it, and log calls are not asserted
        Logger.debug(
          // Stryker disable next-line StringLiteral,ArrowFunction -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
          lazy`IOExecutor tmp cleanup failed for ${tmp}: ${() => getErrorMessage(error)}`
        )
    )
  }
}
