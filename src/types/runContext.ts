'use strict'

import type { TreeReader } from '../adapter/treeReader.js'
import type { MetadataRepository } from '../metadata/MetadataRepository.js'
import type { DiffOutcome } from '../utils/metadataDiff/index.js'
import {
  createParentDiffMemo,
  type ParentDiffs,
} from '../utils/metadataDiff/parentDiffMemo.js'
import type { RunPatterns } from '../utils/runPatterns.js'
import type { Config } from './config.js'

export type UnionOutcomes = ReadonlyMap<string, DiffOutcome>

export const NO_UNIONS: UnionOutcomes = new Map()

export type RelocatedNames = ReadonlySet<string>

export const NO_RELOCATIONS: RelocatedNames = new Set()

export type RunContext = Readonly<{
  config: Config
  metadata: MetadataRepository
  trees: TreeReader
  patterns: RunPatterns
  unions: UnionOutcomes
  // Comparison names of the deletions cancelled against an addition: the
  // components that moved.
  relocated: RelocatedNames
  // The one internally mutable collaborator on an otherwise read-only
  // context: a run-scoped memo, replaced per revision pair.
  parentDiffs: ParentDiffs
}>

/**
 * The single derive point for a pass that runs under overridden revisions
 * (IncludeProcessor's ADDITION / DELETION re-entry). `trees` is deliberately
 * carried through UNCHANGED: this function only ever rebinds `config.from`/
 * `config.to`, so a reader that already holds an index for the overridden
 * revision keeps answering from it. The include passes' other side is the
 * empty tree: no reader ever indexes it (only commits are), so every tree
 * read there answers `false`/`[]`, as the empty tree must. `unions` and
 * `relocated` are reset: an overridden-revision pass is not the diff the
 * outcomes were computed on, nor the one those moves were seen in.
 * `parentDiffs` is replaced for the same reason as `unions`: its outcomes were
 * computed under the other revisions.
 */
export const withRevisions = (
  ctx: RunContext,
  revisions?: { from: string; to: string }
): RunContext =>
  revisions
    ? {
        ...ctx,
        config: { ...ctx.config, ...revisions },
        unions: NO_UNIONS,
        relocated: NO_RELOCATIONS,
        parentDiffs: createParentDiffMemo(),
      }
    : ctx
