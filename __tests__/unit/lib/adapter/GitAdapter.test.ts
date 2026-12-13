'use strict'
import { once } from 'node:events'
import { createReadStream } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import { join, resolve, win32 } from 'node:path'
import { PassThrough } from 'node:stream'

import type { Repository } from '@scolladon/tsgit'
import { openRepository, toSimilarityPercent } from '@scolladon/tsgit'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import GitAdapter, {
  type DiffScopeVerdict,
  type DiffSpec,
} from '../../../../src/adapter/GitAdapter'
import {
  EscalateToStreamingSignal,
  SIZE_THRESHOLD,
} from '../../../../src/adapter/gitBlobReader'
import { EMPTY_TREE_OID } from '../../../../src/constant/gitConstants'
import { MASTER_DETAIL_TAG } from '../../../../src/constant/metadataConstants'
import type { Config } from '../../../../src/types/config'
import {
  NotACommitError,
  RepositoryRefusalError,
} from '../../../../src/utils/errorUtils'
import { sanitizePath } from '../../../../src/utils/fsUtils'
import {
  getLFSObjectContentPath,
  isLFS,
} from '../../../../src/utils/gitLfsHelper'
import { Logger } from '../../../../src/utils/LoggingService'
import type { Pathspec } from '../../../../src/utils/pathspec'
import { sourceDirs } from '../../../__utils__/sourceDirs'

vi.mock('@scolladon/tsgit', () => ({
  openRepository: vi.fn(),
  toSimilarityPercent: vi.fn((score: number) => score),
}))
vi.mock('../../../../src/utils/gitLfsHelper')
vi.mock('node:fs', async () => {
  const actual = await vi.importActual<typeof import('node:fs')>('node:fs')
  return { ...actual, createReadStream: vi.fn() }
})
vi.mock('node:fs/promises')
vi.mock('../../../../src/utils/LoggingService')

const mockOpenRepository = vi.mocked(openRepository)
const mockToSimilarityPercent = vi.mocked(toSimilarityPercent)
const isLFSMocked = vi.mocked(isLFS)
const getLFSObjectContentPathMocked = vi.mocked(getLFSObjectContentPath)
const readFileMocked = vi.mocked(readFile)
const statMocked = vi.mocked(stat)
const createReadStreamMocked = vi.mocked(createReadStream)

// Mirrors the module-private LFS constants in GitAdapter.ts (not exported —
// tests assert the streaming peek against the same literal values).
const LFS_MAGIC = Buffer.from('version https://git-lfs.github.com/spec/v1\n')
const LFS_POINTER_CAP = 1024

// Configurable fake Repository: every tsgit surface GitAdapter touches is a
// per-test vi.fn() so each test shapes only the branches it drives.
type FakeRepo = {
  revParse: ReturnType<typeof vi.fn>
  dispose: ReturnType<typeof vi.fn>
  diff: ReturnType<typeof vi.fn>
  primitives: {
    readObject: ReturnType<typeof vi.fn>
    readBlob: ReturnType<typeof vi.fn>
    flattenTree: ReturnType<typeof vi.fn>
    readTree: ReturnType<typeof vi.fn>
    walkCommits: ReturnType<typeof vi.fn>
    streamBlob: ReturnType<typeof vi.fn>
    mergeBase: ReturnType<typeof vi.fn>
  }
}

const makeFakeRepo = (): FakeRepo => ({
  revParse: vi.fn(),
  dispose: vi.fn().mockResolvedValue(undefined),
  diff: vi.fn(),
  primitives: {
    readObject: vi.fn(),
    readBlob: vi.fn(),
    flattenTree: vi.fn(),
    readTree: vi.fn(),
    walkCommits: vi.fn(),
    streamBlob: vi.fn(),
    mergeBase: vi.fn(),
  },
})

const makeConfig = (overrides: Partial<Config> = {}): Config => ({
  to: 'HEAD',
  from: 'HEAD~1',
  mergeBase: false,
  output: '/out',
  source: sourceDirs('force-app'),
  repo: '/repo',
  ignoreWhitespace: false,
  generateDelta: true,
  ...overrides,
})

// The SUT resolves the pool key to an absolute path with platform resolve() then the posix
// sanitizePath, so an expectation written as a literal would be wrong on
// win32, where resolve('/repo') is 'C:\repo'. Compose it the same way.
const repoKey = (repo: string): string => sanitizePath(resolve(repo))!

// The repository path GitAdapter actually opens and reads from: platform
// resolve() only, no sanitizePath. Reads (openRepository's cwd, the LFS
// joins) must stay platform-native — sanitizePath's posix normalisation
// collapses a win32 UNC root's doubled leading separator, pointing reads at
// the wrong location (see the win32 UNC tests below).
const repoPath = (repo: string): string => resolve(repo)

const asCommit = (tree: string) => ({
  type: 'commit',
  data: { tree, parents: [] },
})

// Distinct from asCommit(): resolveCommit/getMergeBase read `.id` off the
// peeled object, so the fake must carry an `id` matching the oid it was
// read from (real tsgit readObject results always do).
const asCommitAt = (oid: string) => ({
  type: 'commit',
  id: oid,
  data: { tree: `tree-of-${oid}`, parents: [] },
})

// tsgit revParse answers every line `git rev-parse` prints; a plain
// revision prints exactly one object line.
const revParsed = (id: string) => [{ kind: 'object', id, negated: false }]

// resolveCommit peels after revParse, so an "open the repository" smoke call
// needs both stubs: the resolved oid and a commit object carrying that id.
const stubCommit = (repo: FakeRepo, oid: string): void => {
  repo.revParse.mockResolvedValue(revParsed(oid))
  repo.primitives.readObject.mockResolvedValue(asCommitAt(oid))
}

const flatten = (entries: Array<[string, { mode: string; id: string }]>) => ({
  entries: new Map(entries),
})

const drain = async (
  stream: AsyncIterable<Buffer | Uint8Array>
): Promise<Buffer> => {
  const chunks: Buffer[] = []
  for await (const chunk of stream) chunks.push(Buffer.from(chunk))
  return Buffer.concat(chunks)
}

const collect = async <T>(source: AsyncIterable<T>): Promise<T[]> => {
  const out: T[] = []
  for await (const item of source) out.push(item)
  return out
}

// GitAdapter passes Logger.debug a `lazy` closure (see LoggingService.ts),
// not a plain string — the mocked Logger.debug already invokes it once for
// coverage (see src/utils/__mocks__/LoggingService.ts) but discards the
// result. Calling the captured closure ourselves resolves the same content
// so tests can assert on the actual log message rather than just the fact
// that Logger.debug was called.
const resolveLazyCall = (logFn: { mock: { calls: unknown[][] } }): string => {
  const [message] = logFn.mock.calls[0] as [() => string]
  return message()
}

// The verdict is owned by the caller (mirroring RepoGitDiff in production),
// not by the cached GitAdapter singleton — see the concurrency test at the
// end of the 'Given getUnmatchedSourceScopes' block for why that matters.
const freshVerdict = (): DiffScopeVerdict => ({
  changesSeen: 0,
  linesYielded: 0,
})

// The DiffSpec is owned by the caller (RepoGitDiff in production); tests
// that don't care about its exact shape reuse this default and override
// only the field under test.
const DEFAULT_DIFF_SPEC: DiffSpec = {
  from: 'HEAD~1',
  to: 'HEAD',
  detectRenames: false,
  ignoreWhitespace: false,
}

const streamDiff = (
  sut: GitAdapter,
  scopes: readonly Pathspec[] = sourceDirs('force-app'),
  spec: DiffSpec = DEFAULT_DIFF_SPEC
): Promise<string[]> =>
  collect(sut.streamDiffLines({ spec, verdict: freshVerdict(), scopes }))

let fakeRepo: FakeRepo

beforeEach(() => {
  fakeRepo = makeFakeRepo()
  mockOpenRepository.mockResolvedValue(fakeRepo as unknown as Repository)
  mockToSimilarityPercent.mockImplementation((score: number) => score)
  isLFSMocked.mockReturnValue(false)
  statMocked.mockResolvedValue({ size: 0 } as never)
})

afterEach(async () => {
  await GitAdapter.closeAll()
})

