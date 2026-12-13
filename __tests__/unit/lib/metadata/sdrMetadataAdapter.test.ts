'use strict'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { SDRMetadataAdapter } from '../../../../src/metadata/sdrMetadataAdapter'

// Mock registry type for testing
type MockRegistry = {
  types: Record<string, unknown>
}

describe('SDRMetadataAdapter', () => {
  beforeEach(() => {
    SDRMetadataAdapter.clearCache()
  })

  describe('getLatestApiVersion', () => {
    it('Given SDR returns version number, When getting latest version, Then returns version as string', async () => {
      // Arrange
      vi.resetModules()
      vi.doMock('@salesforce/source-deploy-retrieve', () => ({
        getCurrentApiVersion: vi
          .fn<() => Promise<number>>()
          .mockResolvedValue(62),
        registry: { types: {} },
      }))
      const { SDRMetadataAdapter: MockedAdapter } = await import(
        '../../../../src/metadata/sdrMetadataAdapter'
      )

      // Act
      const version = await MockedAdapter.getLatestApiVersion()

      // Assert
      expect(version).toBe('62')
    })
  })

  describe('toInternalMetadata', () => {
    describe('basic type conversion', () => {
      it('Given no registry argument, When constructing adapter, Then uses default SDR registry', () => {
        // Arrange & Act
        const adapter = new SDRMetadataAdapter()

        // Assert
        const metadata = adapter.toInternalMetadata()
        // SDR registry contains a large number of standard Salesforce types
        const MIN_EXPECTED_SDR_TYPES = 100
        expect(metadata.length).toBeGreaterThan(MIN_EXPECTED_SDR_TYPES)
      })

      it('Given SDR type with all properties, When converting, Then maps to internal Metadata format', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            apexclass: {
              id: 'apexclass',
              name: 'ApexClass',
              directoryName: 'classes',
              inFolder: false,
              suffix: 'cls',
              strategies: { adapter: 'default' },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const apexClass = metadata.find(m => m.xmlName === 'ApexClass')
        expect(apexClass).toEqual({
          directoryName: 'classes',
          inFolder: false,
          metaFile: false,
          suffix: 'cls',
          xmlName: 'ApexClass',
        })
      })

      it('Given SDR type with strategies, When converting, Then stores adapter and decomposition', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            customobject: {
              id: 'customobject',
              name: 'CustomObject',
              directoryName: 'objects',
              suffix: 'object',
              strategies: {
                adapter: 'decomposed',
                decomposition: 'folderPerType',
                transformer: 'decomposed',
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const sut = metadata.find(m => m.xmlName === 'CustomObject')
        expect(sut?.adapter).toBe('decomposed')
        expect(sut?.decomposition).toBe('folderPerType')
      })

      it('Given SDR type with the default adapter, When converting, Then adapter is absent', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            profile: {
              id: 'profile',
              name: 'Profile',
              directoryName: 'profiles',
              suffix: 'profile',
              strategies: { adapter: 'default', transformer: 'profile' },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const sut = metadata.find(m => m.xmlName === 'Profile')
        expect(sut).not.toHaveProperty('adapter')
      })

      it('Given SDR type without strategies, When converting, Then adapter and decomposition are absent', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            flow: {
              id: 'flow',
              name: 'Flow',
              directoryName: 'flows',
              suffix: 'flow',
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const sut = metadata.find(m => m.xmlName === 'Flow')
        expect(sut?.adapter).toBeUndefined()
        expect(sut?.decomposition).toBeUndefined()
      })

      it('Given SDR type with bundle adapter, When converting, Then metaFile is true', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            lightningcomponentbundle: {
              id: 'lightningcomponentbundle',
              name: 'LightningComponentBundle',
              directoryName: 'lwc',
              suffix: 'js',
              strategies: { adapter: 'bundle' },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const lwc = metadata.find(m => m.xmlName === 'LightningComponentBundle')
        expect(lwc?.metaFile).toBe(true)
      })

      it('Given SDR type without directoryName, When converting, Then directoryName defaults to empty string', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            noDirType: {
              id: 'nodirtype',
              name: 'NoDirType',
              suffix: 'ndt',
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const noDirType = metadata.find(m => m.xmlName === 'NoDirType')
        expect(noDirType?.directoryName).toBe('')
      })
    })

    describe('folder type filtering', () => {
      it('Given SDR type that is a folder type for an inFolder parent, When converting, Then it is excluded', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            report: {
              id: 'report',
              name: 'Report',
              directoryName: 'reports',
              inFolder: true,
              folderType: 'reportfolder',
              suffix: 'report',
            },
            reportfolder: {
              id: 'reportfolder',
              name: 'ReportFolder',
              directoryName: 'reports',
              suffix: 'reportFolder',
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const reportFolder = metadata.find(m => m.xmlName === 'ReportFolder')
        expect(reportFolder).toBeUndefined()
        const report = metadata.find(m => m.xmlName === 'Report')
        expect(report).toBeDefined()
      })

      it('Given SDR type with aliasFor pointing to a known folder type, When converting, Then it is excluded', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            emailtemplate: {
              id: 'emailtemplate',
              name: 'EmailTemplate',
              directoryName: 'email',
              inFolder: true,
              folderType: 'emailfolder',
              suffix: 'email',
            },
            emailfolder: {
              id: 'emailfolder',
              name: 'EmailFolder',
              directoryName: 'email',
              suffix: 'emailFolder',
            },
            emailtemplatefolder: {
              id: 'emailtemplatefolder',
              name: 'EmailTemplateFolder',
              directoryName: 'email',
              suffix: 'emailTemplateFolder',
              aliasFor: 'emailfolder',
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const emailTemplateFolder = metadata.find(
          m => m.xmlName === 'EmailTemplateFolder'
        )
        expect(emailTemplateFolder).toBeUndefined()
        const emailTemplate = metadata.find(m => m.xmlName === 'EmailTemplate')
        expect(emailTemplate).toBeDefined()
      })

      it('Given SDR type with aliasFor pointing to a non-folder type, When converting, Then it is NOT excluded', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            sometype: {
              id: 'sometype',
              name: 'SomeType',
              directoryName: 'some',
              suffix: 'some',
            },
            aliastype: {
              id: 'aliastype',
              name: 'AliasType',
              directoryName: 'some',
              suffix: 'alias',
              aliasFor: 'sometype',
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const aliasType = metadata.find(m => m.xmlName === 'AliasType')
        expect(aliasType).toBeDefined()
      })

      it('Given real SDR registry, When converting, Then EmailTemplate is present and EmailTemplateFolder is absent', () => {
        // Arrange
        const adapter = new SDRMetadataAdapter()

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const emailTemplate = metadata.find(m => m.xmlName === 'EmailTemplate')
        expect(emailTemplate).toBeDefined()
        expect(emailTemplate?.directoryName).toBe('email')
        const emailTemplateFolder = metadata.find(
          m => m.xmlName === 'EmailTemplateFolder'
        )
        expect(emailTemplateFolder).toBeUndefined()
      })
    })

    describe('content array for inFolder types', () => {
      it('Given Report type with folderType, When converting, Then content array includes both type and folder suffixes', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            report: {
              id: 'report',
              name: 'Report',
              directoryName: 'reports',
              inFolder: true,
              folderType: 'reportfolder',
              suffix: 'report',
            },
            reportfolder: {
              id: 'reportfolder',
              name: 'ReportFolder',
              directoryName: 'reports',
              suffix: 'reportFolder',
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const report = metadata.find(m => m.xmlName === 'Report')
        expect(report?.content).toEqual([
          { suffix: 'report', xmlName: 'Report' },
          { suffix: 'reportFolder', xmlName: 'ReportFolder' },
        ])
      })

      it('Given type in TYPES_WITH_CONTENT_ARRAY but missing folderType in registry, When converting, Then content is undefined', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            report: {
              id: 'report',
              name: 'Report',
              directoryName: 'reports',
              inFolder: true,
              folderType: 'nonexistent',
              suffix: 'report',
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const report = metadata.find(m => m.xmlName === 'Report')
        expect(report?.content).toBeUndefined()
      })
    })

    describe('child type conversion', () => {
      it('Given parent with child types, When converting, Then includes childXmlNames array', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            customobject: {
              id: 'customobject',
              name: 'CustomObject',
              directoryName: 'objects',
              suffix: 'object',
              children: {
                types: {
                  customfield: {
                    id: 'customfield',
                    name: 'CustomField',
                    suffix: 'field',
                  },
                  listview: {
                    id: 'listview',
                    name: 'ListView',
                    suffix: 'listView',
                  },
                },
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const customObject = metadata.find(m => m.xmlName === 'CustomObject')
        expect(customObject?.childXmlNames).toContain('CustomField')
        expect(customObject?.childXmlNames).toContain('ListView')
      })

      it('Given child type with xmlElementName and uniqueIdElement, When converting, Then maps to xmlTag and key', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            workflow: {
              id: 'workflow',
              name: 'Workflow',
              directoryName: 'workflows',
              suffix: 'workflow',
              children: {
                types: {
                  workflowalert: {
                    id: 'workflowalert',
                    name: 'WorkflowAlert',
                    suffix: 'alert',
                    xmlElementName: 'alerts',
                    uniqueIdElement: 'fullName',
                  },
                },
                directories: {
                  alerts: 'workflows',
                },
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const workflowAlert = metadata.find(m => m.xmlName === 'WorkflowAlert')
        expect(workflowAlert?.parentXmlName).toBe('Workflow')
        expect(workflowAlert?.xmlTag).toBe('alerts')
        expect(workflowAlert?.key).toBe('fullName')
      })

      it('Given child with same suffix as parent, When converting, Then child suffix is omitted', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            parent: {
              id: 'parent',
              name: 'Parent',
              directoryName: 'parents',
              suffix: 'shared',
              children: {
                types: {
                  child: {
                    id: 'child',
                    name: 'Child',
                    suffix: 'shared',
                  },
                },
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const child = metadata.find(m => m.xmlName === 'Child')
        expect(child?.suffix).toBeUndefined()
      })

      it('Given child with different suffix from parent, When converting, Then child suffix is preserved', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            parent: {
              id: 'parent',
              name: 'Parent',
              directoryName: 'parents',
              suffix: 'parent',
              children: {
                types: {
                  child: {
                    id: 'child',
                    name: 'Child',
                    suffix: 'child',
                  },
                },
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const child = metadata.find(m => m.xmlName === 'Child')
        expect(child?.suffix).toBe('child')
      })

      it('Given child of Translations parent, When converting, Then child is marked excluded', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            translations: {
              id: 'translations',
              name: 'Translations',
              directoryName: 'translations',
              suffix: 'translation',
              children: {
                types: {
                  customapplicationtranslation: {
                    id: 'customapplicationtranslation',
                    name: 'CustomApplicationTranslation',
                    suffix: 'appTranslation',
                  },
                },
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const childTranslation = metadata.find(
          m => m.xmlName === 'CustomApplicationTranslation'
        )
        expect(childTranslation?.excluded).toBe(true)
      })

      it('Given child with directory matching parent, When converting, Then child directoryName is empty', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            parent: {
              id: 'parent',
              name: 'Parent',
              directoryName: 'shared',
              suffix: 'parent',
              children: {
                types: {
                  child: {
                    id: 'child',
                    name: 'Child',
                    suffix: 'child',
                    directoryName: 'shared',
                  },
                },
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const child = metadata.find(m => m.xmlName === 'Child')
        expect(child?.directoryName).toBe('')
      })

      it('Given parent without directories map, When converting children, Then uses child directoryName fallback', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            parent: {
              id: 'parent',
              name: 'Parent',
              directoryName: 'parents',
              suffix: 'parent',
              children: {
                types: {
                  child: {
                    id: 'child',
                    name: 'Child',
                    suffix: 'child',
                    directoryName: 'childDir',
                  },
                },
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const child = metadata.find(m => m.xmlName === 'Child')
        expect(child?.directoryName).toBe('childDir')
      })

      it('Given parent without directoryName and with children, When converting, Then uses empty string for parentDirName', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            parent: {
              id: 'parent',
              name: 'Parent',
              // No directoryName property - forces `sdrType.directoryName ?? ''` fallback
              suffix: 'parent',
              children: {
                types: {
                  child: {
                    id: 'child',
                    name: 'Child',
                    suffix: 'child',
                    directoryName: 'childDir',
                  },
                },
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert
        const parent = metadata.find(m => m.xmlName === 'Parent')
        expect(parent?.directoryName).toBe('')
        const child = metadata.find(m => m.xmlName === 'Child')
        // Child keeps its own directoryName since parent's is empty (different)
        expect(child?.directoryName).toBe('childDir')
      })

      it('Given parent with directoryName and child with same directoryName, When converting, Then child directoryName is empty (skipDirectory = true via parentDirName)', () => {
        // Arrange — exercises the `sdrType.directoryName ?? ''` at L129.
        // When parentDirName equals childDirName, skipDirectory is true and
        // convertChildType sets child.directoryName to ''.
        // If the literal were mutated to something other than the actual
        // directoryName, skipDirectory would be false and child would keep
        // 'workflows', breaking the expectation below.
        const mockRegistry: MockRegistry = {
          types: {
            workflow: {
              id: 'workflow',
              name: 'Workflow',
              directoryName: 'workflows',
              suffix: 'workflow',
              children: {
                types: {
                  workflowalert: {
                    id: 'workflowalert',
                    name: 'WorkflowAlert',
                    suffix: 'workflow', // same as parent → skipSuffix = true
                    directoryName: 'workflows', // same as parent → skipDirectory = true
                  },
                },
              },
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const metadata = adapter.toInternalMetadata()

        // Assert — child directory must be '' because parentDirName='workflows'
        // and childDirName='workflows' (found via findChildDirectory fallback)
        const child = metadata.find(m => m.xmlName === 'WorkflowAlert')
        expect(child?.directoryName).toBe('')
      })
    })

    describe('registry-derived classification', () => {
      const loadFreshAdapter = async () => {
        vi.resetModules()
        vi.doMock('@salesforce/source-deploy-retrieve', () => ({
          getCurrentApiVersion: vi.fn(),
          registry: { types: {} },
        }))
        const { SDRMetadataAdapter: Fresh } = await import(
          '../../../../src/metadata/sdrMetadataAdapter'
        )
        return Fresh
      }

      afterEach(() => {
        vi.doUnmock('@salesforce/source-deploy-retrieve')
        vi.resetModules()
      })

      it('Given a registry of one type, When converting, Then returns exactly one entry', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            test: { id: 'test', name: 'Test', directoryName: 'tests' },
          },
        }
        const sut = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        expect(result).toHaveLength(1)
        expect(result[0]?.xmlName).toBe('Test')
      })

      it('Given a type whose folderType is not flagged inFolder, When converting, Then it is not treated as a folder type', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            territory2model: {
              id: 'territory2model',
              name: 'Territory2Model',
              directoryName: 'territory2Models',
              suffix: 'territory2Model',
              folderType: 'territory2model',
            },
          },
        }
        const sut = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        expect(result.map(m => m.xmlName)).toEqual(['Territory2Model'])
      })

      it('Given an inFolder type outside the content-array types, When converting, Then it has no content array', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            document: {
              id: 'document',
              name: 'Document',
              directoryName: 'documents',
              inFolder: true,
              folderType: 'documentfolder',
              suffix: 'document',
            },
            documentfolder: {
              id: 'documentfolder',
              name: 'DocumentFolder',
              directoryName: 'documents',
              suffix: 'documentFolder',
            },
          },
        }
        const sut = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        const document = result.find(m => m.xmlName === 'Document')
        expect(document).not.toHaveProperty('content')
      })

      it('Given a type without strategies, When converting, Then metaFile is false', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            flow: { id: 'flow', name: 'Flow', directoryName: 'flows' },
          },
        }
        const sut = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        expect(result[0]?.metaFile).toBe(false)
      })

      it.each([
        'matchingContentFile',
        'mixedContent',
        'bundle',
        'decomposed',
        'digitalExperience',
      ])(
        'Given a type with the %s adapter, When converting a freshly loaded adapter, Then metaFile is true',
        async adapter => {
          // Arrange
          const Fresh = await loadFreshAdapter()
          const mockRegistry: MockRegistry = {
            types: {
              test: {
                id: 'test',
                name: 'Test',
                directoryName: 'tests',
                strategies: { adapter },
              },
            },
          }
          const sut = new Fresh(mockRegistry as never)

          // Act
          const result = sut.toInternalMetadata()

          // Assert
          expect(result[0]?.metaFile).toBe(true)
        }
      )

      it('Given a type with the default adapter, When converting a freshly loaded adapter, Then adapter is absent', async () => {
        // Arrange
        const Fresh = await loadFreshAdapter()
        const mockRegistry: MockRegistry = {
          types: {
            test: {
              id: 'test',
              name: 'Test',
              directoryName: 'tests',
              strategies: { adapter: 'default' },
            },
          },
        }
        const sut = new Fresh(mockRegistry as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        expect(result[0]).not.toHaveProperty('adapter')
      })

      it.each([
        ['dashboard', 'dashboardfolder'],
        ['report', 'reportfolder'],
        ['emailtemplate', 'emailfolder'],
      ])(
        'Given the %s type with its folder type, When converting a freshly loaded adapter, Then it has a content array',
        async (id, folderTypeId) => {
          // Arrange
          const Fresh = await loadFreshAdapter()
          const mockRegistry: MockRegistry = {
            types: {
              [id]: {
                id,
                name: 'Main',
                directoryName: 'mains',
                inFolder: true,
                folderType: folderTypeId,
                suffix: 'main',
              },
              [folderTypeId]: {
                id: folderTypeId,
                name: 'MainFolder',
                directoryName: 'mains',
                suffix: 'mainFolder',
              },
            },
          }
          const sut = new Fresh(mockRegistry as never)

          // Act
          const result = sut.toInternalMetadata()

          // Assert
          const main = result.find(m => m.xmlName === 'Main')
          expect(main?.content).toEqual([
            { suffix: 'main', xmlName: 'Main' },
            { suffix: 'mainFolder', xmlName: 'MainFolder' },
          ])
        }
      )

      it.each(['Translations', 'CustomObjectTranslation'])(
        'Given a child of the %s parent, When converting a freshly loaded adapter, Then the child is excluded',
        async parentName => {
          // Arrange
          const Fresh = await loadFreshAdapter()
          const mockRegistry: MockRegistry = {
            types: {
              parent: {
                id: 'parent',
                name: parentName,
                directoryName: 'parents',
                children: {
                  types: {
                    child: { id: 'child', name: 'Child', suffix: 'child' },
                  },
                },
              },
            },
          }
          const sut = new Fresh(mockRegistry as never)

          // Act
          const result = sut.toInternalMetadata()

          // Assert
          const child = result.find(m => m.xmlName === 'Child')
          expect(child?.excluded).toBe(true)
        }
      )
    })

    describe('child type details', () => {
      const parentWithChild = (
        parent: Record<string, unknown>,
        child: Record<string, unknown>
      ): MockRegistry => ({
        types: {
          parent: {
            id: 'parent',
            name: 'Parent',
            directoryName: 'parents',
            suffix: 'shared',
            ...parent,
            children: {
              types: { child: { id: 'child', name: 'Child', ...child } },
            },
          },
        },
      })

      it('Given a child that is not in a folder and has no meta file, When converting, Then both flags are false', () => {
        // Arrange
        const mockRegistry = parentWithChild({}, { suffix: 'child' })
        const sut = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        const child = result.find(m => m.xmlName === 'Child')
        expect(child?.inFolder).toBe(false)
        expect(child?.metaFile).toBe(false)
      })

      it('Given a child with the parent suffix and the parent directory from the directories map, When converting, Then its suffix is omitted', () => {
        // Arrange
        const sut = new SDRMetadataAdapter({
          types: {
            parent: {
              id: 'parent',
              name: 'Parent',
              directoryName: 'parents',
              suffix: 'shared',
              children: {
                directories: { parents: 'parents' },
                types: {
                  child: {
                    id: 'child',
                    name: 'Child',
                    suffix: 'shared',
                    xmlElementName: 'parents',
                  },
                },
              },
            },
          },
        } as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        const child = result.find(m => m.xmlName === 'Child')
        expect(child?.suffix).toBeUndefined()
      })

      it('Given a child with the parent suffix and its own directory, When converting, Then its suffix is preserved', () => {
        // Arrange
        const mockRegistry = parentWithChild(
          {},
          { suffix: 'shared', directoryName: 'childDir' }
        )
        const sut = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        const child = result.find(m => m.xmlName === 'Child')
        expect(child?.suffix).toBe('shared')
      })

      it('Given a child whose xmlElementName is a key of the directories map, When converting, Then its directory is that key', () => {
        // Arrange
        const sut = new SDRMetadataAdapter({
          types: {
            parent: {
              id: 'parent',
              name: 'Parent',
              directoryName: 'parents',
              children: {
                directories: { childRules: 'childRules' },
                types: {
                  child: {
                    id: 'child',
                    name: 'Child',
                    suffix: 'child',
                    xmlElementName: 'childRules',
                    directoryName: 'parents',
                  },
                },
              },
            },
          },
        } as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        const child = result.find(m => m.xmlName === 'Child')
        expect(child?.directoryName).toBe('childRules')
      })

      it('Given a child whose xmlElementName is not a key of the directories map, When converting, Then its directory is its own directoryName', () => {
        // Arrange
        const sut = new SDRMetadataAdapter({
          types: {
            parent: {
              id: 'parent',
              name: 'Parent',
              directoryName: 'parents',
              children: {
                directories: { childRules: 'childRules' },
                types: {
                  child: {
                    id: 'child',
                    name: 'Child',
                    suffix: 'child',
                    xmlElementName: 'childRule',
                    directoryName: 'childRules',
                  },
                },
              },
            },
          },
        } as never)

        // Act
        const result = sut.toInternalMetadata()

        // Assert
        const child = result.find(m => m.xmlName === 'Child')
        expect(child?.directoryName).toBe('childRules')
      })
    })

    describe('caching', () => {
      it('Given same registry instance, When calling toInternalMetadata twice, Then returns cached result', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            test: {
              id: 'test',
              name: 'Test',
              directoryName: 'tests',
              suffix: 'test',
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const firstCall = adapter.toInternalMetadata()
        const secondCall = adapter.toInternalMetadata()

        // Assert
        expect(firstCall).toBe(secondCall) // Same reference = cached
      })

      it('Given clearCache called, When calling toInternalMetadata, Then recomputes result', () => {
        // Arrange
        const mockRegistry: MockRegistry = {
          types: {
            test: {
              id: 'test',
              name: 'Test',
              directoryName: 'tests',
              suffix: 'test',
            },
          },
        }
        const adapter = new SDRMetadataAdapter(mockRegistry as never)

        // Act
        const firstCall = adapter.toInternalMetadata()
        SDRMetadataAdapter.clearCache()
        const secondCall = adapter.toInternalMetadata()

        // Assert
        expect(firstCall).not.toBe(secondCall) // Different reference = recomputed
        expect(firstCall).toEqual(secondCall) // Same content
      })
    })
  })
})
