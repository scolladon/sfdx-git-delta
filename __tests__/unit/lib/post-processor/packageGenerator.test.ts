'use strict'
import type { Writable } from 'node:stream'

import { beforeEach, describe, expect, it, vi } from 'vitest'
import { MetadataRepository } from '../../../../src/metadata/MetadataRepository'
import { getDefinition } from '../../../../src/metadata/metadataManager'
import PackageGenerator from '../../../../src/post-processor/packageGenerator'
import type { Config } from '../../../../src/types/config'
import { ChangeKind } from '../../../../src/types/handlerResult'
import type { Manifest } from '../../../../src/types/work'
import ChangeSet from '../../../../src/utils/changeSet'
import { OutputWriteError } from '../../../../src/utils/errorUtils'
import { addChange } from '../../../__utils__/handlerResultView'
import { failingOpenStream, sinkStream } from '../../../__utils__/outputStreams'
import { getConfig, getContext } from '../../../__utils__/testWork'

const {
  mockBuildPackageStream,
  mockCreateWriteStream,
  mockMkdir,
  writtenPaths,
} = vi.hoisted(() => ({
  // Matches packageHelper.buildPackageStream's real signature — the mock
  // must accept what it is actually called with so calls[] captures the
  // real argument shape, not an empty tuple.
  mockBuildPackageStream:
    vi.fn<(strucDiffPerType: Manifest, out: Writable) => Promise<void>>(),
  mockCreateWriteStream: vi.fn(),
  // Matches fs.promises.mkdir's call shape in packageGenerator (path,
  // { recursive: true }) for the same reason.
  mockMkdir:
    vi.fn<
      (
        path: string,
        options?: { recursive: boolean }
      ) => Promise<string | undefined>
    >(),
  writtenPaths: [] as string[],
}))

vi.mock('node:fs', async () => {
  const actual: typeof import('node:fs') = await vi.importActual('node:fs')
  return {
    ...actual,
    createWriteStream: mockCreateWriteStream,
    promises: {
      ...actual.promises,
      mkdir: mockMkdir,
    },
  }
})

vi.mock('../../../../src/utils/packageHelper', () => {
  return {
    default: vi.fn().mockImplementation(function () {
      return { buildPackageStream: mockBuildPackageStream }
    }),
  }
})

const deferred = () => {
  let resolve: () => void = () => undefined
  const promise = new Promise<undefined>(done => {
    resolve = () => done(undefined)
  })
  return { promise, resolve }
}

beforeEach(() => {
  writtenPaths.length = 0
  mockBuildPackageStream.mockResolvedValue()
  mockMkdir.mockResolvedValue(undefined)
  mockCreateWriteStream.mockImplementation((path: string) => {
    writtenPaths.push(path)
    return sinkStream()
  })
})