describe('GitAdapter', () => {
  describe('Given getInstance', () => {
    it('When called twice with the same repo, Then it returns the same instance', () => {
      // Arrange
      const config = makeConfig()

      // Act
      const first = GitAdapter.getInstance(config)
      const second = GitAdapter.getInstance(config)

      // Assert
      expect(first).toBe(second)
    })

    it('When called again after `to` was rewritten on the same config object, Then it still returns the same instance (regression: GitAdapter is bound to the repo, not the run)', () => {
      // Arrange
      const config = makeConfig()
      const first = GitAdapter.getInstance(config)

      // Act — mutating `to` used to move the pool key, minting a second
      // instance for the same repository.
      config.to = 'HEAD~1'
      const second = GitAdapter.getInstance(config)

      // Assert
      expect(first).toBe(second)
    })

    it('When called with a different repo, Then it returns a different instance', () => {
      // Arrange
      const first = GitAdapter.getInstance(makeConfig({ repo: '/repo-a' }))

      // Act
      const second = GitAdapter.getInstance(makeConfig({ repo: '/repo-b' }))

      // Assert
      expect(first).not.toBe(second)
    })

    it('When two configs reference the same repo through an unnormalised and a normalised path, Then it returns the same instance', () => {
      // Arrange
      const first = GitAdapter.getInstance(makeConfig({ repo: './repo' }))

      // Act
      const second = GitAdapter.getInstance(makeConfig({ repo: 'repo' }))

      // Assert
      expect(first).toBe(second)
    })
  })

  describe('Given repositoryKey', () => {
    it('When read, Then it returns the same absolute, sanitized value used as the pool key', () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: './repo' }))

      // Act
      const result = sut.repositoryKey

      // Assert
      expect(result).toBe(repoKey('./repo'))
    })
  })

  describe('Given getRepo caching', () => {
    it('When multiple methods run against the same instance, Then openRepository is called only once', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'deadbeef')

      // Act
      await sut.resolveCommit('HEAD')
      await sut.resolveCommit('HEAD~1')

      // Assert
      expect(mockOpenRepository).toHaveBeenCalledOnce()
      expect(mockOpenRepository).toHaveBeenCalledWith({
        cwd: repoPath('/repo'),
        trust: 'always',
        hooks: false,
        command: false,
      })
    })
  })

  describe('Given a relative repository path', () => {
    // tsgit 3.5.0's own absolute-path predicate: a leading '/', a UNC '\\',
    // or a drive letter followed by a separator. Asserting against the
    // engine's own rule — not merely "not './'" — is what stops this
    // regressing.
    const TSGIT_ABSOLUTE_PATH = /^(\/|\\\\|[A-Za-z]:[/\\])/

    it('When the repository path is relative, Then openRepository receives an absolute cwd', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: './' }))
      stubCommit(fakeRepo, 'abc')

      // Act
      await sut.resolveCommit('HEAD')

      // Assert
      const [{ cwd }] = mockOpenRepository.mock.calls[0] as [{ cwd: string }]
      expect(cwd).toMatch(TSGIT_ABSOLUTE_PATH)
      expect(cwd).toBe(repoPath('./'))
    })
  })

  describe('Given a repository path sanitizePath would alter', () => {
    // sanitizePath treats a backslash as a path separator (see
    // fsUtils#treatPathSep). On posix a directory segment that happens to
    // contain a literal backslash shows it; on win32 a backslash is already a
    // separator, so the input it alters there is a UNC root, whose leading
    // `\\` it collapses. Reads (openRepository's cwd, and the LFS object read
    // below) must stay on the unsanitized, platform-form path — never the
    // posix-only pool key.
    const backslashRepo =
      process.platform === 'win32'
        ? String.raw`\\server\share\repo`
        : String.raw`/repo\name`

    it('When the repository path contains a character sanitizePath would treat as a separator, Then openRepository still receives the unsanitized platform-form path', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: backslashRepo }))
      stubCommit(fakeRepo, 'abc')

      // Act
      await sut.resolveCommit('HEAD')

      // Assert
      const [{ cwd }] = mockOpenRepository.mock.calls[0] as [{ cwd: string }]
      expect(cwd).toBe(repoPath(backslashRepo))
      expect(cwd).not.toBe(repoKey(backslashRepo))
    })

    it('When an LFS-backed blob is read from that repository, Then the object file is read from the unsanitized platform-form path', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: backslashRepo }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'blob-1',
        content: new Uint8Array(Buffer.from('pointer')),
      })
      isLFSMocked.mockReturnValue(true)
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/aabb'
      )
      readFileMocked.mockResolvedValue(Buffer.from('resolved-content') as never)

      // Act
      await sut.getBufferContent({ path: 'force-app/foo.cls', oid: 'HEAD' })

      // Assert
      expect(readFileMocked).toHaveBeenCalledWith(
        join(repoPath(backslashRepo), '.git/lfs/objects/aa/bb/aabb')
      )
      expect(readFileMocked).not.toHaveBeenCalledWith(
        join(repoKey(backslashRepo), '.git/lfs/objects/aa/bb/aabb')
      )
    })
  })

  // Why the key/repoPath split exists, in executable form. The behavioral
  // guard is the backslash-repo pair above: those drive GitAdapter itself
  // and fail on linux if a read ever goes back to the pool key. This case
  // pins the sgd-side reason a UNC root cannot survive that key, which no
  // CI leg can reach (none of the 9 has a UNC share).
  describe('Given a win32 UNC repository path', () => {
    const uncInput = String.raw`\\srv\share\co`

    it('When the normalised pool key is derived from a UNC path, Then its doubled leading separator collapses to one (why reads must use the platform-form path, not the pool key)', () => {
      // Arrange
      const uncRepoPath = win32.resolve(uncInput)

      // Act
      const poolKey = sanitizePath(uncRepoPath)!

      // Assert
      expect(poolKey.startsWith('//')).toBe(false)
      expect(poolKey).not.toBe(uncRepoPath)
    })
  })

  describe('Given close', () => {
    it('When the repo was never opened, Then close resolves without disposing anything', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())

      // Act
      await sut.close()

      // Assert — the early return must skip the disposal path outright, not
      // fall into it and rely on the catch to absorb a null handle: that
      // would log a failure for a repository that was simply never opened.
      expect(fakeRepo.dispose).not.toHaveBeenCalled()
      expect(Logger.debug).not.toHaveBeenCalled()
    })

    it('When the repo was opened, Then close disposes it and clears the handle', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'abc')
      await sut.resolveCommit('HEAD')

      // Act
      await sut.close()

      // Assert
      expect(fakeRepo.dispose).toHaveBeenCalledOnce()
    })

    it('When the cached handle is a failed open, Then close resolves, logs the reason and drops the handle', async () => {
      // Arrange
      const openFailure = new Error(
        'INVALID_OPTION: invalid option: cwd — must be an absolute path'
      )
      mockOpenRepository.mockRejectedValue(openFailure)
      const sut = GitAdapter.getInstance(makeConfig())
      await sut.resolveCommit('HEAD').catch(() => undefined)

      // Act
      const result = await sut.close().catch((thrown: unknown) => thrown)

      // Assert
      expect(result).toBeUndefined()
      expect(resolveLazyCall(vi.mocked(Logger.debug))).toBe(
        `GitAdapter.close: releasing '${repoKey('/repo')}' failed: INVALID_OPTION: invalid option: cwd — must be an absolute path`
      )
    })

    it('When the cached handle opened successfully but repo.dispose() rejects, Then close resolves and logs the dispose failure (not a missing-handle message)', async () => {
      // Arrange — a real dispose failure is a resource-release problem,
      // the opposite of "no disposable repository handle": the log text
      // must name what actually happened instead of contradicting it.
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'abc')
      await sut.resolveCommit('HEAD')
      fakeRepo.dispose.mockRejectedValue(new Error('dispose boom'))

      // Act
      const result = await sut.close().catch((thrown: unknown) => thrown)

      // Assert
      expect(result).toBeUndefined()
      expect(resolveLazyCall(vi.mocked(Logger.debug))).toBe(
        `GitAdapter.close: releasing '${repoKey('/repo')}' failed: dispose boom`
      )
    })

    it('When close has run over a failed open, Then the next operation opens the repository again', async () => {
      // Arrange
      const openFailure = new Error(
        'INVALID_OPTION: invalid option: cwd — must be an absolute path'
      )
      mockOpenRepository.mockRejectedValue(openFailure)
      const sut = GitAdapter.getInstance(makeConfig())
      await sut.resolveCommit('HEAD').catch(() => undefined)
      await sut.close().catch(() => undefined)
      mockOpenRepository.mockResolvedValue(fakeRepo as unknown as Repository)
      stubCommit(fakeRepo, 'abc')

      // Act
      const result = await sut.resolveCommit('HEAD')

      // Assert
      expect(mockOpenRepository).toHaveBeenCalledTimes(2)
      expect(result).toBe('abc')
    })
  })

  describe('Given closeAll', () => {
    it('When multiple instances are open, Then it closes each and clears the instance map', async () => {
      // Arrange
      const secondRepo = makeFakeRepo()
      mockOpenRepository.mockResolvedValueOnce(
        fakeRepo as unknown as Repository
      )
      mockOpenRepository.mockResolvedValueOnce(
        secondRepo as unknown as Repository
      )
      stubCommit(fakeRepo, 'abc')
      stubCommit(secondRepo, 'def')
      const first = GitAdapter.getInstance(makeConfig())
      const second = GitAdapter.getInstance(makeConfig({ repo: '/repo-2' }))
      await first.resolveCommit('HEAD')
      await second.resolveCommit('HEAD~1')

      // Act
      await GitAdapter.closeAll()

      // Assert
      expect(fakeRepo.dispose).toHaveBeenCalledOnce()
      expect(secondRepo.dispose).toHaveBeenCalledOnce()
      expect(GitAdapter.getInstance(makeConfig())).not.toBe(first)
    })

    it('When one pooled instance holds a failed open, Then closeAll resolves and still clears the pool', async () => {
      // Arrange
      const openFailure = new Error(
        'INVALID_OPTION: invalid option: cwd — must be an absolute path'
      )
      mockOpenRepository.mockResolvedValueOnce(
        fakeRepo as unknown as Repository
      )
      mockOpenRepository.mockRejectedValueOnce(openFailure)
      stubCommit(fakeRepo, 'abc')
      const first = GitAdapter.getInstance(makeConfig())
      const second = GitAdapter.getInstance(makeConfig({ repo: '/repo-2' }))
      await first.resolveCommit('HEAD')
      await second.resolveCommit('HEAD~1').catch(() => undefined)

      // Act
      const result = await GitAdapter.closeAll().catch(
        (thrown: unknown) => thrown
      )

      // Assert
      expect(result).toBeUndefined()
      expect(fakeRepo.dispose).toHaveBeenCalledOnce()
      expect(GitAdapter.getInstance(makeConfig())).not.toBe(first)
    })
  })

  describe('Given resolveCommit', () => {
    it('When the revision names a commit, Then it resolves the commit id after one readObject', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommitAt('commit-oid'))

      // Act
      const result = await sut.resolveCommit('HEAD')

      // Assert
      expect(result).toBe('commit-oid')
      expect(fakeRepo.revParse).toHaveBeenCalledWith('HEAD')
      expect(fakeRepo.primitives.readObject).toHaveBeenCalledOnce()
      expect(fakeRepo.primitives.readObject).toHaveBeenCalledWith('commit-oid')
    })

    it('When the revision is a two-deep annotated tag, Then it resolves the tagged commit id, not the tag oid', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('tag-oid'))
      fakeRepo.primitives.readObject.mockImplementation((oid: string) => {
        if (oid === 'tag-oid') {
          return Promise.resolve({
            type: 'tag',
            data: { object: 'nested-tag-oid' },
          })
        }
        if (oid === 'nested-tag-oid') {
          return Promise.resolve({
            type: 'tag',
            data: { object: 'commit-oid' },
          })
        }
        return Promise.resolve(asCommitAt(oid))
      })

      // Act
      const result = await sut.resolveCommit('v-nested')

      // Assert
      expect(result).toBe('commit-oid')
      expect(fakeRepo.primitives.readObject).toHaveBeenCalledTimes(3)
    })

    it('When the revision resolves to a tree, Then it rejects with a NotACommitError naming the typed revision, not the oid', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('tree-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue({
        type: 'tree',
        data: {},
      })

      // Act
      const error = await sut
        .resolveCommit('HEAD^{tree}')
        .catch((thrown: unknown) => thrown)

      // Assert
      expect(error).toBeInstanceOf(NotACommitError)
      expect((error as NotACommitError).objectType).toBe('tree')
      expect((error as Error).message).toContain("'HEAD^{tree}'")
      expect((error as Error).message).not.toContain('tree-oid')
    })

    it('When an annotated tag peels to a blob, Then it rejects with a NotACommitError of kind blob', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('tag-oid'))
      fakeRepo.primitives.readObject
        .mockResolvedValueOnce({
          type: 'tag',
          data: { object: 'blob-oid' },
        })
        .mockResolvedValueOnce({
          type: 'blob',
          data: {},
        })

      // Act
      const error = await sut
        .resolveCommit('v1.0.0')
        .catch((thrown: unknown) => thrown)

      // Assert
      expect(error).toBeInstanceOf(NotACommitError)
      expect((error as NotACommitError).objectType).toBe('blob')
      expect((error as Error).message).toContain("'v1.0.0'")
    })

    it.each([
      [
        'a range',
        'A..B',
        [...revParsed('b-oid'), { kind: 'object', id: 'a-oid', negated: true }],
      ],
      ['an exclusion', '^A', [{ kind: 'object', id: 'a-oid', negated: true }]],
      [
        'a working-tree path',
        'force-app',
        [{ kind: 'path', path: 'force-app' }],
      ],
      ['nothing', '', []],
    ])(
      'When the revision names %s, Then it rejects as not a single revision without reading any object',
      async (_, revision, entries) => {
        // Arrange
        const sut = GitAdapter.getInstance(makeConfig())
        fakeRepo.revParse.mockResolvedValue(entries)

        // Act
        const error = await sut
          .resolveCommit(revision)
          .catch((thrown: unknown) => thrown)

        // Assert
        expect((error as Error).message).toBe(
          `git operation failed: '${revision}' does not name a single revision`
        )
        expect(fakeRepo.primitives.readObject).not.toHaveBeenCalled()
      }
    )

    it('When repo.revParse rejects with a raw tsgit error, Then it rejects with the mapped error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue(
        Object.assign(new Error('object not found: bad-ref'), {
          data: { code: 'OBJECT_NOT_FOUND' },
        })
      )

      // Act
      const error = await sut
        .resolveCommit('bad-ref')
        .catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).toBe('bad-ref: not a valid git revision')
      expect((error as Error).message).not.toContain('OBJECT_NOT_FOUND')
      expect(error).not.toBeInstanceOf(NotACommitError)
    })

    it('When an annotated tag points at an object the store does not hold, Then it rejects as not-a-valid-revision, not as a non-commit', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('tag-oid'))
      fakeRepo.primitives.readObject
        .mockResolvedValueOnce({
          type: 'tag',
          data: { object: 'gone-oid' },
        })
        .mockRejectedValueOnce(
          Object.assign(new Error('object not found: gone-oid'), {
            data: { code: 'OBJECT_NOT_FOUND' },
          })
        )

      // Act
      const error = await sut
        .resolveCommit('v-annot')
        .catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).toBe('v-annot: not a valid git revision')
      expect(error).not.toBeInstanceOf(NotACommitError)
    })

    it('When tsgit refuses to open the repository, Then it rejects with a RepositoryRefusalError', async () => {
      // Arrange
      mockOpenRepository.mockRejectedValue(
        Object.assign(new Error('not a git repository: repo'), {
          data: { code: 'NOT_A_REPOSITORY' },
        })
      )
      const sut = GitAdapter.getInstance(makeConfig())

      // Act
      const error = await sut
        .resolveCommit('HEAD')
        .catch((thrown: unknown) => thrown)

      // Assert
      expect(error).toBeInstanceOf(RepositoryRefusalError)
      expect((error as Error).message).toBe(
        `'${repoKey('/repo')}' is not a git repository`
      )
    })

    it('When a ref resolves to an oid the store does not hold, Then it rejects naming the typed ref as not a valid revision', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('a'.repeat(40)))
      fakeRepo.primitives.readObject.mockRejectedValue(
        Object.assign(new Error('object not found: ghost-oid'), {
          data: { code: 'OBJECT_NOT_FOUND' },
        })
      )

      // Act
      const error = await sut
        .resolveCommit('ghost')
        .catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).toBe('ghost: not a valid git revision')
      expect(error).not.toBeInstanceOf(NotACommitError)
    })
  })

  describe('Given getMergeBase', () => {
    beforeEach(() => {
      // getMergeBase now resolves both revisions via repo.revParse before
      // peeling (indexRevision's cast-free idiom) — identity pass-through
      // keeps every existing test's oid-shaped literals meaningful.
      fakeRepo.revParse.mockImplementation((ref: string) =>
        Promise.resolve(revParsed(ref))
      )
    })

    it('When both refs resolve to commits, Then it calls primitives.mergeBase with both commit ids and returns the first result', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.primitives.readObject.mockImplementation((oid: string) =>
        Promise.resolve(asCommitAt(oid))
      )
      fakeRepo.primitives.mergeBase.mockResolvedValue(['base-oid'])

      // Act
      const result = await sut.getMergeBase('from-oid', 'to-oid')

      // Assert
      expect(result).toBe('base-oid')
      expect(fakeRepo.primitives.mergeBase).toHaveBeenCalledWith([
        'from-oid',
        'to-oid',
      ])
    })

    it('When primitives.mergeBase resolves several candidate bases (criss-cross history), Then it returns only the first, matching git merge-base without --all', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.primitives.readObject.mockImplementation((oid: string) =>
        Promise.resolve(asCommitAt(oid))
      )
      fakeRepo.primitives.mergeBase.mockResolvedValue([
        'first-base-oid',
        'second-base-oid',
      ])

      // Act
      const result = await sut.getMergeBase('from-oid', 'to-oid')

      // Assert
      expect(result).toBe('first-base-oid')
    })

    it('When primitives.mergeBase resolves an empty array, Then it resolves to undefined without throwing', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.primitives.readObject.mockImplementation((oid: string) =>
        Promise.resolve(asCommitAt(oid))
      )
      fakeRepo.primitives.mergeBase.mockResolvedValue([])

      // Act
      const result = await sut.getMergeBase('from-oid', 'to-oid')

      // Assert
      expect(result).toBeUndefined()
    })

    it('When primitives.mergeBase rejects with a raw tsgit error, Then it rejects with the mapped error using the "from...to" context', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.primitives.readObject.mockImplementation((oid: string) =>
        Promise.resolve(asCommitAt(oid))
      )
      fakeRepo.primitives.mergeBase.mockRejectedValue(
        Object.assign(new Error('object not found'), {
          data: { code: 'OBJECT_NOT_FOUND' },
        })
      )

      // Act
      const error = await sut
        .getMergeBase('from-oid', 'to-oid')
        .catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).toBe(
        'from-oid...to-oid: not a valid git revision'
      )
    })

    it('When "from" is an annotated tag oid, Then it peels to the tagged commit before calling primitives.mergeBase', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.primitives.readObject.mockImplementation((oid: string) => {
        if (oid === 'tag-oid') {
          return Promise.resolve({
            type: 'tag',
            data: { object: 'commit-oid' },
          })
        }
        return Promise.resolve(asCommitAt(oid))
      })
      fakeRepo.primitives.mergeBase.mockResolvedValue(['base-oid'])

      // Act
      await sut.getMergeBase('tag-oid', 'to-oid')

      // Assert
      expect(fakeRepo.primitives.mergeBase).toHaveBeenCalledWith([
        'commit-oid',
        'to-oid',
      ])
    })

    it('When a ref is a two-deep tag chain, Then it peels through both tags to the terminal commit', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.primitives.readObject.mockImplementation((oid: string) => {
        if (oid === 'tag-oid') {
          return Promise.resolve({
            type: 'tag',
            data: { object: 'nested-tag-oid' },
          })
        }
        if (oid === 'nested-tag-oid') {
          return Promise.resolve({
            type: 'tag',
            data: { object: 'commit-oid' },
          })
        }
        return Promise.resolve(asCommitAt(oid))
      })
      fakeRepo.primitives.mergeBase.mockResolvedValue(['base-oid'])

      // Act
      await sut.getMergeBase('tag-oid', 'to-oid')

      // Assert
      expect(fakeRepo.primitives.mergeBase).toHaveBeenCalledWith([
        'commit-oid',
        'to-oid',
      ])
    })

    it('When both oids already resolve to commits, Then the peel loop does not iterate and the oids pass through unchanged', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.primitives.readObject.mockImplementation((oid: string) =>
        Promise.resolve(asCommitAt(oid))
      )
      fakeRepo.primitives.mergeBase.mockResolvedValue(['base-oid'])

      // Act
      await sut.getMergeBase('commit-a', 'commit-b')

      // Assert
      expect(fakeRepo.primitives.readObject).toHaveBeenCalledTimes(2)
      expect(fakeRepo.primitives.mergeBase).toHaveBeenCalledWith([
        'commit-a',
        'commit-b',
      ])
    })

    it('When an oid peels to a non-commit object, Then it rejects with a NotACommitError naming the label and the kind', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.primitives.readObject.mockImplementation((oid: string) => {
        if (oid === 'tree-oid') {
          return Promise.resolve({ type: 'tree', data: {} })
        }
        return Promise.resolve(asCommitAt(oid))
      })

      // Act
      const error = await sut
        .getMergeBase('tree-oid', 'to-oid')
        .catch((thrown: unknown) => thrown)

      // Assert — the typed error, not a wrapped string: the mapper returns
      // sgd's own errors by identity, so the type is what proves nothing
      // rewrapped it on the way out.
      expect(error).toBeInstanceOf(NotACommitError)
      expect((error as NotACommitError).objectType).toBe('tree')
      expect((error as Error).message).toBe(
        "'tree-oid' does not resolve to a commit (it is a tree)"
      )
    })

    it('When "to" is an annotated tag oid, Then it peels to the tagged commit before calling primitives.mergeBase', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.primitives.readObject.mockImplementation((oid: string) => {
        if (oid === 'tag-oid') {
          return Promise.resolve({
            type: 'tag',
            data: { object: 'commit-oid' },
          })
        }
        return Promise.resolve(asCommitAt(oid))
      })
      fakeRepo.primitives.mergeBase.mockResolvedValue(['base-oid'])

      // Act
      await sut.getMergeBase('from-oid', 'tag-oid')

      // Assert
      expect(fakeRepo.primitives.mergeBase).toHaveBeenCalledWith([
        'from-oid',
        'commit-oid',
      ])
    })

    it('When revParse resolves each ref to a different oid, Then it calls primitives.mergeBase with the resolved oids, not the raw refs', async () => {
      // Arrange — overrides the describe-level identity pass-through:
      // proves getMergeBase actually plumbs revParse's result through
      // peelToCommit rather than treating the raw ref strings as
      // already-resolved oids. Reverting to the old `as ObjectId` casts
      // would call peelToCommit/mergeBase with 'from'/'to' verbatim and
      // this assertion would fail.
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockImplementation((ref: string) =>
        Promise.resolve(revParsed(`${ref}-oid`))
      )
      fakeRepo.primitives.readObject.mockImplementation((oid: string) =>
        Promise.resolve(asCommitAt(oid))
      )
      fakeRepo.primitives.mergeBase.mockResolvedValue(['base-oid'])

      // Act
      await sut.getMergeBase('from', 'to')

      // Assert
      expect(fakeRepo.revParse).toHaveBeenCalledWith('from')
      expect(fakeRepo.revParse).toHaveBeenCalledWith('to')
      expect(fakeRepo.primitives.mergeBase).toHaveBeenCalledWith([
        'from-oid',
        'to-oid',
      ])
    })

    it('When repo.revParse rejects with a raw tsgit error, Then it rejects with the mapped error using the "from...to" context', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue(
        Object.assign(new Error('object not found: bad-ref'), {
          data: { code: 'OBJECT_NOT_FOUND' },
        })
      )

      // Act
      const error = await sut
        .getMergeBase('bad-ref', 'to-oid')
        .catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).toBe(
        'bad-ref...to-oid: not a valid git revision'
      )
    })
  })

  describe('Given getRootFileContent', () => {
    it('When the root tree holds the file as a blob, Then it resolves its utf8 content', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'commit-oid')
      fakeRepo.primitives.readTree.mockResolvedValue({
        entries: [{ name: 'sfdx-project.json', mode: '100644', id: 'b1' }],
      })
      fakeRepo.primitives.readBlob.mockResolvedValue({
        content: Buffer.from('{}'),
      })

      // Act
      const result = await sut.getRootFileContent('HEAD', 'sfdx-project.json')

      // Assert
      expect(result).toBe('{}')
      expect(fakeRepo.primitives.readTree).toHaveBeenCalledWith(
        'tree-of-commit-oid'
      )
      expect(fakeRepo.primitives.readBlob).toHaveBeenCalledWith('b1')
    })

    it('When the root tree has no such entry, Then it resolves undefined and reads no blob', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'commit-oid')
      fakeRepo.primitives.readTree.mockResolvedValue({
        entries: [{ name: 'README.md', mode: '100644', id: 'b1' }],
      })

      // Act
      const result = await sut.getRootFileContent('HEAD', 'sfdx-project.json')

      // Assert
      expect(result).toBeUndefined()
      expect(fakeRepo.primitives.readBlob).not.toHaveBeenCalled()
    })

    it('When the name matches a tree entry, Then it resolves undefined', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'commit-oid')
      fakeRepo.primitives.readTree.mockResolvedValue({
        entries: [{ name: 'sfdx-project.json', mode: '040000', id: 't1' }],
      })

      // Act
      const result = await sut.getRootFileContent('HEAD', 'sfdx-project.json')

      // Assert
      expect(result).toBeUndefined()
      expect(fakeRepo.primitives.readBlob).not.toHaveBeenCalled()
    })

    it('When readTree rejects with a raw tsgit error, Then it rejects with the mapped error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'commit-oid')
      fakeRepo.primitives.readTree.mockRejectedValue(
        Object.assign(new Error('object not found: tree'), {
          data: { code: 'OBJECT_NOT_FOUND' },
        })
      )

      // Act
      const error = await sut
        .getRootFileContent('bad-ref', 'sfdx-project.json')
        .catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).toBe('bad-ref: not a valid git revision')
    })
  })

  describe('Given getBlobIds', () => {
    it('When called, Then it resolves the path to blob id map of the revision', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'commit-oid')
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['a.cls', { mode: '100644', id: 'x' }],
          ['dir', { mode: '040000', id: 'd' }],
        ])
      )

      // Act
      const result = await sut.getBlobIds('HEAD')

      // Assert
      expect(new Map(result)).toEqual(new Map([['a.cls', 'x']]))
    })

    it('When buildTreeIndex already indexed the revision, Then flattenTree is not called again', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'commit-oid')
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['a.cls', { mode: '100644', id: 'x' }]])
      )
      await sut.buildTreeIndex('HEAD', [])

      // Act
      await sut.getBlobIds('HEAD')

      // Assert
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledOnce()
    })

    it('When flattenTree rejects, Then it rejects mapped and a later call flattens again', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      stubCommit(fakeRepo, 'commit-oid')
      fakeRepo.primitives.flattenTree
        .mockRejectedValueOnce(
          Object.assign(new Error('object not found: tree'), {
            data: { code: 'OBJECT_NOT_FOUND' },
          })
        )
        .mockResolvedValueOnce(
          flatten([['a.cls', { mode: '100644', id: 'x' }]])
        )

      // Act
      const error = await sut.getBlobIds('HEAD').catch((e: unknown) => e)
      const retried = await sut.getBlobIds('HEAD')

      // Assert
      expect((error as Error).message).toBe('HEAD: not a valid git revision')
      expect(retried.get('a.cls')).toBe('x')
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledTimes(2)
    })
  })

  describe('Given buildTreeIndex', () => {
    it('When called twice for the same revision, Then it returns a distinct TreeIndex each time (no caching — the caller owns that)', async () => {
      // Arrange — GitAdapter no longer caches a tree index: buildTreeIndex
      // returns a fresh TreeIndex to its caller on every call (the
      // per-revision blob walk underneath is still memoized via
      // indexRevision/blobIdIndex — see 'Given getBufferContent' — but the
      // TreeIndex built from it is not memoized; that is the caller's job).
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )

      // Act
      const first = await sut.buildTreeIndex('HEAD', [])
      const second = await sut.buildTreeIndex('HEAD', [])

      // Assert
      expect(first).not.toBe(second)
      expect(second!.getFilesPath('')).toEqual(['force-app/foo.cls'])
    })

    it('When scopePaths are provided, Then only in-scope paths are indexed (ROOT_PATHS stripped)', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/foo.cls', { mode: '100644', id: 'blob-1' }],
          ['other/bar.cls', { mode: '100644', id: 'blob-2' }],
        ])
      )

      // Act — '.' is a ROOT_PATHS marker and must be dropped from the
      // scope filter rather than matching everything.
      const index = await sut.buildTreeIndex('HEAD', ['.', 'force-app'])

      // Assert
      expect(index!.getFilesPath('')).toEqual(['force-app/foo.cls'])
    })

    it('When scopePaths are only ROOT_PATHS markers, Then the index is unfiltered (whole-repo)', async () => {
      // Arrange — './', '.' and '' must all canonicalise to "no scope
      // filter" rather than matching nothing.
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/foo.cls', { mode: '100644', id: 'blob-1' }],
          ['other/bar.cls', { mode: '100644', id: 'blob-2' }],
        ])
      )

      // Act
      const index = await sut.buildTreeIndex('HEAD', ['./'])

      // Assert
      expect(index!.getFilesPath('').sort()).toEqual(
        ['force-app/foo.cls', 'other/bar.cls'].sort()
      )
    })

    it('When indexing the revision fails, Then buildTreeIndex resolves to undefined', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue(new Error('boom'))

      // Act
      const index = await sut.buildTreeIndex('BAD', [])

      // Assert
      expect(index).toBeUndefined()
    })

    it('When indexing the revision fails, Then it logs the tree-walk failure with the revision and the underlying error message', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue(new Error('boom'))

      // Act
      await sut.buildTreeIndex('BAD', [])

      // Assert
      expect(resolveLazyCall(vi.mocked(Logger.debug))).toBe(
        "buildTreeIndex: tree walk for 'BAD' failed: boom"
      )
    })

    it('When two calls use different scopes for the same revision, Then each returns an independent index scoped to its own call', async () => {
      // Arrange — regression coverage for concurrent runs against the
      // repo-wide GitAdapter pool: same revision, different --source-dir
      // scopes. There is no shared bucket to leak between them any more —
      // each call gets a plain, caller-owned TreeIndex object.
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/foo.cls', { mode: '100644', id: 'blob-1' }],
          ['other/bar.cls', { mode: '100644', id: 'blob-2' }],
        ])
      )

      // Act
      const narrow = await sut.buildTreeIndex('HEAD', ['force-app'])
      const broad = await sut.buildTreeIndex('HEAD', [])

      // Assert
      expect(narrow!.getFilesPath('')).toEqual(['force-app/foo.cls'])
      expect(broad!.getFilesPath('').sort()).toEqual(
        ['force-app/foo.cls', 'other/bar.cls'].sort()
      )
    })
  })

  describe('Given getBufferContent', () => {
    it('When the blob is not LFS, Then it returns the raw blob content', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'blob-1',
        content: new Uint8Array(Buffer.from('hello')),
      })

      // Act
      const result = await sut.getBufferContent({
        path: 'force-app/foo.cls',
        oid: 'HEAD',
      })

      // Assert
      expect(result).toEqual(Buffer.from('hello'))
      expect(fakeRepo.primitives.readBlob).toHaveBeenCalledWith('blob-1')
    })

    it('When the blob is an LFS pointer, Then it resolves the content from the LFS object file', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'blob-1',
        content: new Uint8Array(Buffer.from('pointer')),
      })
      isLFSMocked.mockReturnValue(true)
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/aabb'
      )
      readFileMocked.mockResolvedValue(Buffer.from('resolved-content') as never)

      // Act
      const result = await sut.getBufferContent({
        path: 'force-app/foo.cls',
        oid: 'HEAD',
      })

      // Assert
      expect(result).toEqual(Buffer.from('resolved-content'))
      expect(readFileMocked).toHaveBeenCalledWith(
        join(repoPath('/repo'), '.git/lfs/objects/aa/bb/aabb')
      )
    })

    it('When the same revision is requested twice, Then the tree is flattened only once (index cached)', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/foo.cls', { mode: '100644', id: 'blob-1' }],
          ['force-app/bar.cls', { mode: '100644', id: 'blob-2' }],
        ])
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'blob-1',
        content: new Uint8Array(Buffer.from('x')),
      })

      // Act
      await sut.getBufferContent({ path: 'force-app/foo.cls', oid: 'HEAD' })
      await sut.getBufferContent({ path: 'force-app/bar.cls', oid: 'HEAD' })

      // Assert
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledOnce()
    })

    it('When the revision resolves to a non-commit object, Then it rejects with a descriptive error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('tree-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue({
        type: 'tree',
        data: {},
      })

      // Act & Assert
      await expect(
        sut.getBufferContent({ path: 'force-app/foo.cls', oid: 'HEAD' })
      ).rejects.toThrow("'HEAD' does not resolve to a commit")
    })

    it('When the revision is an annotated tag, Then the tag chain is peeled down to the tagged commit', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('tag-oid'))
      fakeRepo.primitives.readObject
        .mockResolvedValueOnce({
          type: 'tag',
          data: { object: 'nested-tag-oid' },
        })
        .mockResolvedValueOnce({
          type: 'tag',
          data: { object: 'commit-oid' },
        })
        .mockResolvedValueOnce(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      // Act
      const index = await sut.buildTreeIndex('v1.0.0', [])

      // Assert
      expect(index!.getFilesPath('')).toEqual(['force-app/foo.cls'])
      expect(fakeRepo.primitives.readObject).toHaveBeenCalledWith('commit-oid')
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledWith('tree-oid')
    })

    it('When an annotated tag peels to a non-commit object, Then it rejects with a descriptive error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('tag-oid'))
      fakeRepo.primitives.readObject
        .mockResolvedValueOnce({
          type: 'tag',
          data: { object: 'blob-oid' },
        })
        .mockResolvedValueOnce({
          type: 'blob',
          data: {},
        })

      // Act & Assert
      await expect(
        sut.getBufferContent({ path: 'force-app/foo.cls', oid: 'v1.0.0' })
      ).rejects.toThrow("'v1.0.0' does not resolve to a commit")
    })

    it('When the path is not present in the indexed tree, Then it rejects with a not-found error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(flatten([]))

      // Act & Assert
      await expect(
        sut.getBufferContent({ path: 'missing.cls', oid: 'HEAD' })
      ).rejects.toThrow("Path 'missing.cls' not found at 'HEAD'")
    })

    it('When the flattened tree mixes blob and non-blob modes, Then only blob-bearing entries resolve (gitlinks and trees excluded)', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/foo.cls', { mode: '100644', id: 'blob-1' }],
          ['force-app/script.sh', { mode: '100755', id: 'blob-2' }],
          ['force-app/link', { mode: '120000', id: 'blob-3' }],
          ['force-app/dir', { mode: '40000', id: 'tree-2' }],
          ['submodule', { mode: '160000', id: 'gitlink-1' }],
        ])
      )

      // Act
      const index = await sut.buildTreeIndex('HEAD', [])
      const files = index!.getFilesPath('')

      // Assert
      expect(files.sort()).toEqual(
        ['force-app/foo.cls', 'force-app/link', 'force-app/script.sh'].sort()
      )
    })

    it('When a flattened tree path uses backslash separators, Then it is normalized to forward slashes', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app\\foo.cls', { mode: '100644', id: 'blob-1' }]])
      )

      // Act
      const index = await sut.buildTreeIndex('HEAD', [])
      const files = index!.getFilesPath('')

      // Assert
      expect(files).toEqual(['force-app/foo.cls'])
    })

    it('When resolving the revision rejects with a raw tsgit error, Then getBufferContent rejects with the mapped error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue(
        Object.assign(new Error('object not found: bad-oid'), {
          data: { code: 'OBJECT_NOT_FOUND' },
        })
      )

      // Act
      const error = await sut
        .getBufferContent({ path: 'force-app/foo.cls', oid: 'bad-oid' })
        .catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).toBe('bad-oid: not a valid git revision')
      expect((error as Error).message).not.toContain('OBJECT_NOT_FOUND')
    })
  })

  describe('Given getBufferContentOrEscalate', () => {
    it('When the accumulated blob stays under SIZE_THRESHOLD, Then it resolves with the concatenated content', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([
        Buffer.from('escal'),
        Buffer.from('ate-me'),
      ])

      // Act
      const result = await sut.getBufferContentOrEscalate({
        path: 'force-app/foo.cls',
        oid: 'HEAD',
      })

      // Assert
      expect(result).toEqual(Buffer.from('escalate-me'))
      expect(fakeRepo.primitives.streamBlob).toHaveBeenCalledWith('blob-1')
    })

    it('When the accumulated content is an LFS pointer under the threshold, Then it resolves the content from the LFS object file', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([Buffer.from('pointer')])
      isLFSMocked.mockReturnValue(true)
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/aabb'
      )
      statMocked.mockResolvedValue({ size: 42 } as never)
      readFileMocked.mockResolvedValue(Buffer.from('resolved-content') as never)

      // Act
      const result = await sut.getBufferContentOrEscalate({
        path: 'force-app/foo.cls',
        oid: 'HEAD',
      })

      // Assert
      expect(result).toEqual(Buffer.from('resolved-content'))
      expect(readFileMocked).toHaveBeenCalledWith(
        join(repoPath('/repo'), '.git/lfs/objects/aa/bb/aabb')
      )
    })

    it('When the resolved LFS object is exactly SIZE_THRESHOLD, Then it resolves without escalating', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([Buffer.from('pointer')])
      isLFSMocked.mockReturnValue(true)
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/aabb'
      )
      statMocked.mockResolvedValue({ size: SIZE_THRESHOLD } as never)
      readFileMocked.mockResolvedValue(Buffer.from('boundary-content') as never)

      // Act
      const result = await sut.getBufferContentOrEscalate({
        path: 'force-app/foo.cls',
        oid: 'HEAD',
      })

      // Assert
      expect(result).toEqual(Buffer.from('boundary-content'))
    })

    it('When the resolved LFS object exceeds SIZE_THRESHOLD, Then it rejects with an EscalateToStreamingSignal sized from the object file', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([Buffer.from('pointer')])
      isLFSMocked.mockReturnValue(true)
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/aabb'
      )
      statMocked.mockResolvedValue({ size: SIZE_THRESHOLD + 1 } as never)
      const forRef = { path: 'force-app/foo.cls', oid: 'HEAD' }

      // Act
      const error = await sut
        .getBufferContentOrEscalate(forRef)
        .catch((thrown: unknown) => thrown)

      // Assert
      expect(error).toBeInstanceOf(EscalateToStreamingSignal)
      expect((error as EscalateToStreamingSignal).size).toBe(SIZE_THRESHOLD + 1)
      expect(readFileMocked).not.toHaveBeenCalled()
    })

    it('When the accumulated blob exceeds SIZE_THRESHOLD, Then it rejects with an EscalateToStreamingSignal carrying the size and ref', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/big.bin', { mode: '100644', id: 'blob-big' }]])
      )
      const oversizedChunk = Buffer.alloc(SIZE_THRESHOLD + 1, 0x61)
      fakeRepo.primitives.streamBlob.mockResolvedValue([oversizedChunk])
      const forRef = { path: 'force-app/big.bin', oid: 'HEAD' }

      // Act
      const error = await sut
        .getBufferContentOrEscalate(forRef)
        .catch((thrown: unknown) => thrown)

      // Assert
      expect(error).toBeInstanceOf(EscalateToStreamingSignal)
      expect((error as EscalateToStreamingSignal).size).toBe(SIZE_THRESHOLD + 1)
      expect((error as EscalateToStreamingSignal).ref).toEqual(forRef)
      expect((error as EscalateToStreamingSignal).name).toBe(
        'EscalateToStreamingSignal'
      )
    })

    it('When the accumulated blob length is exactly SIZE_THRESHOLD, Then it resolves without escalating', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/exact.bin', { mode: '100644', id: 'blob-exact' }]])
      )
      const exactChunk = Buffer.alloc(SIZE_THRESHOLD, 0x61)
      fakeRepo.primitives.streamBlob.mockResolvedValue([exactChunk])

      // Act
      const result = await sut.getBufferContentOrEscalate({
        path: 'force-app/exact.bin',
        oid: 'HEAD',
      })

      // Assert — Buffer.compare keeps the byte-for-byte strictness without
      // vitest's per-byte deep-equality diff, which dominates the test's
      // runtime on a 1 MiB buffer and times out under CI CPU contention.
      expect(result.length).toBe(SIZE_THRESHOLD)
      expect(Buffer.compare(result, exactChunk)).toBe(0)
    })
  })

  describe('Given concurrent indexRevision callers', () => {
    type Flattened = ReturnType<typeof flatten>
    const TWO_BLOBS = flatten([
      ['force-app/foo.cls', { mode: '100644', id: 'blob-1' }],
      ['force-app/bar.cls', { mode: '100644', id: 'blob-2' }],
    ])

    // Every step before flattenTree answers instantly; streamBlob echoes the
    // blob id so a caller's result names the tree that served it.
    const armWalk = (): void => {
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.streamBlob.mockImplementation(async (id: string) => [
        Buffer.from(id),
      ])
    }

    // Holds the walk open at flattenTree. `mockReturnValue` (not Once): on a
    // per-caller memo every miss reaches flattenTree and must get the same
    // held promise, so the only thing that differs between the two memo
    // policies is the call count — never the settlement.
    const holdFlattenTree = () => {
      let release!: (value: Flattened) => void
      let fail!: (reason: unknown) => void
      const held = new Promise<Flattened>((resolve, reject) => {
        release = resolve
        fail = reject
      })
      fakeRepo.primitives.flattenTree.mockReturnValue(held)
      return { release, fail }
    }

    // Both callers have passed the memo read once flattenTree has been
    // reached; settling the held walk only after this makes "inside the
    // window" an observed fact, not a timing assumption.
    const walkReached = (): Promise<void> =>
      vi.waitFor(() =>
        expect(fakeRepo.primitives.flattenTree).toHaveBeenCalled()
      )

    const foo = { path: 'force-app/foo.cls', oid: 'HEAD' }
    const bar = { path: 'force-app/bar.cls', oid: 'HEAD' }

    it('When two getBufferContentOrEscalate calls for the same revision start before the first walk settles, Then the tree is flattened once and each caller gets its own blob', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      armWalk()
      const { release } = holdFlattenTree()

      // Act
      const first = sut.getBufferContentOrEscalate(foo)
      const second = sut.getBufferContentOrEscalate(bar)
      await walkReached()
      release(TWO_BLOBS)
      const [fooContent, barContent] = await Promise.all([first, second])

      // Assert
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledOnce()
      expect(fooContent).toEqual(Buffer.from('blob-1'))
      expect(barContent).toEqual(Buffer.from('blob-2'))
    })

    it('When two grepUnderPaths calls for a cold revision start before the walk settles, Then flattenTree runs once and the sorted index is built once', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      armWalk()
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'blob',
        content: new Uint8Array(Buffer.from('needle')),
      })
      const build = vi.spyOn(
        GitAdapter.prototype as unknown as {
          buildSortedPathIndex: (blobIds: unknown) => unknown
        },
        'buildSortedPathIndex'
      )
      const { release } = holdFlattenTree()

      // Act
      const first = sut.grepUnderPaths('needle', 'force-app', 'HEAD')
      const second = sut.grepUnderPaths('needle', 'force-app/foo.cls', 'HEAD')
      await walkReached()
      release(TWO_BLOBS)
      const [firstResult, secondResult] = await Promise.all([first, second])

      // Assert
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledOnce()
      expect(build).toHaveBeenCalledOnce()
      expect(firstResult).toEqual(['force-app/bar.cls', 'force-app/foo.cls'])
      expect(secondResult).toEqual(['force-app/foo.cls'])
    })

    it('When callers for two different revisions start before either walk settles, Then each revision is flattened exactly once and every caller is served its own tree', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockImplementation(async (rev: string) =>
        revParsed(`${rev}-oid`)
      )
      fakeRepo.primitives.readObject.mockImplementation(async (oid: string) =>
        asCommit(`${oid}-tree`)
      )
      fakeRepo.primitives.streamBlob.mockImplementation(async (id: string) => [
        Buffer.from(id),
      ])
      const headAgain = { path: 'force-app/foo.cls', oid: 'HEAD' }
      const headTilde = { path: 'force-app/foo.cls', oid: 'HEAD~1' }

      // Every tree is held open until all three callers have passed the memo
      // read, so "before either walk settles" is observed, not inferred from
      // microtask depth — a later await on the read path would otherwise make
      // the sharing claim vacuous while the test still passed.
      const held = new Map<string, (value: Flattened) => void>()
      fakeRepo.primitives.flattenTree.mockImplementation(
        (tree: string) =>
          new Promise<Flattened>(resolve => {
            held.set(tree, resolve)
          })
      )

      // Act
      const first = sut.getBufferContentOrEscalate(foo)
      const second = sut.getBufferContentOrEscalate(headAgain)
      const third = sut.getBufferContentOrEscalate(headTilde)
      await vi.waitFor(() =>
        expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledTimes(2)
      )
      for (const [tree, release] of held) {
        release(
          flatten([
            ['force-app/foo.cls', { mode: '100644', id: `${tree}-blob` }],
          ])
        )
      }
      const [firstContent, secondContent, thirdContent] = await Promise.all([
        first,
        second,
        third,
      ])

      // Assert
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledTimes(2)
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledWith(
        'HEAD-oid-tree'
      )
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledWith(
        'HEAD~1-oid-tree'
      )
      expect(firstContent).toEqual(Buffer.from('HEAD-oid-tree-blob'))
      expect(secondContent).toEqual(Buffer.from('HEAD-oid-tree-blob'))
      expect(thirdContent).toEqual(Buffer.from('HEAD~1-oid-tree-blob'))
    })

    it('When two buildTreeIndex calls for the same revision start before the walk settles (the --from equals --to shape), Then the tree is flattened once and each call still gets its own TreeIndex', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      armWalk()
      const { release } = holdFlattenTree()

      // Act
      const first = sut.buildTreeIndex('HEAD', [])
      const second = sut.buildTreeIndex('HEAD', [])
      await walkReached()
      release(TWO_BLOBS)
      const [toIndex, fromIndex] = await Promise.all([first, second])

      // Assert
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledOnce()
      expect(toIndex).not.toBe(fromIndex)
      expect(toIndex!.getFilesPath('').sort()).toEqual([
        'force-app/bar.cls',
        'force-app/foo.cls',
      ])
      expect(fromIndex!.getFilesPath('').sort()).toEqual([
        'force-app/bar.cls',
        'force-app/foo.cls',
      ])
    })

    it('When the shared walk rejects after a second caller joined it, Then both callers reject with that same error object and the revision was resolved once', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      armWalk()
      const { fail } = holdFlattenTree()
      const error = new Error('object store unreadable')

      // Act
      const first = sut.getBufferContentOrEscalate(foo)
      const second = sut.getBufferContentOrEscalate(bar)
      await walkReached()
      fail(error)

      // Assert
      await expect(first).rejects.toBe(error)
      await expect(second).rejects.toBe(error)
      expect(fakeRepo.revParse).toHaveBeenCalledOnce()
    })

    it('When a walk has rejected and a later caller asks for the same revision, Then the slot was evicted so the revision is resolved again and the caller is served', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      armWalk()
      const { fail } = holdFlattenTree()
      const error = new Error('object store unreadable')
      const first = sut.getBufferContentOrEscalate(foo)
      const second = sut.getBufferContentOrEscalate(bar)
      await walkReached()
      fail(error)
      await expect(first).rejects.toBe(error)
      await expect(second).rejects.toBe(error)
      fakeRepo.primitives.flattenTree.mockResolvedValue(TWO_BLOBS)

      // Act
      const retried = await sut.getBufferContentOrEscalate(foo)

      // Assert
      expect(retried).toEqual(Buffer.from('blob-1'))
      expect(fakeRepo.revParse).toHaveBeenCalledTimes(2)
    })
  })

  describe('Given getStringContent', () => {
    it('When called, Then it returns the buffer content decoded as UTF-8', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'blob-1',
        content: new Uint8Array(Buffer.from('hello world')),
      })

      // Act
      const result = await sut.getStringContent({
        path: 'force-app/foo.cls',
        oid: 'HEAD',
      })

      // Assert
      expect(result).toBe('hello world')
    })

    it('When resolving the revision rejects with a raw tsgit error, Then getStringContent rejects with the mapped error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue(
        Object.assign(new Error('object not found: bad-oid'), {
          data: { code: 'OBJECT_NOT_FOUND' },
        })
      )

      // Act
      const error = await sut
        .getStringContent({ path: 'force-app/foo.cls', oid: 'bad-oid' })
        .catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).not.toContain('OBJECT_NOT_FOUND')
    })

    it('When the revision is the empty tree, Then it rejects as a missing path without resolving the revision', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())

      // Act
      const error = await sut
        .getStringContent({ path: 'force-app/foo.cls', oid: EMPTY_TREE_OID })
        .catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).toContain(
        `Path 'force-app/foo.cls' not found at '${EMPTY_TREE_OID}'`
      )
      expect(fakeRepo.revParse).not.toHaveBeenCalled()
      expect(fakeRepo.primitives.flattenTree).not.toHaveBeenCalled()
    })
  })

  describe('Given streamContent', () => {
    it('When the blob is shorter than the LFS magic length, Then the stream ends with the full buffer', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([
        Buffer.from('streamed'),
      ])

      // Act
      const result = await drain(
        sut.streamContent({ path: 'force-app/foo.cls', oid: 'HEAD' })
      )

      // Assert
      expect(result).toEqual(Buffer.from('streamed'))
    })

    it('When the blob is empty, Then the stream ends without writing any chunk', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/empty.cls', { mode: '100644', id: 'blob-empty' }]])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([])

      // Act
      const result = await drain(
        sut.streamContent({ path: 'force-app/empty.cls', oid: 'HEAD' })
      )

      // Assert
      expect(result).toEqual(Buffer.alloc(0))
    })

    it('When the blob is not an LFS pointer, Then the stream forwards every chunk unchanged, respecting backpressure', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      const firstChunk = Buffer.alloc(100_000, 0x61)
      const secondChunk = Buffer.from('tail')
      fakeRepo.primitives.streamBlob.mockResolvedValue([
        firstChunk,
        secondChunk,
      ])

      // Act
      const result = await drain(
        sut.streamContent({ path: 'force-app/foo.cls', oid: 'HEAD' })
      )

      // Assert
      expect(result).toEqual(Buffer.concat([firstChunk, secondChunk]))
    })

    it('When the consumer has buffered only the first chunk, Then the blob iterator is not advanced past it', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      const firstChunk = Buffer.alloc(100_000, 0x61)
      const secondChunk = Buffer.from('tail')
      const chunks = [firstChunk, secondChunk]
      let pulls = 0
      fakeRepo.primitives.streamBlob.mockResolvedValue({
        [Symbol.asyncIterator]: () => ({
          next: async () => {
            pulls++
            const value = chunks.shift()
            return value === undefined
              ? { done: true, value: undefined }
              : { done: false, value }
          },
        }),
      })

      // Act
      const stream = sut.streamContent({
        path: 'force-app/foo.cls',
        oid: 'HEAD',
      })
      await once(stream, 'readable')

      // Assert
      expect(pulls).toBe(1)
      expect(await drain(stream)).toEqual(
        Buffer.concat([firstChunk, secondChunk])
      )
    })

    it('When the first chunk is exactly as long as the LFS magic, Then the blob iterator is not advanced past it', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      const firstChunk = Buffer.alloc(LFS_MAGIC.length, 0x61)
      const secondChunk = Buffer.from('tail')
      const chunks = [firstChunk, secondChunk]
      let pulls = 0
      fakeRepo.primitives.streamBlob.mockResolvedValue({
        [Symbol.asyncIterator]: () => ({
          next: async () => {
            pulls++
            const value = chunks.shift()
            return value === undefined
              ? { done: true, value: undefined }
              : { done: false, value }
          },
        }),
      })

      // Act
      const stream = sut.streamContent({
        path: 'force-app/foo.cls',
        oid: 'HEAD',
      })
      await once(stream, 'readable')

      // Assert
      expect(pulls).toBe(1)
      expect(await drain(stream)).toEqual(
        Buffer.concat([firstChunk, secondChunk])
      )
    })

    it('When the blob starts with the LFS pointer magic, Then it pipes content from the resolved LFS object file', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/asset.bin', { mode: '100644', id: 'blob-lfs' }]])
      )
      const pointer = Buffer.concat([
        LFS_MAGIC,
        Buffer.from('oid sha256:abc\nsize 3\n'),
      ])
      fakeRepo.primitives.streamBlob.mockResolvedValue([pointer])
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/abc'
      )
      const lfsStream = new PassThrough()
      createReadStreamMocked.mockReturnValue(lfsStream as never)

      // Act
      const resultPromise = drain(
        sut.streamContent({ path: 'force-app/asset.bin', oid: 'HEAD' })
      )
      await new Promise(resolve => setImmediate(resolve))
      lfsStream.end(Buffer.from('lfs-content'))
      const result = await resultPromise

      // Assert
      expect(result).toEqual(Buffer.from('lfs-content'))
      expect(getLFSObjectContentPathMocked).toHaveBeenCalledWith(pointer)
      expect(createReadStreamMocked).toHaveBeenCalledWith(
        join(repoPath('/repo'), '.git/lfs/objects/aa/bb/abc')
      )
    })

    it('When the LFS pointer exceeds LFS_POINTER_CAP, Then the stream is destroyed with a pointer-too-large error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/asset.bin', { mode: '100644', id: 'blob-lfs' }]])
      )
      const oversized = Buffer.alloc(LFS_POINTER_CAP + 1, 0x61)
      fakeRepo.primitives.streamBlob.mockResolvedValue([LFS_MAGIC, oversized])

      // Act & Assert
      await expect(
        drain(sut.streamContent({ path: 'force-app/asset.bin', oid: 'HEAD' }))
      ).rejects.toThrow('LFS pointer exceeds expected size')
    })

    it('When the peeked head alone already exceeds LFS_POINTER_CAP, Then the stream is destroyed with a pointer-too-large error before pulling further chunks', async () => {
      // Arrange — a single oversized chunk containing the magic prefix
      // means peekHead's own head already breaches the cap, so the guard
      // must fire before accumulatePointer's for-await loop ever runs (the
      // sibling test above only exercises the cap check inside that loop).
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/asset.bin', { mode: '100644', id: 'blob-lfs' }]])
      )
      const oversizedHead = Buffer.concat([
        LFS_MAGIC,
        Buffer.alloc(LFS_POINTER_CAP, 0x61),
      ])
      fakeRepo.primitives.streamBlob.mockResolvedValue([oversizedHead])
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/abc'
      )
      const lfsStream = new PassThrough()
      createReadStreamMocked.mockReturnValue(lfsStream as never)

      // Act — the rejection expectation is attached in the same tick as the
      // drain (no gap where the promise could reject unobserved); ending
      // the (only conditionally reached) mocked LFS file stream afterwards
      // just guards against a hang if the cap guard fails to fire.
      const assertion = expect(
        drain(sut.streamContent({ path: 'force-app/asset.bin', oid: 'HEAD' }))
      ).rejects.toThrow('LFS pointer exceeds expected size')
      await new Promise(resolve => setImmediate(resolve))
      lfsStream.end(Buffer.from('unused'))

      // Assert
      await assertion
    })

    it('When the LFS pointer body is exactly LFS_POINTER_CAP bytes, Then it resolves without throwing', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/asset.bin', { mode: '100644', id: 'blob-lfs' }]])
      )
      const filler = Buffer.alloc(LFS_POINTER_CAP - LFS_MAGIC.length, 0x61)
      fakeRepo.primitives.streamBlob.mockResolvedValue([LFS_MAGIC, filler])
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/abc'
      )
      const lfsStream = new PassThrough()
      createReadStreamMocked.mockReturnValue(lfsStream as never)

      // Act
      const resultPromise = drain(
        sut.streamContent({ path: 'force-app/asset.bin', oid: 'HEAD' })
      )
      await new Promise(resolve => setImmediate(resolve))
      lfsStream.end(Buffer.from('lfs-content'))
      const result = await resultPromise

      // Assert
      expect(result).toEqual(Buffer.from('lfs-content'))
    })

    it('When the LFS pointer spans multiple chunks, Then every chunk pulled after the peeked head is included in the accumulated pointer', async () => {
      // Arrange — the magic prefix arrives as its own chunk so peekHead's
      // head is exactly LFS_MAGIC, leaving the body to be pulled by
      // accumulatePointer's own for-await loop (unlike the single-chunk
      // 'pipes content' test above, where the whole pointer already sits in
      // the peeked head and that loop never runs).
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/asset.bin', { mode: '100644', id: 'blob-lfs' }]])
      )
      const body = Buffer.from('oid sha256:abc\nsize 3\n')
      fakeRepo.primitives.streamBlob.mockResolvedValue([LFS_MAGIC, body])
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/abc'
      )
      const lfsStream = new PassThrough()
      createReadStreamMocked.mockReturnValue(lfsStream as never)

      // Act
      const resultPromise = drain(
        sut.streamContent({ path: 'force-app/asset.bin', oid: 'HEAD' })
      )
      await new Promise(resolve => setImmediate(resolve))
      lfsStream.end(Buffer.from('lfs-content'))
      await resultPromise

      // Assert — a dropped chunk would leave the pointer short of `body`'s
      // bytes (zero-padded by Buffer.concat's explicit length instead).
      expect(getLFSObjectContentPathMocked).toHaveBeenCalledWith(
        Buffer.concat([LFS_MAGIC, body])
      )
    })

    it('When the resolved LFS object file errors while reading, Then the stream is destroyed with that error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/asset.bin', { mode: '100644', id: 'blob-lfs' }]])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([LFS_MAGIC])
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/abc'
      )
      const lfsStream = new PassThrough()
      createReadStreamMocked.mockReturnValue(lfsStream as never)

      // Act
      const resultPromise = drain(
        sut.streamContent({ path: 'force-app/asset.bin', oid: 'HEAD' })
      )
      await new Promise(resolve => setImmediate(resolve))
      lfsStream.destroy(new Error('lfs object read failed'))

      // Assert
      await expect(resultPromise).rejects.toThrow('lfs object read failed')
    })

    it('When the underlying read rejects with an Error, Then the stream is destroyed with that error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue(new Error('read failed'))

      // Act & Assert
      await expect(
        drain(sut.streamContent({ path: 'force-app/foo.cls', oid: 'HEAD' }))
      ).rejects.toThrow('read failed')
    })

    it('When the underlying read rejects with a non-Error value, Then the stream is destroyed with a wrapped error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue('raw-string-failure')

      // Act
      const result = await drain(
        sut.streamContent({ path: 'force-app/foo.cls', oid: 'HEAD' })
      ).catch((error: unknown) => error)

      // Assert
      expect(result).toBeInstanceOf(Error)
      expect((result as Error).message).toBe('raw-string-failure')
    })

    it('When the stream is never read, Then neither the revision nor the blob is read', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())

      // Act
      sut.streamContent({ path: 'force-app/foo.cls', oid: 'HEAD' })
      await new Promise(resolve => setImmediate(resolve))

      // Assert
      expect(fakeRepo.revParse).not.toHaveBeenCalled()
      expect(fakeRepo.primitives.streamBlob).not.toHaveBeenCalled()
    })
  })

  describe('Given streamArchive', () => {
    it('When entries are within scope, Then it streams each blob via streamBlob', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/foo.cls', { mode: '100644', id: 'blob-1' }],
          ['other/bar.cls', { mode: '100644', id: 'blob-2' }],
        ])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([
        Buffer.from('archived'),
      ])

      // Act
      const entries = await collect(sut.streamArchive('force-app', 'HEAD'))

      // Assert
      expect(entries).toHaveLength(1)
      expect(entries[0]?.path).toBe('force-app/foo.cls')
      expect(await drain(entries[0]!.stream)).toEqual(Buffer.from('archived'))
    })

    it('When an in-scope blob is not an LFS pointer, Then the entry is a byte stream forwarding it unchanged', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([
        Buffer.from('archived'),
      ])

      // Act
      const entries = await collect(sut.streamArchive('force-app', 'HEAD'))

      // Assert
      expect(entries[0]?.stream.readableObjectMode).toBe(false)
      expect(await drain(entries[0]!.stream)).toEqual(Buffer.from('archived'))
    })

    it('When an in-scope blob is an LFS pointer, Then the entry stream yields the resolved LFS object', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/asset.bin', { mode: '100644', id: 'blob-lfs' }]])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([
        Buffer.concat([LFS_MAGIC, Buffer.from('oid sha256:abc\nsize 3\n')]),
      ])
      getLFSObjectContentPathMocked.mockReturnValue(
        '.git/lfs/objects/aa/bb/abc'
      )
      const lfsStream = new PassThrough()
      createReadStreamMocked.mockReturnValue(lfsStream as never)
      const entries = await collect(sut.streamArchive('force-app', 'HEAD'))

      // Act
      const resultPromise = drain(entries[0]!.stream)
      await new Promise(resolve => setImmediate(resolve))
      lfsStream.end(Buffer.from('lfs-content'))
      const result = await resultPromise

      // Assert
      expect(result).toEqual(Buffer.from('lfs-content'))
      expect(createReadStreamMocked).toHaveBeenCalledWith(
        join(repoPath('/repo'), '.git/lfs/objects/aa/bb/abc')
      )
    })

    it('When entry streams are never read, Then no blob is streamed', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/a.bin', { mode: '100644', id: 'blob-1' }],
          ['force-app/b.bin', { mode: '100644', id: 'blob-2' }],
        ])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([Buffer.from('x')])

      // Act
      await collect(sut.streamArchive('force-app', 'HEAD'))

      // Assert
      expect(fakeRepo.primitives.streamBlob).not.toHaveBeenCalled()
    })

    it('When an entry stream is destroyed before reading, Then neither the blob nor the LFS object is read and no error is emitted', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/a.bin', { mode: '100644', id: 'blob-1' }],
          ['force-app/b.bin', { mode: '100644', id: 'blob-2' }],
        ])
      )
      fakeRepo.primitives.streamBlob.mockResolvedValue([Buffer.from('x')])
      const onError = vi.fn()
      const entries = await collect(sut.streamArchive('force-app', 'HEAD'))

      // Act
      for (const entry of entries) {
        entry.stream.on('error', onError)
        entry.stream.destroy()
      }
      await new Promise(resolve => setImmediate(resolve))

      // Assert
      expect(fakeRepo.primitives.streamBlob).not.toHaveBeenCalled()
      expect(createReadStreamMocked).not.toHaveBeenCalled()
      expect(onError).not.toHaveBeenCalled()
    })

    it('When an entry stream is destroyed while its first chunk is still buffered, Then the blob iterator is closed', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/a.bin', { mode: '100644', id: 'blob-1' }]])
      )
      const chunks = [Buffer.alloc(100_000, 0x61), Buffer.from('tail')]
      const closeBlobIterator = vi.fn(async () => ({
        done: true as const,
        value: undefined,
      }))
      fakeRepo.primitives.streamBlob.mockResolvedValue({
        [Symbol.asyncIterator]: () => ({
          next: async () => {
            const value = chunks.shift()
            return value === undefined
              ? { done: true, value: undefined }
              : { done: false, value }
          },
          return: closeBlobIterator,
        }),
      })
      const [entry] = await collect(sut.streamArchive('force-app', 'HEAD'))
      await once(entry!.stream, 'readable')

      // Act
      entry!.stream.destroy()
      await new Promise(resolve => setImmediate(resolve))

      // Assert
      expect(closeBlobIterator).toHaveBeenCalled()
    })

    it("When one entry's LFS pointer exceeds LFS_POINTER_CAP, Then that entry stream errors and the next entry still streams", async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig({ repo: '/repo' }))
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/a.bin', { mode: '100644', id: 'blob-1' }],
          ['force-app/b.bin', { mode: '100644', id: 'blob-2' }],
        ])
      )
      fakeRepo.primitives.streamBlob.mockImplementation(async (id: string) =>
        id === 'blob-1'
          ? [LFS_MAGIC, Buffer.alloc(LFS_POINTER_CAP)]
          : [Buffer.from('ok')]
      )
      const entries = await collect(sut.streamArchive('force-app', 'HEAD'))

      // Act
      const first = drain(entries[0]!.stream)
      const second = await drain(entries[1]!.stream)

      // Assert
      await expect(first).rejects.toThrow('LFS pointer exceeds expected size')
      expect(second).toEqual(Buffer.from('ok'))
    })
  })

  describe('Given grepUnderPaths', () => {
    const setUpTree = () => {
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['force-app/a.cls', { mode: '100644', id: 'blob-a' }],
          ['force-app/b.cls', { mode: '100644', id: 'blob-b' }],
          ['other/c.cls', { mode: '100644', id: 'blob-c' }],
        ])
      )
    }

    it('When a file matches the pattern, Then its path is returned', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      setUpTree()
      fakeRepo.primitives.readBlob.mockImplementation((id: string) =>
        Promise.resolve({
          type: 'blob',
          id,
          content: new Uint8Array(
            Buffer.from(id === 'blob-a' ? 'needle' : 'nothing')
          ),
        })
      )

      // Act
      const result = await sut.grepUnderPaths('needle', 'force-app', 'HEAD')

      // Assert
      expect(result).toEqual(['force-app/a.cls'])
    })

    it('When no file matches the pattern, Then it returns an empty array', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      setUpTree()
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'blob-a',
        content: new Uint8Array(Buffer.from('nothing here')),
      })

      // Act
      const result = await sut.grepUnderPaths('needle', 'force-app', 'HEAD')

      // Assert
      expect(result).toEqual([])
    })

    it('When the path is a literal, Then out-of-scope files are never read', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      setUpTree()
      fakeRepo.primitives.readBlob.mockImplementation((id: string) =>
        Promise.resolve({
          type: 'blob',
          id,
          content: new Uint8Array(
            Buffer.from(id === 'blob-c' ? 'needle' : 'nothing')
          ),
        })
      )

      // Act
      const result = await sut.grepUnderPaths('needle', 'force-app', 'HEAD')

      // Assert
      expect(result).toEqual([])
      expect(fakeRepo.primitives.readBlob).not.toHaveBeenCalledWith('blob-c')
    })

    it('When the underlying read fails, Then the error is swallowed and an empty array is returned', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue(new Error('grep boom'))

      // Act
      const result = await sut.grepUnderPaths('needle', 'force-app', 'HEAD')

      // Assert
      expect(result).toEqual([])
    })

    it('When the underlying read fails, Then it logs the grep failure with the pattern, path, revision and the underlying error message', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockRejectedValue(new Error('grep boom'))

      // Act
      await sut.grepUnderPaths('needle', 'force-app', 'HEAD')

      // Assert
      expect(resolveLazyCall(vi.mocked(Logger.debug))).toBe(
        "grepBlobs: grep for 'needle' in 'force-app' at 'HEAD' failed: grep boom"
      )
    })
  })

  describe('Given grepUnderPaths over an indexed revision', () => {
    type FlattenRevisionHost = {
      flattenRevision: (
        revision: string
      ) => Promise<ReadonlyMap<string, string>>
    }
    type SortedIndexHost = {
      buildSortedPathIndex: (blobIds: unknown) => unknown
    }

    class CountingMap<K, V> extends Map<K, V> {
      public iterations = 0

      public override [Symbol.iterator]() {
        this.iterations++
        return super[Symbol.iterator]()
      }

      public override entries() {
        this.iterations++
        return super.entries()
      }

      public override keys() {
        this.iterations++
        return super.keys()
      }

      public override values() {
        this.iterations++
        return super.values()
      }

      public override forEach(
        callback: (value: V, key: K, map: Map<K, V>) => void
      ) {
        this.iterations++
        super.forEach(callback)
      }
    }

    const blobMap = <T extends Map<string, string>>(map: T): T => {
      map.set('force-app/a.cls', 'blob-a')
      map.set('force-app/b.cls', 'blob-b')
      map.set('other/c.cls', 'blob-c')
      return map
    }

    const readsAsNeedle = () =>
      fakeRepo.primitives.readBlob.mockImplementation((id: string) =>
        Promise.resolve({
          type: 'blob',
          id,
          content: new Uint8Array(Buffer.from('needle')),
        })
      )

    it('When the same revision is grepped three times with a file spec, Then the blob map is iterated once', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      const blobIds = blobMap(new CountingMap<string, string>())
      vi.spyOn(
        sut as unknown as FlattenRevisionHost,
        'flattenRevision'
      ).mockResolvedValue(blobIds)
      readsAsNeedle()

      // Act
      await sut.grepUnderPaths('needle', 'force-app/a.cls', 'HEAD')
      await sut.grepUnderPaths('needle', 'force-app/a.cls', 'HEAD')
      await sut.grepUnderPaths('needle', 'force-app/a.cls', 'HEAD')

      // Assert
      expect(blobIds.iterations).toBe(1)
    })

    it('When the same revision is grepped twice sequentially, Then buildSortedPathIndex runs once', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      vi.spyOn(
        sut as unknown as FlattenRevisionHost,
        'flattenRevision'
      ).mockResolvedValue(blobMap(new Map<string, string>()))
      const build = vi.spyOn(
        sut as unknown as SortedIndexHost,
        'buildSortedPathIndex'
      )
      readsAsNeedle()

      // Act
      await sut.grepUnderPaths('needle', 'force-app', 'HEAD')
      await sut.grepUnderPaths('needle', 'force-app', 'HEAD')

      // Assert
      expect(build).toHaveBeenCalledOnce()
    })

    it('When a file spec is grepped, Then readBlob is called once, with that blob id', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      vi.spyOn(
        sut as unknown as FlattenRevisionHost,
        'flattenRevision'
      ).mockResolvedValue(blobMap(new Map<string, string>()))
      readsAsNeedle()

      // Act
      const result = await sut.grepUnderPaths(
        'needle',
        'force-app/b.cls',
        'HEAD'
      )

      // Assert
      expect(result).toEqual(['force-app/b.cls'])
      expect(fakeRepo.primitives.readBlob).toHaveBeenCalledExactlyOnceWith(
        'blob-b'
      )
    })

    it('When flattenTree rejects once, Then the grep returns [] with the debug log and the next grep rebuilds', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree
        .mockRejectedValueOnce(new Error('walk boom'))
        .mockResolvedValue(
          flatten([['force-app/a.cls', { mode: '100644', id: 'blob-a' }]])
        )
      readsAsNeedle()

      // Act
      const failed = await sut.grepUnderPaths('needle', 'force-app', 'HEAD')
      const retried = await sut.grepUnderPaths('needle', 'force-app', 'HEAD')

      // Assert
      expect(failed).toEqual([])
      expect(resolveLazyCall(vi.mocked(Logger.debug))).toContain('walk boom')
      expect(retried).toEqual(['force-app/a.cls'])
      expect(fakeRepo.primitives.flattenTree).toHaveBeenCalledTimes(2)
    })
  })

  describe('Given grepMatchingPathspecs (buildPathspecMatcher)', () => {
    const paths = [
      'force-app/foo.cls',
      'force-app/sub/bar.cls',
      'other/baz.cls',
    ]

    beforeEach(() => {
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten(
          paths.map(path => [path, { mode: '100644', id: `blob-${path}` }])
        )
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'any',
        content: new Uint8Array(Buffer.from('match-me')),
      })
    })

    it.each([
      ['./force-app', ['force-app/foo.cls', 'force-app/sub/bar.cls']],
      ['/force-app', ['force-app/foo.cls', 'force-app/sub/bar.cls']],
      ['other', ['other/baz.cls']],
      ['force-app/*.cls', ['force-app/foo.cls', 'force-app/sub/bar.cls']],
      ['force-app/f?o.cls', ['force-app/foo.cls']],
      ['*/baz.cls', ['other/baz.cls']],
    ])(
      'When the pathspec is %s, Then the matched files are %s',
      async (pathspec, expected) => {
        // Arrange
        const sut = GitAdapter.getInstance(makeConfig())

        // Act
        const result = await sut.grepMatchingPathspecs(
          'match-me',
          pathspec,
          'HEAD'
        )

        // Assert
        expect(result.sort()).toEqual([...expected].sort())
      }
    )

    it('When multiple pathspecs mix literal and glob forms, Then both kinds match', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())

      // Act
      const result = await sut.grepMatchingPathspecs(
        'match-me',
        ['other', 'force-app/*.cls'],
        'HEAD'
      )

      // Assert
      expect(result.sort()).toEqual(
        ['force-app/foo.cls', 'force-app/sub/bar.cls', 'other/baz.cls'].sort()
      )
    })

    it('When a pathspec has multiple leading "./" segments, Then all of them are normalized away', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'any',
        content: new Uint8Array(Buffer.from('needle')),
      })

      // Act
      const result = await sut.grepMatchingPathspecs(
        'needle',
        './././force-app',
        'HEAD'
      )

      // Assert
      expect(result).toEqual(['force-app/foo.cls'])
    })

    it('When a pathspec has multiple leading slashes, Then all of them are normalized away', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([['force-app/foo.cls', { mode: '100644', id: 'blob-1' }]])
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'any',
        content: new Uint8Array(Buffer.from('needle')),
      })

      // Act
      const result = await sut.grepMatchingPathspecs(
        'needle',
        '///force-app',
        'HEAD'
      )

      // Assert
      expect(result).toEqual(['force-app/foo.cls'])
    })

    it('When a pathspec contains "./" that is not a leading segment, Then only the leading occurrence is eligible for stripping', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([
          ['x./y/foo.cls', { mode: '100644', id: 'blob-1' }],
          ['xy/bar.cls', { mode: '100644', id: 'blob-2' }],
        ])
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'any',
        content: new Uint8Array(Buffer.from('needle')),
      })

      // Act
      const result = await sut.grepMatchingPathspecs('needle', 'x./y', 'HEAD')

      // Assert — the embedded './' is left untouched (only a LEADING './'
      // is normalized), so the literal pathspec stays 'x./y'
      expect(result).toEqual(['x./y/foo.cls'])
    })
  })

  describe('Given grepUnderPaths matching a concrete path containing "["', () => {
    it('When the path is an object folder literally named "Custom[1]__c", Then the file is matched (previously silently degraded to an empty array)', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      const bracketedPath =
        'force-app/main/default/objects/Custom[1]__c/fields/X.field-meta.xml'
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten([[bracketedPath, { mode: '100644', id: 'blob-bracket' }]])
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'blob-bracket',
        content: new Uint8Array(Buffer.from(MASTER_DETAIL_TAG)),
      })

      // Act
      const result = await sut.grepUnderPaths(
        MASTER_DETAIL_TAG,
        'force-app/main/default/objects/Custom[1]__c/fields',
        'HEAD'
      )

      // Assert
      expect(result).toEqual([bracketedPath])
    })
  })

  describe('Given grepUnderPaths behaviour identity for glob-free concrete paths', () => {
    const paths = [
      'force-app/foo.cls',
      'force-app/sub/bar.cls',
      'other/baz.cls',
      'force-app-legacy/legacy.cls',
    ]

    beforeEach(() => {
      fakeRepo.revParse.mockResolvedValue(revParsed('commit-oid'))
      fakeRepo.primitives.readObject.mockResolvedValue(asCommit('tree-oid'))
      fakeRepo.primitives.flattenTree.mockResolvedValue(
        flatten(
          paths.map(path => [path, { mode: '100644', id: `blob-${path}` }])
        )
      )
      fakeRepo.primitives.readBlob.mockResolvedValue({
        type: 'blob',
        id: 'any',
        content: new Uint8Array(Buffer.from('match-me')),
      })
    })

    it.each([
      ['other', ['other/baz.cls']],
      ['force-app', ['force-app/foo.cls', 'force-app/sub/bar.cls']],
      ['force-app/foo.cls', ['force-app/foo.cls']],
    ])(
      'When the concrete path is %s, Then the matched files are %s (same set as pathspec matching for the equivalent glob-free value, and never the prefix-colliding sibling)',
      async (path, expected) => {
        // Arrange
        const sut = GitAdapter.getInstance(makeConfig())

        // Act
        const result = await sut.grepUnderPaths('match-me', path, 'HEAD')

        // Assert
        expect(result.sort()).toEqual([...expected].sort())
      }
    )
  })

  // getFilesPath/pathExists/listDirAtRevision-shaped lookups now live on
  // TreeIndex itself (getFilesPath, pathExists, listChildren) — see
  // treeIndex.test.ts. GitAdapter's own contract here ends at
  // buildTreeIndex (see 'Given buildTreeIndex' above): it returns a
  // TreeIndex, or undefined on failure, and no longer answers path
  // questions on the caller's behalf.

  describe('Given streamDiffLines repo.diff invocation', () => {
    it('When changesManifest is not configured, Then rename detection is requested as false', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(
        makeConfig({ changesManifest: undefined })
      )
      fakeRepo.diff.mockResolvedValue({ changes: [] })

      // Act
      await streamDiff(sut)

      // Assert
      expect(fakeRepo.diff).toHaveBeenCalledWith(
        expect.objectContaining({ detectRenames: false, recursive: true })
      )
    })

    it('When changesManifest is configured, Then rename detection is requested as true', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.diff.mockResolvedValue({ changes: [] })

      // Act
      await streamDiff(sut, sourceDirs('force-app'), {
        ...DEFAULT_DIFF_SPEC,
        detectRenames: true,
      })

      // Assert
      expect(fakeRepo.diff).toHaveBeenCalledWith(
        expect.objectContaining({ detectRenames: true })
      )
    })

    it('When ignoreWhitespace is enabled, Then the whitespace options are passed to repo.diff', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.diff.mockResolvedValue({ changes: [] })

      // Act
      await streamDiff(sut, sourceDirs('force-app'), {
        ...DEFAULT_DIFF_SPEC,
        ignoreWhitespace: true,
      })

      // Assert
      expect(fakeRepo.diff).toHaveBeenCalledWith(
        expect.objectContaining({
          ignoreWhitespace: 'all',
          ignoreBlankLines: true,
        })
      )
    })

    it('When ignoreWhitespace is disabled, Then no whitespace options are passed to repo.diff', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.diff.mockResolvedValue({ changes: [] })

      // Act
      await streamDiff(sut)

      // Assert
      const callArgs = fakeRepo.diff.mock.calls[0]?.[0]
      expect(callArgs).not.toHaveProperty('ignoreWhitespace')
      expect(callArgs).not.toHaveProperty('ignoreBlankLines')
    })

    it('When source scopes include a ROOT_PATHS entry alongside a non-root scope, Then the root entry unions and keeps changes outside the non-root scope', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('.', 'force-app') })
      )
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'other/Unrelated.cls',
            newId: 'oid',
            newMode: '100644',
          },
        ],
      })

      // Act
      const result = await streamDiff(sut, sourceDirs('.', 'force-app'))

      // Assert — git unions pathspecs (`-- . src` matches everything), so
      // 'other/Unrelated.cls' stays in scope even though it is outside
      // 'force-app': the root entry must not be stripped away.
      expect(result).toEqual(['A\tother/Unrelated.cls'])
    })

    it('When repo.diff rejects with a raw tsgit error, Then streamDiffLines rejects with the mapped error', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      fakeRepo.diff.mockRejectedValue(
        Object.assign(new Error('object not found: HEAD~1'), {
          data: { code: 'OBJECT_NOT_FOUND' },
        })
      )

      // Act
      const error = await streamDiff(sut).catch((thrown: unknown) => thrown)

      // Assert
      expect((error as Error).message).toBe(
        'HEAD~1..HEAD: not a valid git revision'
      )
      expect((error as Error).message).not.toContain('OBJECT_NOT_FOUND')
    })
  })

  describe('Given streamDiffLines change classification (toDiffLines)', () => {
    const change = {
      add: (overrides: Partial<{ newPath: string; newMode: string }> = {}) => ({
        type: 'add',
        newPath: 'force-app/New.cls',
        newId: 'new-oid',
        newMode: '100644',
        ...overrides,
      }),
      delete: (
        overrides: Partial<{ oldPath: string; oldMode: string }> = {}
      ) => ({
        type: 'delete',
        oldPath: 'force-app/Old.cls',
        oldId: 'old-oid',
        oldMode: '100644',
        ...overrides,
      }),
      modify: (
        overrides: Partial<{
          path: string
          oldMode: string
          newMode: string
        }> = {}
      ) => ({
        type: 'modify',
        path: 'force-app/Mod.cls',
        oldId: 'old-oid',
        newId: 'new-oid',
        oldMode: '100644',
        newMode: '100644',
        ...overrides,
      }),
      rename: (
        overrides: Partial<{
          oldPath: string
          newPath: string
          oldMode: string
          newMode: string
        }> = {}
      ) => ({
        type: 'rename',
        oldPath: 'force-app/Old.cls',
        newPath: 'force-app/New.cls',
        oldId: 'old-oid',
        newId: 'new-oid',
        oldMode: '100644',
        newMode: '100644',
        similarity: { score: 87 },
        ...overrides,
      }),
      typeChange: () => ({
        type: 'type-change',
        path: 'force-app/Type.cls',
        oldId: 'old-oid',
        newId: 'new-oid',
        oldMode: '100644',
        newMode: '120000',
      }),
      copy: () => ({
        type: 'copy',
        oldPath: 'force-app/Src.cls',
        newPath: 'force-app/Dst.cls',
        oldId: 'old-oid',
        newId: 'new-oid',
        oldMode: '100644',
        newMode: '100644',
        similarity: { score: 100 },
      }),
    }

    it.each([
      ['add in scope', change.add(), ['force-app'], ['A\tforce-app/New.cls']],
      [
        'add via gitlink is skipped',
        change.add({ newMode: '160000' }),
        ['force-app'],
        [],
      ],
      ['add out of scope is skipped', change.add(), ['other'], []],
      [
        'add with empty scope is kept',
        change.add(),
        ['.'],
        ['A\tforce-app/New.cls'],
      ],
      [
        'add with a scope equal to the file path is kept',
        change.add({ newPath: 'force-app' }),
        ['force-app'],
        ['A\tforce-app'],
      ],
      [
        'add in scope when only one of several configured scopes matches',
        change.add(),
        ['other', 'force-app'],
        ['A\tforce-app/New.cls'],
      ],
      [
        'delete in scope',
        change.delete(),
        ['force-app'],
        ['D\tforce-app/Old.cls'],
      ],
      [
        'delete via gitlink is skipped',
        change.delete({ oldMode: '160000' }),
        ['force-app'],
        [],
      ],
      ['delete out of scope is skipped', change.delete(), ['other'], []],
      [
        'modify in scope',
        change.modify(),
        ['force-app'],
        ['M\tforce-app/Mod.cls'],
      ],
      [
        'modify with gitlink old mode is skipped',
        change.modify({ oldMode: '160000' }),
        ['force-app'],
        [],
      ],
      ['modify out of scope is skipped', change.modify(), ['other'], []],
      [
        'rename with both sides in scope',
        change.rename(),
        ['force-app'],
        ['R087\tforce-app/Old.cls\tforce-app/New.cls'],
      ],
      [
        'rename with only the new side in scope',
        change.rename({ oldPath: 'other/Old.cls' }),
        ['force-app'],
        ['A\tforce-app/New.cls'],
      ],
      [
        'rename with only the old side in scope',
        change.rename({ newPath: 'other/New.cls' }),
        ['force-app'],
        ['D\tforce-app/Old.cls'],
      ],
      [
        'rename with neither side in scope',
        change.rename({ oldPath: 'other/Old.cls', newPath: 'other/New.cls' }),
        ['force-app'],
        [],
      ],
      ['type-change yields nothing', change.typeChange(), ['force-app'], []],
      ['copy yields nothing', change.copy(), ['force-app'], []],
    ])(
      'When the diff reports %s, Then the emitted lines match',
      async (_description, diffChange, source, expected) => {
        // Arrange
        const sut = GitAdapter.getInstance(
          makeConfig({ source: sourceDirs(...source) })
        )
        fakeRepo.diff.mockResolvedValue({ changes: [diffChange] })

        // Act
        const result = await streamDiff(sut, sourceDirs(...source))

        // Assert
        expect(result).toEqual(expected)
      }
    )
  })

  describe('Given streamDiffLines verdict bookkeeping', () => {
    it('When two in-scope changes each yield one line, Then verdict.linesYielded counts up to 2 (not down)', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(makeConfig())
      const verdict = freshVerdict()
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'force-app/A.cls',
            newId: 'oid-a',
            newMode: '100644',
          },
          {
            type: 'add',
            newPath: 'force-app/B.cls',
            newId: 'oid-b',
            newMode: '100644',
          },
        ],
      })

      // Act
      await collect(
        sut.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict,
          scopes: sourceDirs('force-app'),
        })
      )

      // Assert
      expect(verdict.linesYielded).toBe(2)
    })
  })

  describe('Given getUnmatchedSourceScopes', () => {
    it('Given a freshly created verdict, When getUnmatchedSourceScopes is called before any drain, Then it returns an empty array', () => {
      // Arrange
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('force-app') })
      )

      // Act & Assert
      expect(
        sut.getUnmatchedSourceScopes(freshVerdict(), sourceDirs('force-app'))
      ).toEqual([])
    })

    it('When changes are present but none is in scope, Then it returns the non-root scopes', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('force-app') })
      )
      const verdict = freshVerdict()
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'other/Unrelated.cls',
            newId: 'oid',
            newMode: '100644',
          },
        ],
      })

      // Act
      await collect(
        sut.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict,
          scopes: sourceDirs('force-app'),
        })
      )

      // Assert
      expect(
        sut.getUnmatchedSourceScopes(verdict, sourceDirs('force-app'))
      ).toEqual(['force-app'])
    })

    it('When at least one change is in scope, Then it returns an empty array', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('force-app') })
      )
      const verdict = freshVerdict()
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'force-app/New.cls',
            newId: 'oid',
            newMode: '100644',
          },
        ],
      })

      // Act
      await collect(
        sut.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict,
          scopes: sourceDirs('force-app'),
        })
      )

      // Assert
      expect(
        sut.getUnmatchedSourceScopes(verdict, sourceDirs('force-app'))
      ).toEqual([])
    })

    it('When there are no changes at all, Then it returns an empty array', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('force-app') })
      )
      const verdict = freshVerdict()
      fakeRepo.diff.mockResolvedValue({ changes: [] })

      // Act
      await collect(
        sut.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict,
          scopes: sourceDirs('force-app'),
        })
      )

      // Assert
      expect(
        sut.getUnmatchedSourceScopes(verdict, sourceDirs('force-app'))
      ).toEqual([])
    })

    it('When the only configured scope is root, Then it returns an empty array even though no change is in scope', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('.') })
      )
      const verdict = freshVerdict()
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'other/Unrelated.cls',
            newId: 'oid',
            newMode: '100644',
          },
        ],
      })

      // Act
      await collect(
        sut.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict,
          scopes: sourceDirs('.'),
        })
      )

      // Assert
      expect(sut.getUnmatchedSourceScopes(verdict, sourceDirs('.'))).toEqual([])
    })

    it('When configured scopes mix a root entry with an unmatched non-root entry, Then the root entry suppresses the warning', async () => {
      // Arrange — the change is a gitlink-only diff: keepSide filters it
      // out via the GITLINK_MODE check regardless of scope, so
      // linesYielded stays 0 even though the root scope would otherwise
      // put a normal path in scope. This isolates the guard: without it,
      // getUnmatchedSourceScopes would report 'force-app' as unmatched
      // (changesSeen > 0, linesYielded === 0) — the guard must be the
      // sole reason the result is [].
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('.', 'force-app') })
      )
      const verdict = freshVerdict()
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'vendor/submodule',
            newId: 'oid',
            newMode: '160000',
          },
        ],
      })

      // Act
      await collect(
        sut.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict,
          scopes: sourceDirs('.', 'force-app'),
        })
      )

      // Assert
      expect(
        sut.getUnmatchedSourceScopes(verdict, sourceDirs('.', 'force-app'))
      ).toEqual([])
    })

    it('When two non-root scopes are configured and one of them matches, Then it returns an empty array', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('force-app', 'other') })
      )
      const verdict = freshVerdict()
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'force-app/New.cls',
            newId: 'oid',
            newMode: '100644',
          },
        ],
      })

      // Act
      await collect(
        sut.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict,
          scopes: sourceDirs('force-app', 'other'),
        })
      )

      // Assert
      expect(
        sut.getUnmatchedSourceScopes(verdict, sourceDirs('force-app', 'other'))
      ).toEqual([])
    })

    it('When two non-root scopes are configured and neither matches, Then it returns both scopes', async () => {
      // Arrange
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('force-app', 'other') })
      )
      const verdict = freshVerdict()
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'unrelated/New.cls',
            newId: 'oid',
            newMode: '100644',
          },
        ],
      })

      // Act
      await collect(
        sut.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict,
          scopes: sourceDirs('force-app', 'other'),
        })
      )

      // Assert
      expect(
        sut.getUnmatchedSourceScopes(verdict, sourceDirs('force-app', 'other'))
      ).toEqual(['force-app', 'other'])
    })

    it('Given two independent verdicts against the same cached instance, When only one is drained, Then the other verdict is untouched', async () => {
      // Arrange — two GitAdapter.getInstance() callers with the same repo
      // share one cached instance; each must own its own verdict.
      const sut = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('force-app') })
      )
      const drainedVerdict = freshVerdict()
      const untouchedVerdict = freshVerdict()
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'other/Unrelated.cls',
            newId: 'oid',
            newMode: '100644',
          },
        ],
      })

      // Act
      await collect(
        sut.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict: drainedVerdict,
          scopes: sourceDirs('force-app'),
        })
      )

      // Assert
      expect(drainedVerdict).toEqual({ changesSeen: 1, linesYielded: 0 })
      expect(untouchedVerdict).toEqual({ changesSeen: 0, linesYielded: 0 })
    })

    it('Given two callers configure different source scopes but share a cached instance (same repo), When each drains its own verdict against its own scopes, Then getUnmatchedSourceScopes evaluates each caller against the scopes it passed in rather than the config that first created the instance', async () => {
      // Arrange — caller A creates the cached instance with source
      // ['force-app']; caller B resolves to the SAME cache key (repo only —
      // GitAdapter carries no other config) but configures a different
      // scope. GitAdapter never reads scope off shared state, so caller B's
      // evaluation must use its own scope instead of caller A's.
      const sutA = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('force-app') })
      )
      const sutB = GitAdapter.getInstance(
        makeConfig({ source: sourceDirs('other') })
      )
      expect(sutB).toBe(sutA)

      const verdictA = freshVerdict()
      const verdictB = freshVerdict()
      fakeRepo.diff.mockResolvedValue({
        changes: [
          {
            type: 'add',
            newPath: 'force-app/A.cls',
            newId: 'oid',
            newMode: '100644',
          },
        ],
      })

      // Act
      await collect(
        sutA.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict: verdictA,
          scopes: sourceDirs('force-app'),
        })
      )
      await collect(
        sutB.streamDiffLines({
          spec: DEFAULT_DIFF_SPEC,
          verdict: verdictB,
          scopes: sourceDirs('other'),
        })
      )

      // Assert — caller A's scope matched the only change; caller B's
      // scope ('other') never matches 'force-app/A.cls', so it must be
      // reported as unmatched against caller B's OWN scope.
      expect(
        sutA.getUnmatchedSourceScopes(verdictA, sourceDirs('force-app'))
      ).toEqual([])
      expect(
        sutB.getUnmatchedSourceScopes(verdictB, sourceDirs('other'))
      ).toEqual(['other'])
    })
  })
})
