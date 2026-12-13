'use strict'
import { join, parse } from 'node:path/posix'
import { METAFILE_SUFFIX } from '../constant/metadataConstants.js'
import type { HandlerResult } from '../types/handlerResult.js'
import { emptyResult } from '../types/handlerResult.js'
import type { RunContext } from '../types/runContext.js'
import type { MetadataElement } from '../utils/metadataElement.js'

import StandardHandler from './standardHandler.js'

export default class SharedFolderHandler extends StandardHandler {
  protected readonly resolvedType: string | undefined

  constructor(changeType: string, element: MetadataElement, ctx: RunContext) {
    super(changeType, element, ctx)
    this.resolvedType = element.getSharedFolderMetadata().get(element.extension)
  }

  public override getElementDescriptor(): { type: string; member: string } {
    if (!this.resolvedType) {
      throw new Error(
        `SharedFolderHandler: resolvedType is missing for ${this.element.fullPath}`
      )
    }
    return {
      type: this.resolvedType,
      member: this._getElementName(),
    }
  }

  public override async collectAddition(): Promise<HandlerResult> {
    if (!this.resolvedType) return emptyResult()
    return await super.collectAddition()
  }

  public override async collectDeletion(): Promise<HandlerResult> {
    if (!this.resolvedType) return emptyResult()
    return await super.collectDeletion()
  }

  protected override _isProcessable() {
    // Stryker disable next-line ConditionalExpression -- equivalent: the `true` flip only differs when resolvedType is undefined and super._isProcessable() is false, and then collectAddition, collectDeletion and collectModification (which delegates to collectAddition) all return emptyResult(), as does any other change kind; the `false` flip is killed by the 'resolved type but not matching suffix' test
    return super._isProcessable() || !!this.resolvedType
  }

  protected override _getMetaTypeFilePath(path: string) {
    const parsedPath = parse(path)
    return join(
      parsedPath.dir,
      `${parsedPath.name}${parsedPath.ext}${METAFILE_SUFFIX}`
    )
  }
}
