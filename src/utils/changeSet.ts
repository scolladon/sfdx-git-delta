'use strict'

import { DOT, PATH_SEP } from '../constant/fsConstants.js'
import {
  BOT_TYPE,
  BOT_VERSION_TYPE,
  FOLDER_MOVE_ON_DEPLOY_TYPES,
  OBJECT_TYPE,
  UNDELETABLE_TYPES,
} from '../constant/metadataConstants.js'
import {
  type AddKind,
  ChangeKind,
  type ManifestElement,
  ManifestTarget,
} from '../types/handlerResult.js'
import type { Manifest } from '../types/work.js'

export type RenamePair = Readonly<{ from: string; to: string }>
export type RenameTriple = Readonly<{ type: string; from: string; to: string }>
// Keyed by type; each inner map dedupes pairs by `${from}\0${to}` so bundle
// renames re-emitted per file collapse to a single entry. NUL is chosen as
// the separator because Salesforce member names and git paths cannot contain
// it, eliminating any collision surface across from/to boundaries.
export type RenameBucket = Map<string, Map<string, RenamePair>>

const KEY_SEPARATOR = '\0'
const MANIFEST_TARGETS = [
  ManifestTarget.Package,
  ManifestTarget.DestructiveChanges,
] as const
const renameKey = (from: string, to: string) => `${from}${KEY_SEPARATOR}${to}`
// Locale-invariant on purpose: Salesforce API names are ASCII and the
// manifest must not depend on the machine that generated it.
// The direction is load-bearing, not a coin flip: upper-casing is not
// injective, so it would merge distinct components (both 'ss' and 'ß' fold
// to 'SS', and 'ff' and 'ﬀ' to 'FF') and suppress a deletion that must
// survive. Lower-casing keeps them apart.
const developerName = (member: string): string =>
  member.slice(member.lastIndexOf(PATH_SEP) + 1).toLowerCase()

/**
 * Domain object that collects every component change observed in a diff and
 * derives the views consumed downstream:
 *   - Package manifest (`ManifestTarget.Package` entries + rename targets)
 *   - Destructive manifest (`ManifestTarget.DestructiveChanges` entries +
 *     rename sources — minus entries that also appear in the Package view)
 *   - Per-kind bucket map (used for the JSON review manifest)
 *
 * `ManifestTarget` and `ChangeKind` are orthogonal. The xml manifests MUST
 * route on `target` (the deployment contract); `changeKind` only drives the
 * review-oriented JSON bucket, where the votes cast for one member are folded
 * into a single kind.
 *
 * Insertion goes through `ChangeSet.from`, for both handler output and
 * rename triples. Views are pure projections.
 */
export default class ChangeSet {
  private readonly byTarget: Record<ManifestTarget, Manifest> = {
    [ManifestTarget.Package]: new Map(),
    [ManifestTarget.DestructiveChanges]: new Map(),
  }
  private readonly kinds: Map<string, Map<string, AddKind>> = new Map()
  private readonly renames: RenameBucket = new Map()

  static from(
    elements: readonly ManifestElement[],
    // Stryker disable next-line ArrayDeclaration -- equivalent: the flip adds one string whose destructured type, from and to are all undefined, so _recordRename returns at from === to and nothing is recorded
    renames: readonly RenameTriple[] = []
  ): ChangeSet {
    const set = new ChangeSet()
    for (const element of elements) {
      set._addElement(element)
    }
    for (const { type, from, to } of renames) {
      set._recordRename(type, from, to)
    }
    return set
  }

  // Precise insertion — respects the full (target, changeKind) discriminator.
  // Private: the handler pipeline feeds ManifestElements through `from()`,
  // which is the only remaining caller.
  private _addElement(element: ManifestElement): void {
    this._addToManifest(
      this.byTarget[element.target],
      element.type,
      element.member
    )
    this._vote(element)
  }

  kindOf(type: string, member: string): AddKind | undefined {
    return this.kinds.get(type)?.get(member)
  }

  // Two distinct votes can only come from one proving `to` holds the member
  // and one proving `from` held it: that is what modify means.
  private _vote({ type, member, changeKind }: ManifestElement): void {
    const members = this.kinds.get(type) ?? new Map<string, AddKind>()
    const seen = members.get(member)
    const agreed = seen === undefined || seen === changeKind
    members.set(member, agreed ? changeKind : ChangeKind.Modify)
    this.kinds.set(type, members)
  }

  // Reconstructs the (target, type, member, changeKind) tuples by joining
  // byTarget with the folded kind of each member. Most callers use the
  // indexed views (forPackageManifest / forDestructiveManifest /
  // byChangeKind); this method serves the ones that need the full
  // per-element tuples — currently tests listing inserted elements. It is
  // reconstructed on demand rather than maintained as a hot-path structure,
  // so call it once per pass, not per element.
  toElements(): ManifestElement[] {
    return MANIFEST_TARGETS.flatMap(target => this._targetElements(target))
  }

