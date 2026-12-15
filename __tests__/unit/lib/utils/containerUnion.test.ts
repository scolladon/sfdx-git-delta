'use strict'
import { ObjectId } from '@scolladon/tsgit'
import { beforeAll, describe, expect, it } from 'vitest'

import type { MetadataRepository } from '../../../../src/metadata/MetadataRepository'
import { getDefinition } from '../../../../src/metadata/metadataManager'
import { comparisonName } from '../../../../src/utils/comparisonName'
import {
  buildUnionSpec,
  isLabelsContainer,
  LABELS_UNION_SCOPE,
  listUnionCandidates,
  type UnionSpecInput,
  unionScopeOf,
} from '../../../../src/utils/containerUnion'

const OLD_ID = ObjectId.from('a'.repeat(40))
const NEW_ID = ObjectId.from('b'.repeat(40))
const LABELS = 'force-app/a/labels/CustomLabels.labels-meta.xml'
const OTHER_LABELS = 'force-app/b/labels/Other.labels-meta.xml'
const DECOMPOSED = 'force-app/a/labels/D1.label-meta.xml'
const WORKFLOW = 'force-app/a/workflows/Account.workflow-meta.xml'
const CLASS = 'force-app/a/classes/Foo.cls'

describe('Given containerUnion path rules', () => {
  let metadata: MetadataRepository
  beforeAll(async () => {
    metadata = await getDefinition({})
  })

  describe('isLabelsContainer', () => {
    it.each([
      ['a labels file', LABELS, true],
      ['a labels file with another name', OTHER_LABELS, true],
      [
        'a metadata API format labels file',
        'force-app/a/labels/CustomLabels.labels',
        true,
      ],
      ['a decomposed label', DECOMPOSED, false],
      ['a workflow', WORKFLOW, false],
      ['a class', CLASS, false],
      [
        'a file of a static resource',
        'force-app/a/staticresources/Foo/x.labels',
        false,
      ],
      [
        'a labels-named file of no known type',
        'force-app/a/misc/Unknown.labels-meta.xml',
        false,
      ],
    ])(
      'When the path is %s, Then the answer is %s',
      (_title, path, expected) => {
        // Act
        const result = isLabelsContainer(path, metadata)

        // Assert
        expect(result).toBe(expected)
      }
    )
  })

  describe('unionScopeOf', () => {
    it.each([LABELS, OTHER_LABELS])(
      'When the path is the labels file %s, Then the scope is the type-wide one',
      path => {
        // Act
        const result = unionScopeOf(path, metadata)

        // Assert
        expect(result).toBe(LABELS_UNION_SCOPE)
      }
    )

    it.each([DECOMPOSED, WORKFLOW])(
      'When the path is %s, Then the scope is its own cancellation key',
      path => {
        // Arrange
        const expected = comparisonName(metadata, `A\t${path}`)

        // Act
        const result = unionScopeOf(path, metadata)

        // Assert
        expect(result).toBe(expected)
      }
    )
  })

  describe('buildUnionSpec', () => {
    const IN_A = 'force-app/a/labels/CustomLabels.labels-meta.xml'
    const IN_B = 'force-app/b/labels/Other.labels-meta.xml'
    const IN_OTHER_APP = 'other-app/x/labels/CustomLabels.labels-meta.xml'
    const OUT_OF_SOURCE = 'force-app/z/labels/CustomLabels.labels-meta.xml'
    const SOURCE = ['force-app/a', 'force-app/b', 'other-app']
    const sideOf = (id: ObjectId) => (paths: readonly string[]) => ({
      blobIds: new Map(paths.map(path => [path, id])),
    })
    const fromOf = sideOf(OLD_ID)
    const toOf = sideOf(NEW_ID)

    const specOf = (overrides: Partial<UnionSpecInput> = {}) => {
      const input: UnionSpecInput = {
        scope: LABELS_UNION_SCOPE,
        listingRoots: [],
        metadata,
        source: SOURCE,
        ignore: { keep: () => true },
        from: fromOf([IN_A, IN_B, OUT_OF_SOURCE, CLASS]),
        to: toOf([IN_A, IN_B, OUT_OF_SOURCE]),
        lines: [],
        ...overrides,
      }
      return buildUnionSpec(input, listUnionCandidates(input, [input]))
    }

    it('When labels sit in several directories, Then all are bases and shields and out-of-source files are excluded', () => {
      // Arrange
      const paths = [IN_A, IN_B, IN_OTHER_APP, OUT_OF_SOURCE]

      // Act
      const result = specOf({ from: fromOf(paths), to: toOf(paths) })

      // Assert
      expect(result).toEqual({
        additionBasePaths: [IN_A, IN_B, IN_OTHER_APP],
        deletionBasePaths: [IN_A, IN_B, IN_OTHER_APP],
        shieldPaths: [IN_A, IN_B, IN_OTHER_APP],
        memberPaths: [],
        carrierPaths: [],
        droppedDeletions: [],
      })
    })

    it('When a labels file is in the metadata API format, Then it is base, shield and member like the other one', () => {
      // Arrange
      const mdapi = 'force-app/b/labels/CustomLabels.labels'
      const paths = [IN_A, mdapi]

      // Act
      const result = specOf({
        from: fromOf(paths),
        to: toOf(paths),
        lines: [`M\t${mdapi}`],
      })

      // Assert
      expect(result.additionBasePaths).toEqual(paths)
      expect(result.deletionBasePaths).toEqual(paths)
      expect(result.shieldPaths).toEqual(paths)
      expect(result.memberPaths).toEqual([mdapi])
    })

    describe('Given a file unchanged between the revisions', () => {
      const A_CHANGED_B_NOT = {
        from: fromOf([IN_A, IN_B]),
        to: {
          blobIds: new Map([
            [IN_A, NEW_ID],
            [IN_B, OLD_ID],
          ]),
        },
      }

      it('When both ignore files keep it, Then it is neither base nor shield', () => {
        // Act
        const result = specOf(A_CHANGED_B_NOT)

        // Assert
        expect(result.additionBasePaths).toEqual([IN_A])
        expect(result.deletionBasePaths).toEqual([IN_A])
        expect(result.shieldPaths).toEqual([IN_A])
      })

      it('When the ignore file covers it, Then it is a shield and no base', () => {
        // Act
        const result = specOf({
          ...A_CHANGED_B_NOT,
          ignore: { keep: line => line !== `A\t${IN_B}` },
        })

        // Assert
        expect(result.additionBasePaths).toEqual([IN_A])
        expect(result.deletionBasePaths).toEqual([IN_A])
        expect(result.shieldPaths).toEqual([IN_A, IN_B])
      })

      it('When only the destructive ignore file covers it, Then it is neither base nor shield', () => {
        // Act
        const result = specOf({
          ...A_CHANGED_B_NOT,
          ignore: { keep: line => line !== `D\t${IN_B}` },
        })

        // Assert
        expect(result.additionBasePaths).toEqual([IN_A])
        expect(result.shieldPaths).toEqual([IN_A])
      })
    })

    it('When a from file is ignored for additions, Then it leaves the bases', () => {
      // Act
      const result = specOf({
        ignore: { keep: line => line !== `A\t${IN_A}` },
      })

      // Assert
      expect(result.additionBasePaths).toEqual([IN_B])
      expect(result.deletionBasePaths).toEqual([IN_B])
    })

    it.each([
      ['present at --to and kept for deletions', true, true, true, true],
      ['present at --to and ignored for deletions', true, false, true, false],
      ['deleted and kept for deletions', false, true, true, true],
      ['deleted and ignored for deletions', false, false, true, false],
    ])(
      'When a from file is %s, Then in the addition base: %s, in the deletion base: %s, deletion within addition',
      (_title, present, keptForDeletion, inAddition, inDeletion) => {
        // Arrange
        const to = toOf(present ? [IN_A, IN_B] : [IN_B])

        // Act
        const result = specOf({
          to,
          ignore: {
            keep: line => keptForDeletion || line !== `D\t${IN_A}`,
          },
        })

        // Assert
        expect(result.additionBasePaths.includes(IN_A)).toBe(inAddition)
        expect(result.deletionBasePaths.includes(IN_A)).toBe(inDeletion)
        expect(
          result.deletionBasePaths.every(path =>
            result.additionBasePaths.includes(path)
          )
        ).toBe(true)
      }
    )

    it('When a to file is ignored, Then it stays a shield but is no member', () => {
      // Act
      const result = specOf({
        ignore: { keep: line => line !== `A\t${IN_B}` },
        lines: [`A\t${IN_A}`, `A\t${IN_B}`],
      })

      // Assert
      expect(result.shieldPaths).toEqual([IN_A, IN_B])
      expect(result.memberPaths).toEqual([IN_A, IN_B])
    })

    it('When lines carry an M and an A line, Then both paths are members', () => {
      // Act
      const result = specOf({ lines: [`M\t${IN_A}`, `A\t${IN_B}`] })

      // Assert
      expect(result.memberPaths).toEqual([IN_A, IN_B])
    })

    it('When candidates are read from unordered listings, Then bases and shields come out in path order', () => {
      // Act
      const result = specOf({
        from: fromOf([IN_B, IN_A]),
        to: toOf([IN_B, IN_A]),
      })

      // Assert
      expect(result.additionBasePaths).toEqual([IN_A, IN_B])
      expect(result.shieldPaths).toEqual([IN_A, IN_B])
    })

    it('When a D line names a file still present at --to, Then it is no member', () => {
      // Act
      const result = specOf({ lines: [`D\t${IN_A}`, `A\t${IN_B}`] })

      // Assert
      expect(result.memberPaths).toEqual([IN_B])
    })

    it('When a D line targets a base file, Then it is dropped; a D line of a non-base file is not', () => {
      // Act
      const result = specOf({
        lines: [`D\t${IN_A}`, `D\t${OUT_OF_SOURCE}`, `M\t${IN_B}`],
      })

      // Assert
      expect(result.droppedDeletions).toEqual([`D\t${IN_A}`])
    })

    it('When a base file also carries an M line, Then only its D lines are dropped', () => {
      // Act
      const result = specOf({ lines: [`M\t${IN_A}`, `D\t${IN_B}`] })

      // Assert
      expect(result.droppedDeletions).toEqual([`D\t${IN_B}`])
    })

    it('When several D lines target base files, Then they are dropped in the order of the input lines', () => {
      // Arrange
      const deletions = [`D\t${IN_B}`, `D\t${IN_A}`]
      const paths = [IN_A, IN_B, IN_OTHER_APP]

      // Act
      const result = specOf({
        from: fromOf(paths),
        to: toOf([IN_OTHER_APP]),
        lines: [...deletions, `M\t${IN_OTHER_APP}`],
      })

      // Assert
      expect(result.droppedDeletions).toEqual(deletions)
    })

    it('When a deleted base file is the only change and a shield file holds at --to, Then it carries the union and its D line is kept', () => {
      // Arrange
      const lines = [`D\t${IN_A}`]

      // Act
      const result = specOf({ to: toOf([IN_B]), lines })

      // Assert
      expect(result.memberPaths).toEqual([])
      expect(result.carrierPaths).toEqual([IN_A])
      expect(result.droppedDeletions).toEqual([])
    })

    it('When several base files are deleted with no member, Then the first in path order carries and the other D lines are dropped', () => {
      // Arrange
      const lines = [`D\t${IN_B}`, `D\t${IN_A}`]

      // Act
      const result = specOf({ to: toOf([IN_OTHER_APP]), lines })

      // Assert
      expect(result.carrierPaths).toEqual([IN_A])
      expect(result.droppedDeletions).toEqual([`D\t${IN_B}`])
    })

    it('When a base file is deleted and a member exists, Then no file carries and the D line is dropped', () => {
      // Act
      const result = specOf({
        to: toOf([IN_B]),
        lines: [`D\t${IN_A}`, `M\t${IN_B}`],
      })

      // Assert
      expect(result.carrierPaths).toEqual([])
      expect(result.droppedDeletions).toEqual([`D\t${IN_A}`])
    })

    it('When a base file is deleted and no shield file exists, Then no file carries and the D line is kept out of the dropped ones', () => {
      // Act
      const result = specOf({ to: toOf([]), lines: [`D\t${IN_A}`] })

      // Assert
      expect(result.carrierPaths).toEqual([])
      expect(result.droppedDeletions).toEqual([`D\t${IN_A}`])
    })

    it('When no D line names a deletion base file, Then no file carries', () => {
      // Act
      const result = specOf({
        to: toOf([IN_B]),
        ignore: { keep: line => line !== `D\t${IN_A}` },
        lines: [],
      })

      // Assert
      expect(result.carrierPaths).toEqual([])
    })

    it('When a labels-named file is unknown to the metadata, Then it is no candidate', () => {
      // Arrange
      const unknown = 'force-app/a/misc/Unknown.labels-meta.xml'

      // Act
      const result = specOf({ from: fromOf([unknown]), to: toOf([unknown]) })

      // Assert
      expect(result.shieldPaths).toEqual([])
      expect(result.additionBasePaths).toEqual([])
    })

    it('When the listing holds no file of the scope, Then the spec is empty', () => {
      // Act
      const result = specOf({ from: fromOf([]), to: toOf([]) })

      // Assert
      expect(result.shieldPaths).toEqual([])
      expect(result.additionBasePaths).toEqual([])
    })

    it('When a file sits outside the listing roots of every target, Then it is not listed', () => {
      // Arrange
      const input: UnionSpecInput = {
        scope: LABELS_UNION_SCOPE,
        listingRoots: [],
        metadata,
        source: SOURCE,
        ignore: { keep: () => true },
        from: fromOf([IN_A, CLASS]),
        to: toOf([IN_A, CLASS]),
        lines: [],
      }

      // Act
      const listing = listUnionCandidates(input, [input])

      // Assert
      expect([...listing.from.keys()]).toEqual([LABELS_UNION_SCOPE])
      expect([...listing.to.keys()]).toEqual([LABELS_UNION_SCOPE])
    })

    it('When the listing roots cover the whole source but hold no file of the scope, Then the spec is empty', () => {
      // Arrange
      const scope = unionScopeOf(WORKFLOW, metadata)

      // Act
      const result = specOf({
        scope,
        listingRoots: ['.'],
        from: fromOf([IN_A, CLASS]),
        to: toOf([IN_A, CLASS]),
      })

      // Assert
      expect(result.additionBasePaths).toEqual([])
      expect(result.deletionBasePaths).toEqual([])
      expect(result.shieldPaths).toEqual([])
    })

    it('When the scope is a workflow, Then candidates come from the listing roots of the spec under that cancellation key', () => {
      // Arrange
      const mine = 'force-app/a/workflows/Account.workflow-meta.xml'
      const sibling = 'force-app/a/workflows/Lead.workflow-meta.xml'
      const inOtherRoots = 'force-app/b/workflows/Account.workflow-meta.xml'
      const scope = unionScopeOf(mine, metadata)
      const input: UnionSpecInput = {
        scope,
        listingRoots: ['force-app/a/workflows'],
        metadata,
        source: SOURCE,
        ignore: { keep: () => true },
        from: fromOf([mine, sibling, inOtherRoots]),
        to: toOf([mine, sibling, inOtherRoots]),
        lines: [],
      }
      const listing = listUnionCandidates(input, [
        input,
        { scope, listingRoots: ['force-app/b/workflows'] },
      ])

      // Act
      const result = buildUnionSpec(input, listing)

      // Assert
      expect(result.additionBasePaths).toEqual([mine])
      expect(result.shieldPaths).toEqual([mine])
    })
  })
})
