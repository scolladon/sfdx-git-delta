import type { Config } from '../types/config.js'
import { buildIgnoreHelper, buildIncludeHelper } from './ignoreHelper.js'

export type CopyFilter = Readonly<{ hides: (path: string) => boolean }>

type CopyFilterConfig = Pick<
  Config,
  'ignore' | 'ignoreDestructive' | 'include' | 'includeDestructive'
>

const NAMES_NOTHING = (_path: string): boolean => false

// Built only when an include file is set: the include helper is a per-process
// singleton, and building it empty would shadow a later run's include file.
const includedBy = async (
  config: CopyFilterConfig
): Promise<(path: string) => boolean> => {
  if (!config.include) return NAMES_NOTHING
  const { globalIgnore } = await buildIncludeHelper(config)
  return path => globalIgnore.ignores(path)
}

// A file the include file names reaches package.xml whatever the ignore file
// says, so its copy follows the same rule.
export const buildCopyFilter = async (
  config: CopyFilterConfig
): Promise<CopyFilter> => {
  const [{ globalIgnore }, named] = await Promise.all([
    buildIgnoreHelper(config),
    includedBy(config),
  ])
  return { hides: path => globalIgnore.ignores(path) && !named(path) }
}