  private _targetElements(target: ManifestTarget): ManifestElement[] {
    return [...this.byTarget[target]].flatMap(([type, members]) =>
      [...members].flatMap(member => this._memberElements(target, type, member))
    )
  }

  private _memberElements(
    target: ManifestTarget,
    type: string,
    member: string
  ): ManifestElement[] {
    // _addElement records a kind for every member it puts in byTarget.
    const changeKind = this.kinds.get(type)!.get(member)!
    return [{ target, type, member, changeKind }]
  }

  private _recordRename(type: string, from: string, to: string): void {
    if (from === to) return
    if (!this.renames.has(type)) {
      this.renames.set(type, new Map())
    }
    this.renames.get(type)!.set(renameKey(from, to), { from, to })
  }

  forPackageManifest(): Manifest {
    return this._unionByType([
      this.byTarget[ManifestTarget.Package],
      this._renameTargetsByType(this.renames),
    ])
  }

  forDestructiveManifest(): Manifest {
    const packaged = this.forPackageManifest()
    return this._suppressVersionsOfDeletedBots(
      this._suppressMovedFolderMembers(
        this._stripUndeletableTypes(this._orphanedDeletes(packaged)),
        packaged
      )
    )
  }

  // Everything the destructive view would carry before any suppressor runs:
  // the destructive-target members unioned with the rename sources, minus
  // whatever the package view already covers. Extracted because the
  // undeletable-type strip and its reporting query must agree on exactly
  // this input.
  private _orphanedDeletes(packaged: Manifest): Manifest {
    return this._subtractByType(
      this._unionByType([
        this.byTarget[ManifestTarget.DestructiveChanges],
        this._renameSourcesByType(this.renames),
      ]),
      packaged
    )
  }

  // The Metadata API refuses to delete these types, and one such member
  // fails the whole deploy — so the destructive view drops the type
  // wholesale. The review view (byChangeKind) deliberately keeps it,
  // mirroring _suppressVersionsOfDeletedBots: the file really was deleted.
  private _stripUndeletableTypes(deletes: Manifest): Manifest {
    const result = new Map(deletes)
    for (const type of UNDELETABLE_TYPES) result.delete(type)
    return result
  }

  // Members omitted from the destructive view because their type cannot be
  // deleted through the Metadata API, and which therefore need removing by
  // hand. Reads the same input the strip consumes, so a member the package
  // view already covers is neither stripped nor reported here. A query,
  // never an emitter: main.ts turns the result into a warning.
  undeletableDeletions(): Manifest {
    const orphaned = this._orphanedDeletes(this.forPackageManifest())
    const deletedHolders = orphaned.get(OBJECT_TYPE)
    const result: Manifest = new Map()
    for (const type of UNDELETABLE_TYPES) {
      const members = orphaned.get(type)
      if (!members) continue
      const orphans = this._withoutDeletedHolders(members, deletedHolders)
      if (orphans.size > 0) result.set(type, orphans)
    }
    return result
  }

  // A deleted CustomObject takes its record types with it, so a member whose
  // holder the same deploy destroys needs no manual cleanup and must not be
  // reported. Same shape as _suppressVersionsOfDeletedBots: the member is
  // `<holder>.<name>` and an API name cannot contain a dot, so the segment
  // before the first one names the holder.
  private _withoutDeletedHolders(
    members: ReadonlySet<string>,
    deletedHolders: ReadonlySet<string> | undefined
  ): Set<string> {
    if (!deletedHolders?.size) return new Set(members)
    return new Set(
      [...members].filter(member => !deletedHolders.has(member.split(DOT)[0]!))
    )
  }

  // A deleted Bot takes its versions with it, so a BotVersion listed beside
  // its own deleted parent is redundant. A BotVersion member is
  // `<bot>.<version>`, and a Bot API name cannot contain a dot, so the
  // segment before the first one names the parent. Both halves are
  // Salesforce API names, so a bot folder that carries a dot is not
  // deployable source and is not catered for. Only the destructive manifest
  // is filtered: the change-kind review view keeps the version, because that
  // file really was deleted.
  private _suppressVersionsOfDeletedBots(deletes: Manifest): Manifest {
    const bots = deletes.get(BOT_TYPE)
    const versions = deletes.get(BOT_VERSION_TYPE)
    if (!bots?.size || !versions?.size) return deletes

    const kept = new Set(
      [...versions].filter(version => !bots.has(version.split(DOT)[0]!))
    )
    const result = new Map(deletes)
    if (kept.size > 0) {
      result.set(BOT_VERSION_TYPE, kept)
    } else {
      result.delete(BOT_VERSION_TYPE)
    }
    return result
  }

