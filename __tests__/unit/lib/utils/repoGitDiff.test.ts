'use strict'
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import { TreeIndex } from '../../../../src/adapter/treeIndex'
import {
  ADDITION,
  DELETION,
  MODIFICATION,
} from '../../../../src/constant/gitConstants'
import { MetadataRepository } from '../../../../src/metadata/MetadataRepository'
import { getDefinition } from '../../../../src/metadata/metadataManager'
import type { Config } from '../../../../src/types/config'
import RepoGitDiff from '../../../../src/utils/repoGitDiff'
import { sourceDirs } from '../../../__utils__/sourceDirs'

// streamDiffLines yields lines as they arrive from git. Test setup
// translates "expected lines" into an async generator so each test
// reads as a sequence, not a single Promise<array> resolution. It also
// mirrors the real GitAdapter's verdict bookkeeping (one changesSeen/
// linesYielded increment per emitted line) and records the (verdict,
// scopes) it was called with, so tests can pin that RepoGitDiff threads
// its own diffScopeVerdict and config.source into the adapter rather than
// letting the adapter read either off shared state.
type Verdict = { changesSeen: number; linesYielded: number }
type DiffRequest = {
  spec: unknown
  verdict: Verdict
  scopes: readonly string[]
}

const mockGetDiffLines = vi.fn<() => string[]>()
const mockStreamDiffLinesCall = vi.fn<(request: DiffRequest) => void>()
const streamDiffLines = async function* (request: DiffRequest) {
  mockStreamDiffLinesCall(request)
  for (const line of mockGetDiffLines()) {
    request.verdict.changesSeen++
    request.verdict.linesYielded++
    yield line
  }
}
const mockGetUnmatchedSourceScopes =
  vi.fn<(verdict: unknown, scopes: readonly string[]) => readonly string[]>()
const mockBuildTreeIndex =
  vi.fn<
    (
      revision: string,
      scopes: readonly string[]
    ) => Promise<TreeIndex | undefined>
  >()
vi.mock('../../../../src/adapter/GitAdapter', () => ({
  default: {
    getInstance: vi.fn(() => ({
      streamDiffLines,
      getUnmatchedSourceScopes: mockGetUnmatchedSourceScopes,
      buildTreeIndex: mockBuildTreeIndex,
    })),
  },
}))

// A real trie so getFilesPath's ROOT_PATHS/scope behaviour is the real one —
// only GitAdapter is mocked, not the tree index it returns.
const indexOf = (...paths: string[]): TreeIndex => {
  const index = new TreeIndex()
  for (const path of paths) index.add(path)
  return index
}

// Materializes an AsyncIterable<string> for assertions; isolates the
// test code from the producer being a generator.
const collect = async (source: AsyncIterable<string>): Promise<string[]> => {
  const out: string[] = []
  for await (const line of source) out.push(line)
  return out
}

const mockKeep = vi.fn()
vi.mock('../../../../src/utils/ignoreHelper', () => ({
  buildIgnoreHelper: vi.fn(() => ({
    keep: mockKeep,
  })),
}))
mockKeep.mockReturnValue(true)

const TAB = '\t'

const TO = 'sha-to'
const SOURCE_DIR = 'force-app/main/default'
const IGNORED_DIR = 'force-app/recycle-bin'
const CLASS = 'classes/AccountService.cls'
const CLASS_META = 'classes/AccountService.cls-meta.xml'
const rejectsIgnoredDir = (line: string): boolean =>
  !line.includes(`${IGNORED_DIR}/`)

