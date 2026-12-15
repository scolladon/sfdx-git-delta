'use strict'
import { describe, expect, it } from 'vitest'

import { TreeIndex } from '../../../../src/adapter/treeIndex'
import { createTreeReader } from '../../../../src/adapter/treeReader'
import {
  NO_RELOCATIONS,
  NO_UNIONS,
  withRevisions,
} from '../../../../src/types/runContext'
import type { DiffOutcome } from '../../../../src/utils/metadataDiff/index'
import { getContext } from '../../../__utils__/testWork'

const outcome: DiffOutcome = {
  manifests: { added: [], modified: [], deleted: [] },
  hasPackageContent: false,
}

describe('withRevisions', () => {
  describe('Given a context and undefined revisions', () => {
    it('When called, Then returns the same object reference', () => {
      // Arrange
      const ctx = getContext()

      // Act
      const result = withRevisions(ctx)

      // Assert
      expect(result).toBe(ctx)
    })

    it('When called, Then parentDiffs is the same memo', () => {
      // Arrange
      const ctx = getContext()

      // Act
      const result = withRevisions(ctx)

      // Assert
      expect(result.parentDiffs).toBe(ctx.parentDiffs)
    })

    it('When called, Then the union outcomes are the same map', () => {
      // Arrange
      const unions = new Map([['p', outcome]])
      const ctx = getContext({ unions })

      // Act
      const result = withRevisions(ctx)

      // Assert
      expect(result.unions).toBe(unions)
    })

    it('When called, Then the relocated names are the same set', () => {
      // Arrange
      const names = new Set(['classes/foo.cls'])
      const ctx = getContext({ relocated: names })

      // Act
      const result = withRevisions(ctx)

      // Assert
      expect(result.relocated).toBe(names)
    })
  })

  describe('Given a context and a revisions override', () => {
    it('When called, Then overrides from/to and preserves every other config field', () => {
      // Arrange
      const ctx = getContext()
      const config = ctx.config
      const revisions = { from: 'firstSHA', to: 'headSHA' }

      // Act
      const result = withRevisions(ctx, revisions)

      // Assert
      expect(result.config.from).toBe('firstSHA')
      expect(result.config.to).toBe('headSHA')
      expect(result.config).toEqual({ ...config, ...revisions })
    })

    it('When called, Then trees is carried through untouched and still answers by revision', () => {
      // Arrange — deliberately NOT the fixture default. getContext() hands
      // out the shared EMPTY_TREE_READER, so a defensive rebind to that
      // same constant would satisfy a toBe() built on the default and the
      // invariant this test exists for would go unguarded.
      const index = new TreeIndex()
      index.add('force-app/Foo.cls')
      const trees = createTreeReader(new Map([['headSHA', index]]))
      const ctx = getContext({ trees })
      const revisions = { from: 'firstSHA', to: 'headSHA' }

      // Act
      const result = withRevisions(ctx, revisions)

      // Assert
      expect(result.trees).toBe(trees)
      expect(result.trees.filesUnder('headSHA', '')).toEqual([
        'force-app/Foo.cls',
      ])
    })

    it('When called, Then the derived context carries the same patterns', () => {
      // Arrange
      const ctx = getContext()

      // Act
      const result = withRevisions(ctx, { from: 'firstSHA', to: 'headSHA' })

      // Assert
      expect(result.patterns).toBe(ctx.patterns)
    })

    it('When called, Then the derived context carries no union outcomes', () => {
      // Arrange
      const ctx = getContext({ unions: new Map([['p', outcome]]) })

      // Act
      const result = withRevisions(ctx, { from: 'firstSHA', to: 'headSHA' })

      // Assert
      expect(result.unions).toBe(NO_UNIONS)
    })

    it('When called, Then the derived context carries no relocated names', () => {
      // Arrange
      const ctx = getContext({ relocated: new Set(['classes/foo.cls']) })

      // Act
      const result = withRevisions(ctx, { from: 'firstSHA', to: 'headSHA' })

      // Assert
      expect(result.relocated).toBe(NO_RELOCATIONS)
    })

    it('When called, Then the derived context carries a fresh parent diff memo', () => {
      // Arrange
      const ctx = getContext()

      // Act
      const result = withRevisions(ctx, { from: 'firstSHA', to: 'headSHA' })

      // Assert
      expect(result.parentDiffs).not.toBe(ctx.parentDiffs)
    })

    it('When called, Then the original context is left unmutated', () => {
      // Arrange
      const ctx = getContext()
      const config = ctx.config
      const revisions = { from: 'firstSHA', to: 'headSHA' }

      // Act
      withRevisions(ctx, revisions)

      // Assert
      expect(ctx.config).toBe(config)
      expect(ctx.config.from).toBe('')
      expect(ctx.config.to).toBe('')
    })
  })
})
