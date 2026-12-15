'use strict'
import { describe, expect, it } from 'vitest'

import { buildCopyFilter } from '../../../../src/utils/copyFilter'
import { IgnoreHelper } from '../../../../src/utils/ignoreHelper'
import type { RunPatterns } from '../../../../src/utils/runPatterns'

type PatternLines = Readonly<{
  ignore?: readonly string[]
  include?: readonly string[]
  includeDestructive?: readonly string[]
}>

const patternsOf = (
  { ignore = [], include = [], includeDestructive = [] }: PatternLines,
  eol = '\n'
): RunPatterns => {
  const includeText = include.join(eol)
  return {
    ignore: IgnoreHelper.of(ignore.join(eol), ''),
    include: IgnoreHelper.of(includeText, includeDestructive.join(eol)),
    includeText,
  }
}

const IGNORED_DIR = 'force-app/main/'
const IGNORED_PATH = 'force-app/main/default/classes/Foo.cls'
const OTHER_PATH = 'force-app/other/classes/Bar.cls'
const LWC_ROOT = 'force-app/main/default/lwc/'
const ENV_PATH = `${LWC_ROOT}foo/.env`

describe('Given a copy filter', () => {
  describe('Given a path the ignore file covers and no include file', () => {
    it('When the filter is asked, Then it hides the path', () => {
      // Arrange
      const sut = buildCopyFilter(patternsOf({ ignore: [IGNORED_DIR] }))

      // Act
      const result = sut.hides(IGNORED_PATH)

      // Assert
      expect(result).toBe(true)
    })
  })

  describe('Given a path the ignore file covers and the include file names', () => {
    it('When the filter is asked, Then it does not hide the path', () => {
      // Arrange
      const sut = buildCopyFilter(
        patternsOf({ ignore: [IGNORED_DIR], include: ['**/Foo.cls'] })
      )

      // Act
      const result = sut.hides(IGNORED_PATH)

      // Assert
      expect(result).toBe(false)
    })
  })

  describe('Given a path the ignore file does not cover', () => {
    it('When the filter is asked, Then it does not hide the path', () => {
      // Arrange
      const sut = buildCopyFilter(patternsOf({ ignore: [IGNORED_DIR] }))

      // Act
      const result = sut.hides(OTHER_PATH)

      // Assert
      expect(result).toBe(false)
    })
  })

  describe('Given a path under the ignore file that only the include-destructive file names', () => {
    it('When the filter is asked, Then it hides the path', () => {
      // Arrange
      const sut = buildCopyFilter(
        patternsOf({
          ignore: [IGNORED_DIR],
          includeDestructive: ['**/Foo.cls'],
        })
      )

      // Act
      const result = sut.hides(IGNORED_PATH)

      // Assert
      expect(result).toBe(true)
    })
  })

  describe.each([
    {
      title: 'a class file the include file names under an ignored directory',
      ignore: ['force-app/main/'],
      include: ['**/Foo.cls'],
      path: IGNORED_PATH,
      hidden: false,
    },
    {
      title:
        'the meta file of a class the include file names by its class file',
      ignore: ['force-app/main/'],
      include: ['**/Foo.cls'],
      path: `${IGNORED_PATH}-meta.xml`,
      hidden: true,
    },
    {
      title: 'an ignored file under a directory the include file names',
      ignore: ['**/.env'],
      include: [LWC_ROOT],
      path: ENV_PATH,
      hidden: true,
    },
    {
      title: 'an ignored file under a directory the include file names by `**`',
      ignore: ['**/.env'],
      include: [`${LWC_ROOT}foo/**`],
      path: ENV_PATH,
      hidden: true,
    },
    {
      title: 'an ignored file under a directory the include file names by `*`',
      ignore: ['**/.env'],
      include: [`${LWC_ROOT}foo/*`],
      path: ENV_PATH,
      hidden: true,
    },
    {
      title: 'an ignored file the include file matches with two wildcards',
      ignore: ['**/.env'],
      include: [`${LWC_ROOT}*/*`],
      path: ENV_PATH,
      hidden: true,
    },
    {
      title: 'an ignored file the include file matches with a dot wildcard',
      ignore: ['**/.env'],
      include: [`${LWC_ROOT}foo/.*`],
      path: ENV_PATH,
      hidden: true,
    },
    {
      title: 'an ignored file the include file matches with a character class',
      ignore: ['**/.env'],
      include: [`${LWC_ROOT}foo/[.]env`],
      path: ENV_PATH,
      hidden: true,
    },
    {
      title: 'an ignored file the include file matches with an escaped name',
      ignore: ['**/.env'],
      include: [`${LWC_ROOT}foo/\\.env`],
      path: ENV_PATH,
      hidden: true,
    },
    {
      title: 'an ignored file the include file matches with a question mark',
      ignore: ['**/.env'],
      include: [`${LWC_ROOT}foo/?env`],
      path: ENV_PATH,
      hidden: true,
    },
    {
      title: 'a file an ignored directory and an ignored name both cover',
      ignore: ['**/.env', LWC_ROOT],
      include: [`${LWC_ROOT}foo/`],
      path: ENV_PATH,
      hidden: true,
    },
    {
      title: 'a file under an ignored directory the include file names as one',
      ignore: ['force-app/main/'],
      include: [LWC_ROOT],
      path: `${LWC_ROOT}foo/foo.js`,
      hidden: true,
    },
    {
      title: 'an ignored file the include file names by its name',
      ignore: ['**/.env'],
      include: ['**/.env'],
      path: ENV_PATH,
      hidden: false,
    },
    {
      title: 'a file under a directory named without a trailing slash',
      ignore: ['force-app/main/'],
      include: [`${LWC_ROOT}foo`],
      path: `${LWC_ROOT}foo/foo.js`,
      hidden: true,
    },
    {
      title: 'a file another pattern names while a directory pattern covers it',
      ignore: ['force-app/main/'],
      include: ['**/Bar.cls', 'force-app/main/default/classes/'],
      path: IGNORED_PATH,
      hidden: true,
    },
    {
      title: 'a file named by a pattern a later negation cancels',
      ignore: ['force-app/main/'],
      include: ['**/Foo.cls', '!**/Foo.cls'],
      path: IGNORED_PATH,
      hidden: true,
    },
    {
      title: 'a file at the repository root the include file names',
      ignore: ['.env'],
      include: ['.env'],
      path: '.env',
      hidden: false,
    },
    {
      title: 'a file named after a comment line and a blank line',
      ignore: ['**/.env'],
      include: ['# a comment', '', '**/.env'],
      path: ENV_PATH,
      hidden: false,
    },
    {
      title: 'a file named by a pattern followed by trailing blanks',
      ignore: ['**/.env'],
      include: ['**/.env  '],
      path: ENV_PATH,
      hidden: false,
    },
  ])('Given $title', ({ ignore, include, path, hidden }) => {
    it(`When the filter is asked, Then it ${hidden ? 'hides' : 'copies'} the path`, () => {
      // Arrange
      const sut = buildCopyFilter(patternsOf({ ignore, include }))

      // Act
      const result = sut.hides(path)

      // Assert
      expect(result).toBe(hidden)
    })
  })

  describe('Given an include file written with Windows line endings', () => {
    it('When the filter is asked for the file it names, Then it does not hide the path', () => {
      // Arrange
      const sut = buildCopyFilter(
        patternsOf(
          { ignore: ['**/.env'], include: ['**/.env', `${LWC_ROOT}foo/*`] },
          '\r\n'
        )
      )

      // Act
      const result = sut.hides(ENV_PATH)

      // Assert
      expect(result).toBe(false)
    })
  })
})
