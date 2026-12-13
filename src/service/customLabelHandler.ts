'use strict'
import { LABEL_DECOMPOSED_SUFFIX } from '../constant/metadataConstants.js'
import type { HandlerResult } from '../types/handlerResult.js'
import InFileHandler from './inFileHandler.js'
import StandardHandler from './standardHandler.js'

export default class CustomLabelHandler extends InFileHandler {
  public override async collectAddition(): Promise<HandlerResult> {
    if (this._isDecomposed()) {
      return await StandardHandler.prototype.collectAddition.call(this)
    }
    return await super.collectAddition()
  }

  protected override _shouldTreatDeletionAsDeletion() {
    return this._isDecomposed()
  }

  protected override _getQualifiedName() {
    return ''
  }

  protected override _delegateFileCopy() {
    return this._isDecomposed()
  }

  protected override _isProcessable() {
    return true
  }

  // Stryker disable next-line BlockStatement -- equivalent: the only consumer is the `_collectsContainer() && …` condition of InFileHandler, where the empty body's undefined is falsy like false
  protected override _collectsContainer() {
    return false
  }

  public override comparesElements(): boolean {
    return !this._isDecomposed()
  }

  protected _isDecomposed() {
    return this.element.extension === LABEL_DECOMPOSED_SUFFIX
  }
}