describe('PackageGenerator', () => {
  let config: Config
  let metadata: MetadataRepository
  let changes: ChangeSet
  beforeEach(async () => {
    config = getConfig()
    metadata = await getDefinition({})
    config.output = 'test'
    changes = new ChangeSet()
  })

  describe('process', () => {
    it('writes destructiveChanges.xml, package.xml, and the empty destructive package.xml', async () => {
      // Arrange
      changes = addChange(changes, ChangeKind.Add, 'ApexClass', 'Foo')
      const sut = new PackageGenerator(getContext({ config, metadata }))

      // Act
      const result = await sut.process(changes)

      // Assert
      expect(result).toEqual({ warnings: [] })
      expect(new Set(writtenPaths)).toEqual(
        new Set([
          'test/destructiveChanges/destructiveChanges.xml',
          'test/package/package.xml',
          'test/destructiveChanges/package.xml',
        ])
      )
    })

    it('When process runs, Then mkdir is called with recursive: true for each write (kills L54 ObjectLiteral {} and BooleanLiteral false)', async () => {
      // Arrange
      const sut = new PackageGenerator(getContext({ config, metadata }))

      // Act
      await sut.process(changes)

      // Assert — three WriteOps → three mkdir calls, each must pass recursive: true
      expect(mockMkdir).toHaveBeenCalledTimes(3)
      for (const call of mockMkdir.mock.calls) {
        expect(call[1]).toEqual({ recursive: true })
      }
    })

    it('When process runs, Then buildPackageStream is called three times with distinct manifests (kills L54:42 ObjectLiteral {} for empty Map)', async () => {
      // Arrange
      changes = addChange(changes, ChangeKind.Add, 'ApexClass', 'Foo')
      changes = addChange(changes, ChangeKind.Delete, 'ApexClass', 'Bar')
      const sut = new PackageGenerator(getContext({ config, metadata }))

      // Act
      await sut.process(changes)

      // Assert — three calls: destructive manifest, package manifest, empty Map
      expect(mockBuildPackageStream).toHaveBeenCalledTimes(3)
      // Third call uses an empty Map (the companion package.xml in destructive folder)
      const thirdCallManifest = mockBuildPackageStream.mock.calls[2]![0]
      expect(thirdCallManifest).toBeInstanceOf(Map)
      expect((thirdCallManifest as Map<string, Set<string>>).size).toBe(0)
    })

    it('When the package manifest cannot be opened, Then process resolves with an OutputWriteError warning naming that manifest', async () => {
      // Arrange
      mockCreateWriteStream.mockImplementation((path: string) => {
        writtenPaths.push(path)
        return path === 'test/package/package.xml'
          ? failingOpenStream('EISDIR')
          : sinkStream()
      })
      const sut = new PackageGenerator(getContext({ config, metadata }))

      // Act
      const outcome = await sut.process(changes)

      // Assert
      expect(outcome.warnings).toHaveLength(1)
      expect(outcome.warnings[0]).toBeInstanceOf(OutputWriteError)
      expect(outcome.warnings[0]).toMatchObject({
        path: 'test/package/package.xml',
      })
    })

    it('When a manifest folder cannot be created, Then process resolves with one OutputWriteError warning naming the manifest', async () => {
      // Arrange
      mockMkdir.mockRejectedValueOnce(
        Object.assign(new Error('EEXIST'), { code: 'EEXIST' })
      )
      const sut = new PackageGenerator(getContext({ config, metadata }))

      // Act
      const outcome = await sut.process(changes)

      // Assert
      expect(outcome.warnings).toHaveLength(1)
      expect(outcome.warnings[0]).toBeInstanceOf(OutputWriteError)
      expect(outcome.warnings[0]).toMatchObject({
        path: expect.stringMatching(/\.xml$/),
      })
    })

    it('When every manifest fails to open, Then process resolves with one OutputWriteError per manifest in write order', async () => {
      // Arrange
      mockCreateWriteStream.mockImplementation(() =>
        failingOpenStream('EISDIR')
      )
      const sut = new PackageGenerator(getContext({ config, metadata }))

      // Act
      const outcome = await sut.process(changes)

      // Assert
      expect(outcome.warnings.map(w => (w as OutputWriteError).path)).toEqual([
        'test/destructiveChanges/destructiveChanges.xml',
        'test/package/package.xml',
        'test/destructiveChanges/package.xml',
      ])
    })

    it('When the package manifest fails while the destructive one is still being written, Then process stays pending until every write has settled', async () => {
      // Arrange
      const destructiveFolder = deferred()
      const packageStreamClosed = deferred()
      mockMkdir.mockImplementation(path =>
        path === 'test/destructiveChanges'
          ? destructiveFolder.promise
          : Promise.resolve(undefined)
      )
      mockCreateWriteStream.mockImplementation((path: string) => {
        if (path !== 'test/package/package.xml') return sinkStream()
        const stream = failingOpenStream('EISDIR')
        stream.once('close', packageStreamClosed.resolve)
        return stream
      })
      const sut = new PackageGenerator(getContext({ config, metadata }))
      let settled = false
      const markSettled = () => {
        settled = true
      }

      // Act
      const result = sut.process(changes)
      result.then(markSettled, markSettled)
      await packageStreamClosed.promise
      await new Promise(resolve => setImmediate(resolve))

      // Assert
      expect(settled).toBe(false)
      destructiveFolder.resolve()
      expect((await result).warnings).toHaveLength(1)
    })

    describe.each([
      {
        label: 'disjoint add and delete sets',
        add: [['a', 'a'] as const],
        del: [['d', 'a'] as const],
        expectedDestructive: new Map([['d', new Set(['a'])]]),
      },
      {
        label: 'full cancellation (add covers every delete)',
        add: [['a', 'a'] as const],
        del: [['a', 'a'] as const],
        expectedDestructive: new Map(),
      },
      {
        label: 'partial cancellation (add covers some deletes)',
        add: [['a', 'a'] as const],
        del: [['a', 'a'] as const, ['a', 'b'] as const],
        expectedDestructive: new Map([['a', new Set(['b'])]]),
      },
    ])('Given $label', ({ add, del, expectedDestructive }) => {
      it('When process runs, Then the destructive view drops cancelled deletions', async () => {
        // Arrange
        for (const [type, member] of add) {
          changes = addChange(changes, ChangeKind.Add, type, member)
        }
        for (const [type, member] of del) {
          changes = addChange(changes, ChangeKind.Delete, type, member)
        }
        const sut = new PackageGenerator(getContext({ config, metadata }))

        // Act
        await sut.process(changes)

        // Assert
        expect(changes.forDestructiveManifest()).toEqual(expectedDestructive)
      })
    })
  })
})
