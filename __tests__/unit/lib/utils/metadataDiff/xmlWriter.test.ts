'use strict'
import { once } from 'node:events'
import { PassThrough } from 'node:stream'

import { describe, expect, it, vi } from 'vitest'

import type { RootCapture } from '../../../../../src/utils/metadataDiff/xmlEventReader'
import { writeXmlDocument } from '../../../../../src/utils/metadataDiff/xmlWriter'

const collect = async (
  produce: (out: PassThrough) => Promise<void>
): Promise<string> => {
  const stream = new PassThrough()
  const chunks: Buffer[] = []
  stream.on('data', chunk => chunks.push(Buffer.from(chunk)))
  await produce(stream)
  stream.end()
  return Buffer.concat(chunks).toString('utf8')
}

const xmlHeader = {
  '?xml': { '@_version': '1.0', '@_encoding': 'UTF-8' },
}

const profileCapture: RootCapture = {
  xmlHeader,
  rootKey: 'Profile',
  rootAttributes: { '@_xmlns': 'http://soap.sforce.com/2006/04/metadata' },
}

// Large enough to cross the 8 KB flush threshold.
const largeLabels = (): [string, unknown][] =>
  Array.from({ length: 200 }, (_, i): [string, unknown] => [
    'labels',
    {
      fullName: `Label_${i}`,
      language: 'en_US',
      protected: 'false',
      shortDescription: 'A short description that exists',
      value: `A label value with words ${i}`,
    },
  ])

