import ignore, { type Ignore } from 'ignore'

import type { RunPatterns } from './runPatterns.js'

export type CopyFilter = Readonly<{ hides: (path: string) => boolean }>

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

const fileNamers = (includeText: string): readonly Ignore[] =>
  includeText
    .split(LINE_SEPARATOR)
    .filter(namesAFile)
    .map(pattern => ignore().add(pattern))

// Only an include pattern that names a file by its file name overrides the
// ignore file: a directory or wildcard pattern also covers files the ignore
// file hides one by one.
export const buildCopyFilter = (patterns: RunPatterns): CopyFilter => {
  const namers = fileNamers(patterns.includeText)
  const isNamed = (path: string): boolean =>
    patterns.include.globalIgnore.ignores(path) &&
    namers.some(namer => matchesFileItself(namer, path))
  return {
    hides: path => patterns.ignore.globalIgnore.ignores(path) && !isNamed(path),
  }
}
