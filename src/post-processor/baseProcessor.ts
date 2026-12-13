'use strict'

import type { Config } from '../types/config.js'
import type { HandlerResult } from '../types/handlerResult.js'
import { emptyResult } from '../types/handlerResult.js'
import type { RunContext } from '../types/runContext.js'
import type ChangeSet from '../utils/changeSet.js'

// raw failures: the manager labels them with the processor name
export type ProcessorOutcome = Readonly<{ warnings: readonly unknown[] }>
export const emptyOutcome = (): ProcessorOutcome => ({ warnings: [] })

export default abstract class BaseProcessor {
  constructor(protected readonly ctx: RunContext) {}

  protected get config(): Config {
    return this.ctx.config
  }

  get isCollector(): boolean {
    return false
  }

  public abstract process(changes: ChangeSet): Promise<ProcessorOutcome>

  public async transformAndCollect(
    _changes: ChangeSet
  ): Promise<HandlerResult> {
    return emptyResult()
  }
}
