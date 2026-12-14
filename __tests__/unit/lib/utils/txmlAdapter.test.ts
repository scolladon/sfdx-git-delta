'use strict'
import { describe, expect, it, vi } from 'vitest'

import { parseXml } from '../../../../src/utils/txmlAdapter'

vi.mock('txml/txml', () => ({
  parse: vi.fn(() => {
    throw new Error('boom')
  }),
}))

describe('txmlAdapter', () => {
  describe('Given a parser that throws', () => {
    it('When parseXml is called, Then it swallows the error and returns {}', () => {
      // Arrange — `txml.parse` is mocked above to always throw. This is
      // the only way to exercise the catch in parseXml: txml itself is
      // intentionally tolerant and won't throw on malformed strings.

      // Act
      const sut = parseXml('<Root>x</Root>')

      // Assert — error is swallowed and {} is returned per the contract
      expect(sut).toStrictEqual({})
    })
  })
})
