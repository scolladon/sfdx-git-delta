'use strict'
import { join, parse } from 'node:path/posix'

import { ADDITION, DELETION, MODIFICATION } from '../constant/gitConstants.js'
import { METAFILE_SUFFIX } from '../constant/metadataConstants.js'
import type { Config } from '../types/config.js'
import type {
  AddKind,
  CopyOperation,
  HandlerResult,
  ManifestElement,
} from '../types/handlerResult.js'
import {
  ChangeKind,
  CopyOperationKind,
  emptyResult,
  ManifestTarget,
} from '../types/handlerResult.js'
import type { RunContext } from '../types/runContext.js'
import { comparisonName } from '../utils/comparisonName.js'
import { getErrorMessage, wrapError } from '../utils/errorUtils.js'
import { fileExists } from '../utils/fsHelper.js'
import { log } from '../utils/LoggingDecorator.js'
import { Logger, lazy } from '../utils/LoggingService.js'
import type { MetadataElement } from '../utils/metadataElement.js'

/**
 * Strategy pattern base for metadata type handlers.
 * Each Salesforce metadata type may need unique diff-collection behavior
 * (e.g. custom element naming, parent object detection, deletion warnings).
 * Subclasses override specific hooks (_getElementName, _isProcessable,
 * collectAddition, collectDeletion, etc.) — even thin subclasses that override
 * a single method justify their existence because they are selected at runtime
 * by TypeHandlerFactory based on metadata type definitions.
 */
export default class StandardHandler {
  constructor(
    protected readonly changeType: string,
    protected readonly element: MetadataElement,
    protected readonly ctx: RunContext
  ) {}

  protected get config(): Config {
    return this.ctx.config
  }

  @log
  public async collect(): Promise<HandlerResult> {
    if (!this._isProcessable()) {
      return emptyResult()
    }
    try {
      switch (this.changeType) {
        case ADDITION:
          return await this.collectAddition()
        case DELETION:
          return await this.collectDeletion()
        case MODIFICATION:
          return await this.collectModification()
        default:
          return emptyResult()
      }
    } catch (error) {
      const message = `${this.element.basePath}: ${getErrorMessage(error)}`
      // Stryker disable CallExpression -- equivalent: removing either log call entirely is unobservable, because this file's tests mock LoggingService and assert on the wrapped warning in result.warnings via wrapError; asserting the emission itself would couple them to logging plumbing, which this project deliberately avoids
      // Stryker disable next-line StringLiteral -- equivalent: lazy log content is observability only; tests assert on the wrapped warning message in result.warnings via wrapError, not on the lazy log line
      Logger.warn(lazy`${message}`)
      Logger.debug(
        // Stryker disable next-line StringLiteral,ArrowFunction -- equivalent: same as above, debug log is observability only
        lazy`${this.constructor.name}.collect: ${this.changeType} ${this.element.type.xmlName} '${this.element.basePath}' failed: ${() => getErrorMessage(error)}`
      )
      // Stryker restore CallExpression
      return { elements: [], copies: [], warnings: [wrapError(message, error)] }
    }
  }

  public async collectAddition(): Promise<HandlerResult> {
    const copies: CopyOperation[] = []
    this._collectCopyWithMetaFile(copies, this.element.basePath)
    return {
      elements: [this._collectManifestElement(ManifestTarget.Package)],
      copies,
      warnings: [],
    }
  }

  public async collectDeletion(): Promise<HandlerResult> {
    return {
      elements: [
        this._collectManifestElement(ManifestTarget.DestructiveChanges),
      ],
      copies: [],
      warnings: [],
    }
  }

  public async collectModification(): Promise<HandlerResult> {
    return await this.collectAddition()
  }

  protected _getElementName() {
    return this.element.componentName
  }

  // Public accessor used by the rename resolver — lets main.ts map a rename
  // path pair back to (type, member) without running collect() side-effects.
  public getElementDescriptor(): { type: string; member: string } {
    return {
      type: this.element.type.xmlName!,
      member: this._getElementName(),
    }
  }

  public comparesElements(): boolean {
    return false
  }

  protected _collectManifestElement(target: ManifestTarget): ManifestElement {
    return {
      target,
      ...this.getElementDescriptor(),
      changeKind: this._getChangeKind(target),
    }
  }

  protected _getChangeKind(target: ManifestTarget): AddKind {
    if (this.changeType === DELETION) return this._deletionKind(target)
    if (this.changeType === ADDITION) return this._additionKind()
    return ChangeKind.Modify
  }

  private _additionKind(): AddKind {
    return this._heldAtFrom() ? ChangeKind.Modify : ChangeKind.Add
  }

  // The component moved here: a deletion of one of its files at another path
  // was cancelled against this addition.
  protected _heldAtFrom(): boolean {
    return this._wasRelocated(this.element.fullPath)
  }

  // The size read keeps the common run (nothing relocated) free of the
  // name computation on every added line.
  protected _wasRelocated(path: string): boolean {
    const { relocated, metadata } = this.ctx
    if (relocated.size === 0) return false
    return relocated.has(comparisonName(metadata, path))
  }

  // A packaged element born from a deleted file is a redeploy: `to` still
  // holds the component and `from` held it.
  private _deletionKind(target: ManifestTarget): AddKind {
    return target === ManifestTarget.Package
      ? ChangeKind.Modify
      : ChangeKind.Delete
  }

  protected _collectCopyWithMetaFile(
    copies: CopyOperation[],
    src: string
  ): void {
    if (this._delegateFileCopy()) {
      this._collectCopy(copies, src)
      if (this._shouldCopyMetaFile(src)) {
        this._collectCopy(copies, this._getMetaTypeFilePath(src))
      }
    }
  }

  protected _collectCopy(copies: CopyOperation[], path: string): void {
    if (!this._shouldCollectCopies()) return
    copies.push({
      kind: CopyOperationKind.GitCopy,
      path,
      revision: this.config.to,
    })
  }

  // An extensionless content file is named exactly as its component, so the
  // component expansion (members continue the path with `.` or `/`) cannot
  // reach it.
  protected async _collectExactNameCopy(
    copies: CopyOperation[],
    componentPath: string
  ): Promise<void> {
    if (!(await fileExists(componentPath, this.ctx))) return
    this._collectCopy(copies, componentPath)
  }

  protected _collectComponentCopy(copies: CopyOperation[], path: string): void {
    if (!this._shouldCollectCopies()) return
    copies.push({
      kind: CopyOperationKind.GitComponentCopy,
      path,
      revision: this.config.to,
    })
  }

  protected _shouldCollectCopies(): boolean {
    return this.config.generateDelta
  }

  protected _getMetaTypeFilePath(path: string) {
    const parsedPath = parse(path)
    return join(
      parsedPath.dir,
      `${parsedPath.name}.${this.element.type.suffix}${METAFILE_SUFFIX}`
    )
  }

  protected _shouldCopyMetaFile(path: string): boolean {
    return (
      this.element.type.metaFile === true &&
      !`${path}`.endsWith(METAFILE_SUFFIX)
    )
  }

  protected _isProcessable() {
    return this.element.type.suffix === this.element.extension
  }

  protected _delegateFileCopy() {
    return true
  }

  protected _parentFolderIsNotTheType() {
    return this.element.parentFolder !== this.element.type.directoryName
  }

  public toString() {
    return `${this.constructor.name}: ${this.changeType} -> ${this.element.basePath}`
  }
}
