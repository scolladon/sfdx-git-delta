import ignore, { type Ignore } from 'ignore'

import type { Config } from '../types/config.js'
import { readFile } from './fsUtils.js'
import { buildIgnoreHelper, buildIncludeHelper } from './ignoreHelper.js'

export type CopyFilter = Readonly<{ hides: (path: string) => boolean }>

type CopyFilterConfig = Pick<
  Config,
  'ignore' | 'ignoreDestructive' | 'include' | 'includeDestructive'
>

type PathTest = (path: string) => boolean

const NAMES_NOTHING: PathTest = _path => false
const LINE_SEPARATOR = '\n'
const PATH_SEPARATOR = '/'
const NON_LITERAL_NAME = /[*?[\]\\]/

const lastSegmentOf = (pattern: string): string =>
  pattern.slice(pattern.lastIndexOf(PATH_SEPARATOR) + 1)

const namesAFile = (pattern: string): boolean =>
  !NON_LITERAL_NAME.test(lastSegmentOf(pattern))

const holdingDirectoryOf = (path: string): string | undefined => {
  const end = path.lastIndexOf(PATH_SEPARATOR) + 1
  return end > 0 ? path.slice(0, end) : undefined
}

// A pattern that matches the holding directory covers the file as part of a
// directory, it does not name the file.
const matchesFileItself = (matcher: Ignore, path: string): boolean => {
  if (!matcher.ignores(path)) return false
  const directory = holdingDirectoryOf(path)
  return directory === undefined || !matcher.ignores(directory)
}

const fileNamers = async (includePath: string): Promise<Ignore[]> => {
  const content = await readFile(includePath)
  return content
    .toString()
    .split(LINE_SEPARATOR)
    .filter(namesAFile)
    .map(pattern => ignore().add(pattern))
}

// Built only when an include file is set: the include helper is a per-process
// singleton, and building it empty would shadow a later run's include file.
const includedBy = async (config: CopyFilterConfig): Promise<PathTest> => {
  if (!config.include) return NAMES_NOTHING
  const [{ globalIgnore }, namers] = await Promise.all([
    buildIncludeHelper(config),
    fileNamers(config.include),
  ])
  return path =>
    globalIgnore.ignores(path) &&
    namers.some(namer => matchesFileItself(namer, path))
}

// Only an include pattern that names a file by its file name overrides the
// ignore file: a directory or wildcard pattern also covers files the ignore
// file hides one by one.
export const buildCopyFilter = async (
  config: CopyFilterConfig
): Promise<CopyFilter> => {
  const [{ globalIgnore }, named] = await Promise.all([
    buildIgnoreHelper(config),
    includedBy(config),
  ])
  return { hides: path => globalIgnore.ignores(path) && !named(path) }
}
