'use strict'

// Re-export types from schemas (single source of truth)
// This file is kept for backward compatibility with existing imports
export type {
  Metadata,
  SharedFolderMetadata,
} from '../schemas/metadata.js'

type InFileAttributeBase = {
  readonly xmlName: string
  readonly excluded: boolean
}

export type KeyedInFileAttribute = InFileAttributeBase & {
  readonly key: string
}

// A keyless sub-type is compared as one bucket, never member by member.
type KeylessInFileAttribute = InFileAttributeBase & {
  readonly key: undefined
}

export type InFileAttribute = KeyedInFileAttribute | KeylessInFileAttribute

export type InFileAttributes = ReadonlyMap<string, InFileAttribute>
