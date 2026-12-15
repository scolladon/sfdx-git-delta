'use strict'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import type { MetadataRepository } from '../../../../src/metadata/MetadataRepository'
import { getDefinition } from '../../../../src/metadata/metadataManager'
import type {
  MoveEnv,
  MoveGroup,
  Probe,
} from '../../../../src/utils/componentMove'
import { LABELS_UNION_SCOPE } from '../../../../src/utils/containerUnion'
import {
  hasLabelsFileChange,
  loneLabelsTriggers,
  toUnionTargets,
  triggersOf,
} from '../../../../src/utils/unionTriggers'

const OLD_LABELS = 'force-app/a/labels/CustomLabels.labels-meta.xml'
const NEW_LABELS = 'force-app/b/labels/CustomLabels.labels-meta.xml'
const THIRD_LABELS = 'force-app/c/labels/CustomLabels.labels-meta.xml'

const comparing: Probe = {
  type: 'CustomLabels',
  member: 'CustomLabels',
  comparesElements: true,
}

describe('Given the union triggers of moved containers', () => {
  let metadata: MetadataRepository
  let env: MoveEnv

  beforeAll(async () => {
    metadata = await getDefinition({})
    env = { metadata, source: ['force-app'], ignore: { keep: () => true } }
  })

  const groupOf = (
    deletions: readonly string[],
    additions: readonly string[]
  ): MoveGroup => ({
    name: 'labels',
    deletions: deletions.map(path => `D\t${path}`),
    additions: additions.map(path => `A\t${path}`),
  })

  const probesFor = (group: MoveGroup, probe: Probe = comparing) =>
    new Map([...group.deletions, ...group.additions].map(l => [l, probe]))

  describe('triggersOf', () => {
    it('When a comparing container moved, Then one trigger carries the listing roots', () => {
      // Arrange
      const group = groupOf([OLD_LABELS], [NEW_LABELS])

      // Act
      const result = triggersOf(group, probesFor(group), env)

      // Assert
      expect(result).toEqual([
        {
          scope: LABELS_UNION_SCOPE,
          roots: ['force-app/a/labels', 'force-app/b/labels'],
        },
      ])
    })

    it('When no probe compares elements, Then there is no trigger', () => {
      // Arrange
      const group = groupOf([OLD_LABELS], [NEW_LABELS])
      const probes = probesFor(group, { ...comparing, comparesElements: false })

      // Act
      const result = triggersOf(group, probes, env)

      // Assert
      expect(result).toEqual([])
    })

    it('When only some probes compare elements, Then one trigger is built', () => {
      // Arrange
      const group = groupOf([OLD_LABELS], [NEW_LABELS])
      const probes = probesFor(group)
      probes.set(group.additions[0] as string, {
        ...comparing,
        comparesElements: false,
      })

      // Act
      const result = triggersOf(group, probes, env)

      // Assert
      expect(result).toHaveLength(1)
    })

    it('When a line was not probed, Then there is no trigger', () => {
      // Arrange
      const group = groupOf([OLD_LABELS], [NEW_LABELS])

      // Act
      const result = triggersOf(group, new Map(), env)

      // Assert
      expect(result).toEqual([])
    })

    it('When the group has no deletion, Then there is no trigger', () => {
      // Arrange
      const group = groupOf([], [NEW_LABELS])

      // Act
      const result = triggersOf(group, probesFor(group), env)

      // Assert
      expect(result).toEqual([])
    })

    it('When the group has no addition, Then there is no trigger', () => {
      // Arrange
      const group = groupOf([OLD_LABELS], [])

      // Act
      const result = triggersOf(group, probesFor(group), env)

      // Assert
      expect(result).toEqual([])
    })

    it('When the deleted container is ignored, Then there is no trigger', () => {
      // Arrange
      const group = groupOf([OLD_LABELS], [NEW_LABELS])

      // Act
      const result = triggersOf(group, probesFor(group), {
        ...env,
        ignore: { keep: () => false },
      })

      // Assert
      expect(result).toEqual([])
    })

    it('When a path has no type directory, Then there is no trigger', () => {
      // Arrange
      const group = groupOf([OLD_LABELS], ['force-app/README.md'])

      // Act
      const result = triggersOf(group, probesFor(group), env)

      // Assert
      expect(result).toEqual([])
    })
  })

  describe('loneLabelsTriggers', () => {
    afterEach(() => {
      vi.restoreAllMocks()
    })

    const NO_GROUPED: ReadonlySet<string> = new Set()

    it('When a labels file is added with no counterpart, Then one labels trigger is built', () => {
      // Arrange
      const lines = [`A\t${NEW_LABELS}`]

      // Act
      const result = loneLabelsTriggers(lines, NO_GROUPED, env)

      // Assert
      expect(result).toEqual([
        {
          scope: LABELS_UNION_SCOPE,
          roots: ['force-app/b/labels'],
        },
      ])
    })

    it('When a labels file is deleted with no counterpart, Then one labels trigger is built', () => {
      // Arrange
      const lines = [`D\t${OLD_LABELS}`]

      // Act
      const result = loneLabelsTriggers(lines, NO_GROUPED, env)

      // Assert
      expect(result).toEqual([
        {
          scope: LABELS_UNION_SCOPE,
          roots: ['force-app/a/labels'],
        },
      ])
    })

    it('When a labels file is added and another deleted, Then one trigger carries both roots', () => {
      // Arrange
      const lines = [`D\t${OLD_LABELS}`, `A\t${NEW_LABELS}`]

      // Act
      const result = loneLabelsTriggers(lines, NO_GROUPED, env)

      // Assert
      expect(result).toEqual([
        {
          scope: LABELS_UNION_SCOPE,
          roots: ['force-app/a/labels', 'force-app/b/labels'],
        },
      ])
    })

    it('When labels files are added in two directories, Then one trigger carries both roots', () => {
      // Arrange
      const lines = [`A\t${NEW_LABELS}`, `A\t${THIRD_LABELS}`]

      // Act
      const result = loneLabelsTriggers(lines, NO_GROUPED, env)

      // Assert
      expect(result).toEqual([
        {
          scope: LABELS_UNION_SCOPE,
          roots: ['force-app/b/labels', 'force-app/c/labels'],
        },
      ])
    })

    it('When no labels file changes, Then no lone trigger is built', () => {
      // Act
      const result = loneLabelsTriggers([], NO_GROUPED, env)

      // Assert
      expect(result).toEqual([])
    })

    it('When the labels line belongs to a move group, Then no lone trigger is built', () => {
      // Arrange
      const lines = [`A\t${NEW_LABELS}`]

      // Act
      const result = loneLabelsTriggers(lines, new Set(lines), env)

      // Assert
      expect(result).toEqual([])
    })

    it('When the deleted labels file is ignored, Then no lone trigger is built for it', () => {
      // Arrange
      const lines = [`D\t${OLD_LABELS}`]

      // Act
      const result = loneLabelsTriggers(lines, NO_GROUPED, {
        ...env,
        ignore: { keep: () => false },
      })

      // Assert
      expect(result).toEqual([])
    })

    it('When the line is not a labels file, Then no trigger is built', () => {
      // Arrange
      const lines = ['A\tforce-app/classes/Some.cls', `M\t${NEW_LABELS}`]

      // Act
      const result = loneLabelsTriggers(lines, NO_GROUPED, env)

      // Assert
      expect(result).toEqual([])
    })

    it('When the labels file lies outside its type directory, Then no trigger is built', () => {
      // Arrange
      const outside = 'force-app/main/CustomLabels.labels-meta.xml'
      const labelsType = metadata.get(NEW_LABELS)
      vi.spyOn(metadata, 'get').mockReturnValue(labelsType)
      const lines = [`A\t${outside}`]

      // Act
      const result = loneLabelsTriggers(lines, NO_GROUPED, env)

      // Assert
      expect(result).toEqual([])
    })
  })

  describe('hasLabelsFileChange', () => {
    it('When a labels file is added, Then the answer is true', () => {
      // Act
      const result = hasLabelsFileChange([`A\t${NEW_LABELS}`], metadata)

      // Assert
      expect(result).toBe(true)
    })

    it('When a labels file is deleted, Then the answer is true', () => {
      // Act
      const result = hasLabelsFileChange([`D\t${OLD_LABELS}`], metadata)

      // Assert
      expect(result).toBe(true)
    })

    it('When one line among others is an added labels file, Then the answer is true', () => {
      // Act
      const result = hasLabelsFileChange(
        ['A\tforce-app/classes/Some.cls', `A\t${NEW_LABELS}`],
        metadata
      )

      // Assert
      expect(result).toBe(true)
    })

    it('When a labels file is modified only, Then the answer is false', () => {
      // Act
      const result = hasLabelsFileChange([`M\t${NEW_LABELS}`], metadata)

      // Assert
      expect(result).toBe(false)
    })

    it('When an added file is not a labels file, Then the answer is false', () => {
      // Act
      const result = hasLabelsFileChange(
        ['A\tforce-app/classes/Some.cls'],
        metadata
      )

      // Assert
      expect(result).toBe(false)
    })
  })

  describe('toUnionTargets', () => {
    it('When triggers share a scope, Then their roots merge sorted without duplicates', () => {
      // Arrange
      const triggers = [
        { scope: 'S', roots: ['b', 'a'] },
        { scope: 'S', roots: ['a', 'c'] },
        { scope: 'T', roots: ['z'] },
      ]

      // Act
      const result = toUnionTargets(triggers)

      // Assert
      expect(result).toEqual([
        { scope: 'S', listingRoots: ['a', 'b', 'c'] },
        { scope: 'T', listingRoots: ['z'] },
      ])
    })

    it('When there is no trigger, Then there is no target', () => {
      // Act
      const result = toUnionTargets([])

      // Assert
      expect(result).toEqual([])
    })
  })
})
