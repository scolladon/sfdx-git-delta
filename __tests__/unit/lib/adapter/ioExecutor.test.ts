'use strict'
import { PassThrough, Readable, Writable } from 'node:stream'

import type { Ignore } from 'ignore'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { EscalateToStreamingSignal } from '../../../../src/adapter/gitBlobReader'
import IOExecutor from '../../../../src/adapter/ioExecutor'
import { TreeIndex } from '../../../../src/adapter/treeIndex'
import {
  createTreeReader,
  type TreeReader,
} from '../../../../src/adapter/treeReader'
import type { CopyOperation } from '../../../../src/types/handlerResult'
import { CopyOperationKind } from '../../../../src/types/handlerResult'
import { OutputWriteError } from '../../../../src/utils/errorUtils'
import { outputFile, readFile } from '../../../../src/utils/fsUtils'
import {
  buildIgnoreHelper,
  IgnoreHelper,
} from '../../../../src/utils/ignoreHelper'
import { Logger } from '../../../../src/utils/LoggingService'
import { failingOpenStream } from '../../../__utils__/outputStreams'
import { getContext, getWork } from '../../../__utils__/testWork'

const { mockCreateWriteStream, mockMkdir, mockRename, mockUnlink } = vi.hoisted(
  () => ({
    mockCreateWriteStream: vi.fn(),
    mockMkdir: vi.fn<() => Promise<void>>(),
    mockRename: vi.fn<(src: string, dst: string) => Promise<void>>(),
    mockUnlink: vi.fn<(p: string) => Promise<void>>(),
  })
)

vi.mock('node:fs', async () => {
  const actual: typeof import('node:fs') = await vi.importActual('node:fs')
  return {
    ...actual,
    createWriteStream: mockCreateWriteStream,
    promises: {
      ...actual.promises,
      mkdir: mockMkdir,
      rename: mockRename,
      unlink: mockUnlink,
    },
  }
})

vi.mock('../../../../src/utils/fsUtils', async orig => ({
  ...(await orig<typeof import('../../../../src/utils/fsUtils')>()),
  outputFile: vi.fn(),
  readFile: vi.fn(),
}))

vi.mock('../../../../src/utils/ignoreHelper')

// Distinct debug and warn sinks: the shared manual mock routes both levels to
// one vi.fn, which would hide a warning silently demoted to debug.
vi.mock('../../../../src/utils/LoggingService', async importActual => {
  const { lazy } =
    await importActual<typeof import('../../../../src/utils/LoggingService')>()
  const sink = () =>
    vi.fn((msg: unknown) => {
      if (typeof msg === 'function') (msg as () => void)()
    })
  return {
    lazy,
    Logger: {
      debug: sink(),
      warn: sink(),
      info: vi.fn(),
      error: vi.fn(),
      trace: vi.fn(),
    },
  }
})

const mockBuildIgnoreHelper = vi.mocked(buildIgnoreHelper)

const mockGetBufferContent =
  vi.fn<(forRef: { path: string; oid: string }) => Promise<Buffer>>()
const mockGetBufferContentOrEscalate =
  vi.fn<(forRef: { path: string; oid: string }) => Promise<Buffer>>()
const mockStreamContent = vi.fn()
const mockGetInstance = vi.fn()
vi.mock('../../../../src/adapter/GitAdapter', () => {
  return {
    default: {
      getInstance: (...args: unknown[]) => mockGetInstance(...args),
    },
  }
})

// filesUnder moved off GitAdapter onto the run-owned TreeReader: IOExecutor
// reads it straight off the RunContext it is constructed with, separate
// from the blob reader. The revision is now the reader method's own first
// argument, so tests assert both which revision was asked for and what the
// index was asked to enumerate in the same call.
const mockFilesUnder = vi.fn<(revision: string, path: string) => string[]>()
const treeReader = {
  pathExists: vi.fn(),
  filesUnder: mockFilesUnder,
  children: vi.fn(),
} as unknown as TreeReader

// streamArchive stub for the cases that assert the archive path is not
// taken: the generator must exist, but must never produce a chunk.
const emptyArchiveStream = async function* (): AsyncGenerator<{
  path: string
  stream: Readable
}> {
  yield* []
}

beforeEach(() => {
  vi.clearAllMocks()
  mockGetInstance.mockReturnValue({
    getBufferContent: mockGetBufferContent,
    getBufferContentOrEscalate: mockGetBufferContentOrEscalate,
    streamContent: mockStreamContent,
  })
  mockBuildIgnoreHelper.mockResolvedValue({
    globalIgnore: {
      ignores: () => false,
    } as unknown as Ignore,
  } as unknown as IgnoreHelper)
  mockMkdir.mockResolvedValue()
  mockRename.mockResolvedValue()
  mockUnlink.mockResolvedValue()
  vi.mocked(outputFile).mockResolvedValue(undefined)
  mockCreateWriteStream.mockImplementation(() => createFakeWriteStream())
})

type FakeWriteStream = Writable & {
  written: Buffer[]
}

const createFakeWriteStream = (): FakeWriteStream => {
  const stream = new PassThrough() as unknown as FakeWriteStream
  stream.written = []
  stream.on('data', chunk => stream.written.push(Buffer.from(chunk)))
  return stream
}

const messagesLoggedBy = (sink: (msg: unknown) => void): string[] =>
  vi
    .mocked(sink)
    .mock.calls.map(([msg]) =>
      typeof msg === 'function' ? (msg as () => string)() : String(msg)
    )

const loggedMessages = (): string[] => messagesLoggedBy(Logger.debug)

const warnedMessages = (): string[] => messagesLoggedBy(Logger.warn)

const LABELS_PATH = 'labels/CustomLabels.labels'
const LABELS_DST = `output/${LABELS_PATH}`
const LABELS_TMP = `${LABELS_DST}.tmp`

const errnoError = (code: string): NodeJS.ErrnoException =>
  Object.assign(new Error(code), { code })

const labelsOperation = (): CopyOperation => ({
  kind: CopyOperationKind.StreamedContent,
  path: LABELS_PATH,
  writer: async (out: Writable) => {
    out.write('<Root></Root>')
  },
})

const readerOf = (paths: string[], revision = 'abc123'): TreeReader => {
  const index = new TreeIndex()
  for (const path of paths) index.add(path)
  return createTreeReader(new Map([[revision, index]]))
}

