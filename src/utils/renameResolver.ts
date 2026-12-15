'use strict'

import { DELETION } from '../constant/gitConstants.js'
import TypeHandlerFactory from '../service/typeHandlerFactory.js'
import type { Config } from '../types/config.js'
import type { RunContext } from '../types/runContext.js'
import type { RenameTriple } from './changeSet.js'
import { getErrorMessage } from './errorUtils.js'
import { additionLineOf, lineOf } from './gitLine.js'
import { buildIgnoreHelper, type IgnoreHelper } from './ignoreHelper.js'
import { log } from './LoggingDecorator.js'
import { Logger, lazy } from './LoggingService.js'
import type { RenamePathPair } from './repoGitDiff.js'

/**
 * Turns the `{ fromPath, toPath }` pairs git emitted for `-M` renames into
 * `RenameTriple` values by re-using the handler machinery to resolve each
 * side to its Salesforce (type, member).
 *
 * The `from` side is gated by the destructive ignore and the `to` side by
 * the global ignore; a pair rejected on either side yields no triple,
 * degrading to the add/delete shape the handler pipeline already produces.
 * Pairs where metadata resolution fails (unknown type) or where the from/to
 * side land on the same component are skipped too — those reduce to normal
 * add/delete or no-ops already covered by the handler pipeline.
 */
export default class RenameResolver {
  private readonly config: Config
  private readonly factory: TypeHandlerFactory

  constructor(ctx: RunContext) {
    this.config = ctx.config
    this.factory = new TypeHandlerFactory(ctx)
  }

  @log
  public async resolve(
    pairs: readonly RenamePathPair[]
  ): Promise<readonly RenameTriple[]> {
    const ignoreHelper = await buildIgnoreHelper(this.config)
    const triples: RenameTriple[] = []
    for (const pair of pairs) {
      const resolved = await this._resolve(pair, ignoreHelper)
      if (resolved) triples.push(resolved)
    }
    return triples
  }

  private async _resolve(
    pair: RenamePathPair,
    ignoreHelper: IgnoreHelper
  ): Promise<{ type: string; from: string; to: string } | null> {
    try {
      const fromLine = lineOf(DELETION, pair.fromPath)
      const toLine = additionLineOf(pair.toPath)
      if (!ignoreHelper.keep(fromLine) || !ignoreHelper.keep(toLine)) {
        return null
      }
      const fromHandler = await this.factory.getTypeHandler(fromLine)
      const toHandler = await this.factory.getTypeHandler(toLine)
      const from = fromHandler.getElementDescriptor()
      const to = toHandler.getElementDescriptor()
      if (from.type !== to.type) return null
      if (from.member === to.member) return null
      return { type: from.type, from: from.member, to: to.member }
    } catch (error) {
      // Stryker disable next-line CallExpression -- observability only: log emission; no return value, warning or written byte depends on it, and log calls are not asserted
      Logger.warn(
        // Stryker disable next-line StringLiteral,ArrowFunction -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
        lazy`RenameResolver._resolve: skipping ${pair.fromPath} -> ${pair.toPath}: ${() => getErrorMessage(error)}`
      )
      return null
    }
  }
}