describe('Given a RepoGitDiff', () => {
  let globalMetadata: MetadataRepository
  let config: Config
  beforeAll(async () => {
    globalMetadata = await getDefinition({})
  })

  beforeEach(() => {
    config = {
      to: '',
      from: '',
      mergeBase: false,
      output: '',
      source: sourceDirs('.'),
      ignore: '',
      ignoreDestructive: '',
      apiVersion: 0,
      repo: '',
      ignoreWhitespace: false,
      generateDelta: false,
      include: '',
      includeDestructive: '',
    }
  })
  it('Given empty diff and ignoreWhitespace, When getLines, Then returns empty', async () => {
    // Arrange
    mockGetDiffLines.mockReturnValue([])
    config.ignoreWhitespace = true
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual([])
    expect(mockStreamDiffLinesCall).toHaveBeenCalledWith(
      expect.objectContaining({
        spec: expect.objectContaining({ ignoreWhitespace: true }),
      })
    )
  })

  it('Given empty diff without ignoreWhitespace, When getLines, Then returns empty', async () => {
    // Arrange
    mockGetDiffLines.mockReturnValue([])
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual([])
  })

  it('Given deleted file, When getLines, Then returns deletion line', async () => {
    // Arrange
    const filePath =
      'force-app/main/default/objects/Account/fields/awesome.field-meta.xml'
    mockGetDiffLines.mockReturnValue([`${DELETION}${TAB}${filePath}`])
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual([`${DELETION}${TAB}${filePath}`])
  })

  it('Given added file, When getLines, Then returns addition line', async () => {
    // Arrange
    const filePath =
      'force-app/main/default/objects/Account/fields/awesome.field-meta.xml'
    mockGetDiffLines.mockReturnValue([`${ADDITION}${TAB}${filePath}`])
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual([`${ADDITION}${TAB}${filePath}`])
  })

  it('Given modified file, When getLines, Then returns modification line', async () => {
    // Arrange
    const filePath =
      'force-app/main/default/objects/Account/fields/awesome.field-meta.xml'
    mockGetDiffLines.mockReturnValue([`M${TAB}${filePath}`])
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual([`${MODIFICATION}${TAB}${filePath}`])
  })

  it('Given moved file (same name different folder), When getLines, Then filters deletion and keeps addition', async () => {
    // Arrange
    const lines = [
      `${DELETION}${TAB}force-app/main/default/classes/Account.cls`,
      `${ADDITION}${TAB}force-app/account/domain/classes/Account.cls`,
    ]
    mockGetDiffLines.mockReturnValue(lines)
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual([lines[1]])
  })

  it('Given case-changed file, When getLines, Then filters deletion and keeps addition', async () => {
    // Arrange
    const lines = [
      `${DELETION}${TAB}force-app/main/default/objects/Account/fields/TEST__c.field-meta.xml`,
      `${ADDITION}${TAB}force-app/main/default/objects/Account/fields/Test__c.field-meta.xml`,
    ]
    mockGetDiffLines.mockReturnValue(lines)
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual([lines[1]])
  })

  it('Given truly renamed file, When getLines, Then keeps both lines', async () => {
    // Arrange
    const lines = [
      `${DELETION}${TAB}force-app/main/default/classes/Account.cls`,
      `${ADDITION}${TAB}force-app/main/default/classes/RenamedAccount.cls`,
    ]
    mockGetDiffLines.mockReturnValue(lines)
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert — streaming output yields A/M lines first, defers D until EOF;
    // line order changes vs the legacy buffered impl but the membership
    // contract is unchanged.
    expect(result).toEqual(expect.arrayContaining(lines))
    expect(result).toHaveLength(lines.length)
  })

  it('Given same name in different parent, When getLines, Then keeps both lines', async () => {
    // Arrange
    const lines = [
      `${DELETION}${TAB}force-app/main/default/objects/Account/fields/CustomField__c.field-meta.xml`,
      `${ADDITION}${TAB}force-app/main/default/objects/Opportunity/fields/CustomField__c.field-meta.xml`,
    ]
    mockGetDiffLines.mockReturnValue(lines)
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert — see ordering note above
    expect(result).toEqual(expect.arrayContaining(lines))
    expect(result).toHaveLength(lines.length)
  })

  it('Given two reports sharing a basename under different folders, When getLines, Then both lines survive', async () => {
    // Arrange — pins the line-level rule only: the comparison key is
    // folder-scoped, so two reports sharing a DeveloperName under different
    // folders do not cancel each other at diff collection. Whether the former
    // path reaches destructiveChanges.xml is decided one stage later, in the
    // manifest projection — pinned in the ChangeSet suite.
    const lines = [
      `${DELETION}${TAB}force-app/main/default/reports/Sales/Quarterly.report-meta.xml`,
      `${ADDITION}${TAB}force-app/main/default/reports/Archive/Quarterly.report-meta.xml`,
    ]
    mockGetDiffLines.mockReturnValue(lines)
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toEqual(expect.arrayContaining(lines))
    expect(result).toHaveLength(lines.length)
  })

  it('Given an lwc bundle losing one file while gaining another, When getLines, Then the deletion cancels against the addition', async () => {
    // Arrange — every file of a bundle is the one component, so losing
    // helper.js while gaining foo.js in the same bundle directory is not a
    // destructive change.
    const additionLine = `${ADDITION}${TAB}force-app/main/default/lwc/foo/foo.js`
    mockGetDiffLines.mockReturnValue([
      `${DELETION}${TAB}force-app/main/default/lwc/foo/helper.js`,
      additionLine,
    ])
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual([additionLine])
  })

  it('Given multiple files with same change type, When getLines, Then returns all', async () => {
    // Arrange
    const lines = [
      `${ADDITION}${TAB}force-app/main/default/classes/Account.cls`,
      `${ADDITION}${TAB}force-app/main/default/classes/Contact.cls`,
    ]
    mockGetDiffLines.mockReturnValue(lines)
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual(lines)
  })

  it('Given non-rename addition and deletion lines, When getLines, Then _expandRename passes each through unchanged', async () => {
    // A non-rename line splits into two tab-separated parts, so even through
    // _expandRename's rename branch it is yielded as-is; the exact output
    // pins that no line is rewritten or duplicated.
    const addPath = 'force-app/main/default/classes/MyClass.cls'
    const delPath = 'force-app/main/default/classes/OtherClass.cls'
    mockGetDiffLines.mockReturnValue([
      `${ADDITION}${TAB}${addPath}`,
      `${DELETION}${TAB}${delPath}`,
    ])
    const sut = new RepoGitDiff(config, globalMetadata)

    const result = await collect(sut.getLines())

    // Both lines must appear exactly once, unmodified
    expect(result).toEqual([
      `${ADDITION}${TAB}${addPath}`,
      `${DELETION}${TAB}${delPath}`,
    ])
  })

  it('can reject in case of error', async () => {
    // Arrange — let the iterator throw on first read by making the
    // upstream stub itself throw.
    mockGetDiffLines.mockImplementation(() => {
      throw new Error('test')
    })
    const sut = new RepoGitDiff(config, null as unknown as MetadataRepository)

    // Act & Assert
    await expect(collect(sut.getLines())).rejects.toThrow()
  })

  it('filters empty lines', async () => {
    // Arrange
    mockGetDiffLines.mockReturnValue([
      '',
      `${ADDITION}${TAB}force-app/main/default/classes/Account.cls`,
      '',
    ])
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const work = await collect(sut.getLines())

    // Assert
    expect(work).toHaveLength(1)
  })

  it('Given a file outside the metadata registry, When getLines, Then the line is dropped', async () => {
    // Arrange
    const metadataLine = `${ADDITION}${TAB}force-app/main/default/classes/Account.cls`
    mockGetDiffLines.mockReturnValue([
      `${ADDITION}${TAB}README.md`,
      metadataLine,
    ])
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const result = await collect(sut.getLines())

    // Assert
    expect(result).toStrictEqual([metadataLine])
  })

  it('groups lines by diff type for rename detection', async () => {
    // Arrange
    const output: string[] = [
      `${DELETION}${TAB}force-app/main/default/classes/Account.cls`,
      `${MODIFICATION}${TAB}force-app/main/default/classes/Other.cls`,
      `${ADDITION}${TAB}force-app/account/domain/classes/Account.cls`,
    ]
    mockGetDiffLines.mockReturnValue(output)
    const sut = new RepoGitDiff(config, globalMetadata)

    // Act
    const work = await collect(sut.getLines())

    // Assert
    // Deletion of Account.cls should be filtered (moved), but Modification and Addition kept
    expect(work).toHaveLength(2)
    expect(work).toContain(output[1])
    expect(work).toContain(output[2])
  })

  describe('_extractComparisonName', () => {
    let sut: RepoGitDiff
    beforeEach(() => {
      sut = new RepoGitDiff(config, globalMetadata)
    })
    describe('when called with normal type', () => {
      it('returns the file name with its type directory', () => {
        // Arrange
        const line = 'A path/to/classes/Test.cls'

        // Act
        const result = sut['_extractComparisonName'](line)

        // Assert
        expect(result).toBe('classes/test.cls')
      })
    })

    describe.each([
      'objects/Account/fields/custom__c.field',
      'objects/custom__c/custom__c.object',
    ])('when called with path type', elPath => {
      it('returns the file name with the parent path', () => {
        // Arrange
        const line = `A path/to/${elPath}`

        // Act
        const result = sut['_extractComparisonName'](line)

        // Assert
        expect(result).toBe(elPath.replace(/\//g, '').toLowerCase())
      })
    })

    describe('when called with a decomposed holder-scoped type', () => {
      it('returns the holder path instead of the decomposed child path', () => {
        // Arrange
        const line =
          'A path/to/objectTranslations/Account/custom__c.objectTranslation'

        // Act
        const result = sut['_extractComparisonName'](line)

        // Assert
        expect(result).toBe('objecttranslations/account')
      })
    })
  })

  describe('rename detection (git -M)', () => {
    it('Given a freshly constructed RepoGitDiff, When getRenamePairs is read before getLines is called, Then it returns an empty array (field initialiser)', () => {
      // Arrange
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act & Assert
      expect(sut.getRenamePairs()).toEqual([])
    })

    it('Given a freshly constructed RepoGitDiff, When getCancelledDeletions is read before getLines is called, Then it returns an empty array', () => {
      // Arrange
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act & Assert
      expect(sut.getCancelledDeletions()).toEqual([])
    })

    it('Given a freshly constructed RepoGitDiff, When getRelocatedNames is read before getLines is called, Then it is empty', () => {
      // Arrange
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act & Assert
      expect(sut.getRelocatedNames().size).toBe(0)
    })

    it('Given an R-line, When getLines, Then it is split into synthetic A and D lines and exposed via getRenamePairs', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([
        `R095${TAB}force-app/main/default/classes/OldName.cls${TAB}force-app/main/default/classes/NewName.cls`,
      ])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const lines = await collect(sut.getLines())

      // Assert
      expect(lines).toContain(
        `${DELETION}${TAB}force-app/main/default/classes/OldName.cls`
      )
      expect(lines).toContain(
        `${ADDITION}${TAB}force-app/main/default/classes/NewName.cls`
      )
      expect(sut.getRenamePairs()).toEqual([
        {
          fromPath: 'force-app/main/default/classes/OldName.cls',
          toPath: 'force-app/main/default/classes/NewName.cls',
        },
      ])
    })

    it('Given no rename lines, When getLines, Then getRenamePairs returns an empty array', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([
        `${ADDITION}${TAB}force-app/main/default/classes/New.cls`,
      ])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      await collect(sut.getLines())

      // Assert
      expect(sut.getRenamePairs()).toEqual([])
    })

    it('Given a malformed R-line with fewer than 3 tab-separated parts, When getLines, Then the line is passed through unchanged and no rename pair is recorded', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([`R095${TAB}only-one-path.cls`])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      await collect(sut.getLines())

      // Assert
      expect(sut.getRenamePairs()).toEqual([])
    })

    it('Given an addition line carrying three tab-separated parts, When getLines, Then it is not expanded as a rename and no rename pair is recorded', async () => {
      // Arrange
      const line = `${ADDITION}${TAB}force-app/main/default/classes/A.cls${TAB}force-app/main/default/classes/B.cls`
      mockGetDiffLines.mockReturnValue([line])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toEqual([line])
      expect(sut.getRenamePairs()).toEqual([])
    })

    it('Given getLines is called twice, When second call has no renames, Then renamePairs is reset to empty (not accumulated)', async () => {
      // Arrange — first call has a rename, second has none.
      // The `this.renamePairs = []` assignment in _resetRunState must reset
      // the field; if mutated to a non-reset the pairs from the
      // first call would leak into the second.
      const sut = new RepoGitDiff(config, globalMetadata)
      mockGetDiffLines.mockReturnValueOnce([
        `R095${TAB}force-app/main/default/classes/OldName.cls${TAB}force-app/main/default/classes/NewName.cls`,
      ])
      await collect(sut.getLines())
      expect(sut.getRenamePairs()).toHaveLength(1)

      // Act — second call with no rename lines
      mockGetDiffLines.mockReturnValueOnce([
        `${ADDITION}${TAB}force-app/main/default/classes/Another.cls`,
      ])
      await collect(sut.getLines())

      // Assert — pairs from first call must NOT be present
      expect(sut.getRenamePairs()).toEqual([])
    })
  })

  describe('unmatched source scopes', () => {
    it('Given GitAdapter reports unmatched source scopes, When getUnmatchedSourceScopes is called, Then it delegates to GitAdapter with the current verdict and config.source', () => {
      // Arrange
      config.source = sourceDirs('force-app')
      mockGetUnmatchedSourceScopes.mockReturnValue(['force-app'])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = sut.getUnmatchedSourceScopes()

      // Assert
      expect(result).toEqual(['force-app'])
      // GitAdapter must be told RepoGitDiff's own scope list — not left to
      // read it off whatever config created the (possibly shared) cached
      // instance.
      expect(mockGetUnmatchedSourceScopes).toHaveBeenCalledWith(
        expect.anything(),
        sourceDirs('force-app')
      )
    })

    it('Given no diff was read yet, When getUnmatchedSourceScopes is called, Then GitAdapter receives a zeroed verdict', () => {
      // Arrange
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      sut.getUnmatchedSourceScopes()

      // Assert
      expect(mockGetUnmatchedSourceScopes).toHaveBeenCalledWith(
        { changesSeen: 0, linesYielded: 0 },
        expect.anything()
      )
    })

    it('Given a configured source, When getLines drains, Then GitAdapter.streamDiffLines is called with the instance verdict and config.source', async () => {
      // Arrange — distinct, non-default values on every DiffSpec field so a
      // hardcoded or from/to-swapped diffSpec() cannot satisfy this assertion.
      config.source = sourceDirs('force-app')
      config.from = 'sha-from'
      config.to = 'sha-to'
      config.changesManifest = 'm.json'
      config.ignoreWhitespace = true
      mockGetDiffLines.mockReturnValue([])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      await collect(sut.getLines())

      // Assert
      expect(mockStreamDiffLinesCall).toHaveBeenCalledWith({
        spec: {
          from: 'sha-from',
          to: 'sha-to',
          detectRenames: true,
          ignoreWhitespace: true,
        },
        verdict: { changesSeen: 0, linesYielded: 0 },
        scopes: sourceDirs('force-app'),
      })
    })

    it('Given no changes manifest is configured, When getLines drains, Then the DiffSpec disables rename detection', async () => {
      // Arrange
      config.source = sourceDirs('force-app')
      config.changesManifest = ''
      mockGetDiffLines.mockReturnValue([])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      await collect(sut.getLines())

      // Assert
      expect(mockStreamDiffLinesCall).toHaveBeenCalledWith(
        expect.objectContaining({
          spec: expect.objectContaining({ detectRenames: false }),
        })
      )
    })

    it('Given getLines is called twice, When the first drain matches and the second drain has no changes, Then the second call reports its own (reset) verdict instead of carrying the first drain’s counts forward', async () => {
      // Arrange — this pins the reset itself: getLines() resets
      // renamePairs at entry already, but diffScopeVerdict was left
      // un-reset, so a second, empty drain would silently inherit the
      // first drain's non-zero linesYielded and getUnmatchedSourceScopes
      // would misreport it as matched.
      const sut = new RepoGitDiff(config, globalMetadata)
      mockGetDiffLines.mockReturnValueOnce([
        `${ADDITION}${TAB}force-app/main/default/classes/Account.cls`,
      ])
      await collect(sut.getLines())

      // Act — second drain sees no changes at all.
      mockGetDiffLines.mockReturnValueOnce([])
      await collect(sut.getLines())

      // Assert — the verdict passed into GitAdapter for this second drain
      // must start from zero, not from the first drain's { 1, 1 }.
      const verdictOnSecondDrain =
        mockStreamDiffLinesCall.mock.calls.at(-1)?.[0].verdict
      expect(verdictOnSecondDrain).toEqual({ changesSeen: 0, linesYielded: 0 })

      // Assert — object identity, not just value equality. A fresh
      // `{ changesSeen: 0, linesYielded: 0 }` literal at either call site
      // (the streamDiffLines call above, or getUnmatchedSourceScopes below)
      // would satisfy the toEqual assertion too, while severing the seam
      // that lets a drained verdict ever reach the warning check.
      // toHaveBeenCalledWith is value-equality and would not catch that —
      // toBe is required.
      sut.getUnmatchedSourceScopes()
      const verdictPassedToGetUnmatchedSourceScopes =
        mockGetUnmatchedSourceScopes.mock.calls.at(-1)?.[0]
      expect(verdictPassedToGetUnmatchedSourceScopes).toBe(verdictOnSecondDrain)
    })
  })

  describe('Given cancelled deletions', () => {
    const DELETED_CLASS = `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`
    const ADDED_CLASS = `${ADDITION}${TAB}force-app/other/${CLASS}`

    afterEach(() => {
      mockKeep.mockReturnValue(true)
    })

    it('When a deletion shares its key with a kept addition, Then getCancelledDeletions returns it with its line and key, and it is not yielded', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([DELETED_CLASS, ADDED_CLASS])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([ADDED_CLASS])
      expect(sut.getCancelledDeletions()).toStrictEqual([
        {
          line: DELETED_CLASS,
          name: globalMetadata
            .getFullyQualifiedName(DELETED_CLASS)
            .toLowerCase(),
        },
      ])
    })

    it('When the only same-key addition is held by the ignore file, Then the deletion is not captured', async () => {
      // Arrange
      config.to = TO
      mockKeep.mockImplementation(rejectsIgnoredDir)
      mockGetDiffLines.mockReturnValue([
        DELETED_CLASS,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
      ])
      mockBuildTreeIndex.mockResolvedValue(indexOf(`${IGNORED_DIR}/${CLASS}`))
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
      expect(sut.getCancelledDeletions()).toStrictEqual([])
    })

    it('When a deletion has no same-key addition, Then it is yielded and not captured', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([DELETED_CLASS])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([DELETED_CLASS])
      expect(sut.getCancelledDeletions()).toStrictEqual([])
    })

    it('When getLines runs twice, Then the second run starts from an empty list', async () => {
      // Arrange
      const sut = new RepoGitDiff(config, globalMetadata)
      mockGetDiffLines.mockReturnValueOnce([DELETED_CLASS, ADDED_CLASS])
      await collect(sut.getLines())
      mockGetDiffLines.mockReturnValueOnce([ADDED_CLASS])

      // Act
      await collect(sut.getLines())

      // Assert
      expect(sut.getCancelledDeletions()).toStrictEqual([])
    })
  })

  describe('Given a deletion the ignore files drop', () => {
    const DELETED_CLASS = `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`
    const ADDED_CLASS = `${ADDITION}${TAB}force-app/other/${CLASS}`
    const MODIFIED_CLASS = `${MODIFICATION}${TAB}${SOURCE_DIR}/${CLASS}`
    const nameOf = (line: string): string =>
      globalMetadata.getFullyQualifiedName(line).toLowerCase()
    const underSourceDir = (line: string): boolean =>
      line.includes(`${SOURCE_DIR}/`)

    afterEach(() => {
      mockKeep.mockReturnValue(true)
    })

    it('When only the destructive ignore file drops it and a kept addition registers its component, Then the deletion is cancelled and its name is relocated', async () => {
      // Arrange
      mockKeep.mockImplementation(
        (line: string) => !(line.startsWith(DELETION) && underSourceDir(line))
      )
      mockGetDiffLines.mockReturnValue([DELETED_CLASS, ADDED_CLASS])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([ADDED_CLASS])
      expect(sut.getCancelledDeletions()).toStrictEqual([
        { line: DELETED_CLASS, name: nameOf(DELETED_CLASS) },
      ])
      expect(sut.getRelocatedNames()).toStrictEqual(
        new Set([nameOf(DELETED_CLASS)])
      )
    })

    it('When the ignore file drops it and a kept addition registers its component, Then its name is relocated and the deletion is not cancelled', async () => {
      // Arrange
      mockKeep.mockImplementation((line: string) => !underSourceDir(line))
      mockGetDiffLines.mockReturnValue([DELETED_CLASS, ADDED_CLASS])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([ADDED_CLASS])
      expect(sut.getCancelledDeletions()).toStrictEqual([])
      expect(sut.getRelocatedNames()).toStrictEqual(
        new Set([nameOf(DELETED_CLASS)])
      )
    })

    it('When no addition registers its component, Then nothing is cancelled or relocated', async () => {
      // Arrange
      mockKeep.mockImplementation((line: string) => !underSourceDir(line))
      mockGetDiffLines.mockReturnValue([DELETED_CLASS])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
      expect(sut.getCancelledDeletions()).toStrictEqual([])
      expect(sut.getRelocatedNames().size).toBe(0)
    })

    it('When the ignore file drops a modification, Then it is no departure', async () => {
      // Arrange
      mockKeep.mockImplementation((line: string) => !underSourceDir(line))
      mockGetDiffLines.mockReturnValue([MODIFIED_CLASS, ADDED_CLASS])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      await collect(sut.getLines())

      // Assert
      expect(sut.getRelocatedNames().size).toBe(0)
    })

    it('When getLines runs twice and the second diff relocates nothing, Then no name stays relocated', async () => {
      // Arrange
      mockKeep.mockImplementation((line: string) => !underSourceDir(line))
      const sut = new RepoGitDiff(config, globalMetadata)
      mockGetDiffLines.mockReturnValueOnce([DELETED_CLASS, ADDED_CLASS])
      await collect(sut.getLines())
      mockGetDiffLines.mockReturnValueOnce([ADDED_CLASS])

      // Act
      await collect(sut.getLines())

      // Assert
      expect(sut.getRelocatedNames().size).toBe(0)
    })
  })

  describe('Given an addition the ignore helper rejects', () => {
    beforeEach(() => {
      config.to = TO
      mockKeep.mockImplementation(rejectsIgnoredDir)
    })

    afterEach(() => {
      mockKeep.mockReturnValue(true)
    })

    it('When its component has no file outside the ignore set at to, Then the matching deletions are cancelled', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS_META}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS_META}`,
      ])
      mockBuildTreeIndex.mockResolvedValue(
        indexOf(
          `${IGNORED_DIR}/${CLASS}`,
          `${IGNORED_DIR}/${CLASS_META}`,
          'README.md'
        )
      )
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
      expect(mockBuildTreeIndex).toHaveBeenCalledTimes(1)
      expect(mockBuildTreeIndex).toHaveBeenCalledWith(TO, sourceDirs('.'))
    })

    it('When its component still has a file outside the ignore set at to, Then the deletion survives', async () => {
      // Arrange
      const deletionLine = `${DELETION}${TAB}${SOURCE_DIR}/lwc/foo/helper.js`
      mockGetDiffLines.mockReturnValue([
        deletionLine,
        `${ADDITION}${TAB}${IGNORED_DIR}/lwc/foo/helper.js`,
      ])
      mockBuildTreeIndex.mockResolvedValue(
        indexOf(
          `${SOURCE_DIR}/lwc/foo/foo.js`,
          `${SOURCE_DIR}/lwc/foo/foo.js-meta.xml`,
          `${IGNORED_DIR}/lwc/foo/helper.js`,
          `${SOURCE_DIR}/classes/Other.cls`
        )
      )
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([deletionLine])
      expect(mockBuildTreeIndex).toHaveBeenCalledTimes(1)
    })

    describe('Given labels files, which share one key whatever labels they hold', () => {
      const SOURCE_FORMAT = 'labels/CustomLabels.labels-meta.xml'
      const METADATA_API_FORMAT = 'labels/CustomLabels.labels'
      const deletionOf = (file: string) =>
        `${DELETION}${TAB}${SOURCE_DIR}/${file}`
      const ignoredAdditionOf = (file: string) =>
        `${ADDITION}${TAB}${IGNORED_DIR}/${file}`

      it('When a source format file is added and another is deleted, Then the addition does not vouch and the deletion is yielded', async () => {
        // Arrange
        mockGetDiffLines.mockReturnValue([
          deletionOf(SOURCE_FORMAT),
          ignoredAdditionOf(SOURCE_FORMAT),
        ])
        mockBuildTreeIndex.mockResolvedValue(
          indexOf(`${IGNORED_DIR}/${SOURCE_FORMAT}`)
        )
        const sut = new RepoGitDiff(config, globalMetadata)

        // Act
        const result = await collect(sut.getLines())

        // Assert
        expect(result).toStrictEqual([deletionOf(SOURCE_FORMAT)])
      })

      it.each([
        { added: SOURCE_FORMAT, deleted: METADATA_API_FORMAT },
        { added: METADATA_API_FORMAT, deleted: SOURCE_FORMAT },
        { added: METADATA_API_FORMAT, deleted: METADATA_API_FORMAT },
      ])(
        'When $added is added and $deleted is deleted, Then the addition vouches and the deletion is cancelled',
        async ({ added, deleted }) => {
          // Arrange
          mockGetDiffLines.mockReturnValue([
            deletionOf(deleted),
            ignoredAdditionOf(added),
          ])
          mockBuildTreeIndex.mockResolvedValue(
            indexOf(`${IGNORED_DIR}/${added}`)
          )
          const sut = new RepoGitDiff(config, globalMetadata)

          // Act
          const result = await collect(sut.getLines())

          // Assert
          expect(result).toStrictEqual([])
        }
      )

      it('When a source format file is added and files of both formats are deleted, Then only the source format deletion is yielded', async () => {
        // Arrange
        mockGetDiffLines.mockReturnValue([
          deletionOf(METADATA_API_FORMAT),
          deletionOf(SOURCE_FORMAT),
          ignoredAdditionOf(SOURCE_FORMAT),
        ])
        mockBuildTreeIndex.mockResolvedValue(
          indexOf(`${IGNORED_DIR}/${SOURCE_FORMAT}`)
        )
        const sut = new RepoGitDiff(config, globalMetadata)

        // Act
        const result = await collect(sut.getLines())

        // Assert
        expect(result).toStrictEqual([deletionOf(SOURCE_FORMAT)])
      })
    })

    it('When no deletion shares its key, Then no tree is read and nothing is yielded', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
      ])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
      expect(mockBuildTreeIndex).not.toHaveBeenCalled()
    })

    it('When a deletion of a different key is present, Then that deletion survives without a tree read', async () => {
      // Arrange
      const deletionLine = `${DELETION}${TAB}${SOURCE_DIR}/classes/Y.cls`
      mockGetDiffLines.mockReturnValue([
        `${ADDITION}${TAB}${IGNORED_DIR}/classes/X.cls`,
        deletionLine,
      ])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([deletionLine])
      expect(mockBuildTreeIndex).not.toHaveBeenCalled()
    })

    it('When two components are held, Then one listing serves both', async () => {
      // Arrange
      const otherClass = 'classes/OrderService.cls'
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${DELETION}${TAB}${SOURCE_DIR}/${otherClass}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${otherClass}`,
      ])
      mockBuildTreeIndex.mockResolvedValue(
        indexOf(`${IGNORED_DIR}/${CLASS}`, `${IGNORED_DIR}/${otherClass}`)
      )
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
      expect(mockBuildTreeIndex).toHaveBeenCalledTimes(1)
    })

    it('When a kept addition already registered the name, Then no tree is read', async () => {
      // Arrange — the deletion cancels against the kept copy whatever the
      // tree says, so the read cannot change the outcome and must not run.
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${ADDITION}${TAB}force-app/other/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
      ])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([
        `${ADDITION}${TAB}force-app/other/${CLASS}`,
      ])
      expect(mockBuildTreeIndex).not.toHaveBeenCalled()
    })

    it('When the only survivor at to is itself ignored, Then the component is treated as moved', async () => {
      // Arrange — a component whose sole remaining file sits under an
      // ignored path is indistinguishable from a move by construction, so
      // its deletions cancel and nothing is reported destructively.
      const bundle = 'lwc/foo'
      mockKeep.mockImplementation(
        (line: string) => !line.includes('/__tests__/')
      )
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${bundle}/foo.js`,
        `${DELETION}${TAB}${SOURCE_DIR}/${bundle}/foo.js-meta.xml`,
        `${DELETION}${TAB}${SOURCE_DIR}/${bundle}/foo.html`,
        `${ADDITION}${TAB}${SOURCE_DIR}/${bundle}/__tests__/foo.test.js`,
      ])
      mockBuildTreeIndex.mockResolvedValue(
        indexOf(`${SOURCE_DIR}/${bundle}/__tests__/foo.test.js`)
      )
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
    })

    it('When the tree read fails, Then nothing vouches and the deletions survive', async () => {
      // Arrange
      const deletionLines = [
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS_META}`,
      ]
      mockGetDiffLines.mockReturnValue([
        ...deletionLines,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS_META}`,
      ])
      mockBuildTreeIndex.mockResolvedValueOnce(undefined)
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual(deletionLines)
      expect(mockBuildTreeIndex).toHaveBeenCalledTimes(1)
    })

    it('When the tree read fails, Then the degraded move check is reported', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS_META}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS_META}`,
      ])
      mockBuildTreeIndex.mockResolvedValueOnce(undefined)
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      await collect(sut.getLines())
      const result = sut.getHeldAdditionProbeFailure()

      // Assert
      expect(result).toStrictEqual({ candidateCount: 1 })
    })

    it('When a failed drain is followed by a successful one, Then the second drain does not inherit the first drain report', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
      ])
      mockBuildTreeIndex
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(indexOf(`${IGNORED_DIR}/${CLASS}`))
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      await collect(sut.getLines())
      await collect(sut.getLines())
      const result = sut.getHeldAdditionProbeFailure()

      // Assert
      expect(result).toBeUndefined()
    })

    it('When the tree read succeeds, Then no degraded move check is reported', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
      ])
      mockBuildTreeIndex.mockResolvedValue(indexOf(`${IGNORED_DIR}/${CLASS}`))
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      await collect(sut.getLines())
      const result = sut.getHeldAdditionProbeFailure()

      // Assert
      expect(result).toBeUndefined()
    })

    it('When the visible survivor lies outside the configured source, Then it does not count', async () => {
      // Arrange
      config.source = sourceDirs('force-app')
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
      ])
      mockBuildTreeIndex.mockResolvedValue(
        indexOf(`other/classes/AccountService.cls`, `${IGNORED_DIR}/${CLASS}`)
      )
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
      expect(mockBuildTreeIndex).toHaveBeenCalledWith(
        TO,
        sourceDirs('force-app')
      )
    })

    it('When getLines is called twice, Then the second drain does not inherit the first drain’s held names', async () => {
      // Arrange
      mockBuildTreeIndex.mockResolvedValue(
        indexOf(`${IGNORED_DIR}/${CLASS}`, `${IGNORED_DIR}/${CLASS_META}`)
      )
      const sut = new RepoGitDiff(config, globalMetadata)
      mockGetDiffLines.mockReturnValueOnce([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS_META}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS_META}`,
      ])

      // Act
      const firstResult = await collect(sut.getLines())
      const secondDeletionLine = `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`
      mockGetDiffLines.mockReturnValueOnce([secondDeletionLine])
      const secondResult = await collect(sut.getLines())

      // Assert
      expect(firstResult).toStrictEqual([])
      expect(secondResult).toStrictEqual([secondDeletionLine])
      expect(mockBuildTreeIndex).toHaveBeenCalledTimes(1)
    })

    it('When a rename line lands on the ignored destination, Then the pair is still recorded and the source deletion is cancelled', async () => {
      // Arrange
      mockGetDiffLines.mockReturnValue([
        `R095${TAB}${SOURCE_DIR}/${CLASS}${TAB}${IGNORED_DIR}/${CLASS}`,
      ])
      mockBuildTreeIndex.mockResolvedValue(indexOf(`${IGNORED_DIR}/${CLASS}`))
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
      expect(sut.getRenamePairs()).toEqual([
        {
          fromPath: `${SOURCE_DIR}/${CLASS}`,
          toPath: `${IGNORED_DIR}/${CLASS}`,
        },
      ])
    })

    it('When an unregistered file at to happens to derive the same key as a candidate, Then it still cannot vouch and the deletion cancels', async () => {
      // Arrange — a registry stub where one path is unknown (has() false)
      // yet resolves to the exact key the deletion/held-addition pair uses:
      // the coincidence `_visibleNamesAtTo`'s `!this.metadata.has(line)`
      // guard exists to reject before an unrelated file can pass itself off
      // as a live sibling of the component being probed.
      const componentKey = 'classes/accountservice'
      const junkPath = 'junk/whatever'
      const stubMetadata: MetadataRepository = {
        has: (line: string) => !line.includes(junkPath),
        get: () => undefined,
        getByXmlName: () => undefined,
        getFullyQualifiedName: () => componentKey,
        values: () => [],
      }
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
        `${ADDITION}${TAB}${IGNORED_DIR}/${CLASS}`,
      ])
      mockBuildTreeIndex.mockResolvedValue(indexOf(junkPath))
      const sut = new RepoGitDiff(config, stubMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert — nothing registered survives at to besides the ignored
      // copy, so the deletion still cancels; a guard-less probe would let
      // the junk path count as a visible sibling and keep it instead.
      expect(result).toStrictEqual([])
    })
  })

  describe('Given a non-addition line the ignore helper rejects', () => {
    it('When a deletion is ignored, Then it is dropped and never deferred', async () => {
      // Arrange
      mockKeep.mockReturnValueOnce(false)
      mockGetDiffLines.mockReturnValue([
        `${DELETION}${TAB}${SOURCE_DIR}/${CLASS}`,
      ])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
    })

    it('When a modification is ignored, Then it is dropped', async () => {
      // Arrange
      mockKeep.mockReturnValueOnce(false)
      mockGetDiffLines.mockReturnValue([`M${TAB}${SOURCE_DIR}/${CLASS}`])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([])
    })
  })

  describe('Given modification lines', () => {
    it('When a modification precedes an addition, Then they yield in arrival order', async () => {
      // Arrange
      const modificationLine = `M${TAB}${SOURCE_DIR}/classes/Other.cls`
      const additionLine = `${ADDITION}${TAB}${SOURCE_DIR}/classes/New.cls`
      mockGetDiffLines.mockReturnValue([modificationLine, additionLine])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toStrictEqual([modificationLine, additionLine])
    })

    it('When a modification shares a fully-qualified name with an addition, Then the modification is not cancelled', async () => {
      // Arrange
      const modificationLine = `M${TAB}${SOURCE_DIR}/${CLASS}`
      mockGetDiffLines.mockReturnValue([
        modificationLine,
        `${ADDITION}${TAB}force-app/other/${CLASS}`,
      ])
      const sut = new RepoGitDiff(config, globalMetadata)

      // Act
      const result = await collect(sut.getLines())

      // Assert
      expect(result).toHaveLength(2)
      expect(result).toContain(modificationLine)
    })
  })
})
