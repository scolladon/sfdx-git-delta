import { describe, expect, it, vi } from 'vitest'
import { MetadataRepositoryImpl } from '../../../../src/metadata/MetadataRepositoryImpl'
import {
  getDefinition,
  getInFileAttributes,
  getLatestSupportedVersion,
  getSharedFolderMetadata,
  isPackable,
} from '../../../../src/metadata/metadataManager'
import { SDRMetadataAdapter } from '../../../../src/metadata/sdrMetadataAdapter'

import type { Metadata } from '../../../../src/types/metadata'
import * as fsUtils from '../../../../src/utils/fsUtils'

describe('Given metadata definitions', () => {
  describe('Given two registries', () => {
    const inFileType = (xmlTag: string, excluded: boolean): Metadata => ({
      directoryName: '',
      inFolder: false,
      metaFile: false,
      xmlName: 'WidgetPart',
      xmlTag,
      key: 'fullName',
      excluded,
    })
    const sharedFolderType = (suffix: string): Metadata =>
      ({
        directoryName: 'discovery',
        inFolder: false,
        metaFile: true,
        content: [{ suffix, xmlName: 'DiscoveryAIModel' }],
      }) as Metadata

    it('When their in-file attributes are read in turn, Then each answers its own, always the same map', () => {
      // Arrange
      const first = new MetadataRepositoryImpl([inFileType('parts', false)])
      const second = new MetadataRepositoryImpl([inFileType('pieces', false)])
      const sut = getInFileAttributes

      // Act
      const result = [first, second, first].map(sut)

      // Assert
      expect(result.map(attributes => [...attributes.keys()])).toEqual([
        ['parts'],
        ['pieces'],
        ['parts'],
      ])
      expect(result[2]).toBe(result[0])
    })

    it('When their shared folder types are read in turn, Then each answers its own, always the same map', () => {
      // Arrange
      const first = new MetadataRepositoryImpl([
        sharedFolderType('model'),
        inFileType('parts', false),
      ])
      const second = new MetadataRepositoryImpl([sharedFolderType('goal')])
      const sut = getSharedFolderMetadata

      // Act
      const result = [first, second, first].map(sut)

      // Assert
      expect(result.map(types => [...types.keys()])).toEqual([
        ['model'],
        ['goal'],
        ['model'],
      ])
      expect(result[2]).toBe(result[0])
    })

    it('When they disagree on an excluded type, Then each decides whether it is packable', () => {
      // Arrange
      const packing = new MetadataRepositoryImpl([inFileType('parts', false)])
      const excluding = new MetadataRepositoryImpl([inFileType('parts', true)])
      const sut = isPackable

      // Act
      const result = [packing, excluding, packing].map(metadata =>
        sut(metadata, 'WidgetPart')
      )

      // Assert
      expect(result).toEqual([true, false, true])
    })
  })

  it('Given no config, When getDefinition, Then returns metadata with known types', async () => {
    const metadata = await getDefinition({})

    expect(metadata).toBeDefined()
    expect(metadata.get('classes')).toBeDefined()
    expect(metadata.get('do not exist')).toBeUndefined()
  })

  describe('Given yaml paths and the default registry', () => {
    it.each([
      [
        'force-app/main/default/externalServiceRegistrations/Svc.yaml',
        'ExternalServiceRegistration',
      ],
      ['force-app/main/default/lwc/cmp/mock.yaml', 'LightningComponentBundle'],
    ])('When resolving %s, Then it resolves to %s', async (path, xmlName) => {
      // Arrange
      const sut = await getDefinition({})

      // Act
      const result = sut.get(path)?.xmlName

      // Assert
      expect(result).toBe(xmlName)
    })

    it('When resolving a yaml outside any metadata directory, Then it is unresolved', async () => {
      // Arrange
      const sut = await getDefinition({})

      // Act
      const result = sut.get('ci.yaml')

      // Assert
      expect(result).toBeUndefined()
    })
  })

  it('When resolving an object translation file, Then it resolves to the pruneOnly CustomObjectTranslation entry', async () => {
    // Arrange
    const sut = await getDefinition({})

    // Act
    const result = sut.get(
      'force-app/main/default/objectTranslations/Account-fr/Account-fr.objectTranslation-meta.xml'
    )

    // Assert
    expect(result).toEqual({
      directoryName: 'objectTranslations',
      inFolder: false,
      metaFile: false,
      suffix: 'objectTranslation',
      xmlName: 'CustomObjectTranslation',
      pruneOnly: true,
    })
  })

  it('Given SDR returns version, When getLatestSupportedVersion, Then returns parsed number', async () => {
    // Arrange
    vi.spyOn(SDRMetadataAdapter, 'getLatestApiVersion').mockResolvedValue('58')

    // Act
    const sut = await getLatestSupportedVersion()

    // Assert
    expect(sut).toEqual(58)
  })

  it('getInFileAttributes', async () => {
    // Arrange
    const metadata = new MetadataRepositoryImpl([
      {
        directoryName: 'waveTemplates',
        inFolder: true,
        metaFile: false,
        xmlName: 'WaveTemplateBundle',
      },
      {
        directoryName: 'workflows.alerts',
        inFolder: false,
        metaFile: false,
        xmlName: 'WorkflowAlert',
        xmlTag: 'alerts',
        key: 'fullName',
      },
      {
        directoryName: 'excluded',
        inFolder: false,
        metaFile: false,
        xmlName: 'Excluded',
        xmlTag: 'excluded',
        key: 'other',
        excluded: true,
      },
      {
        directoryName: 'globalValueSetTranslations',
        inFolder: false,
        metaFile: false,
        xmlName: 'GlobalValueSetTranslation',
        xmlTag: 'globalValueSetTranslation',
        key: 'fullName',
      },
      {
        directoryName: 'none',
        inFolder: false,
        metaFile: false,
        xmlName: 'ValueTranslation',
        parentXmlName: 'GlobalValueSetTranslation',
        xmlTag: 'valueTranslation',
      },
      {
        directoryName: 'noXmlName',
        inFolder: false,
        metaFile: false,
        // xmlName undefined
        xmlTag: 'noXmlName',
        key: 'fullName',
      } as unknown as Metadata,
    ])

    // Act
    const inFileAttributes = getInFileAttributes(metadata)

    // Assert
    expect(inFileAttributes.has('waveTemplates')).toBe(false)
    expect(inFileAttributes.has('excluded')).toBe(true)
    expect(inFileAttributes.has('alerts')).toBe(true)
    expect(inFileAttributes.get('alerts')).toEqual({
      xmlName: 'WorkflowAlert',
      key: 'fullName',
      excluded: false,
    })
    expect(inFileAttributes.get('excluded')).toEqual({
      xmlName: 'Excluded',
      key: 'other',
      excluded: true,
    })
    expect(inFileAttributes.has('globalValueSetTranslation')).toBe(true)
    expect(inFileAttributes.get('globalValueSetTranslation')).toEqual({
      xmlName: 'GlobalValueSetTranslation',
      key: 'fullName',
      excluded: true,
    })
    expect(inFileAttributes.has('valueTranslation')).toBe(true)
    expect(inFileAttributes.get('valueTranslation')).toEqual({
      xmlName: 'ValueTranslation',
      excluded: true,
    })
    expect(inFileAttributes.has('noXmlName')).toBe(false)

    // Act
    const otherInFileAttributes = getInFileAttributes(metadata)

    // Assert
    expect(otherInFileAttributes).toBe(inFileAttributes)
  })

  it('Given a populated cache, When getInFileAttributes is called again, Then the repository is not scanned again', () => {
    // Arrange
    const metadata = new MetadataRepositoryImpl([
      {
        directoryName: 'workflows.alerts',
        inFolder: false,
        metaFile: false,
        xmlName: 'WorkflowAlert',
        xmlTag: 'alerts',
        key: 'fullName',
      },
    ])
    getInFileAttributes(metadata)
    const valuesSpy = vi.spyOn(metadata, 'values')

    // Act
    getInFileAttributes(metadata)

    // Assert
    expect(valuesSpy).not.toHaveBeenCalled()
  })

  it('Given types without xmlTag, When getInFileAttributes, Then they are neither listed nor flagged unpackable', () => {
    // Arrange
    const metadata = new MetadataRepositoryImpl([
      {
        directoryName: 'translations',
        inFolder: false,
        metaFile: false,
        xmlName: 'Translations',
      },
      {
        directoryName: 'workflows.alerts',
        inFolder: false,
        metaFile: false,
        xmlName: 'WorkflowAlert',
        xmlTag: 'alerts',
        key: 'fullName',
      },
    ])

    // Act
    const sut = getInFileAttributes(metadata)

    // Assert
    expect([...sut.keys()]).toEqual(['alerts'])
    expect(isPackable(metadata, 'Translations')).toBe(true)
  })

  it('isPackable', () => {
    // Arrange
    const metadata = new MetadataRepositoryImpl([
      {
        directoryName: 'workflows.alerts',
        inFolder: false,
        metaFile: false,
        xmlName: 'WorkflowAlert',
        xmlTag: 'alerts',
        key: 'fullName',
      },
      {
        directoryName: 'excluded',
        inFolder: false,
        metaFile: false,
        xmlName: 'Excluded',
        xmlTag: 'excluded',
        key: 'other',
        excluded: true,
      },
    ])
    // Act & Assert
    expect(isPackable(metadata, 'WorkflowAlert')).toBe(true)
    expect(isPackable(metadata, 'Excluded')).toBe(false)
    expect(isPackable(metadata, 'Unknown')).toBe(true)
  })

  it('getDefinition with additional registry', async () => {
    const additionalRegistryContent = `[
      {
        "xmlName": "CustomThing",
        "suffix": "thing",
        "directoryName": "things",
        "inFolder": false,
        "metaFile": false
      }
    ]`
    const readFileSpy = vi
      .spyOn(fsUtils, 'readFile')
      .mockResolvedValue(additionalRegistryContent)

    const metadata = await getDefinition({
      additionalMetadataRegistryPath: 'path/to/registry.json',
    })
    expect(
      metadata.get('force-app/main/default/things/Alpha.thing')
    ).toBeDefined()
    expect(metadata.getByXmlName('CustomThing')).toBeDefined()
    expect(readFileSpy).toHaveBeenCalledWith('path/to/registry.json')
    readFileSpy.mockRestore()
  })

  it('getDefinition with invalid additional registry', async () => {
    const additionalRegistryContent = 'invalid json'
    const readFileSpy = vi
      .spyOn(fsUtils, 'readFile')
      .mockResolvedValue(additionalRegistryContent)

    await expect(
      getDefinition({
        additionalMetadataRegistryPath: 'path/to/registry.json',
      })
    ).rejects.toThrow(
      "Unable to parse the additional metadata registry file 'path/to/registry.json'. Caused by: SyntaxError: Unexpected token 'i', \"invalid json\" is not valid JSON"
    )
    readFileSpy.mockRestore()
  })

  it('Given additional registry is not an array, When getDefinition, Then throws validation error', async () => {
    // Arrange
    const additionalRegistryContent = '{"xmlName": "CustomThing"}'
    const readFileSpy = vi
      .spyOn(fsUtils, 'readFile')
      .mockResolvedValue(additionalRegistryContent)

    // Act & Assert
    await expect(
      getDefinition({
        additionalMetadataRegistryPath: 'path/to/registry.json',
      })
    ).rejects.toThrow(/expected array, received object/i)
    readFileSpy.mockRestore()
  })

  it('Given additional registry entry without required fields, When getDefinition, Then throws validation error', async () => {
    // Arrange
    const additionalRegistryContent = `[
      {
        "suffix": "thing"
      }
    ]`
    const readFileSpy = vi
      .spyOn(fsUtils, 'readFile')
      .mockResolvedValue(additionalRegistryContent)

    // Act & Assert
    await expect(
      getDefinition({
        additionalMetadataRegistryPath: 'path/to/registry.json',
      })
    ).rejects.toThrow(
      /Invalid additional metadata registry file.*xmlName.*directoryName.*inFolder.*metaFile/s
    )
    readFileSpy.mockRestore()
  })

  it('Given additional registry entry with wrong type, When getDefinition, Then throws validation error', async () => {
    // Arrange
    const additionalRegistryContent = `[
      {
        "xmlName": "CustomThing",
        "directoryName": "things",
        "inFolder": "not-a-boolean",
        "metaFile": false
      }
    ]`
    const readFileSpy = vi
      .spyOn(fsUtils, 'readFile')
      .mockResolvedValue(additionalRegistryContent)

    // Act & Assert
    await expect(
      getDefinition({
        additionalMetadataRegistryPath: 'path/to/registry.json',
      })
    ).rejects.toThrow(/expected boolean, received string/i)
    readFileSpy.mockRestore()
  })

  it('Given additional registry entry with unknown field, When getDefinition, Then throws validation error', async () => {
    // Arrange
    const additionalRegistryContent = `[
      {
        "xmlName": "CustomThing",
        "directoryName": "things",
        "inFolder": false,
        "metaFile": false,
        "unknownField": "value"
      }
    ]`
    const readFileSpy = vi
      .spyOn(fsUtils, 'readFile')
      .mockResolvedValue(additionalRegistryContent)

    // Act & Assert
    await expect(
      getDefinition({
        additionalMetadataRegistryPath: 'path/to/registry.json',
      })
    ).rejects.toThrow(/Unrecognized key.*unknownField/)
    readFileSpy.mockRestore()
  })

  it('Given additional registry with nested path violation, When getDefinition, Then error message contains dotted path', async () => {
    // Arrange — triggers the issue.path.join('.') path on L74. A nested Zod
    // path like [0, 'inFolder'] serialises to "0.inFolder".
    const additionalRegistryContent = `[
      {
        "xmlName": "CustomThing",
        "directoryName": "things",
        "inFolder": 123,
        "metaFile": false
      }
    ]`
    const readFileSpy = vi
      .spyOn(fsUtils, 'readFile')
      .mockResolvedValue(additionalRegistryContent)

    // Act & Assert
    let thrown: Error | undefined
    try {
      await getDefinition({
        additionalMetadataRegistryPath: 'path/to/registry.json',
      })
    } catch (e) {
      thrown = e as Error
    } finally {
      readFileSpy.mockRestore()
    }
    expect(thrown).toBeDefined()
    // The error message must contain the dotted path (e.g. "0.inFolder")
    // proving issue.path.join('.') ran and was included.
    expect(thrown!.message).toMatch(/0\.inFolder/)
    expect(thrown!.message).toContain(
      "Invalid additional metadata registry file 'path/to/registry.json'"
    )
  })

  it('Given additional registry with several violations, When getDefinition, Then the issues are listed one per line', async () => {
    // Arrange
    const readFileSpy = vi
      .spyOn(fsUtils, 'readFile')
      .mockResolvedValue('[{"suffix": "thing"}]')

    // Act
    const result = getDefinition({
      additionalMetadataRegistryPath: 'path/to/registry.json',
    })

    // Assert
    await expect(result).rejects.toThrow(/\n {2}- 0\.xmlName: .*\n {2}- 0\./s)
    readFileSpy.mockRestore()
  })

  it('getSharedFolderMetadata', async () => {
    // Arrange
    const metadata = new MetadataRepositoryImpl([
      {
        directoryName: 'waveTemplates',
        inFolder: true,
        metaFile: false,
        xmlName: 'WaveTemplateBundle',
      } as Metadata,
      {
        directoryName: 'discovery',
        inFolder: false,
        metaFile: true,
        content: [
          {
            suffix: 'model',
            xmlName: 'DiscoveryAIModel',
          },
          {
            suffix: 'goal',
            xmlName: 'DiscoveryGoal',
          },
        ],
      } as Metadata,
    ])

    // Act
    const sharedFolderMetadata: Map<string, string> = getSharedFolderMetadata(
      metadata
    ) as Map<string, string>

    // Assert
    expect(sharedFolderMetadata.has('discovery')).toBe(false)
    expect(sharedFolderMetadata.has('goal')).toBe(true)
    expect(sharedFolderMetadata.has('model')).toBe(true)
    expect(sharedFolderMetadata.get('goal')).toEqual('DiscoveryGoal')
    expect(sharedFolderMetadata.get('model')).toEqual('DiscoveryAIModel')

    // Act
    const otherSharedFolderMetadata = getSharedFolderMetadata(metadata)

    // Assert
    expect(otherSharedFolderMetadata).toBe(sharedFolderMetadata)
  })
})
