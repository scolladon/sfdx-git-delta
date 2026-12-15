'use strict'

import { buildScopeMatcher } from '../adapter/pathMatching.js'
import { ADDITION, DELETION, MODIFICATION } from '../constant/gitConstants.js'
import { METAFILE_SUFFIX } from '../constant/metadataConstants.js'
import type { MetadataRepository } from '../metadata/MetadataRepository.js'
import { comparisonName } from './comparisonName.js'
import { additionLineOf, lineOf, pathOfLine } from './gitLine.js'
import type { IgnoreHelper } from './ignoreHelper.js'
import type { UnionDiffInput } from './metadataDiff/index.js'
import { groupBy, type RevisionSide } from './revisionSide.js'

export const LABELS_UNION_SCOPE = 'CustomLabels'

const LABELS_XML_NAME = 'CustomLabel'
const LABELS_EXTENSION = 'labels'

const LABELS_FILE_EXTENSION = `.${LABELS_EXTENSION}`
const LABELS_FILE_SUFFIX = `${LABELS_FILE_EXTENSION}${METAFILE_SUFFIX}`

export const isUnionLabelsFile = (path: string): boolean =>
  path.endsWith(LABELS_FILE_SUFFIX)

// Asked for every line of a diff: the suffix rules almost all of them out
// before the registry lookup.
export const isLabelsContainer = (
  path: string,
  metadata: MetadataRepository
): boolean =>
  (isUnionLabelsFile(path) || path.endsWith(LABELS_FILE_EXTENSION)) &&
  metadata.get(path)?.xmlName === LABELS_XML_NAME

export const unionScopeOf = (
  path: string,
  metadata: MetadataRepository
): string =>
  isLabelsContainer(path, metadata)
    ? LABELS_UNION_SCOPE
    : comparisonName(metadata, additionLineOf(path))

export type UnionSpec = UnionDiffInput &
  Readonly<{ droppedDeletions: readonly string[] }>

export type UnionSpecInput = Readonly<{
  scope: string
  listingRoots: readonly string[]
  metadata: MetadataRepository
  source: readonly string[]
  ignore: Pick<IgnoreHelper, 'keep'>
  from: RevisionSide
  to: RevisionSide
  lines: readonly string[]
}>

type ListingTarget = Pick<UnionSpecInput, 'scope' | 'listingRoots'>

type ListingInput = Omit<UnionSpecInput, keyof ListingTarget>

type DeletionLine = Readonly<{ line: string; position: number }>

type ListedSide = ReadonlyMap<string, readonly string[]>

export type UnionListing = Readonly<{
  from: ListedSide
  to: ListedSide
  emitted: ReadonlySet<string>
  deletions: ReadonlyMap<string, readonly DeletionLine[]>
}>

// An element is defined once per revision, so one that moved sits in no
// unchanged file. Only a copy under the global ignore may define it a second
// time, and that copy still shields it from deletion.
const mayShareElements = (input: ListingInput, path: string): boolean =>
  input.from.blobIds.get(path) !== input.to.blobIds.get(path) ||
  !keeps(input.ignore, ADDITION, path)

const listSide = (
  input: ListingInput,
  side: RevisionSide,
  targets: readonly ListingTarget[]
): ListedSide => {
  const inSource = buildScopeMatcher(input.source)
  const inAnyRoots = buildScopeMatcher(
    targets.flatMap(target => target.listingRoots)
  )
  const isListed = (path: string): boolean =>
    inSource(path) &&
    (isUnionLabelsFile(path) || inAnyRoots(path)) &&
    mayShareElements(input, path) &&
    input.metadata.has(path)
  return groupBy([...side.blobIds.keys()].filter(isListed), path =>
    unionScopeOf(path, input.metadata)
  )
}

const deletionLines = (
  lines: readonly string[]
): ReadonlyMap<string, readonly DeletionLine[]> => {
  const found = new Map<string, DeletionLine[]>()
  lines.forEach((line, position) => {
    if (line.charAt(0) !== DELETION) return
    const path = pathOfLine(line)
    const same = found.get(path) ?? []
    same.push({ line, position })
    found.set(path, same)
  })
  return found
}

export const listUnionCandidates = (
  input: ListingInput,
  targets: readonly ListingTarget[]
): UnionListing => ({
  from: listSide(input, input.from, targets),
  to: listSide(input, input.to, targets),
  emitted: emitting(input.lines),
  deletions: deletionLines(input.lines),
})

const inScopeOf = (input: UnionSpecInput): ((path: string) => boolean) => {
  if (input.scope === LABELS_UNION_SCOPE) return isUnionLabelsFile
  return buildScopeMatcher(input.listingRoots)
}

const candidates = (
  input: UnionSpecInput,
  buckets: ListedSide
): readonly string[] =>
  (buckets.get(input.scope) ?? []).filter(inScopeOf(input)).sort()

const keeps = (
  ignore: Pick<IgnoreHelper, 'keep'>,
  type: string,
  path: string
): boolean => ignore.keep(lineOf(type, path))

// A from file vouches for additions when the global ignore keeps it, deleted
// or not: a deleted one is then a move source the tool deployed.
const vouchesForAdditions = (input: UnionSpecInput, path: string): boolean =>
  keeps(input.ignore, ADDITION, path)

const vouchesForDeletions = (input: UnionSpecInput, path: string): boolean =>
  keeps(input.ignore, ADDITION, path) && keeps(input.ignore, DELETION, path)

const emitting = (lines: readonly string[]): ReadonlySet<string> =>
  new Set(
    lines
      .filter(line => [ADDITION, MODIFICATION].includes(line.charAt(0)))
      .map(pathOfLine)
  )

const droppedDeletionsOf = (
  deletionBase: readonly string[],
  listing: UnionListing
): readonly string[] =>
  deletionBase
    .flatMap(path => listing.deletions.get(path) ?? [])
    .sort((a, b) => a.position - b.position)
    .map(({ line }) => line)

// With no member there is no outcome to carry the union's deletions: the
// first deleted base file carries them, and its D line stays in the diff.
const carriersOf = (
  deletionBase: readonly string[],
  shields: readonly string[],
  memberPaths: readonly string[],
  listing: UnionListing
): readonly string[] => {
  if (memberPaths.length > 0 || shields.length === 0) return []
  return deletionBase.filter(path => listing.deletions.has(path)).slice(0, 1)
}

export const buildUnionSpec = (
  input: UnionSpecInput,
  listing: UnionListing
): UnionSpec => {
  const fromPaths = candidates(input, listing.from)
  const deletionBase = fromPaths.filter(path =>
    vouchesForDeletions(input, path)
  )
  const shields = candidates(input, listing.to)
  const memberPaths = shields.filter(path => listing.emitted.has(path))
  const carrierPaths = carriersOf(deletionBase, shields, memberPaths, listing)
  return {
    additionBasePaths: fromPaths.filter(path =>
      vouchesForAdditions(input, path)
    ),
    deletionBasePaths: deletionBase,
    shieldPaths: shields,
    memberPaths,
    carrierPaths,
    droppedDeletions: droppedDeletionsOf(
      deletionBase.filter(path => !carrierPaths.includes(path)),
      listing
    ),
  }
}
