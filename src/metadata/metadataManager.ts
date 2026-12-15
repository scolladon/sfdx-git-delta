'use strict'
import { z } from 'zod'

import {
  type BaseMetadata,
  type Metadata,
  MetadataArraySchema,
} from '../schemas/metadata.js'
import type { Config } from '../types/config.js'
import type { InFileAttribute, InFileAttributes } from '../types/metadata.js'
import { MetadataRegistryError } from '../utils/errorUtils.js'
import { readFile } from '../utils/fsUtils.js'
import internalRegistry from './internalRegistry.js'
import { MetadataRepository } from './MetadataRepository.js'
import { MetadataRepositoryImpl } from './MetadataRepositoryImpl.js'
import { MetadataDefinitionMerger } from './metadataDefinitionMerger.js'
import { SDRMetadataAdapter } from './sdrMetadataAdapter.js'

export const getLatestSupportedVersion = async () => {
  return parseInt(await SDRMetadataAdapter.getLatestApiVersion(), 10)
}

export const getDefinition = async (
  config: Pick<Config, 'additionalMetadataRegistryPath'>
): Promise<MetadataRepository> => {
  const { additionalMetadataRegistryPath } = config
  // 1. Initialize with Internal Registry (Priority 1)
  // We use Internal as base so it has highest priority in the merger logic (merger keeps existingXmlNames)
  const merger = new MetadataDefinitionMerger(internalRegistry)

  // 2. Merge SDR Metadata (Priority 2)
  const sdrAdapter = new SDRMetadataAdapter()
  const standardMetadata = merger.merge(sdrAdapter.toInternalMetadata())

  // 3. Add entries that can't go through the merger due to xmlName collision.
  // CustomObjectTranslation needs two entries with different suffixes:
  // - fieldTranslation (in internalRegistry) for child file handling
  // - objectTranslation (below) for parent file with pruneOnly
  const postMergeEntries: Metadata[] = [
    {
      directoryName: 'objectTranslations',
      inFolder: false,
      metaFile: false,
      suffix: 'objectTranslation',
      xmlName: 'CustomObjectTranslation',
      pruneOnly: true,
    },
  ]

  let finalMetadata = [...standardMetadata, ...postMergeEntries]

  if (additionalMetadataRegistryPath) {
    const fullMerger = new MetadataDefinitionMerger(finalMetadata)
    const content = await readFile(additionalMetadataRegistryPath)
    try {
      const parsed = JSON.parse(content)
      const additionalMetadata = MetadataArraySchema.parse(parsed) as Metadata[]
      finalMetadata = fullMerger.merge(additionalMetadata)
    } catch (err) {
      if (err instanceof z.ZodError) {
        const issues = err.issues
          .map(issue => `  - ${issue.path.join('.')}: ${issue.message}`)
          .join('\n')
        throw new MetadataRegistryError(
          `Invalid additional metadata registry file '${additionalMetadataRegistryPath}':\n${issues}`
        )
      }
      throw new MetadataRegistryError(
        `Unable to parse the additional metadata registry file '${additionalMetadataRegistryPath}'. Caused by: ${err}`
      )
    }
  }

  const metadataRepository: MetadataRepository = new MetadataRepositoryImpl(
    finalMetadata
  )
  return metadataRepository
}

const granularExcludedTypes = new Set([
  'Translations',
  'StandardValueSetTranslation',
  'GlobalValueSetTranslation',
])

type RegistryIndexes = Readonly<{
  inFile: InFileAttributes
  packable: ReadonlyMap<string, boolean>
  sharedFolder: ReadonlyMap<string, string>
}>

const isExcludedFromPackage = (meta: Metadata): boolean =>
  // Stryker disable next-line StringLiteral -- equivalent: type narrow; Set<string>.has needs a string and no member of granularExcludedTypes is a fallback text, so the fallback and undefined both miss the set
  granularExcludedTypes.has(meta.parentXmlName || '') ||
  granularExcludedTypes.has(meta.xmlName!) ||
  !!meta.excluded

const indexInFile = (
  metadata: MetadataRepository
): Pick<RegistryIndexes, 'inFile' | 'packable'> => {
  const inFile = new Map<string, InFileAttribute>()
  const packable = new Map<string, boolean>()
  for (const meta of metadata.values()) {
    if (!meta.xmlTag || !meta.xmlName) continue
    const excluded = isExcludedFromPackage(meta)
    inFile.set(meta.xmlTag, { xmlName: meta.xmlName, key: meta.key, excluded })
    packable.set(meta.xmlName, !excluded)
  }
  return { inFile, packable }
}

const indexSharedFolder = (
  metadata: MetadataRepository
): ReadonlyMap<string, string> =>
  new Map(
    metadata
      .values()
      .flatMap(({ content }): BaseMetadata[] => content ?? [])
      .map(({ suffix, xmlName }) => [suffix!, xmlName!] as const)
  )

// Derived from one registry and dropped with it: a later run in the same
// process may define other types.
const indexesByRegistry = new WeakMap<MetadataRepository, RegistryIndexes>()

const indexesOf = (metadata: MetadataRepository): RegistryIndexes => {
  const known = indexesByRegistry.get(metadata)
  if (known) return known
  const built: RegistryIndexes = {
    ...indexInFile(metadata),
    sharedFolder: indexSharedFolder(metadata),
  }
  indexesByRegistry.set(metadata, built)
  return built
}

export const isPackable = (
  metadata: MetadataRepository,
  type: string
): boolean => indexesOf(metadata).packable.get(type) !== false

export const getInFileAttributes = (
  metadata: MetadataRepository
): InFileAttributes => indexesOf(metadata).inFile

export const getSharedFolderMetadata = (
  metadata: MetadataRepository
): ReadonlyMap<string, string> => indexesOf(metadata).sharedFolder
