'use strict'
import { TAB } from '../constant/cliConstants.js'
import { ADDITION, DELETION, EMPTY_TREE_OID } from '../constant/gitConstants.js'
import DiffLineInterpreter from '../service/diffLineInterpreter.js'
import type { HandlerResult, ManifestElement } from '../types/handlerResult.js'
import { emptyResult, mergeResults } from '../types/handlerResult.js'
import type ChangeSet from '../utils/changeSet.js'
import { buildIncludeHelper } from '../utils/ignoreHelper.js'
import { log } from '../utils/LoggingDecorator.js'

import BaseProcessor, {
  emptyOutcome,
  type ProcessorOutcome,
} from './baseProcessor.js'

type GitChange = typeof ADDITION | typeof DELETION

// An include-destructive member the diff added or changed keeps the diff's
// kind: the instruction retires nothing the diff brought.
const instructedBy =
  (changes: ChangeSet) =>
  (element: ManifestElement): ManifestElement => ({
    ...element,
    changeKind:
      changes.kindOf(element.type, element.member) ?? element.changeKind,
  })

export default class IncludeProcessor extends BaseProcessor {
  override get isCollector(): boolean {
    return true
  }

  protected _shouldProcess() {
    return !!this.config.include || !!this.config.includeDestructive
  }

  @log
  public override async process(
    _changes: ChangeSet
  ): Promise<ProcessorOutcome> {
    // No-op: IncludeProcessor is handled via transformAndCollect()
    return emptyOutcome()
  }

  public override async transformAndCollect(
    changes: ChangeSet
  ): Promise<HandlerResult> {
    if (!this._shouldProcess()) {
      return emptyResult()
    }

    const includeLines = await this._gatherIncludeLines()
    return await this._collectIncludes(includeLines, changes)
  }

  protected async _gatherIncludeLines(): Promise<Map<GitChange, string[]>> {
    const includeHelper = await buildIncludeHelper(this.config)
    const includeLines = new Map<GitChange, string[]>()
    const gitChanges: GitChange[] = [ADDITION, DELETION]
    const lines: string[] = this.ctx.trees.filesUnder(
      this.config.to,
      this.config.source
    )
    for (const line of lines) {
      gitChanges.forEach((changeType: GitChange) => {
        const changedLine = `${changeType}${TAB}${line}`
        if (!includeHelper.keep(changedLine)) {
          const changed = includeLines.get(changeType) ?? []
          changed.push(changedLine)
          includeLines.set(changeType, changed)
        }
      })
    }
    return includeLines
  }

  protected async _collectIncludes(
    includeLines: Map<GitChange, string[]>,
    changes: ChangeSet
  ): Promise<HandlerResult> {
    const results: HandlerResult[] = []

    // Each pass compares the included files against nothing, so an in-file
    // type yields every member it holds at `to`, whatever its history.
    if (includeLines.has(ADDITION)) {
      const additionProcessor = new DiffLineInterpreter(this.ctx)
      const result = await additionProcessor.process(
        includeLines.get(ADDITION)!,
        { from: EMPTY_TREE_OID, to: this.config.to }
      )
      results.push(result)
    }

    if (includeLines.has(DELETION)) {
      const deletionProcessor = new DiffLineInterpreter(this.ctx)
      const result = await deletionProcessor.process(
        includeLines.get(DELETION)!,
        { from: this.config.to, to: EMPTY_TREE_OID }
      )
      results.push({
        ...result,
        elements: result.elements.map(instructedBy(changes)),
      })
    }

    return mergeResults(...results)
  }
}