describe('writeXmlDocument', () => {
  it('Given an empty root child list, When the writer runs, Then root renders as single-line <Root></Root>', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [])
    })

    // Assert
    expect(out).toBe(
      `<?xml version="1.0" encoding="UTF-8"?>\n<Profile xmlns="http://soap.sforce.com/2006/04/metadata"></Profile>\n`
    )
  })

  it('Given a single keyed element, When the writer runs, Then leaf children render as inline <tag>value</tag> lines', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        [
          'fieldPermissions',
          {
            field: 'Account.Name',
            editable: 'true',
            readable: 'true',
          },
        ],
      ])
    })

    // Assert
    expect(out).toBe(
      `<?xml version="1.0" encoding="UTF-8"?>\n<Profile xmlns="http://soap.sforce.com/2006/04/metadata">\n    <fieldPermissions>\n        <field>Account.Name</field>\n        <editable>true</editable>\n        <readable>true</readable>\n    </fieldPermissions>\n</Profile>\n`
    )
  })

  it('Given the escape option, When a leaf value has XML-significant characters, Then the text is escaped', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(
        stream,
        profileCapture,
        [['members', 'R&D <Lab>']],
        { escape: true }
      )
    })

    // Assert
    expect(out).toContain('<members>R&amp;D &lt;Lab&gt;</members>')
  })

  it('Given no escape option, When a leaf value has XML-significant characters, Then the text is emitted verbatim', async () => {
    // Arrange & Act — round-trip callers rely on this passthrough default to
    // stay byte-identical; already-escaped content must NOT be re-escaped.
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        ['description', 'a &amp; b'],
      ])
    })

    // Assert
    expect(out).toContain('<description>a &amp; b</description>')
  })

  it('Given an array of elements under one key, When the writer runs, Then elements render in insertion order', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        [
          'fieldPermissions',
          [
            { field: 'A', editable: 'true', readable: 'true' },
            { field: 'B', editable: 'false', readable: 'true' },
          ],
        ],
      ])
    })

    // Assert
    const firstIdx = out.indexOf('<field>A</field>')
    const secondIdx = out.indexOf('<field>B</field>')
    expect(firstIdx).toBeGreaterThan(0)
    expect(secondIdx).toBeGreaterThan(firstIdx)
  })

  it('Given a comment child, When the writer runs, Then it renders as <!--value--> at the child indent', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        ['#comment', ' a comment '],
      ])
    })

    // Assert
    expect(out).toContain(`    <!-- a comment -->\n`)
  })

  it('Given an element with an attribute, When the writer runs, Then the attribute is emitted with double-quoted value on the open tag', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        [
          'recordTypes',
          {
            '@_category': 'Master',
            fullName: 'Default',
          },
        ],
      ])
    })

    // Assert
    expect(out).toContain(`<recordTypes category="Master">`)
    expect(out).toContain(`<fullName>Default</fullName>`)
  })

  it('Given an empty child element, When the writer runs, Then it renders as <name></name> rather than self-closed', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [['emptyTag', {}]])
    })

    // Assert
    expect(out).toContain(`    <emptyTag></emptyTag>\n`)
  })

  it('Given raw entity text in a value, When the writer runs, Then entities are preserved unchanged', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        ['description', 'a &amp; b &lt; c'],
      ])
    })

    // Assert
    expect(out).toContain(`<description>a &amp; b &lt; c</description>`)
  })

  it('Given options.trailingNewline is false, When the writer runs, Then no trailing newline follows the close tag', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [], {
        trailingNewline: false,
      })
    })

    // Assert
    expect(out.endsWith(`</Profile>`)).toBe(true)
    expect(out.endsWith(`</Profile>\n`)).toBe(false)
  })

  it('Given deeply nested content, When the writer runs, Then depth-based indentation is correct at each level', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        [
          'recordTypes',
          {
            fullName: 'Default',
            values: {
              name: 'Master',
              fields: { label: 'Title' },
            },
          },
        ],
      ])
    })

    // Assert
    expect(out).toContain(`    <recordTypes>`)
    expect(out).toContain(`        <fullName>Default</fullName>`)
    expect(out).toContain(`        <values>`)
    expect(out).toContain(`            <name>Master</name>`)
    expect(out).toContain(`            <fields>`)
    expect(out).toContain(`                <label>Title</label>`)
  })

  it('Given a synthetic 1,000-level-deep input, When the writer runs, Then it does not throw RangeError', async () => {
    // Arrange - build a deeply nested object without recursion
    let deep: unknown = 'leaf'
    for (let i = 0; i < 1_000; i++) {
      deep = { child: deep }
    }
    const stream = new PassThrough()
    stream.on('data', () => undefined) // drain
    let error: unknown
    try {
      // Act
      await writeXmlDocument(
        stream,
        {
          xmlHeader: undefined,
          rootKey: 'Root',
          rootAttributes: {},
        },
        [['child', deep]],
        { trailingNewline: false }
      )
    } catch (err) {
      error = err
    }
    stream.end()

    // Assert
    expect(error).toBeUndefined()
  })

  it('Given a capture without xmlHeader, When the writer runs, Then no declaration is emitted', async () => {
    // Arrange
    const capture: RootCapture = {
      xmlHeader: undefined,
      rootKey: 'Root',
      rootAttributes: {},
    }

    // Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, capture, [])
    })

    // Assert
    expect(out.startsWith('<Root>')).toBe(true)
  })

  it('Given an array-of-comments child, When the writer runs, Then each comment is emitted in order', async () => {
    // Arrange & Act
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        ['#comment', [' first ', ' second ']],
      ])
    })

    // Assert
    const firstIdx = out.indexOf(`<!-- first -->`)
    const secondIdx = out.indexOf(`<!-- second -->`)
    expect(firstIdx).toBeGreaterThan(0)
    expect(secondIdx).toBeGreaterThan(firstIdx)
  })

  it('Given a null primitive child value, When the writer runs, Then an empty leaf is emitted', async () => {
    // Kills L128 ConditionalExpression/LogicalOperator: value===undefined||value===null → ''
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [['nullField', null]])
    })
    expect(out).toContain(`<nullField></nullField>`)
  })

  it('Given an undefined primitive child value, When the writer runs, Then an empty leaf is emitted', async () => {
    // Kills L128 LogicalOperator: value===undefined&&value===null would be false for undefined
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        ['undefinedField', undefined],
      ])
    })
    expect(out).toContain(`<undefinedField></undefinedField>`)
  })

  it('Given a numeric primitive child value, When the writer runs, Then it is stringified in the leaf', async () => {
    // Kills L128 ConditionalExpression: String(value) branch must be taken for non-null/undef
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [['count', 42]])
    })
    expect(out).toContain(`<count>42</count>`)
  })

  it('Given renderAttrs is given an attribute key, When the writer runs, Then the prefix is stripped from the attribute name', async () => {
    // Kills L93 isPrimitive null/undefined check: attribute extraction branch in renderAttrs
    const out = await collect(async stream => {
      await writeXmlDocument(
        stream,
        {
          xmlHeader: undefined,
          rootKey: 'Root',
          rootAttributes: { '@_myAttr': 'val' },
        },
        []
      )
    })
    expect(out).toContain(`myAttr="val"`)
    expect(out).not.toContain('@_')
  })

  it('Given close frame with trailingNewline false, When the writer runs, Then no newline after closing tag', async () => {
    // Kills L183 ConditionalExpression: trailingNewline on CloseFrame — triggered by
    // options.trailingNewline=false propagating into close frame
    const out = await collect(async stream => {
      await writeXmlDocument(
        stream,
        { xmlHeader: undefined, rootKey: 'Root', rootAttributes: {} },
        [['child', { field: 'v' }]],
        { trailingNewline: false }
      )
    })
    // The close tag of Root must not end with \n
    expect(out.endsWith(`</Root>`)).toBe(true)
  })

  it('Given empty frame with trailingNewline false (root is empty), When the writer runs, Then no newline after root tag', async () => {
    // Kills L248 StringLiteral "": trailingNewline conditional on EmptyFrame
    const out = await collect(async stream => {
      await writeXmlDocument(
        stream,
        { xmlHeader: undefined, rootKey: 'Root', rootAttributes: {} },
        [],
        { trailingNewline: false }
      )
    })
    expect(out.endsWith(`</Root>`)).toBe(true)
    expect(out.endsWith(`</Root>\n`)).toBe(false)
  })

  it('Given an ArithmeticOperator mutant on pushChildren depth, When a child element is rendered, Then its indent is depth+1 not depth', async () => {
    // Kills L141 ArithmeticOperator: value.length + 1 → value.length - 1 would collapse indent
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        ['parent', { child: 'value' }],
      ])
    })
    // parent at depth 1 → 4 spaces; child at depth 2 → 8 spaces
    expect(out).toContain(`    <parent>`)
    expect(out).toContain(`        <child>value</child>`)
  })

  it('Given close frame trailingNewline true (default), When the writer runs, Then closing tag ends with newline', async () => {
    // Kills L183 ConditionalExpression false: trailingNewline conditional on CloseFrame.
    // Default trailingNewline=true → closing tag must end with \n.
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        ['fieldPermissions', { field: 'A' }],
      ])
    })
    // The </fieldPermissions> close tag must be followed by a newline
    expect(out).toMatch(/<\/fieldPermissions>\n/)
  })

  it('Given close frame with trailingNewline explicitly false on inner close, When the writer runs with no-newline option, Then root closing tag has no newline', async () => {
    // Kills L183 ConditionalExpression: trailingNewline false → no \n after </Root>
    const out = await collect(async stream => {
      await writeXmlDocument(
        stream,
        { xmlHeader: undefined, rootKey: 'Root', rootAttributes: {} },
        [['item', { leaf: 'v' }]],
        { trailingNewline: false }
      )
    })
    // Root close must NOT end with newline
    expect(out.endsWith('</Root>')).toBe(true)
    expect(out.endsWith('</Root>\n')).toBe(false)
    // But inner close (</item>) DOES get a trailing newline (its own frame has trailingNewline=true)
    expect(out).toMatch(/<\/item>\n/)
  })

  it('Given empty root frame with trailingNewline true (default), When the writer runs, Then empty root tag ends with newline', async () => {
    // Kills L248 StringLiteral "": the empty frame trailing-newline conditional must emit \n
    // when trailingNewline is true (default).
    const out = await collect(async stream => {
      await writeXmlDocument(
        stream,
        { xmlHeader: undefined, rootKey: 'Root', rootAttributes: {} },
        []
      )
    })
    expect(out.endsWith('<Root></Root>\n')).toBe(true)
  })

  it('Given open frame emitted, When the writer runs, Then opening tag ends with newline before children', async () => {
    // Kills L93 ConditionalExpression false in emitFrame (open branch): the open tag must
    // be followed by NEWLINE for proper formatting.
    const out = await collect(async stream => {
      await writeXmlDocument(stream, profileCapture, [
        ['parent', { childA: 'x', childB: 'y' }],
      ])
    })
    // Opening tag of parent must be followed immediately by \n
    expect(out).toMatch(/<parent>\n/)
    // Both children on their own indented lines
    expect(out).toContain(`        <childA>x</childA>`)
    expect(out).toContain(`        <childB>y</childB>`)
  })

  it('Given a payload whose only push exceeds FLUSH_THRESHOLD, When the writer finalises, Then the trailing flush sees an empty buffer (xmlWriter L195 sub 0)', async () => {
    // Arrange — a single attribute > 8 KB. The empty-root frame produces
    // one push of `<Root attr="…"></Root>\n` whose length exceeds the
    // threshold, so push() flushes inline. After that the loop exits and
    // writeXmlDocument's final buf.flush() sees buffer.length === 0,
    // exercising the early-return arm.
    const longAttr = 'a'.repeat(9000)
    const out = await collect(async stream => {
      await writeXmlDocument(
        stream,
        {
          rootKey: 'Root',
          rootAttributes: { '@_attr': longAttr },
          xmlHeader: undefined,
        },
        []
      )
    })

    // Assert — content survives the inline flush + empty trailing flush
    expect(out).toContain('<Root attr=')
    expect(out).toContain('</Root>')
  })

  it('Given an xmlHeader without the `?xml` key, When the writer runs, Then writeXmlDeclaration short-circuits (xmlWriter L209 sub 0)', async () => {
    // Arrange — an xmlHeader object that is truthy but missing the '?xml'
    // entry exercises the `if (!decl) return` arm. The writer must skip
    // declaration emission and proceed straight to the root.
    const out = await collect(async stream => {
      await writeXmlDocument(
        stream,
        {
          xmlHeader: {} as Record<string, never>,
          rootKey: 'Root',
          rootAttributes: {},
        },
        []
      )
    })

    // Assert — no `<?xml ... ?>` line was emitted
    expect(out.startsWith('<?xml')).toBe(false)
    expect(out).toContain('<Root></Root>')
  })

  it('Given a Writable that signals backpressure, When ChunkBuffer flushes, Then the writer awaits drain (xmlWriter L210)', async () => {
    // Arrange — a PassThrough with a tiny highWaterMark plus a paused
    // reader forces `out.write(...)` to return false on the first flush.
    // We resume the reader after a tick so the producer awaits `drain`
    // and exercises the once(out, 'drain') branch in ChunkBuffer.flush.
    const stream = new PassThrough({ highWaterMark: 16 })
    stream.pause()
    const sinkChunks: Buffer[] = []
    stream.on('data', chunk => sinkChunks.push(Buffer.from(chunk)))
    const labels = largeLabels()
    const writePromise = writeXmlDocument(stream, profileCapture, labels)
    // Yield once so the writer enters drain-await, then flip the stream
    // back to flowing mode to release backpressure.
    setImmediate(() => stream.resume())
    await writePromise
    stream.end()
    const out = Buffer.concat(sinkChunks).toString('utf8')
    expect(out).toContain('<Profile')
    expect(out.match(/<labels>/g)?.length).toBe(200)
  })
})

