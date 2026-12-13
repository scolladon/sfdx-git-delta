'use strict'

import type { Metadata } from '../types/metadata.js'

export class MetadataDefinitionMerger {
  constructor(private readonly baseMetadata: Metadata[]) {}

  public merge(additionalMetadata: Metadata[]): Metadata[] {
    const mergedMap = new Map<string, Metadata>()

    // 1. Start with Additional (SDR) items
    for (const item of additionalMetadata) {
      if (item.xmlName) {
        mergedMap.set(item.xmlName, item)
      }
    }

    // 2. Merge Base (Internal) items into map (Overrides) or Append
    // We treat Base as having priority overrides.
    // AND Base unique items should come LAST to override suffix mapping in Repository.

    for (const baseItem of this.baseMetadata) {
      if (!baseItem.xmlName) continue

      // Base properties override the additional ones; spreading a missing
      // additional entry adds nothing, so a base-only type is kept as is.
      mergedMap.set(baseItem.xmlName, {
        ...mergedMap.get(baseItem.xmlName),
        ...baseItem,
      })
    }

    return Array.from(mergedMap.values())
  }
}
