'use strict'
import { ADDITION, DELETION } from '../constant/gitConstants.js'
import type { MetadataRepository } from '../metadata/MetadataRepository.js'
import {
  isKept,
  listingRoots,
  type MoveEnv,
  type MoveGroup,
  movedPathsOf,
  type Probe,
  probesOf,
} from './componentMove.js'
import {
  isLabelsContainer,
  LABELS_UNION_SCOPE,
  unionScopeOf,
} from './containerUnion.js'
import { pathOfLine } from './gitLine.js'

export type UnionTrigger = Readonly<{
  scope: string
  roots: readonly string[]
}>

export type UnionTarget = Readonly<{
  scope: string
  listingRoots: readonly string[]
}>

export const triggersOf = (
  group: MoveGroup,
  probes: ReadonlyMap<string, Probe>,
  env: MoveEnv
): readonly UnionTrigger[] => {
  const known = probesOf(group, probes)
  if (!known?.some(probe => probe.comparesElements)) return []
  const { deletions, additions } = movedPathsOf(group)
  const [first] = deletions
  if (first === undefined) return []
  const scope = unionScopeOf(first, env.metadata)
  const visible = deletions.filter(path => isKept(path, env.ignore))
  if (additions.length === 0 || visible.length === 0) return []
  const roots = listingRoots({ deletions: visible, additions }, env.metadata)
  return roots ? [{ scope, roots }] : []
}

const isLabelsFileChange =
  (metadata: MetadataRepository) =>
  (line: string): boolean =>
    [ADDITION, DELETION].includes(line.charAt(0)) &&
    isLabelsContainer(pathOfLine(line), metadata)

export const hasLabelsFileChange = (
  lines: readonly string[],
  metadata: MetadataRepository
): boolean => lines.some(isLabelsFileChange(metadata))

const pathsOfType = (lines: readonly string[], type: string) =>
  lines.filter(line => line.charAt(0) === type).map(pathOfLine)

// A labels file added or deleted with no counterpart is no move, yet its
// labels may have moved to or from another labels file of its entry, so the
// entry is compared as one union.
export const loneLabelsTriggers = (
  lines: readonly string[],
  grouped: ReadonlySet<string>,
  env: MoveEnv
): readonly UnionTrigger[] => {
  const lone = lines.filter(
    line => !grouped.has(line) && isLabelsFileChange(env.metadata)(line)
  )
  const deleted = pathsOfType(lone, DELETION).filter(path =>
    isKept(path, env.ignore)
  )
  const roots = listingRoots(
    { deletions: deleted, additions: pathsOfType(lone, ADDITION) },
    env.metadata
  )
  return roots?.length ? [{ scope: LABELS_UNION_SCOPE, roots }] : []
}

export const toUnionTargets = (
  triggers: readonly UnionTrigger[]
): readonly UnionTarget[] => {
  const merged = new Map<string, Set<string>>()
  for (const { scope, roots } of triggers) {
    const known = merged.get(scope) ?? new Set<string>()
    for (const root of roots) known.add(root)
    merged.set(scope, known)
  }
  return [...merged].map(([scope, roots]) => ({
    scope,
    listingRoots: [...roots].sort(),
  }))
}
