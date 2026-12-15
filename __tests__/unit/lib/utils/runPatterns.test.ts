'use strict'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ADDITION, DELETION } from '../../../../src/constant/gitConstants'
import { readFile } from '../../../../src/utils/fsUtils'
import type { IgnoreHelper } from '../../../../src/utils/ignoreHelper'
import { loadRunPatterns as sut } from '../../../../src/utils/runPatterns'

vi.mock('../../../../src/utils/fsUtils', () => ({ readFile: vi.fn() }))
const mockReadFile = vi.mocked(readFile)

const FILES: Readonly<Record<string, string>> = {
  'ignore.txt': '**/Ignored.cls',
  'ignore-destructive.txt': '**/IgnoredDestructive.cls',
  'include.txt': '**/Included.cls',
  'include-destructive.txt': '**/IncludedDestructive.cls',
}

const matches = (helper: IgnoreHelper, type: string, name: string): boolean =>
  !helper.keep(`${type}\tclasses/${name}.cls`)

describe('loadRunPatterns', () => {
  beforeEach(() => {
    mockReadFile.mockReset()
    mockReadFile.mockImplementation(async path => {
      const content = FILES[path]
      if (content === undefined) throw new Error(`cannot read ${path}`)
      return content
    })
  })

  describe('Given no pattern file', () => {
    it.each([
      { title: 'no path', files: {} },
      {
        title: 'empty paths',
        files: {
          ignore: '',
          ignoreDestructive: '',
          include: '',
          includeDestructive: '',
        },
      },
    ])(
      'When loading from $title, Then nothing is read and nothing matches',
      async ({ files }) => {
        // Act
        const result = await sut(files)

        // Assert
        expect(mockReadFile).not.toHaveBeenCalled()
        expect(matches(result.ignore, ADDITION, 'Ignored')).toBe(false)
        expect(matches(result.ignore, DELETION, 'Ignored')).toBe(false)
        expect(matches(result.include, ADDITION, 'Included')).toBe(false)
        expect(matches(result.include, DELETION, 'Included')).toBe(false)
        expect(result.includeText).toBe('')
      }
    )
  })

  describe('Given an ignore file and no destructive one', () => {
    it.each([
      { title: 'absent', files: { ignore: 'ignore.txt' } },
      {
        title: 'empty',
        files: { ignore: 'ignore.txt', ignoreDestructive: '' },
      },
    ])(
      'When loading with the destructive path $title, Then it is read once and also drives the deletions',
      async ({ files }) => {
        // Act
        const result = await sut(files)

        // Assert
        expect(mockReadFile).toHaveBeenCalledExactlyOnceWith('ignore.txt')
        expect(matches(result.ignore, ADDITION, 'Ignored')).toBe(true)
        expect(matches(result.ignore, DELETION, 'Ignored')).toBe(true)
      }
    )
  })

  describe('Given both ignore files', () => {
    it('When loading, Then each one drives its own side', async () => {
      // Act
      const result = await sut({
        ignore: 'ignore.txt',
        ignoreDestructive: 'ignore-destructive.txt',
      })

      // Assert
      expect(matches(result.ignore, ADDITION, 'Ignored')).toBe(true)
      expect(matches(result.ignore, DELETION, 'Ignored')).toBe(false)
      expect(matches(result.ignore, ADDITION, 'IgnoredDestructive')).toBe(false)
      expect(matches(result.ignore, DELETION, 'IgnoredDestructive')).toBe(true)
    })
  })

  describe('Given an include file and no destructive one', () => {
    it('When loading, Then it does not drive the deletions and its text is kept', async () => {
      // Act
      const result = await sut({ include: 'include.txt' })

      // Assert
      expect(matches(result.include, ADDITION, 'Included')).toBe(true)
      expect(matches(result.include, DELETION, 'Included')).toBe(false)
      expect(result.includeText).toBe('**/Included.cls')
    })
  })

  describe('Given an include destructive file alone', () => {
    it('When loading, Then it drives the deletions only', async () => {
      // Act
      const result = await sut({
        includeDestructive: 'include-destructive.txt',
      })

      // Assert
      expect(matches(result.include, DELETION, 'IncludedDestructive')).toBe(
        true
      )
      expect(matches(result.include, ADDITION, 'IncludedDestructive')).toBe(
        false
      )
      expect(result.includeText).toBe('')
    })
  })

  describe('Given the same file behind several options', () => {
    it('When loading, Then it is read once', async () => {
      // Act
      await sut({
        ignore: 'ignore.txt',
        ignoreDestructive: 'ignore.txt',
        include: 'ignore.txt',
        includeDestructive: 'ignore.txt',
      })

      // Assert
      expect(mockReadFile).toHaveBeenCalledExactlyOnceWith('ignore.txt')
    })
  })

  describe('Given two unreadable files', () => {
    it('When the second one fails faster, Then the error names the first one in option order', async () => {
      // Arrange
      mockReadFile.mockImplementation(async path => {
        if (path === 'slow.txt') await new Promise(setImmediate)
        throw new Error(`cannot read ${path}`)
      })

      // Act
      const result = sut({ ignore: 'slow.txt', include: 'fast.txt' })

      // Assert
      await expect(result).rejects.toThrow('cannot read slow.txt')
    })
  })
})
