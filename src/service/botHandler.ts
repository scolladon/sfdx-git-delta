'use strict'
import { parse } from 'node:path/posix'
import { DOT, PATH_SEP } from '../constant/fsConstants.js'
import { BOT_TYPE } from '../constant/metadataConstants.js'
import type { HandlerResult } from '../types/handlerResult.js'
import { ManifestTarget } from '../types/handlerResult.js'
import ShareFolderHandler from './sharedFolderHandler.js'

const BOT_EXTENSION = 'bot'

export default class BotHandler extends ShareFolderHandler {
  protected override _getElementName() {
    const fileName = parse(this.element.basePath).name
    const elementName = new Set([this.element.parentFolder, fileName])
    return [...elementName].join(DOT)
  }

  public override async collectAddition(): Promise<HandlerResult> {
    const result = await super.collectAddition()
    const botName = this.element.parentFolder.split(PATH_SEP).pop() as string
    const copies = [...result.copies]
    const botPath = `${
      parse(this.element.basePath).dir
    }${PATH_SEP}${botName}.${BOT_EXTENSION}`
    this._collectCopyWithMetaFile(copies, botPath)
    return {
      ...result,
      elements: [
        ...result.elements,
        {
          target: ManifestTarget.Package,
          type: BOT_TYPE,
          member: botName,
          changeKind: this._getChangeKind(ManifestTarget.Package),
        },
      ],
      copies,
    }
  }
}
