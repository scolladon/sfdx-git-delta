'use strict'

import type { Config } from '../types/config.js'
import { readFile } from './fsUtils.js'
import { IgnoreHelper } from './ignoreHelper.js'

export type RunPatterns = Readonly<{
  ignore: IgnoreHelper
  include: IgnoreHelper
  // The raw include file: the copy filter asks which of its patterns name a
  // file, which the matcher cannot tell.
  includeText: string
}>

type PatternFiles = Pick<
  Config,
  'ignore' | 'ignoreDestructive' | 'include' | 'includeDestructive'
>

type PatternPath = string | undefined

const NO_PATTERNS = ''

// One after the other: the error names the first unreadable file in option
// order, whatever the disk answers first.
const readOnce = async (
  paths: readonly PatternPath[]
): Promise<(path: PatternPath) => string> => {
  const texts = new Map<PatternPath, string>()
  for (const path of paths) {
    if (path && !texts.has(path)) texts.set(path, await readFile(path))
  }
  return path => texts.get(path) ?? NO_PATTERNS
}

export const loadRunPatterns = async ({
  ignore,
  ignoreDestructive,
  include,
  includeDestructive,
}: PatternFiles): Promise<RunPatterns> => {
  const textOf = await readOnce([
    ignore,
    ignoreDestructive,
    include,
    includeDestructive,
  ])
  return {
    ignore: IgnoreHelper.of(
      textOf(ignore),
      textOf(ignoreDestructive || ignore)
    ),
    include: IgnoreHelper.of(textOf(include), textOf(includeDestructive)),
    includeText: textOf(include),
  }
}
