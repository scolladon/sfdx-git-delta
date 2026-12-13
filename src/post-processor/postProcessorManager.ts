'use strict'
import type { HandlerResult } from '../types/handlerResult.js'
import { emptyResult, mergeResults } from '../types/handlerResult.js'
import type { RunContext } from '../types/runContext.js'
import { pushAll } from '../utils/arrayUtils.js'
import type ChangeSet from '../utils/changeSet.js'
import {
  getErrorMessage,
  type SgdError,
  wrapError,
} from '../utils/errorUtils.js'
import { Logger, lazy } from '../utils/LoggingService.js'
import BaseProcessor from './baseProcessor.js'
import ChangesManifestProcessor from './changesManifestProcessor.js'
import FlowTranslationProcessor from './flowTranslationProcessor.js'
import IncludeProcessor from './includeProcessor.js'
import PackageGenerator from './packageGenerator.js'

type ProcessorConstructor = new (ctx: RunContext) => BaseProcessor

const registeredProcessors: ProcessorConstructor[] = [
  FlowTranslationProcessor,
  IncludeProcessor,
]

// PackageGenerator must run last among legacy processors — it writes the final
// xml manifests. ChangesManifestProcessor reads the same `changes` argument
// executeRemaining hands to every processor, so it is independent of
// PackageGenerator's output.
registeredProcessors.push(PackageGenerator)
registeredProcessors.push(ChangesManifestProcessor)

const labelled = (processor: BaseProcessor, error: unknown): SgdError => {
  const message = `${processor.constructor.name}: ${getErrorMessage(error)}`
  // Stryker disable next-line StringLiteral -- observability only: log content; no return value, warning or written byte depends on it, and log text is not asserted
  Logger.warn(lazy`${message}`)
  return wrapError(message, error)
}

export default class PostProcessorManager {
  protected readonly processors: BaseProcessor[] = []
  protected readonly collectors: BaseProcessor[] = []

  public use(postProcessor: BaseProcessor) {
    const target = postProcessor.isCollector ? this.collectors : this.processors
    target.push(postProcessor)
    return this
  }

  public async executeRemaining(changes: ChangeSet): Promise<readonly Error[]> {
    const warnings: Error[] = []
    for (const postProcessor of this.processors) {
      pushAll(warnings, await this._safeProcess(postProcessor, changes))
    }
    return warnings
  }

  public async collectAll(changes: ChangeSet): Promise<HandlerResult> {
    const results: HandlerResult[] = []

    for (const collector of this.collectors) {
      try {
        results.push(await collector.transformAndCollect(changes))
      } catch (error) {
        results.push({
          elements: [],
          copies: [],
          warnings: [labelled(collector, error)],
        })
      }
    }

    // Stryker disable next-line ConditionalExpression,EqualityOperator -- equivalent: the true flip and the >= 0 flip only differ when results is empty, where mergeResults() with no argument returns three empty arrays, deep-equal to emptyResult(); the false flip and every other operator are killed by the collectAll tests holding collector results
    return results.length > 0 ? mergeResults(...results) : emptyResult()
  }

  private async _safeProcess(
    postProcessor: BaseProcessor,
    changes: ChangeSet
  ): Promise<readonly Error[]> {
    try {
      const outcome = await postProcessor.process(changes)
      return outcome.warnings.map(warning => labelled(postProcessor, warning))
    } catch (error) {
      return [labelled(postProcessor, error)]
    }
  }
}

export const getPostProcessors = (ctx: RunContext) => {
  const postProcessor = new PostProcessorManager()

  for (const processor of registeredProcessors) {
    const instance = new processor(ctx)
    postProcessor.use(instance)
  }

  return postProcessor
}
