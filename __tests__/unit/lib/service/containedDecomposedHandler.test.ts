'use strict'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import { TreeIndex } from '../../../../src/adapter/treeIndex'
import { createTreeReader } from '../../../../src/adapter/treeReader'
import { MetadataRepository } from '../../../../src/metadata/MetadataRepository'
import { getDefinition } from '../../../../src/metadata/metadataManager'
import ContainedDecomposedHandler from '../../../../src/service/containedDecomposedHandler'
import type { Config } from '../../../../src/types/config'
import {
  ChangeKind,
  CopyOperationKind,
  ManifestTarget,
} from '../../../../src/types/handlerResult'
import { readDirs } from '../../../../src/utils/fsHelper'
import { elementsOf } from '../../../__utils__/handlerResultView'
import { createElement } from '../../../__utils__/testElement'
import { getConfig, getContext } from '../../../__utils__/testWork'

vi.mock('../../../../src/utils/fsHelper')

const mockedReadDirs = vi.mocked(readDirs)

let globalMetadata: MetadataRepository
beforeAll(async () => {
  globalMetadata = await getDefinition({})
})

let config: Config
beforeEach(() => {
  vi.clearAllMocks()
  config = getConfig()
  config.generateDelta = true
})

describe('ContainedDecomposedHandler', () => {
  describe('collect', () => {
    it('Given non-decomposed addition with generateDelta false, When collect, Then returns manifest with copies', async () => {
      // Arrange
      config.generateDelta = false
      const { changeType, element } = createElement(
        `A       force-app/main/permissionsets/Subject.permissionset-meta.xml`,
        globalMetadata.get('permissionsets')!,
        globalMetadata
      )
      const sut = new ContainedDecomposedHandler(
        changeType,
        element,
        getContext({ config })
      )

      // Act
      const result = await sut.collect()

      // Assert
      expect(elementsOf(result)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            target: ManifestTarget.Package,
            type: 'PermissionSet',
            member: 'Subject',
          }),
        ])
      )
      expect(result.copies).toHaveLength(0)
    })

    describe.each(['permissionsets', 'other', 'permissionsets/subFolder'])(
      'Given non-decomposed format in folder %s',
      folder => {
        it('When addition, Then returns Package manifest with file copy', async () => {
          // Arrange
          const line = `force-app/main/${folder}/Subject.permissionset-meta.xml`
          const { changeType, element } = createElement(
            `A       ${line}`,
            globalMetadata.get('permissionsets')!,
            globalMetadata
          )
          const sut = new ContainedDecomposedHandler(
            changeType,
            element,
            getContext({ config })
          )

          // Act
          const result = await sut.collect()

          // Assert
          expect(elementsOf(result)).toEqual(
            expect.arrayContaining([
              expect.objectContaining({
                target: ManifestTarget.Package,
                type: 'PermissionSet',
                member: 'Subject',
              }),
            ])
          )
          expect(result.copies.length).toBeGreaterThan(0)
        })

        it('When modification, Then returns Package manifest with file copy', async () => {
          // Arrange
          const line = `force-app/main/${folder}/Subject.permissionset-meta.xml`
          const { changeType, element } = createElement(
            `M       ${line}`,
            globalMetadata.get('permissionsets')!,
            globalMetadata
          )
          const sut = new ContainedDecomposedHandler(
            changeType,
            element,
            getContext({ config })
          )

          // Act
          const result = await sut.collect()

          // Assert
          expect(elementsOf(result)).toEqual(
            expect.arrayContaining([
              expect.objectContaining({
                target: ManifestTarget.Package,
                type: 'PermissionSet',
                member: 'Subject',
              }),
            ])
          )
          expect(result.copies.length).toBeGreaterThan(0)
        })

        it('When deletion, Then returns DestructiveChanges manifest without copies', async () => {
          // Arrange
          const line = `force-app/main/${folder}/Subject.permissionset-meta.xml`
          const { changeType, element } = createElement(
            `D       ${line}`,
            globalMetadata.get('permissionsets')!,
            globalMetadata
          )
          const sut = new ContainedDecomposedHandler(
            changeType,
            element,
            getContext({ config })
          )

          // Act
          const result = await sut.collect()

          // Assert
          expect(elementsOf(result)).toEqual(
            expect.arrayContaining([
              expect.objectContaining({
                target: ManifestTarget.DestructiveChanges,
                type: 'PermissionSet',
                member: 'Subject',
              }),
            ])
          )
          expect(result.copies).toHaveLength(0)
        })
      }
    )

    describe.each([
      'force-app/main/default/permissionsets/Admin/objectSettings/Account.objectSettings-meta.xml',
      'force-app/main/default/permissionsets/Admin/Admin.flowAccesses-meta.xml',
      'force-app/main/default/permissionsets/Admin/fieldPermissions/Account.Test__c.fieldPermission-meta.xml',
      'force-app/main/default/permissionsets/Admin/classAccesses/MyClass.classAccess-meta.xml',
      'force-app/main/default/permissionsets/marketing/Admin/objectSettings/Account.objectSettings-meta.xml',
      'force-app/main/default/permissionsets/marketing/Admin/Admin.flowAccesses-meta.xml',
      'force-app/main/default/permissionsets/marketing/Admin/fieldPermissions/Account.Test__c.fieldPermission-meta.xml',
      'force-app/main/default/permissionsets/marketing/Admin/classAccesses/MyClass.classAccess-meta.xml',
    ])('Given decomposed format for %s', decomposedLine => {
      it('When addition, Then returns Package manifest with holder folder copies', async () => {
        // Arrange
        const existingFiles = [
          'force-app/main/default/permissionsets/Admin/Admin.permissionset-meta.xml',
          'force-app/main/default/permissionsets/Admin/objectSettings/Account.objectSettings-meta.xml',
          'force-app/main/default/permissionsets/Admin/fieldPermissions/Account.Name.fieldPermissions-meta.xml',
        ]
        mockedReadDirs.mockResolvedValue(existingFiles)

        const { changeType, element } = createElement(
          `A       ${decomposedLine}`,
          globalMetadata.get('permissionsets')!,
          globalMetadata
        )
        const sut = new ContainedDecomposedHandler(
          changeType,
          element,
          getContext({ config })
        )

        // Act
        const result = await sut.collect()

        // Assert
        expect(elementsOf(result)).toEqual(
          expect.arrayContaining([
            expect.objectContaining({
              target: ManifestTarget.Package,
              type: 'PermissionSet',
              member: 'Admin',
            }),
          ])
        )
        expect(result.copies.length).toBeGreaterThan(0)
      })

      it('When modification, Then returns Package manifest with holder folder copies', async () => {
        // Arrange
        const existingFiles = [
          'force-app/main/default/permissionsets/Admin/Admin.permissionset-meta.xml',
          'force-app/main/default/permissionsets/Admin/objectSettings/Account.objectSettings-meta.xml',
          'force-app/main/default/permissionsets/Admin/fieldPermissions/Account.Name.fieldPermissions-meta.xml',
        ]
        mockedReadDirs.mockResolvedValue(existingFiles)

        const { changeType, element } = createElement(
          `M       ${decomposedLine}`,
          globalMetadata.get('permissionsets')!,
          globalMetadata
        )
        const sut = new ContainedDecomposedHandler(
          changeType,
          element,
          getContext({ config })
        )

        // Act
        const result = await sut.collect()

        // Assert
        expect(elementsOf(result)).toEqual(
          expect.arrayContaining([
            expect.objectContaining({
              target: ManifestTarget.Package,
              type: 'PermissionSet',
              member: 'Admin',
            }),
          ])
        )
        expect(result.copies.length).toBeGreaterThan(0)
      })

      it('When deletion with remaining files, Then returns Package manifest (treated as modification)', async () => {
        // Arrange
        const existingFiles = [
          'force-app/main/default/permissionsets/Admin/Admin.permissionset-meta.xml',
          'force-app/main/default/permissionsets/Admin/objectSettings/Account.objectSettings-meta.xml',
          'force-app/main/default/permissionsets/Admin/fieldPermissions/Account.Name.fieldPermissions-meta.xml',
        ]
        mockedReadDirs.mockResolvedValue(existingFiles)

        const { changeType, element } = createElement(
          `D       ${decomposedLine}`,
          globalMetadata.get('permissionsets')!,
          globalMetadata
        )
        const sut = new ContainedDecomposedHandler(
          changeType,
          element,
          getContext({ config })
        )

        // Act
        const result = await sut.collect()

        // Assert
        expect(elementsOf(result)).toEqual(
          expect.arrayContaining([
            expect.objectContaining({
              target: ManifestTarget.Package,
              type: 'PermissionSet',
              member: 'Admin',
            }),
          ])
        )
        expect(result.copies.length).toBeGreaterThan(0)
      })

      it('When deletion with no remaining files, Then returns DestructiveChanges manifest', async () => {
        // Arrange
        mockedReadDirs.mockResolvedValue([])

        const { changeType, element } = createElement(
          `D       ${decomposedLine}`,
          globalMetadata.get('permissionsets')!,
          globalMetadata
        )
        const sut = new ContainedDecomposedHandler(
          changeType,
          element,
          getContext({ config })
        )

        // Act
        const result = await sut.collect()

        // Assert
        expect(elementsOf(result)).toEqual(
          expect.arrayContaining([
            expect.objectContaining({
              target: ManifestTarget.DestructiveChanges,
              type: 'PermissionSet',
              member: 'Admin',
            }),
          ])
        )
        expect(result.copies).toHaveLength(0)
      })
    })

    it('Given self-named decomposed file where dir matches parsed name, When addition, Then treated as decomposed with GitDirCopy', async () => {
      // Arrange
      // This path triggers _isDecomposedFormat second condition:
      // parsed.dir.split('/').pop() === parsed.name ('Subject' === 'Subject')
      // while first condition is false because base includes '.permissionset'
      const decomposedLine =
        'A       force-app/main/default/permissionsets/Subject/Subject.permissionset'
      const existingFiles = [
        'force-app/main/default/permissionsets/Subject/Subject.permissionset',
        'force-app/main/default/permissionsets/Subject/objectSettings/Account.objectSettings-meta.xml',
      ]
      mockedReadDirs.mockResolvedValue(existingFiles)
      const { changeType, element } = createElement(
        decomposedLine,
        globalMetadata.get('permissionsets')!,
        globalMetadata
      )
      const sut = new ContainedDecomposedHandler(
        changeType,
        element,
        getContext({ config })
      )

      // Act
      const result = await sut.collect()

      // Assert
      expect(elementsOf(result)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            target: ManifestTarget.Package,
            type: 'PermissionSet',
            member: 'Subject',
          }),
        ])
      )
      expect(
        result.copies.some(c => c.kind === CopyOperationKind.GitDirCopy)
      ).toBe(true)
    })

    it('Given decomposed addition with generateDelta false, When collect, Then no GitDirCopy in copies', async () => {
      // Arrange
      config.generateDelta = false
      const decomposedLine =
        'A       force-app/main/default/permissionsets/Admin/objectSettings/Account.objectSettings-meta.xml'
      const { changeType, element } = createElement(
        decomposedLine,
        globalMetadata.get('permissionsets')!,
        globalMetadata
      )
      const sut = new ContainedDecomposedHandler(
        changeType,
        element,
        getContext({ config })
      )

      // Act
      const result = await sut.collect()

      // Assert
      expect(
        result.copies.every(c => c.kind !== CopyOperationKind.GitDirCopy)
      ).toBe(true)
    })

    it('Given decomposed addition, When collect, Then includes holder folder GitDirCopy', async () => {
      // Arrange
      const decomposedLine =
        'A       force-app/main/default/permissionsets/Admin/objectSettings/Account.objectSettings-meta.xml'
      const { changeType, element } = createElement(
        decomposedLine,
        globalMetadata.get('permissionsets')!,
        globalMetadata
      )
      const sut = new ContainedDecomposedHandler(
        changeType,
        element,
        getContext({ config })
      )

      // Act
      const result = await sut.collect()

      // Assert
      expect(elementsOf(result)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            target: ManifestTarget.Package,
            type: 'PermissionSet',
            member: 'Admin',
          }),
        ])
      )
      expect(
        result.copies.some(
          c =>
            c.kind === CopyOperationKind.GitDirCopy &&
            c.path.includes('permissionsets/Admin')
        )
      ).toBe(true)
      expect(result.warnings).toHaveLength(0)
    })

    it('Given decomposed addition, When collect, Then the element own copy from the parent call survives alongside the holder folder GitDirCopy (containedDecomposedHandler L28)', async () => {
      // Arrange
      const decomposedLine =
        'A       force-app/main/default/permissionsets/Admin/objectSettings/Account.objectSettings-meta.xml'
      const { changeType, element } = createElement(
        decomposedLine,
        globalMetadata.get('permissionsets')!,
        globalMetadata
      )
      const sut = new ContainedDecomposedHandler(
        changeType,
        element,
        getContext({ config })
      )

      // Act
      const result = await sut.collect()

      // Assert — a `copies = []` regression would discard the copy
      // super.collectAddition() already produced for the element itself,
      // leaving only the GitDirCopy _collectDirCopy appends.
      expect(
        result.copies.some(
          c =>
            c.kind === CopyOperationKind.GitCopy &&
            c.path.includes('objectSettings/Account.objectSettings-meta.xml')
        )
      ).toBe(true)
      expect(
        result.copies.some(
          c =>
            c.kind === CopyOperationKind.GitDirCopy &&
            c.path.includes('permissionsets/Admin')
        )
      ).toBe(true)
    })

    it('Given non-decomposed addition, When collect, Then returns manifest and file copy without holder', async () => {
      // Arrange
      const { changeType, element } = createElement(
        'A       force-app/main/permissionsets/Subject.permissionset-meta.xml',
        globalMetadata.get('permissionsets')!,
        globalMetadata
      )
      const sut = new ContainedDecomposedHandler(
        changeType,
        element,
        getContext({ config })
      )

      // Act
      const result = await sut.collect()

      // Assert
      expect(elementsOf(result)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            target: ManifestTarget.Package,
            type: 'PermissionSet',
            member: 'Subject',
          }),
        ])
      )
      expect(
        result.copies.every(c => c.kind === CopyOperationKind.GitCopy)
      ).toBe(true)
      expect(result.warnings).toHaveLength(0)
    })
  })
})