describe('IOExecutor', () => {
  describe('Given generateDelta is false', () => {
    it('When execute is called with copies, Then still processes them', async () => {
      // Arrange
      const work = getWork()
      work.config.generateDelta = false
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))
      const copies: CopyOperation[] = [
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/MyClass.cls',
          revision: 'abc123',
        },
      ]

      // Act
      await executor.execute(copies)

      // Assert
      expect(mockFilesUnder).not.toHaveBeenCalled()
      expect(outputFile).toHaveBeenCalled()
    })
  })

  describe('Given a GitCopy operation', () => {
    it('When executed, Then copies files from git to output', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockGetBufferContentOrEscalate.mockResolvedValue(
        Buffer.from('class content')
      )

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/MyClass.cls',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledWith({
        path: 'classes/MyClass.cls',
        oid: 'abc123',
      })
      expect(outputFile).toHaveBeenCalledWith(
        'output/classes/MyClass.cls',
        Buffer.from('class content')
      )
    })
  })

  describe('Given a GitCopy operation whose path escapes the output directory', () => {
    it('When executed, Then the copy is skipped before any content read', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: '../escape.cls',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContentOrEscalate).not.toHaveBeenCalled()
      expect(outputFile).not.toHaveBeenCalled()
    })
  })

  describe('Given a GitCopy operation resolving to a sibling of the output directory', () => {
    it('When executed, Then the sibling-prefixed destination is rejected', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: '../outputX/escape.cls',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContentOrEscalate).not.toHaveBeenCalled()
      expect(outputFile).not.toHaveBeenCalled()
    })
  })

  describe('Given the output directory is the current directory', () => {
    it('When an in-bound copy executes, Then it is written (dot output stays functional)', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = '.'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/MyClass.cls',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(outputFile).toHaveBeenCalledWith(
        'classes/MyClass.cls',
        Buffer.from('content')
      )
    })
  })

  describe('Given a GitDirCopy child path that escapes the output directory', () => {
    it('When executed, Then that child is skipped and in-bound children still copy', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockFilesUnder.mockReturnValue(['../escape.cls', 'objects/Kept.cls'])
      mockGetBufferContent.mockResolvedValue(Buffer.from('kept'))

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'objects',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContent).toHaveBeenCalledTimes(1)
      expect(outputFile).toHaveBeenCalledWith(
        'output/objects/Kept.cls',
        Buffer.from('kept')
      )
    })
  })

  describe('Given duplicate paths', () => {
    it('When executed, Then deduplicates by path', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))
      const copies: CopyOperation[] = [
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/MyClass.cls',
          revision: 'abc123',
        },
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/MyClass.cls',
          revision: 'abc123',
        },
      ]

      // Act
      await executor.execute(copies)

      // Assert
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledTimes(1)
    })
  })

  describe('Given repeated GitComponentCopy requests for one component', () => {
    it('When executed, Then the type directory is listed once and each member file is read and written once', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockFilesUnder.mockReturnValue([
        'staticresources/Lib/a.js',
        'staticresources/Lib.resource-meta.xml',
        'staticresources/Library/x.js',
      ])
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))
      const request: CopyOperation = {
        kind: CopyOperationKind.GitComponentCopy,
        path: 'staticresources/Lib',
        revision: 'abc123',
      }

      // Act
      await sut.execute([request, request])

      // Assert
      expect(mockFilesUnder).toHaveBeenCalledTimes(1)
      expect(mockFilesUnder).toHaveBeenCalledWith('abc123', 'staticresources')
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledTimes(2)
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledWith({
        path: 'staticresources/Lib/a.js',
        oid: 'abc123',
      })
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledWith({
        path: 'staticresources/Lib.resource-meta.xml',
        oid: 'abc123',
      })
      expect(outputFile).toHaveBeenCalledTimes(2)
    })
  })

  describe('Given a component request whose member file is ignored', () => {
    it('When executed, Then only the non-ignored members are written', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockBuildIgnoreHelper.mockResolvedValue({
        globalIgnore: {
          ignores: (p: string) => p.endsWith('a.js'),
        } as unknown as Ignore,
      } as unknown as IgnoreHelper)
      mockFilesUnder.mockReturnValue([
        'staticresources/Lib/a.js',
        'staticresources/Lib.resource-meta.xml',
      ])
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitComponentCopy,
          path: 'staticresources/Lib',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledTimes(1)
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledWith({
        path: 'staticresources/Lib.resource-meta.xml',
        oid: 'abc123',
      })
    })
  })

  describe('Given a type-directory companion request', () => {
    it('When executed, Then each file directly in the type directory and each file of a non-bundle subdirectory is read and written, and the sibling bundle is not', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({
          config: work.config,
          trees: readerOf([
            'lwc/.eslintrc.json',
            'lwc/__mocks__/m.js',
            'lwc/a/a.js',
            'lwc/a/a.js-meta.xml',
          ]),
        })
      )
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitTypeDirCompanionCopy,
          path: 'lwc',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledTimes(2)
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledWith({
        path: 'lwc/.eslintrc.json',
        oid: 'abc123',
      })
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledWith({
        path: 'lwc/__mocks__/m.js',
        oid: 'abc123',
      })
      expect(outputFile).toHaveBeenCalledTimes(2)
    })
  })

  describe('Given a companion request beside a component request whose dotted sibling is a type-directory file', () => {
    it('When executed, Then that file is read and written once', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({
          config: work.config,
          trees: readerOf([
            'lwc/a/a.js',
            'lwc/a/a.js-meta.xml',
            'lwc/a.readme.md',
          ]),
        })
      )
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitComponentCopy,
          path: 'lwc/a',
          revision: 'abc123',
        },
        {
          kind: CopyOperationKind.GitTypeDirCompanionCopy,
          path: 'lwc',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledTimes(3)
      expect(
        mockGetBufferContentOrEscalate.mock.calls.filter(
          ([ref]) => ref.path === 'lwc/a.readme.md'
        )
      ).toHaveLength(1)
      expect(outputFile).toHaveBeenCalledTimes(3)
    })
  })

  describe('Given a companion file matched by the ignore file', () => {
    it('When executed, Then it is not written', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({
          config: work.config,
          trees: readerOf(['lwc/.eslintrc.json', 'lwc/jsconfig.json']),
        })
      )
      mockBuildIgnoreHelper.mockResolvedValue({
        globalIgnore: {
          ignores: (p: string) => p.endsWith('.eslintrc.json'),
        } as unknown as Ignore,
      } as unknown as IgnoreHelper)
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitTypeDirCompanionCopy,
          path: 'lwc',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledTimes(1)
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledWith({
        path: 'lwc/jsconfig.json',
        oid: 'abc123',
      })
    })
  })

  describe('Given an ignore rule matching only the component path', () => {
    it('When executed, Then its member files are still written', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockBuildIgnoreHelper.mockResolvedValue({
        globalIgnore: {
          ignores: (p: string) => p === 'staticresources/Lib',
        } as unknown as Ignore,
      } as unknown as IgnoreHelper)
      mockFilesUnder.mockReturnValue(['staticresources/Lib/a.js'])
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitComponentCopy,
          path: 'staticresources/Lib',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledTimes(1)
    })
  })

  describe('Given an ignored path', () => {
    it('When executed, Then skips the operation', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockBuildIgnoreHelper.mockResolvedValue({
        globalIgnore: {
          ignores: () => true,
        } as unknown as Ignore,
      } as unknown as IgnoreHelper)

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'ignored/file.cls',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockFilesUnder).not.toHaveBeenCalled()
      expect(outputFile).not.toHaveBeenCalled()
    })
  })

  describe('Given a GitCopy operation that fails', () => {
    it('When executed, Then logs the error and continues', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockGetBufferContentOrEscalate.mockRejectedValue(new Error('git error'))

      // Act & Assert (should not throw)
      await executor.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/BadClass.cls',
          revision: 'abc123',
        },
      ])

      expect(mockGetBufferContentOrEscalate).toHaveBeenCalled()
      expect(outputFile).not.toHaveBeenCalled()
      expect(executor.warnings()).toEqual([])
    })
  })

  describe('Given an output write failure on a plain copy', () => {
    const EISDIR = Object.assign(new Error('EISDIR'), { code: 'EISDIR' })
    const makeSut = () => {
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      return new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
    }

    it('When a GitCopy destination cannot be written, Then execute resolves with one OutputWriteError naming the destination', async () => {
      // Arrange
      const sut = makeSut()
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('x'))
      vi.mocked(outputFile).mockRejectedValueOnce(EISDIR)

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/Bad.cls',
          revision: 'abc123',
        },
      ])

      // Assert
      const result = sut.warnings()
      expect(result).toHaveLength(1)
      expect(result[0]).toBeInstanceOf(OutputWriteError)
      expect((result[0] as OutputWriteError).path).toBe(
        'output/classes/Bad.cls'
      )
      expect(warnedMessages()).toContain(result[0]?.message)
      expect(loggedMessages()).not.toContain(result[0]?.message)
    })

    it('When the first of three GitDirCopy files cannot be written, Then the other two are still written and one OutputWriteError names the first', async () => {
      // Arrange
      const sut = makeSut()
      mockFilesUnder.mockReturnValue(['d/f1.xml', 'd/f2.xml', 'd/f3.xml'])
      mockGetBufferContent.mockResolvedValue(Buffer.from('c'))
      vi.mocked(outputFile).mockRejectedValueOnce(EISDIR)

      // Act
      await sut.execute([
        { kind: CopyOperationKind.GitDirCopy, path: 'd', revision: 'abc123' },
      ])

      // Assert
      expect(outputFile).toHaveBeenCalledTimes(3)
      const result = sut.warnings()
      expect(result).toHaveLength(1)
      expect((result[0] as OutputWriteError).path).toBe('output/d/f1.xml')
    })

    it('When a later GitCopy targets the GitDirCopy file that failed to write, Then it is deduped and no second warning is raised', async () => {
      // Arrange
      const sut = makeSut()
      mockFilesUnder.mockReturnValue(['d/f1.xml'])
      mockGetBufferContent.mockResolvedValue(Buffer.from('c'))
      vi.mocked(outputFile).mockRejectedValueOnce(EISDIR)

      // Act
      await sut.execute([
        { kind: CopyOperationKind.GitDirCopy, path: 'd', revision: 'abc123' },
      ])
      await sut.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'd/f1.xml',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContentOrEscalate).not.toHaveBeenCalled()
      expect(sut.warnings()).toHaveLength(1)
    })

    it('When a GitCopy and a StreamedContent both fail to write, Then warnings() holds both', async () => {
      // Arrange
      const sut = makeSut()
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('x'))
      vi.mocked(outputFile).mockRejectedValueOnce(EISDIR)
      mockCreateWriteStream.mockReturnValueOnce(failingOpenStream('EISDIR'))

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/Bad.cls',
          revision: 'abc123',
        },
        labelsOperation(),
      ])

      // Assert
      const result = sut.warnings()
      expect(result).toHaveLength(2)
      expect(result).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ path: 'output/classes/Bad.cls' }),
          expect.objectContaining({ path: LABELS_TMP }),
        ])
      )
    })

    it('When the base write of its path failed on the output side, Then the augment writer is never invoked and one warning is raised', async () => {
      // Arrange
      const sut = makeSut()
      const writer = vi.fn(async () => undefined)
      mockCreateWriteStream.mockReturnValueOnce(failingOpenStream('EISDIR'))

      // Act
      await sut.execute([
        labelsOperation(),
        {
          kind: CopyOperationKind.AugmentedContent,
          path: LABELS_PATH,
          writer,
        },
      ])

      // Assert
      expect(writer).not.toHaveBeenCalled()
      expect(sut.warnings()).toHaveLength(1)
    })

    it('When a GitCopy of its path failed to write, Then the augment writer is never invoked', async () => {
      // Arrange
      const sut = makeSut()
      const writer = vi.fn(async () => undefined)
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('x'))
      vi.mocked(outputFile).mockRejectedValueOnce(EISDIR)

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/Bad.cls',
          revision: 'abc123',
        },
        {
          kind: CopyOperationKind.AugmentedContent,
          path: 'classes/Bad.cls',
          writer,
        },
      ])

      // Assert
      expect(writer).not.toHaveBeenCalled()
    })
  })

  describe('Given a GitCopy operation with a different revision than config.to', () => {
    it('When executed, Then the ref carries op.revision and GitAdapter.getInstance is still called with the unmodified config', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/MyClass.cls',
          revision: 'different-sha',
        },
      ])

      // Assert — the revision travels through the FileGitRef passed to the
      // blob reader, not through a rebuilt GitAdapter instance.
      expect(mockGetBufferContentOrEscalate).toHaveBeenCalledWith({
        path: 'classes/MyClass.cls',
        oid: 'different-sha',
      })
      expect(mockGetInstance).toHaveBeenCalledTimes(1)
      expect(mockGetInstance).toHaveBeenCalledWith(work.config)
    })
  })

  describe('Given a GitCopy operation with same revision as config.to', () => {
    it('When executed, Then calls GitAdapter.getInstance with original config', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('content'))

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/MyClass.cls',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetInstance).toHaveBeenCalledWith(
        expect.objectContaining({ to: 'abc123' })
      )
    })
  })

  describe('Given a GitDirCopy operation (directory)', () => {
    it('When executed, Then enumerates files via getFilesPath and copies each', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockFilesUnder.mockReturnValue([
        'permissionsets/MyPS/file1.xml',
        'permissionsets/MyPS/file2.xml',
      ])
      mockGetBufferContent.mockResolvedValue(Buffer.from('content'))

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'permissionsets/MyPS',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockFilesUnder).toHaveBeenCalledWith(
        'abc123',
        'permissionsets/MyPS'
      )
      expect(mockGetBufferContent).toHaveBeenCalledTimes(2)
      expect(outputFile).toHaveBeenCalledTimes(2)
    })
  })

  describe('Given a GitDirCopy operation whose revision has no built tree index', () => {
    it('When executed, Then no files are copied (degrades to empty, not a throw)', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const unbuiltTreeReader = createTreeReader(new Map())
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: unbuiltTreeReader })
      )

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'permissionsets/MyPS',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContent).not.toHaveBeenCalled()
      expect(outputFile).not.toHaveBeenCalled()
      // The reader's own degrade (an unindexed revision answers `[]`) must
      // reach IOExecutor as a clean empty array, not throw: Logger.debug is
      // the only observable signal the surrounding try/catch would emit if
      // something actually threw instead of degrading cleanly.
      expect(Logger.debug).not.toHaveBeenCalled()
    })
  })

  describe('Given a GitDirCopy operation with a different revision than config.to', () => {
    it('When executed, Then getFilesPath is called with (op.path, op.revision) and GitAdapter.getInstance is called exactly once with the unmodified config', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockFilesUnder.mockReturnValue(['permissionsets/MyPS/file1.xml'])
      mockGetBufferContent.mockResolvedValue(Buffer.from('content'))

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'permissionsets/MyPS',
          revision: 'different-sha',
        },
      ])

      // Assert — the revision travels through the op, not through a
      // rebuilt GitAdapter instance: getInstance is called exactly once,
      // at construction, with the unmodified config.
      expect(mockFilesUnder).toHaveBeenCalledWith(
        'different-sha',
        'permissionsets/MyPS'
      )
      expect(mockGetInstance).toHaveBeenCalledTimes(1)
      expect(mockGetInstance).toHaveBeenCalledWith(work.config)
    })
  })

  describe('Given a GitDirCopy operation that fails', () => {
    it('When executed, Then logs the error and continues', async () => {
      // Arrange — the failure is triggered from getBufferContent (real git
      // blob I/O, genuinely throwing/rejecting), not from getFilesPath: the
      // latter is a pure synchronous TreeIndex trie walk that cannot throw,
      // so pinning the catch-and-log behavior through it would test an
      // unreachable path. getBufferContent is a real throw source the same
      // try/catch also guards.
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockFilesUnder.mockReturnValue(['permissionsets/MyPS/file1.xml'])
      mockGetBufferContent.mockRejectedValue(new Error('dir error'))

      // Act & Assert (should not throw)
      await executor.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'permissionsets/MyPS',
          revision: 'abc123',
        },
      ])

      expect(mockFilesUnder).toHaveBeenCalled()
      expect(outputFile).not.toHaveBeenCalled()
      expect(executor.warnings()).toEqual([])
    })

    it('When executed, Then the swallowed error is reported once at debug level', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockFilesUnder.mockReturnValue(['permissionsets/MyPS/file1.xml'])
      mockGetBufferContent.mockRejectedValue(new Error('dir error'))

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'permissionsets/MyPS',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(Logger.debug).toHaveBeenCalledTimes(1)
    })
  })

  describe('Given a GitDirCopy operation with ignored child files', () => {
    it('When executed, Then skips ignored child files', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockFilesUnder.mockReturnValue([
        'permissionsets/MyPS/kept.xml',
        'permissionsets/MyPS/ignored.xml',
      ])
      mockGetBufferContent.mockResolvedValue(Buffer.from('content'))
      mockBuildIgnoreHelper.mockResolvedValue({
        globalIgnore: {
          ignores: (path: string) => path.includes('ignored'),
        } as unknown as Ignore,
      } as unknown as IgnoreHelper)

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'permissionsets/MyPS',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockGetBufferContent).toHaveBeenCalledTimes(1)
      expect(outputFile).toHaveBeenCalledTimes(1)
      expect(outputFile).toHaveBeenCalledWith(
        'output/permissionsets/MyPS/kept.xml',
        Buffer.from('content')
      )
    })
  })

  describe('Given an empty copies array', () => {
    it('When executed, Then does nothing', async () => {
      // Arrange
      const work = getWork()
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )

      // Act
      await executor.execute([])

      // Assert
      expect(mockFilesUnder).not.toHaveBeenCalled()
      expect(outputFile).not.toHaveBeenCalled()
    })
  })

  describe('Given a GitDirCopy that marks child paths as processed', () => {
    it('When followed by another GitDirCopy for the same path, Then second call is skipped', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const executor = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockFilesUnder.mockReturnValue(['permissionsets/MyPS/file1.xml'])
      mockGetBufferContent.mockResolvedValue(Buffer.from('content'))

      // Act
      await executor.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'permissionsets/MyPS',
          revision: 'abc123',
        },
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'permissionsets/MyPS',
          revision: 'abc123',
        },
      ])

      // Assert - second GitDirCopy is skipped because path is already processed
      expect(mockFilesUnder).toHaveBeenCalledTimes(1)
    })
  })

  describe('Given a GitDirCopy per-file copy that marks each child path as processed (kills L147 CallExpression)', () => {
    it('When a later operation targets the same child path, Then it is skipped as already processed', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      mockFilesUnder.mockReturnValue(['objects/Kept.cls'])
      mockGetBufferContent.mockResolvedValue(Buffer.from('kept'))
      mockGetBufferContentOrEscalate.mockResolvedValue(Buffer.from('dup'))

      // Act — two sequential execute() calls avoid any eachLimit race: the
      // second call only sees processedPaths state settled by the first.
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'objects',
          revision: 'abc123',
        },
      ])
      await sut.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'objects/Kept.cls',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(outputFile).toHaveBeenCalledTimes(1)
      expect(mockGetBufferContentOrEscalate).not.toHaveBeenCalled()
    })
  })

  describe('Given a StreamedContent operation', () => {
    it('When executed, Then writes via sibling tmp and renames on success', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const stream = createFakeWriteStream()
      mockCreateWriteStream.mockReturnValueOnce(stream)
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn(async (out: Writable) => {
        out.write('<Root></Root>')
      })

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.StreamedContent,
          path: 'profiles/Admin.profile-meta.xml',
          writer,
        },
      ])

      // Assert
      expect(writer).toHaveBeenCalledWith(stream)
      expect(mockCreateWriteStream).toHaveBeenCalledWith(
        'output/profiles/Admin.profile-meta.xml.tmp'
      )
      expect(mockMkdir).toHaveBeenCalledWith('output/profiles', {
        recursive: true,
      })
      expect(mockRename).toHaveBeenCalledWith(
        'output/profiles/Admin.profile-meta.xml.tmp',
        'output/profiles/Admin.profile-meta.xml'
      )
      expect(mockUnlink).not.toHaveBeenCalled()
    })

    it('When writer throws mid-emit, Then tmp is unlinked and rename is not invoked', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const stream = createFakeWriteStream()
      mockCreateWriteStream.mockReturnValueOnce(stream)
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn(async () => {
        throw new Error('producer failed')
      })

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.StreamedContent,
          path: 'labels/CustomLabels.labels',
          writer,
        },
      ])

      // Assert
      expect(mockRename).not.toHaveBeenCalled()
      expect(mockUnlink).toHaveBeenCalledWith(
        'output/labels/CustomLabels.labels.tmp'
      )
      expect(stream.destroyed).toBe(true)
      expect(sut.warnings()).toEqual([])
    })

    it('When path is ignored, Then the writer is never invoked', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      mockBuildIgnoreHelper.mockResolvedValue({
        globalIgnore: {
          ignores: () => true,
        } as unknown as Ignore,
      } as unknown as IgnoreHelper)
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn()

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.StreamedContent,
          path: 'ignored/foo.xml',
          writer,
        },
      ])

      // Assert
      expect(writer).not.toHaveBeenCalled()
      expect(mockCreateWriteStream).not.toHaveBeenCalled()
    })

    it('When the path escapes the output directory, Then the writer is never invoked (zip-slip guard, same as the other copy paths)', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn()

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.StreamedContent,
          path: '../escape.labels',
          writer,
        },
      ])

      // Assert
      expect(writer).not.toHaveBeenCalled()
      expect(mockCreateWriteStream).not.toHaveBeenCalled()
    })

    it('When two StreamedContent ops target the same path, Then only the first writer fires (per-path dedup via processedPaths)', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const stream = createFakeWriteStream()
      mockCreateWriteStream.mockReturnValueOnce(stream)
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const firstWriter = vi.fn(async (out: Writable) => {
        out.write('<first/>')
      })
      const secondWriter = vi.fn()

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.StreamedContent,
          path: 'labels/CustomLabels.labels',
          writer: firstWriter,
        },
        {
          kind: CopyOperationKind.StreamedContent,
          path: 'labels/CustomLabels.labels',
          writer: secondWriter,
        },
      ])

      // Assert
      expect(firstWriter).toHaveBeenCalledTimes(1)
      expect(secondWriter).not.toHaveBeenCalled()
    })
  })

  describe('Given an AugmentedContent operation', () => {
    const augmentedPath = 'translations/fr.translation-meta.xml'

    it('When it is listed before the base writer of its path, Then it runs after that base writer', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      mockCreateWriteStream
        .mockReturnValueOnce(createFakeWriteStream())
        .mockReturnValueOnce(createFakeWriteStream())
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const calls: string[] = []
      const augmentWriter = vi.fn(async () => {
        calls.push('augment')
      })
      const baseWriter = vi.fn(async () => {
        calls.push('base')
      })

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.AugmentedContent,
          path: augmentedPath,
          writer: augmentWriter,
        },
        {
          kind: CopyOperationKind.StreamedContent,
          path: augmentedPath,
          writer: baseWriter,
        },
      ])

      // Assert
      expect(calls).toEqual(['base', 'augment'])
    })

    it('When no base writer targets its path, Then it writes via sibling tmp and renames', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const stream = createFakeWriteStream()
      mockCreateWriteStream.mockReturnValueOnce(stream)
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn(async (out: Writable) => {
        out.write('<Translations/>')
      })

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.AugmentedContent,
          path: augmentedPath,
          writer,
        },
      ])

      // Assert
      expect(writer).toHaveBeenCalledWith(stream, undefined)
      expect(mockRename).toHaveBeenCalledWith(
        `output/${augmentedPath}.tmp`,
        `output/${augmentedPath}`
      )
    })

    it('When a base writer of this run wrote its path, Then its writer receives what that base writer wrote', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      mockCreateWriteStream
        .mockReturnValueOnce(createFakeWriteStream())
        .mockReturnValueOnce(createFakeWriteStream())
      vi.mocked(readFile).mockResolvedValueOnce('<Translations><base/>')
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn(async () => undefined)

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.AugmentedContent,
          path: augmentedPath,
          writer,
        },
        {
          kind: CopyOperationKind.StreamedContent,
          path: augmentedPath,
          writer: async () => undefined,
        },
      ])

      // Assert
      expect(readFile).toHaveBeenCalledWith(`output/${augmentedPath}`)
      expect(writer).toHaveBeenCalledWith(
        expect.anything(),
        '<Translations><base/>'
      )
    })

    it('When a git copy of this run wrote its path, Then its writer receives the copied content', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      mockGetBufferContentOrEscalate.mockResolvedValue(
        Buffer.from('<Translations><copied/>')
      )
      vi.mocked(readFile).mockResolvedValueOnce('<Translations><copied/>')
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn(async () => undefined)

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.AugmentedContent,
          path: augmentedPath,
          writer,
        },
        {
          kind: CopyOperationKind.GitCopy,
          path: augmentedPath,
          revision: work.config.to,
        },
      ])

      // Assert
      expect(readFile).toHaveBeenCalledWith(`output/${augmentedPath}`)
      expect(writer).toHaveBeenCalledWith(
        expect.anything(),
        '<Translations><copied/>'
      )
    })

    it('When a claimed base write fails but a stale destination exists, Then its writer receives no stale content', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      mockCreateWriteStream
        .mockReturnValueOnce(createFakeWriteStream())
        .mockReturnValueOnce(createFakeWriteStream())
      vi.mocked(readFile).mockResolvedValueOnce(
        '<Translations><stale/></Translations>'
      )
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn(async () => undefined)

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.StreamedContent,
          path: augmentedPath,
          writer: async () => {
            throw new Error('base write failed')
          },
        },
        {
          kind: CopyOperationKind.AugmentedContent,
          path: augmentedPath,
          writer,
        },
      ])

      // Assert
      expect(readFile).not.toHaveBeenCalled()
      expect(writer).toHaveBeenCalledWith(expect.anything(), undefined)
      expect(sut.warnings()).toEqual([])
    })

    it('When no op of this run wrote its path, Then a file left in the output directory is never read', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      mockCreateWriteStream.mockReturnValueOnce(createFakeWriteStream())
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn(async () => undefined)

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.AugmentedContent,
          path: augmentedPath,
          writer,
        },
      ])

      // Assert
      expect(readFile).not.toHaveBeenCalled()
      expect(writer).toHaveBeenCalledWith(expect.anything(), undefined)
    })

    it('When its path is ignored, Then the writer is never invoked', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      mockBuildIgnoreHelper.mockResolvedValue({
        globalIgnore: {
          ignores: () => true,
        } as unknown as Ignore,
      } as unknown as IgnoreHelper)
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn()

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.AugmentedContent,
          path: augmentedPath,
          writer,
        },
      ])

      // Assert
      expect(writer).not.toHaveBeenCalled()
      expect(mockCreateWriteStream).not.toHaveBeenCalled()
    })

    it('When its path escapes the output directory, Then the writer is never invoked', async () => {
      // Arrange
      const work = getWork()
      work.config.output = 'output'
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
      const writer = vi.fn()

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.AugmentedContent,
          path: '../escape.translation-meta.xml',
          writer,
        },
      ])

      // Assert
      expect(writer).not.toHaveBeenCalled()
      expect(mockCreateWriteStream).not.toHaveBeenCalled()
    })
  })

  describe('Given exactly GIT_ARCHIVE_DIR_THRESHOLD files in a dir (EqualityOperator kill, L134)', () => {
    it('When filePaths.length equals threshold (25), Then uses per-file copy, not streamArchive', async () => {
      // Arrange — 25 paths == threshold; ">" means 25 does NOT trigger archive, ">=" would
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const filePaths = Array.from({ length: 25 }, (_, i) => `bundle/f${i}.xml`)
      mockFilesUnder.mockReturnValue(filePaths)
      mockGetBufferContent.mockResolvedValue(Buffer.from('x'))
      const streamArchiveSpy = vi.fn(emptyArchiveStream)
      mockGetInstance.mockReturnValue({
        getBufferContent: mockGetBufferContent,
        getBufferContentOrEscalate: mockGetBufferContentOrEscalate,
        streamContent: mockStreamContent,
        streamArchive: streamArchiveSpy,
      })
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert — ">": 25 is NOT > 25, so per-file path taken
      expect(streamArchiveSpy).not.toHaveBeenCalled()
      expect(mockGetBufferContent).toHaveBeenCalledTimes(25)
    })

    it('When filePaths.length exceeds threshold (26), Then uses streamArchive', async () => {
      // Arrange — 26 paths > 25 threshold → archive path
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const filePaths = Array.from({ length: 26 }, (_, i) => `bundle/f${i}.xml`)
      mockFilesUnder.mockReturnValue(filePaths)
      const streamArchiveSpy = vi.fn(async function* () {
        for (const path of filePaths) {
          yield { path, stream: Readable.from([Buffer.from('x')]) }
        }
      })
      mockGetInstance.mockReturnValue({
        getBufferContent: mockGetBufferContent,
        getBufferContentOrEscalate: mockGetBufferContentOrEscalate,
        streamContent: mockStreamContent,
        streamArchive: streamArchiveSpy,
      })
      mockCreateWriteStream.mockImplementation(() => createFakeWriteStream())
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(streamArchiveSpy).toHaveBeenCalledWith('bundle', 'abc123')
      expect(mockGetBufferContent).not.toHaveBeenCalled()
    })
  })

  describe('Given a GitDirCopy with per-file copy (kills L142:59 ObjectLiteral {})', () => {
    it('When copying files, Then getBufferContent is called with correct path and oid', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      mockFilesUnder.mockReturnValue(['classes/Foo.cls'])
      mockGetBufferContent.mockResolvedValue(Buffer.from('class Foo {}'))
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'classes',
          revision: 'abc123',
        },
      ])

      // Assert — kills ObjectLiteral {} replacing { path, oid }
      expect(mockGetBufferContent).toHaveBeenCalledWith({
        path: 'classes/Foo.cls',
        oid: 'abc123',
      })
    })
  })

  describe('Given _executeGitDirCopyViaArchive path guards', () => {
    const makeArchiveSut = (
      filePaths: string[],
      entries: Array<{ path: string; makeStream?: () => Readable }>
    ) => {
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      // >25 to trigger archive path
      mockFilesUnder.mockReturnValue(filePaths)
      // Every branch that `continue`s past an entry without piping it must
      // destroy the stream and never resume() it: resume() would read the
      // entry, and an unhandled read error would crash the process. Spy
      // per-entry so each skip test can assert its own entry was destroyed.
      const resumeSpies = new Map<string, ReturnType<typeof vi.fn>>()
      const destroySpies = new Map<string, ReturnType<typeof vi.fn>>()
      const streamArchiveSpy = vi.fn(async function* () {
        for (const entry of entries) {
          const stream =
            entry.makeStream?.() ?? Readable.from([Buffer.from('x')])
          resumeSpies.set(entry.path, vi.spyOn(stream, 'resume'))
          destroySpies.set(entry.path, vi.spyOn(stream, 'destroy'))
          yield { path: entry.path, stream }
        }
      })
      mockGetInstance.mockReturnValue({
        getBufferContent: mockGetBufferContent,
        getBufferContentOrEscalate: mockGetBufferContentOrEscalate,
        streamContent: mockStreamContent,
        streamArchive: streamArchiveSpy,
      })
      mockCreateWriteStream.mockImplementation(() => createFakeWriteStream())
      return {
        sut: new IOExecutor(
          getContext({ config: work.config, trees: treeReader })
        ),
        streamArchiveSpy,
        resumeSpies,
        destroySpies,
        work,
      }
    }

    const makeFilePaths = (n: number, prefix = 'bundle') =>
      Array.from({ length: n }, (_, i) => `${prefix}/f${i}.xml`)

    it('When archive yields entry not in wanted set, Then it is skipped and its stream is destroyed', async () => {
      // Arrange — 26 known files but archive yields an extra unknown entry
      const knownPaths = makeFilePaths(26)
      const { sut, resumeSpies, destroySpies } = makeArchiveSut(knownPaths, [
        { path: 'bundle/unknown-extra.xml' }, // not in wanted
        { path: knownPaths[0]! },
      ])

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert — only the known entry triggers a write (not the unknown extra)
      expect(mockRename).toHaveBeenCalledTimes(1)
      expect(mockRename).toHaveBeenCalledWith(
        expect.stringContaining(knownPaths[0]!),
        expect.any(String)
      )
      expect(destroySpies.get('bundle/unknown-extra.xml')).toHaveBeenCalled()
      expect(resumeSpies.get('bundle/unknown-extra.xml')).not.toHaveBeenCalled()
    })

    it('When archive yields already-processed entry, Then it is skipped and its stream is destroyed', async () => {
      // Arrange — 26 files; first entry processed, then same path appears again
      const knownPaths = makeFilePaths(26)
      const firstPath = knownPaths[0]!
      const { sut, resumeSpies, destroySpies } = makeArchiveSut(knownPaths, [
        { path: firstPath },
        { path: firstPath }, // duplicate
      ])

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert — rename called only once despite duplicate entry; the
      // duplicate (second, skipped) occurrence's stream is the one left in
      // resumeSpies since the map key is overwritten per entry.
      expect(mockRename).toHaveBeenCalledTimes(1)
      expect(destroySpies.get(firstPath)).toHaveBeenCalled()
      expect(resumeSpies.get(firstPath)).not.toHaveBeenCalled()
    })

    it('When archive yields ignored entry, Then it is skipped and its stream is destroyed', async () => {
      // Arrange
      const knownPaths = makeFilePaths(26)
      mockBuildIgnoreHelper.mockResolvedValue({
        globalIgnore: {
          ignores: (p: string) => p.includes('f0.xml'),
        } as unknown as Ignore,
      } as unknown as IgnoreHelper)
      const { sut, resumeSpies, destroySpies } = makeArchiveSut(knownPaths, [
        { path: knownPaths[0]! }, // ignored
        { path: knownPaths[1]! }, // not ignored
      ])

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert — only non-ignored entry triggers rename
      expect(mockRename).toHaveBeenCalledTimes(1)
      expect(mockRename).toHaveBeenCalledWith(
        expect.stringContaining('f1.xml'),
        expect.any(String)
      )
      expect(destroySpies.get(knownPaths[0]!)).toHaveBeenCalled()
      expect(resumeSpies.get(knownPaths[0]!)).not.toHaveBeenCalled()
    })

    it('When archive entry dst escapes outputPrefix (zip-slip), Then it is skipped and its stream is destroyed', async () => {
      // Arrange — output without trailing slash is 'output'
      // A path like '../escape/evil.xml' would resolve to outside output/
      const knownPaths = [...makeFilePaths(25), '../escape/evil.xml']
      const { sut, work, resumeSpies, destroySpies } = makeArchiveSut(
        knownPaths,
        [{ path: '../escape/evil.xml' }, { path: knownPaths[0]! }]
      )
      // Ensure output has no trailing slash
      work.config.output = 'output'

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert — zip-slip entry skipped, only the safe entry written
      expect(mockRename).toHaveBeenCalledTimes(1)
      expect(mockRename).not.toHaveBeenCalledWith(
        expect.stringContaining('evil.xml'),
        expect.any(String)
      )
      expect(destroySpies.get('../escape/evil.xml')).toHaveBeenCalled()
      expect(resumeSpies.get('../escape/evil.xml')).not.toHaveBeenCalled()
    })

    it('When a skipped entry stream would error on read, Then execute resolves and the wanted entries are written', async () => {
      // Arrange
      const knownPaths = makeFilePaths(26)
      const { sut } = makeArchiveSut(knownPaths, [
        {
          path: 'bundle/unreadable.xml',
          makeStream: () =>
            new Readable({
              read() {
                this.destroy(new Error('unreadable'))
              },
            }),
        },
        { path: knownPaths[0]! },
      ])

      // Act
      const result = sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert
      await expect(result).resolves.toBeUndefined()
      expect(mockRename).toHaveBeenCalledTimes(1)
      expect(mockRename).toHaveBeenCalledWith(
        `output/${knownPaths[0]}.tmp`,
        `output/${knownPaths[0]}`
      )
    })

    it('When one archive entry tmp cannot be opened, Then the other entries are still renamed and one OutputWriteError names that tmp', async () => {
      // Arrange
      const knownPaths = makeFilePaths(26)
      const { sut } = makeArchiveSut(knownPaths, [
        { path: knownPaths[0]! },
        { path: knownPaths[1]! },
      ])
      mockCreateWriteStream.mockImplementationOnce(() =>
        failingOpenStream('EISDIR')
      )

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert
      const result = sut.warnings()
      expect(result).toHaveLength(1)
      expect((result[0] as OutputWriteError).path).toBe(
        `output/${knownPaths[0]}.tmp`
      )
      expect(mockRename).toHaveBeenCalledTimes(1)
      expect(mockRename).toHaveBeenCalledWith(
        `output/${knownPaths[1]}.tmp`,
        `output/${knownPaths[1]}`
      )
    })

    it('When a wanted archive entry fails on read, Then the other entries are still renamed and warnings() is empty', async () => {
      // Arrange
      const knownPaths = makeFilePaths(26)
      const { sut } = makeArchiveSut(knownPaths, [
        {
          path: knownPaths[0]!,
          makeStream: () =>
            new Readable({
              read() {
                this.destroy(new Error('unreadable'))
              },
            }),
        },
        { path: knownPaths[1]! },
      ])

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(sut.warnings()).toEqual([])
      expect(mockRename).toHaveBeenCalledTimes(1)
      expect(mockRename).toHaveBeenCalledWith(
        `output/${knownPaths[1]}.tmp`,
        `output/${knownPaths[1]}`
      )
    })

    it('When archive entry is valid, Then _writeAtomicallyViaTmp is called and rename occurs (L196 kills BlockStatement {})', async () => {
      // Arrange
      const knownPaths = makeFilePaths(26)
      const { sut } = makeArchiveSut(knownPaths, [{ path: knownPaths[0]! }])

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert — rename was invoked, proving _writeAtomicallyViaTmp ran
      expect(mockRename).toHaveBeenCalledWith(
        `output/${knownPaths[0]}.tmp`,
        `output/${knownPaths[0]}`
      )
    })

    it('When output already ends with slash, Then outputPrefix keeps it unchanged (kills L170 MethodExpression/StringLiteral)', async () => {
      // Arrange — output with trailing slash
      const knownPaths = makeFilePaths(26)
      const { sut, work } = makeArchiveSut(knownPaths, [
        { path: knownPaths[0]! },
      ])
      work.config.output = 'output/'

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert — file written, outputPrefix was 'output/' not 'output//'
      expect(mockRename).toHaveBeenCalledTimes(1)
    })
  })

  describe('Given L107 EscalateToStreamingSignal instanceof check', () => {
    it('When getBufferContentOrEscalate rejects with plain Error, Then tmp file is NOT created (no unlink)', async () => {
      // L107 mutant: `if (true)` instead of `if (error instanceof EscalateToStreamingSignal)`
      // With mutant: plain Error also triggers _streamCopyWithAtomicRename → tmp created → unlink
      // Real: plain Error → Logger.debug only, no tmp file, no unlink
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      mockGetBufferContentOrEscalate.mockRejectedValue(new Error('plain error'))
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )

      await sut.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'classes/Foo.cls',
          revision: 'abc123',
        },
      ])

      // With real code: no tmp created, no unlink called
      expect(mockUnlink).not.toHaveBeenCalled()
      expect(mockRename).not.toHaveBeenCalled()
    })
  })

  describe('Given an output write failure on the atomic tmp path', () => {
    const makeSut = () => {
      const work = getWork()
      work.config.output = 'output'
      return new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )
    }

    it('When every write succeeds, Then warnings() is empty', async () => {
      // Arrange
      const sut = makeSut()

      // Act
      await sut.execute([labelsOperation()])

      // Assert
      expect(sut.warnings()).toEqual([])
    })

    it('When the tmp of a StreamedContent cannot be opened, Then execute resolves with one OutputWriteError naming the tmp, the tmp is unlinked and rename is not called', async () => {
      // Arrange
      mockCreateWriteStream.mockReturnValueOnce(failingOpenStream('EISDIR'))
      const sut = makeSut()

      // Act
      await sut.execute([labelsOperation()])

      // Assert
      const result = sut.warnings()
      expect(result).toHaveLength(1)
      expect(result[0]).toBeInstanceOf(OutputWriteError)
      expect((result[0] as OutputWriteError).path).toBe(LABELS_TMP)
      expect(mockUnlink).toHaveBeenCalledWith(LABELS_TMP)
      expect(mockRename).not.toHaveBeenCalled()
      expect(warnedMessages()).toContain(result[0]?.message)
      expect(loggedMessages()).not.toContain(result[0]?.message)
    })

    it('When a streamed producer throws a non-write error, Then the debug log names the destination and the error message and no warning is recorded', async () => {
      // Arrange
      const sut = makeSut()

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.StreamedContent,
          path: LABELS_PATH,
          writer: async () => {
            throw new Error('producer broke')
          },
        },
      ])

      // Assert
      expect(loggedMessages()).toContain(
        `IOExecutor copy failed for ${LABELS_DST}: producer broke`
      )
      expect(sut.warnings()).toEqual([])
    })

    it('When the returned warnings are mutated, Then a later warnings() call is unaffected', async () => {
      // Arrange
      mockCreateWriteStream.mockReturnValueOnce(failingOpenStream('EISDIR'))
      const sut = makeSut()
      await sut.execute([labelsOperation()])

      // Act
      ;(sut.warnings() as Error[]).pop()
      const result = sut.warnings()

      // Assert
      expect(result).toHaveLength(1)
    })

    it('When the destination folder cannot be created, Then execute resolves with one OutputWriteError naming the destination', async () => {
      // Arrange
      mockMkdir.mockRejectedValueOnce(errnoError('EEXIST'))
      const sut = makeSut()

      // Act
      await sut.execute([labelsOperation()])

      // Assert
      const result = sut.warnings()
      expect(result).toHaveLength(1)
      expect((result[0] as OutputWriteError).path).toBe(LABELS_DST)
      expect(mockCreateWriteStream).not.toHaveBeenCalled()
    })

    it('When the tmp cannot be renamed, Then execute resolves with one OutputWriteError naming the destination and the tmp is unlinked', async () => {
      // Arrange
      mockRename.mockRejectedValueOnce(errnoError('EXDEV'))
      const sut = makeSut()

      // Act
      await sut.execute([labelsOperation()])

      // Assert
      const result = sut.warnings()
      expect(result).toHaveLength(1)
      expect((result[0] as OutputWriteError).path).toBe(LABELS_DST)
      expect(mockUnlink).toHaveBeenCalledWith(LABELS_TMP)
    })

    it('When the tmp cleanup also fails, Then the warning carries the write failure and the cleanup failure is debug-logged with the tmp path', async () => {
      // Arrange
      mockCreateWriteStream.mockReturnValueOnce(failingOpenStream('EISDIR'))
      mockUnlink.mockRejectedValueOnce(errnoError('EPERM'))
      const sut = makeSut()

      // Act
      await sut.execute([labelsOperation()])

      // Assert
      const result = sut.warnings()
      expect(result).toHaveLength(1)
      const cause = (result[0] as OutputWriteError)
        .cause as NodeJS.ErrnoException
      expect(cause.code).toBe('EISDIR')
      expect(loggedMessages()).toContain(
        `IOExecutor tmp cleanup failed for ${LABELS_TMP}: EPERM`
      )
    })

    it('When the tmp of an escalated GitCopy cannot be opened, Then execute resolves with one OutputWriteError naming that tmp', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const fakeBlobReader = {
        getBufferContent: vi.fn(),
        getBufferContentOrEscalate: vi.fn(() =>
          Promise.reject(
            new EscalateToStreamingSignal(5_000_000, {
              oid: 'abc123',
              path: 'resources/big.bin',
            })
          )
        ),
        streamContent: vi.fn(() => Readable.from([Buffer.from('BIGBIG')])),
        streamArchive: vi.fn(emptyArchiveStream),
      }
      mockCreateWriteStream.mockReturnValueOnce(failingOpenStream('EISDIR'))
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader }),
        fakeBlobReader
      )

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'resources/big.bin',
          revision: 'abc123',
        },
      ])

      // Assert
      const result = sut.warnings()
      expect(result).toHaveLength(1)
      expect((result[0] as OutputWriteError).path).toBe(
        'output/resources/big.bin.tmp'
      )
    })

    it('When the tmp of an AugmentedContent with no base cannot be opened, Then execute resolves with one OutputWriteError naming that tmp', async () => {
      // Arrange
      mockCreateWriteStream.mockReturnValueOnce(failingOpenStream('EISDIR'))
      const sut = makeSut()

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.AugmentedContent,
          path: LABELS_PATH,
          writer: async (out: Writable) => {
            out.write('<Translations/>')
          },
        },
      ])

      // Assert
      const result = sut.warnings()
      expect(result).toHaveLength(1)
      expect((result[0] as OutputWriteError).path).toBe(LABELS_TMP)
    })
  })

  describe('Given a large GitCopy blob that triggers escalation', () => {
    it('When getBufferContentOrEscalate rejects with EscalateToStreamingSignal, Then _streamCopyWithAtomicRename pipes into a sibling tmp and renames', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const fakeBlobReader = {
        getBufferContent: vi.fn(),
        getBufferContentOrEscalate: vi.fn(() =>
          Promise.reject(
            new EscalateToStreamingSignal(5_000_000, {
              oid: 'abc123',
              path: 'resources/big.bin',
            })
          )
        ),
        streamContent: vi.fn(() => Readable.from([Buffer.from('BIGBIG')])),
        streamArchive: vi.fn(emptyArchiveStream),
      }
      const stream = createFakeWriteStream()
      mockCreateWriteStream.mockReturnValueOnce(stream)
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader }),
        fakeBlobReader
      )

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'resources/big.bin',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(fakeBlobReader.streamContent).toHaveBeenCalledWith({
        oid: 'abc123',
        path: 'resources/big.bin',
      })
      expect(mockCreateWriteStream).toHaveBeenCalledWith(
        'output/resources/big.bin.tmp'
      )
      expect(mockRename).toHaveBeenCalledWith(
        'output/resources/big.bin.tmp',
        'output/resources/big.bin'
      )
    })

    it('Given a directory with more files than the git-archive threshold, When executed, Then streamArchive entries are piped via sibling tmp + rename', async () => {
      // Arrange — 30 paths above GIT_ARCHIVE_DIR_THRESHOLD (25)
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const filePaths = Array.from({ length: 30 }, (_, i) => `bundle/f${i}.xml`)
      mockFilesUnder.mockReturnValue(filePaths)
      mockBuildIgnoreHelper.mockResolvedValue({
        globalIgnore: {
          ignores: () => false,
        } as unknown as Ignore,
      } as unknown as IgnoreHelper)
      const streamArchiveSpy = vi.fn(async function* () {
        for (const path of filePaths) {
          yield { path, stream: Readable.from([Buffer.from('x')]) }
        }
      })
      mockGetInstance.mockReturnValue({
        getBufferContent: mockGetBufferContent,
        getBufferContentOrEscalate: mockGetBufferContentOrEscalate,
        streamContent: mockStreamContent,
        streamArchive: streamArchiveSpy,
      })
      mockCreateWriteStream.mockImplementation(() => createFakeWriteStream())
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader })
      )

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitDirCopy,
          path: 'bundle',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(streamArchiveSpy).toHaveBeenCalledWith('bundle', 'abc123')
      expect(mockGetBufferContent).not.toHaveBeenCalled()
      expect(mockRename).toHaveBeenCalledTimes(30)
    })

    it('When the streaming pipeline errors, Then the tmp file is unlinked and rename is not invoked', async () => {
      // Arrange
      const work = getWork()
      work.config.to = 'abc123'
      work.config.output = 'output'
      const failingSource = new Readable({
        read() {
          this.destroy(new Error('git stream exploded'))
        },
      })
      const fakeBlobReader = {
        getBufferContent: vi.fn(),
        getBufferContentOrEscalate: vi.fn(() =>
          Promise.reject(
            new EscalateToStreamingSignal(5_000_000, {
              oid: 'abc123',
              path: 'resources/big.bin',
            })
          )
        ),
        streamContent: vi.fn(() => failingSource),
        streamArchive: vi.fn(emptyArchiveStream),
      }
      const stream = createFakeWriteStream()
      mockCreateWriteStream.mockReturnValueOnce(stream)
      const sut = new IOExecutor(
        getContext({ config: work.config, trees: treeReader }),
        fakeBlobReader
      )

      // Act
      await sut.execute([
        {
          kind: CopyOperationKind.GitCopy,
          path: 'resources/big.bin',
          revision: 'abc123',
        },
      ])

      // Assert
      expect(mockRename).not.toHaveBeenCalled()
      expect(mockUnlink).toHaveBeenCalledWith('output/resources/big.bin.tmp')
      expect(sut.warnings()).toEqual([])
    })
  })
})
