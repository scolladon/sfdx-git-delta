'use strict'
import type { ObjectId } from '@scolladon/tsgit'

export type BlobIds = ReadonlyMap<string, ObjectId>

export type RevisionSide = Readonly<{ blobIds: BlobIds }>

export type RevisionView = Readonly<{ from: RevisionSide; to: RevisionSide }>

export const groupBy = <K>(
  paths: readonly string[],
  keyOf: (path: string) => K
): ReadonlyMap<K, readonly string[]> => {
  const grouped = new Map<K, string[]>()
  for (const path of paths) {
    const key = keyOf(path)
    const bucket = grouped.get(key) ?? []
    bucket.push(path)
    grouped.set(key, bucket)
  }
  return grouped
}
