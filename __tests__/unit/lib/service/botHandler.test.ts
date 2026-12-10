'use strict'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import { TreeIndex } from '../../../../src/adapter/treeIndex'
import { createTreeReader } from '../../../../src/adapter/treeReader'
import { MetadataRepository } from '../../../../src/metadata/MetadataRepository'
import { getDefinition } from '../../../../src/metadata/metadataManager'
import BotHandler from '../../../../src/service/botHandler'
import type { Config } from '../../../../src/types/config'
import {
  ChangeKind,
  CopyOperationKind,
  ManifestTarget,
} from '../../../../src/types/handlerResult'
import { Metadata } from '../../../../src/types/metadata'
import { comparisonName } from '../../../../src/utils/comparisonName'
import { elementsOf } from '../../../__utils__/handlerResultView'
import { createElement } from '../../../__utils__/testElement'
import { getConfig, getContext } from '../../../__utils__/testWork'

vi.mock('../../../../src/utils/fsHelper')

const objectType: Metadata = {
  directoryName: 'bots',
  inFolder: false,
  metaFile: true,
  content: [
    {
      suffix: 'bot',
      xmlName: 'Bot',
    },
    {
      suffix: 'botVersion',
      xmlName: 'BotVersion',
    },
  ],
}
const line =
  'A       force-app/main/default/bots/TestBot/v1.botVersion-meta.xml'

let config: Config
beforeEach(() => {
  vi.clearAllMocks()
  config = getConfig()
})

describe('BotHandler', () => {
  let globalMetadata: MetadataRepository
  beforeAll(async () => {
    globalMetadata = await getDefinition({})
  })

  describe('collect', () => {
    it('Given bot version addition, When collect, Then returns BotVersion and parent Bot manifests', async () => {
      // Arrange
      const { changeType, element } = createElement(
        line,
        objectType,
        globalMetadata
      )
      const sut = new BotHandler(changeType, element, getContext({ config }))

      // Act
      const result = await sut.collect()

      // Assert
      expect(elementsOf(result)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            target: ManifestTarget.Package,
            type: 'BotVersion',
            member: 'TestBot.v1',
          }),
          expect.objectContaining({
            target: ManifestTarget.Package,
            type: 'Bot',
            member: 'TestBot',
          }),
        ])
      )
      expect(
        result.copies.some(
          c =>
            c.kind === CopyOperationKind.GitCopy &&
            c.path.includes('TestBot.bot')
        )
      ).toBe(true)
      expect(result.warnings).toHaveLength(0)
    })

    it('Given bot version addition, When collect, Then the element own copy from the parent call survives alongside the Bot file copy (botHandler L21)', async () => {
      // Arrange
      const { changeType, element } = createElement(
        line,
        objectType,
        globalMetadata
      )
      const sut = new BotHandler(changeType, element, getContext({ config }))

      // Act
      const result = await sut.collect()

      // Assert — a `copies = []` regression would discard the copy
      // super.collectAddition() already produced for the botVersion file
      // itself, leaving only the Bot file copy _collectCopyWithMetaFile
      // appends.
      expect(
        result.copies.some(
          c =>
            c.kind === CopyOperationKind.GitCopy &&
            c.path.includes('TestBot/v1.botVersion')
        )
      ).toBe(true)
      expect(
        result.copies.some(
          c =>
            c.kind === CopyOperationKind.GitCopy &&
            c.path.includes('TestBot.bot')
        )
      ).toBe(true)
    })

    it('Given bot version in nested folder, When collect, Then returns correct BotVersion and Bot manifests', async () => {
      // Arrange
      const { changeType, element } = createElement(
        'A       force-app/main/default/bots/nested/TestBot/v1.botVersion-meta.xml',
        objectType,
        globalMetadata
      )
      const sut = new BotHandler(changeType, element, getContext({ config }))

      // Act
      const result = await sut.collect()

      // Assert
      expect(elementsOf(result)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            target: ManifestTarget.Package,
            type: 'BotVersion',
            member: 'TestBot.v1',
          }),
          expect.objectContaining({
            target: ManifestTarget.Package,
            type: 'Bot',
            member: 'TestBot',
          }),
        ])
      )
    })

    it('Given bot file addition, When collect, Then returns only Bot manifest', async () => {
      // Arrange
      const { changeType, element } = createElement(
        'A       force-app/main/default/bots/TestBot/TestBot.bot-meta.xml',
        objectType,
        globalMetadata
      )
      const sut = new BotHandler(changeType, element, getContext({ config }))

      // Act
      const result = await sut.collect()

      // Assert
      expect(elementsOf(result)).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            target: ManifestTarget.Package,
            type: 'Bot',
            member: 'TestBot',
          }),
        ])
      )
      expect(result.warnings).toHaveLength(0)
    })
  })
})

describe('Given a version added to a bot', () => {
  const FROM = 'sha-from'
  const BOT_FILE = 'force-app/main/default/bots/TestBot/TestBot.bot-meta.xml'
  let globalMetadata: MetadataRepository
  beforeAll(async () => {
    globalMetadata = await getDefinition({})
  })

  const collectWith = async (status: string, ...fromPaths: string[]) => {
    const index = new TreeIndex()
    for (const path of fromPaths) index.add(path)
    config.from = FROM
    const trees = createTreeReader(new Map([[FROM, index]]))
    const { changeType, element } = createElement(
      line.replace('A  ', `${status}  `),
      objectType,
      globalMetadata
    )
    const sut = new BotHandler(
      changeType,
      element,
      getContext({ config, trees })
    )
    return elementsOf(await sut.collect())
  }
  const kindOf = (elements: ReturnType<typeof elementsOf>, type: string) =>
    elements.find(e => e.type === type)?.changeKind

  describe('Given the from revision holds the bot', () => {
    it('When collect, Then the Bot is modify and the version is add', async () => {
      // Arrange & Act
      const result = await collectWith('A', BOT_FILE)

      // Assert
      expect(kindOf(result, 'Bot')).toBe(ChangeKind.Modify)
      expect(kindOf(result, 'BotVersion')).toBe(ChangeKind.Add)
    })
  })

  describe('Given the from revision does not hold the bot', () => {
    it('When collect, Then the Bot is add', async () => {
      // Arrange & Act
      const result = await collectWith('A')

      // Assert
      expect(kindOf(result, 'Bot')).toBe(ChangeKind.Add)
      expect(kindOf(result, 'BotVersion')).toBe(ChangeKind.Add)
    })
  })

  describe('Given the bot moved here from another path', () => {
    it('When collect, Then the Bot is modify and the version is add', async () => {
      // Arrange
      const { changeType, element } = createElement(
        line,
        objectType,
        globalMetadata
      )
      const relocated = new Set([comparisonName(globalMetadata, BOT_FILE)])
      const sut = new BotHandler(
        changeType,
        element,
        getContext({ config, metadata: globalMetadata, relocated })
      )

      // Act
      const result = elementsOf(await sut.collect())

      // Assert
      expect(kindOf(result, 'Bot')).toBe(ChangeKind.Modify)
      expect(kindOf(result, 'BotVersion')).toBe(ChangeKind.Add)
    })
  })

  describe('Given a modified version', () => {
    it('When collect, Then the Bot and the version are modify', async () => {
      // Arrange & Act
      const result = await collectWith('M')

      // Assert
      expect(kindOf(result, 'Bot')).toBe(ChangeKind.Modify)
      expect(kindOf(result, 'BotVersion')).toBe(ChangeKind.Modify)
    })
  })
})
