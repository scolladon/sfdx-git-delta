'use strict'
import { describe, expect, it } from 'vitest'

import {
  ADDITION,
  DELETION,
  MODIFICATION,
} from '../../../../src/constant/gitConstants'
import { IgnoreHelper } from '../../../../src/utils/ignoreHelper'

const RECORD_TYPE = 'path/to/objects/Account/recordTypes/IT.recordType-meta.xml'

const lineOf = (type: string, path: string): string => `${type}\t${path}`

type Row = Readonly<{ type: string; path: string; kept: boolean }>

const row = (type: string, path: string, kept: boolean): Row => ({
  type,
  path,
  kept,
})

describe('Given an ignore helper', () => {
  describe.each([
    {
      title: 'no pattern',
      globalPatterns: '',
      destructivePatterns: '',
      rows: [
        row(ADDITION, 'path/to/file.ext', true),
        row(MODIFICATION, 'path/to/file.ext', true),
        row(DELETION, 'path/to/file.ext', true),
        row(DELETION, RECORD_TYPE, true),
        row('!', 'path/to/file.ext', true),
      ],
    },
    {
      title: 'global patterns only',
      globalPatterns: '*ignoreFile*',
      destructivePatterns: '',
      rows: [
        row(ADDITION, 'path/to/ignoreFile.ext', false),
        row(MODIFICATION, 'path/to/ignoreFile.ext', false),
        row(ADDITION, 'path/to/file.ext', true),
        row(MODIFICATION, 'path/to/file.ext', true),
        row(DELETION, 'path/to/ignoreFile.ext', true),
        row('!', 'path/to/ignoreFile.ext', true),
      ],
    },
    {
      title: 'destructive patterns only',
      globalPatterns: '',
      destructivePatterns: '*ignoreFile*',
      rows: [
        row(DELETION, 'path/to/ignoreFile.ext', false),
        row(DELETION, 'path/to/anotherignoreFile.ext', false),
        row(DELETION, 'path/to/anotherFile.ext', true),
        row(DELETION, RECORD_TYPE, true),
        row(ADDITION, 'path/to/ignoreFile.ext', true),
        row(MODIFICATION, 'path/to/ignoreFile.ext', true),
        row('!', 'path/to/ignoreFile.ext', true),
      ],
    },
  ])('Given $title', ({ globalPatterns, destructivePatterns, rows }) => {
    it.each(rows)(
      'When asked for a $type line on $path, Then it answers $kept',
      ({ type, path, kept }) => {
        // Arrange
        const sut = IgnoreHelper.of(globalPatterns, destructivePatterns)

        // Act
        const result = sut.keep(lineOf(type, path))

        // Assert
        expect(result).toBe(kept)
      }
    )
  })

  describe('Given a path each side covers', () => {
    it.each([
      { path: 'classes/Global.cls', covered: true },
      { path: 'classes/Destructive.cls', covered: false },
      { path: 'classes/Other.cls', covered: false },
    ])(
      'When asked whether it covers $path, Then only the global patterns answer: $covered',
      ({ path, covered }) => {
        // Arrange
        const sut = IgnoreHelper.of('*Global*', '*Destructive*')

        // Act
        const result = sut.covers(path)

        // Assert
        expect(result).toBe(covered)
      }
    )
  })

  describe('Given several patterns, a comment and a blank line', () => {
    it.each([
      { name: 'One', kept: false },
      { name: 'Two', kept: false },
      { name: 'Three', kept: true },
    ])('When asked for $name, Then it answers $kept', ({ name, kept }) => {
      // Arrange
      const sut = IgnoreHelper.of('*One*\n# *Three*\n\n*Two*\n', '')

      // Act
      const result = sut.keep(lineOf(ADDITION, `classes/${name}.cls`))

      // Assert
      expect(result).toBe(kept)
    })
  })
})
