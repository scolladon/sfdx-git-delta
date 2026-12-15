import {
  NO_RELOCATIONS,
  NO_UNIONS,
  type RunContext,
} from '../../../lib/types/runContext.js'
import { IgnoreHelper } from '../../../lib/utils/ignoreHelper.js'
import { createParentDiffMemo } from '../../../lib/utils/metadataDiff/parentDiffMemo.js'
import type { RunPatterns } from '../../../lib/utils/runPatterns.js'

export type BenchContextFields = Pick<
  RunContext,
  'config' | 'metadata' | 'trees'
>

// Fresh per call: a matcher memoises every path it tests, so one kept across
// samples would time its memo instead of the rules.
const noPatterns = (): RunPatterns => ({
  ignore: IgnoreHelper.of('', ''),
  include: IgnoreHelper.of('', ''),
  includeText: '',
})

// One builder for every bench run context, so a new RunContext field is added here once.
export const benchContext = (fields: BenchContextFields): RunContext => ({
  ...fields,
  patterns: noPatterns(),
  unions: NO_UNIONS,
  relocated: NO_RELOCATIONS,
  parentDiffs: createParentDiffMemo(),
})