describe('Given a drain wait on the output stream', () => {
  const slowStream = (): PassThrough => new PassThrough({ highWaterMark: 16 })

  it('When the stream was already destroyed with an error, Then writeXmlDocument rejects with that error', async () => {
    // Arrange
    const stream = new PassThrough()
    const error = new Error('EISDIR')
    const errored = once(stream, 'error')
    stream.destroy(error)
    await errored

    // Act
    const result = writeXmlDocument(stream, profileCapture, [])

    // Assert
    await expect(result).rejects.toBe(error)
  })

  it('When the stream is destroyed without an error during the drain wait, Then writeXmlDocument rejects with closed before drain', async () => {
    // Arrange
    const stream = slowStream()
    const result = writeXmlDocument(stream, profileCapture, largeLabels())

    // Act
    setImmediate(() => stream.destroy())

    // Assert
    await expect(result).rejects.toThrow('output stream closed before drain')
  })

  it('When the stream is destroyed with an error during the drain wait, Then writeXmlDocument rejects with that error', async () => {
    // Arrange
    const stream = slowStream()
    stream.on('error', () => undefined)
    const error = new Error('EIO')
    const result = writeXmlDocument(stream, profileCapture, largeLabels())

    // Act
    setImmediate(() => stream.destroy(error))

    // Assert
    await expect(result).rejects.toBe(error)
  })

  it('When the stream errors during the drain wait and nothing else listens for errors, Then writeXmlDocument rejects with that error', async () => {
    // Arrange
    const stream = slowStream()
    const error = new Error('EIO')
    const result = writeXmlDocument(stream, profileCapture, largeLabels())

    // Act
    setImmediate(() => stream.destroy(error))

    // Assert
    await expect(result).rejects.toBe(error)
  })

  it('When the stream is destroyed during the drain wait, Then no drain listener is left on the stream', async () => {
    // Arrange
    const stream = slowStream()
    stream.on('error', () => undefined)
    const drainBefore = stream.listenerCount('drain')
    const result = writeXmlDocument(stream, profileCapture, largeLabels())

    // Act
    setImmediate(() => stream.destroy(new Error('EIO')))
    await result.catch(() => undefined)

    // Assert
    expect(stream.listenerCount('drain')).toBe(drainBefore)
  })

  it('When drain arrives, Then no drain, error or close listener is left on the stream', async () => {
    // Arrange
    const stream = slowStream()
    stream.pause()
    stream.on('data', () => undefined)
    const drainBefore = stream.listenerCount('drain')
    const errorBefore = stream.listenerCount('error')
    const closeBefore = stream.listenerCount('close')
    const result = writeXmlDocument(stream, profileCapture, largeLabels())

    // Act
    setImmediate(() => stream.resume())
    await result

    // Assert
    expect(stream.listenerCount('drain')).toBe(drainBefore)
    expect(stream.listenerCount('error')).toBe(errorBefore)
    expect(stream.listenerCount('close')).toBe(closeBefore)
  })
})

