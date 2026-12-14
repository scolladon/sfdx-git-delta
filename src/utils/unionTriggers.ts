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
import { groupByEntry, type RevisionView } from './revisionSide.js'
import type { PackageDirectoryKey } from './sfdxProject.js'

export type UnionTrigger = Readonly<{
  scope: string
  entry: PackageDirectoryKey
  roots: readonly string[]
}>

export type UnionTarget = Readonly<{
  scope: string
  entry: PackageDirectoryKey
  listingRoots: readonly string[]
}>

export const triggersOf = (
  group: MoveGroup,
  probes: ReadonlyMap<string, Probe>,
  view: RevisionView,
  env: MoveEnv
): readonly UnionTrigger[] => {
  const known = probesOf(group, probes)
  if (!known?.some(probe => probe.comparesElements)) return []
  const { deletions, additions } = movedPathsOf(group)
  const [first] = deletions
  if (first === undefined) return []
  const scope = unionScopeOf(first, env.metadata)
  const added = groupByEntry(additions, view.to)
  const visible = deletions.filter(path => isKept(path, env.ignore))
  return [...groupByEntry(visible, view.from)].flatMap(([entry, old]) => {
    const arrived = added.get(entry)
    const roots =
      arrived &&
      listingRoots({ deletions: old, additions: arrived }, env.metadata)
    return roots ? [{ scope, entry, roots }] : []
  })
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
  view: RevisionView,
  env: MoveEnv
): readonly UnionTrigger[] => {
  const lone = lines.filter(
    line => !grouped.has(line) && isLabelsFileChange(env.metadata)(line)
  )
  const deleted = pathsOfType(lone, DELETION).filter(path =>
    isKept(path, env.ignore)
  )
  const removed = groupByEntry(deleted, view.from)
  const added = groupByEntry(pathsOfType(lone, ADDITION), view.to)
  return [...new Set([...removed.keys(), ...added.keys()])].flatMap(entry => {
    const roots = listingRoots(
      {
        deletions: removed.get(entry) ?? [],
        additions: added.get(entry) ?? [],
      },
      env.metadata
    )
    return roots ? [{ scope: LABELS_UNION_SCOPE, entry, roots }] : []
  })
}

export const toUnionTargets = (
  triggers: readonly UnionTrigger[]
): readonly UnionTarget[] => {
  const merged = new Map<string, Map<PackageDirectoryKey, Set<string>>>()
  for (const { scope, entry, roots } of triggers) {
    const entries =
      merged.get(scope) ?? new Map<PackageDirectoryKey, Set<string>>()
    const known = entries.get(entry) ?? new Set<string>()
    for (const root of roots) known.add(root)
    merged.set(scope, entries.set(entry, known))
  }
  return [...merged].flatMap(([scope, entries]) =>
    [...entries].map(([entry, roots]) => ({
      scope,
      entry,
      listingRoots: [...roots].sort(),
    }))
  )
}
