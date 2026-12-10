'use strict'
import { parse } from 'node:path/posix'
import { DOT, PATH_SEP } from '../constant/fsConstants.js'
import { ADDITION } from '../constant/gitConstants.js'
import { BOT_TYPE, METAFILE_SUFFIX } from '../constant/metadataConstants.js'
import type { HandlerResult } from '../types/handlerResult.js'
import {
  type AddKind,
  ChangeKind,
  ManifestTarget,
} from '../types/handlerResult.js'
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
    const botPath = this._botPath(botName)
    this._collectCopyWithMetaFile(copies, botPath)
    return {
      ...result,
      elements: [...result.elements, this._botElement(botName, botPath)],
      copies,
    }
  }

  private _botPath(botName: string) {
    return `${
      parse(this.element.basePath).dir
    }${PATH_SEP}${botName}.${BOT_EXTENSION}`
  }

  private _botElement(botName: string, botPath: string) {
    return {
      target: ManifestTarget.Package,
      type: BOT_TYPE,
      member: botName,
      changeKind: this._botKind(botPath),
    }
  }

  // The Bot is another component than the version on the line: only its own
  // file tells whether it already existed, at this path or at the one it
  // moved from.
  private _botKind(botPath: string): AddKind {
    if (this.changeType !== ADDITION) return ChangeKind.Modify
    const botFile = `${botPath}${METAFILE_SUFFIX}`
    const existed =
      this._wasRelocated(botFile) ||
      this.ctx.trees.fileExists(this.config.from, botFile)
    return existed ? ChangeKind.Modify : ChangeKind.Add
  }
}
