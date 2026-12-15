'use strict'
import { describe, expect, it, vi } from 'vitest'

import { SDRMetadataAdapter } from '../../../../src/metadata/sdrMetadataAdapter'

// In a file of its own: the other suites need the package entry.
vi.mock('@salesforce/source-deploy-retrieve', () => {
  throw new Error('the package entry was loaded')
})

// The SDR registry contains a large number of standard Salesforce types.
const MIN_EXPECTED_SDR_TYPES = 100

describe('Given the package entry cannot be loaded', () => {
  it('When converting the default registry, Then it still gives the standard types', () => {
    // Arrange
    const sut = new SDRMetadataAdapter()

    // Act
    const result = sut.toInternalMetadata()

    // Assert
    expect(result.length).toBeGreaterThan(MIN_EXPECTED_SDR_TYPES)
  })

  it('When asking for the latest API version, Then the lookup fails', async () => {
    // Arrange
    const sut = SDRMetadataAdapter.getLatestApiVersion

    // Act
    const result = sut()

    // Assert
    await expect(result).rejects.toThrow()
  })
})
