'use strict'
import ignore from 'ignore'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { buildCopyFilter } from '../../../../src/utils/copyFilter'
import {
  buildIgnoreHelper,
  buildIncludeHelper,
  type IgnoreHelper,
} from '../../../../src/utils/ignoreHelper'

vi.mock('../../../../src/utils/ignoreHelper', () => ({
  buildIgnoreHelper: vi.fn(),
  buildIncludeHelper: vi.fn(),
}))

const mockBuildIgnoreHelper = vi.mocked(buildIgnoreHelper)
const mockBuildIncludeHelper = vi.mocked(buildIncludeHelper)

const helperOf = (patterns: string[], destructivePatterns: string[] = []) =>
  ({
    globalIgnore: ignore().add(patterns),
    destructiveIgnore: ignore().add(destructivePatterns),
  }) as unknown as IgnoreHelper

const IGNORED_DIR = 'force-app/main/'
const IGNORED_PATH = 'force-app/main/default/classes/Foo.cls'
const OTHER_PATH = 'force-app/other/classes/Bar.cls'

describe('Given a copy filter', () => {
  beforeEach(() => {
    mockBuildIgnoreHelper.mockReset()
    mockBuildIncludeHelper.mockReset()
    mockBuildIgnoreHelper.mockResolvedValue(helperOf([IGNORED_DIR]))
    mockBuildIncludeHelper.mockResolvedValue(helperOf([]))
  })

  describe('Given a path the ignore file covers and no include file', () => {
    it('When the filter is asked, Then it hides the path', async () => {
      // Arrange
      const sut = await buildCopyFilter({ ignore: 'ignore-file' })

      // Act
      const result = sut.hides(IGNORED_PATH)

      // Assert
      expect(result).toBe(true)
    })
  })

  describe('Given a path the ignore file covers and the include file names', () => {
    it('When the filter is asked, Then it does not hide the path', async () => {
      // Arrange
      mockBuildIncludeHelper.mockResolvedValue(helperOf(['**/Foo.cls']))
      const sut = await buildCopyFilter({
        ignore: 'ignore-file',
        include: 'include-file',
      })

      // Act
      const result = sut.hides(IGNORED_PATH)

      // Assert
      expect(result).toBe(false)
    })
  })

  describe('Given a path the ignore file does not cover', () => {
    it('When the filter is asked, Then it does not hide the path', async () => {
      // Arrange
      const sut = await buildCopyFilter({ ignore: 'ignore-file' })

      // Act
      const result = sut.hides(OTHER_PATH)

      // Assert
      expect(result).toBe(false)
    })
  })

  describe('Given a path under the ignore file that only the include-destructive file names', () => {
    it('When the filter is asked, Then it hides the path', async () => {
      // Arrange
      mockBuildIncludeHelper.mockResolvedValue(helperOf([], ['**/Foo.cls']))
      const sut = await buildCopyFilter({
        ignore: 'ignore-file',
        include: 'include-file',
        includeDestructive: 'include-destructive-file',
      })

      // Act
      const result = sut.hides(IGNORED_PATH)

      // Assert
      expect(result).toBe(true)
    })
  })

  describe('Given no include file', () => {
    it('When the filter is built, Then the include helper is not built', async () => {
      // Arrange
      const config = { ignore: 'ignore-file' }

      // Act
      await buildCopyFilter(config)

      // Assert
      expect(mockBuildIncludeHelper).not.toHaveBeenCalled()
    })
  })

  describe('Given an include file', () => {
    it('When the filter is built, Then the include helper receives the include and include-destructive files', async () => {
      // Arrange
      const config = {
        ignore: 'ignore-file',
        include: 'include-file',
        includeDestructive: 'include-destructive-file',
      }

      // Act
      await buildCopyFilter(config)

      // Assert
      expect(mockBuildIncludeHelper).toHaveBeenCalledWith(config)
    })
  })
})