  // For Report/Dashboard, the Metadata API relocates the component when the
  // package lists it under a new folder, so a destructive entry for its
  // former path would delete the component the same deploy just moved.
  // Membership is compared on DeveloperName alone, deliberately not as a
  // rename-pair match, so it also fires in the default run where no rename
  // pair exists.
  private _suppressMovedFolderMembers(
    deletes: Manifest,
    surviving: Manifest
  ): Manifest {
    const result = new Map(deletes)
    for (const type of FOLDER_MOVE_ON_DEPLOY_TYPES) {
      const members = result.get(type)
      const kept = surviving.get(type)
      if (!members || !kept) continue
      // A member whose last segment is empty yields an empty name, which
      // would otherwise match every other malformed member.
      const names = new Set([...kept].map(developerName).filter(Boolean))
      const remaining = new Set(
        [...members].filter(member => !names.has(developerName(member)))
      )
      if (remaining.size > 0) result.set(type, remaining)
      else result.delete(type)
    }
    return result
  }

  // Whether either manifest view would carry at least one member — the
  // "did this run actually produce anything" signal callers need without
  // reaching into both views themselves.
  isEmpty(): boolean {
    return (
      this.forPackageManifest().size === 0 &&
      this.forDestructiveManifest().size === 0
    )
  }

  byChangeKind(): Readonly<{
    [ChangeKind.Add]: Manifest
    [ChangeKind.Modify]: Manifest
    [ChangeKind.Delete]: Manifest
    [ChangeKind.Rename]: RenameBucket
  }> {
    // Rename participants move to the Rename bucket so every entry lives in
    // exactly one user-visible bucket.
    const {
      [ChangeKind.Add]: added,
      [ChangeKind.Modify]: modified,
      [ChangeKind.Delete]: deleted,
    } = this._membersByKind()
    const reported = this._reportedRenames()
    return {
      [ChangeKind.Add]: this._subtractByType(
        added,
        this._renameTargetsByType(reported)
      ),
      [ChangeKind.Modify]: modified,
      [ChangeKind.Delete]: this._suppressMovedFolderMembers(
        this._subtractByType(deleted, this._renameSourcesByType(reported)),
        this._unionByType([added, modified])
      ),
      [ChangeKind.Rename]: this._cloneRenames(reported),
    }
  }

  // A member voted modify is held by both revisions, so it is neither born
  // nor gone: a rename touching one is not a change the review view reports.
  // Only that view filters; the deploy views keep reading every rename.
  private _reportedRenames(): RenameBucket {
    const reported: RenameBucket = new Map()
    for (const [type, pairs] of this.renames) {
      const kept = [...pairs].filter(
        ([, { from, to }]) =>
          !this._isVotedModify(type, from) && !this._isVotedModify(type, to)
      )
      if (kept.length > 0) reported.set(type, new Map(kept))
    }
    return reported
  }

  private _isVotedModify(type: string, member: string): boolean {
    return this.kindOf(type, member) === ChangeKind.Modify
  }

  // One pass over the folded kinds: a pass per kind would walk every member
  // three times and allocate a list per type each time.
  private _membersByKind(): Record<AddKind, Manifest> {
    const buckets: Record<AddKind, Manifest> = {
      [ChangeKind.Add]: new Map(),
      [ChangeKind.Modify]: new Map(),
      [ChangeKind.Delete]: new Map(),
    }
    for (const [type, members] of this.kinds) {
      for (const [member, kind] of members) {
        this._addToManifest(buckets[kind], type, member)
      }
    }
    return buckets
  }

  private _addToManifest(
    manifest: Manifest,
    type: string,
    member: string
  ): void {
    if (!manifest.has(type)) {
      manifest.set(type, new Set())
    }
    manifest.get(type)!.add(member)
  }

  // `_recordRename` always inserts at least one pair per type key, so the
  // inner Set is non-empty by construction. No size check needed.
  private _renameTargetsByType(renames: RenameBucket): Manifest {
    const result: Manifest = new Map()
    for (const [type, pairs] of renames) {
      const members = new Set<string>()
      for (const { to } of pairs.values()) members.add(to)
      result.set(type, members)
    }
    return result
  }

  private _renameSourcesByType(renames: RenameBucket): Manifest {
    const result: Manifest = new Map()
    for (const [type, pairs] of renames) {
      const members = new Set<string>()
      for (const { from } of pairs.values()) members.add(from)
      result.set(type, members)
    }
    return result
  }

  private _cloneRenames(renames: RenameBucket): RenameBucket {
    const clone: RenameBucket = new Map()
    for (const [type, pairs] of renames) {
      clone.set(type, new Map(pairs))
    }
    return clone
  }

  private _unionByType(manifests: readonly Manifest[]): Manifest {
    const result: Manifest = new Map()
    for (const manifest of manifests) {
      for (const [type, members] of manifest) {
        const existing = result.get(type)
        if (existing) {
          for (const member of members) existing.add(member)
        } else {
          result.set(type, new Set(members))
        }
      }
    }
    return result
  }

  private _subtractByType(base: Manifest, minus: Manifest): Manifest {
    const result: Manifest = new Map()
    for (const [type, members] of base) {
      const cancellers = minus.get(type)
      const remaining = new Set<string>()
      for (const member of members) {
        if (!cancellers?.has(member)) {
          remaining.add(member)
        }
      }
      if (remaining.size > 0) {
        result.set(type, remaining)
      }
    }
    return result
  }
}