describe('Given a recording output stream', () => {
  const FLUSH_THRESHOLD = 8 * 1024
  const bareCapture: RootCapture = {
    rootKey: 'R',
    rootAttributes: {},
    xmlHeader: undefined,
  }

  const record = async (
    produce: (out: PassThrough) => Promise<void>
  ): Promise<string[]> => {
    const stream = new PassThrough()
    stream.resume()
    const write = vi.spyOn(stream, 'write')
    await produce(stream)
    stream.end()
    return write.mock.calls.map(([chunk]) => String(chunk))
  }

  it('When a comment key holds an array, Then exactly the listed comments are emitted in order', async () => {
    // Arrange
    const sut = writeXmlDocument

    // Act
    const out = await collect(async stream => {
      await sut(stream, bareCapture, [['#comment', [' first ', ' second ']]])
    })

    // Assert
    expect(out).toBe(`<R>\n    <!-- first -->\n    <!-- second -->\n</R>\n`)
  })

  it('When a key holds an array of elements, Then exactly one element per member is emitted in order', async () => {
    // Arrange
    const sut = writeXmlDocument

    // Act
    const out = await collect(async stream => {
      await sut(stream, bareCapture, [['a', [{ x: '1' }, { x: '2' }]]])
    })

    // Assert
    expect(out).toBe(
      `<R>\n    <a>\n        <x>1</x>\n    </a>\n    <a>\n        <x>2</x>\n    </a>\n</R>\n`
    )
  })

  it('When a key holds an array of primitives, Then exactly one leaf per member is emitted in order', async () => {
    // Arrange
    const sut = writeXmlDocument

    // Act
    const out = await collect(async stream => {
      await sut(stream, bareCapture, [['a', ['1', '2']]])
    })

    // Assert
    expect(out).toBe(`<R>\n    <a>1</a>\n    <a>2</a>\n</R>\n`)
  })

  it('When the buffer reaches the flush threshold exactly, Then it is written at once and the rest follows in the final write', async () => {
    // Arrange
    const sut = writeXmlDocument
    const openTag = '<R>\n'
    const leafOverhead = '    <a></a>\n'.length
    const value = 'v'.repeat(FLUSH_THRESHOLD - openTag.length - leafOverhead)

    // Act
    const chunks = await record(async stream => {
      await sut(stream, bareCapture, [['a', value]])
    })

    // Assert
    expect(chunks).toEqual([`${openTag}    <a>${value}</a>\n`, '</R>\n'])
    expect(chunks[0]).toHaveLength(FLUSH_THRESHOLD)
  })

  it('When the buffer stays under the flush threshold, Then everything is written in one chunk', async () => {
    // Arrange
    const sut = writeXmlDocument
    const openTag = '<R>\n'
    const leafOverhead = '    <a></a>\n'.length
    const closeTag = '</R>\n'
    const value = 'v'.repeat(
      FLUSH_THRESHOLD - openTag.length - leafOverhead - closeTag.length - 1
    )

    // Act
    const chunks = await record(async stream => {
      await sut(stream, bareCapture, [['a', value]])
    })

    // Assert
    expect(chunks).toEqual([`${openTag}    <a>${value}</a>\n${closeTag}`])
  })

  it('When the last push empties the buffer by flushing, Then no empty chunk is written afterwards', async () => {
    // Arrange
    const sut = writeXmlDocument
    const longAttribute = 'a'.repeat(FLUSH_THRESHOLD)

    // Act
    const chunks = await record(async stream => {
      await sut(
        stream,
        { ...bareCapture, rootAttributes: { '@_attr': longAttribute } },
        []
      )
    })

    // Assert
    expect(chunks).toEqual([`<R attr="${longAttribute}"></R>\n`])
  })

  it('When the document spans several flushes, Then the bytes are the concatenation of every element once', async () => {
    // Arrange
    const sut = writeXmlDocument
    const labels = largeLabels()
    const expectedLabels = labels
      .map(
        ([, label]) =>
          `    <labels>\n${Object.entries(label as Record<string, string>)
            .map(([tag, text]) => `        <${tag}>${text}</${tag}>\n`)
            .join('')}    </labels>\n`
      )
      .join('')

    // Act
    const out = await collect(async stream => {
      await sut(stream, bareCapture, labels)
    })

    // Assert
    expect(out).toBe(`<R>\n${expectedLabels}</R>\n`)
  })
})
