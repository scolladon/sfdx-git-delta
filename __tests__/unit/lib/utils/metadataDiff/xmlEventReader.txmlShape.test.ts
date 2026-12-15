'use strict'
import { parse } from 'txml/txml'
import { describe, expect, it, vi } from 'vitest'

import { parseFromSideSwallowing } from '../../../../../src/utils/metadataDiff/xmlEventReader'

vi.mock('txml/txml', () => ({ parse: vi.fn() }))
vi.mock('../../../../../src/utils/LoggingService')

describe('xmlEventReader', () => {
  describe('parseDeclaration defensive guard', () => {
    it('Given a declaration string that produces no decl node, When parsePrologue runs, Then xmlHeader contains an empty header object', async () => {
      // Arrange — the XML_DECL_RE matches `<?xml ... ?>` shape but if the
      // captured slice produces no decl node (defensive guard), the
      // fallback returns an empty header object. txml does emit a `?xml`
      // node for a well-formed declaration, so the defensive arm is reached
      // by mocking txml.
      // First call (parseDeclaration) returns an empty tree → declNode
      // is undefined → !declNode branch fires.
      vi.mocked(parse).mockReturnValue([])
      const onElement = vi.fn()

      // Act — `<?xml ... ?>` triggers the regex match; the mocked txml
      // returns no decl node so the fallback fires.
      const sut = await parseFromSideSwallowing(
        '<?xml version="1.0"?><Root/>',
        onElement
      )

      // Assert — parseRootAttributes tolerates the empty synthetic tree, so
      // the capture survives and carries the `!declNode` fallback header.
      expect(sut?.xmlHeader).toEqual({ '?xml': {} })
    })

    it('Given txml output with text and other tags around the nodes, When parsePrologue runs, Then the declaration and the root are picked by what they are', async () => {
      // Arrange — a real declaration or root tag parses to a single node;
      // the mocked trees put a text and a foreign tag ahead of it. The
      // reader must pick each node by what it is, not by its position, so
      // a parser release that emits one more node kind cannot shift them.
      const foreignNode = {
        tagName: 'other',
        attributes: { x: '1' },
        children: [],
      }
      const declarationTree = [
        'noise',
        foreignNode,
        { tagName: '?xml', attributes: { version: '1.0' }, children: [] },
      ]
      const rootTree = [
        'noise',
        { tagName: 'Root', attributes: { a: '1' }, children: [] },
      ]
      vi.mocked(parse).mockImplementation((xml: string) =>
        xml.startsWith('<?xml') ? declarationTree : rootTree
      )

      // Act
      const sut = await parseFromSideSwallowing(
        '<?xml version="1.0"?><Root a="1"/>',
        vi.fn()
      )

      // Assert
      expect(sut?.xmlHeader).toEqual({ '?xml': { '@_version': '1.0' } })
      expect(sut?.rootAttributes).toEqual({ '@_a': '1' })
    })
  })
})