describe('Given a file added to a holder the from revision holds files under', () => {
  const FROM = 'sha-from'
  const HOLDER = 'force-app/main/default/permissionsets/Admin'
  const heldFile = `${HOLDER}/objectSettings/Account.objectSettings-meta.xml`

  const collectAdded = async (
    addedPath: string,
    fromPaths: readonly string[] = [heldFile]
  ) => {
    const index = new TreeIndex()
    for (const path of fromPaths) index.add(path)
    const fromConfig = { ...config, from: FROM }
    const ctx = getContext({
      config: fromConfig,
      trees: createTreeReader(new Map([[FROM, index]])),
    })
    const { changeType, element } = createElement(
      `A       ${addedPath}`,
      globalMetadata.get('permissionsets')!,
      globalMetadata
    )
    const sut = new ContainedDecomposedHandler(changeType, element, ctx)
    return elementsOf(await sut.collect())
  }

  it('When a decomposed file is added, Then the permission set is modify', async () => {
    // Arrange
    const added = `${HOLDER}/classAccesses/MyClass.classAccess-meta.xml`

    // Act
    const result = await collectAdded(added)

    // Assert
    expect(result[0].changeKind).toBe(ChangeKind.Modify)
  })

  it('When a non-decomposed permission set is added, Then it is add', async () => {
    // Arrange
    const added =
      'force-app/main/default/permissionsets/Admin.permissionset-meta.xml'

    // Act
    const result = await collectAdded(added)

    // Assert
    expect(result[0].changeKind).toBe(ChangeKind.Add)
  })

  it('When a decomposed file is added and the from revision holds no file, Then the permission set is add', async () => {
    // Arrange
    const added = `${HOLDER}/classAccesses/MyClass.classAccess-meta.xml`

    // Act
    const result = await collectAdded(added, [])

    // Assert
    expect(result[0].changeKind).toBe(ChangeKind.Add)
  })

  it('When a decomposed file is added and the from revision only holds a holder whose name starts the same, Then the permission set is add', async () => {
    // Arrange
    const added = `${HOLDER}/classAccesses/MyClass.classAccess-meta.xml`
    const sibling = `${HOLDER}2/objectSettings/Account.objectSettings-meta.xml`

    // Act
    const result = await collectAdded(added, [sibling])

    // Assert
    expect(result[0].changeKind).toBe(ChangeKind.Add)
  })
})
