'use strict'
import { parse } from 'node:path/posix'

import { DOT, PATH_SEP } from '../constant/fsConstants.js'
import { META_REGEX, METAFILE_SUFFIX } from '../constant/metadataConstants.js'
import type { MetadataRepository } from '../metadata/MetadataRepository.js'
import {
  getInFileAttributes,
  getSharedFolderMetadata,
} from '../metadata/metadataManager.js'
import type { Metadata, SharedFileMetadata } from '../types/metadata.js'

export class MetadataElement {
  public readonly fullPath: string
  public readonly basePath: string
  public readonly parts: readonly string[]
  public readonly extension: string
  public readonly parentFolder: string
  public readonly isMetaFile: boolean

  private constructor(
    fullPath: string,
    private readonly metadataDef: Metadata,
    private readonly metadataRepo: MetadataRepository,
    private readonly anchorIndex: number
  ) {
    this.fullPath = fullPath
    this.isMetaFile = fullPath.endsWith(METAFILE_SUFFIX)
    this.basePath =
      this.isMetaFile && metadataDef.metaFile
        ? fullPath.replace(METAFILE_SUFFIX, '')
        : fullPath

    this.parts = fullPath.split(PATH_SEP)

    const parsed = parse(this.basePath)
    this.extension = parsed.base
      .replace(METAFILE_SUFFIX, '')
      .split(DOT)
      .pop() as string
    this.parentFolder = parsed.dir.split(PATH_SEP).slice(-1)[0]
  }

  static fromPath(
    path: string,
    metadataDef: Metadata,
    metadataRepo: MetadataRepository
  ): MetadataElement | null {
    const parts = path.split(PATH_SEP)
    const dirIndex = parts.lastIndexOf(metadataDef.directoryName)

    if (dirIndex < 0) {
      return null
    }

    // Stryker disable next-line ConditionalExpression,EqualityOperator,ArithmeticOperator -- equivalent for the variants that widen isFolder (the true flip, `<=` and both ArithmeticOperator variants): a path-built element always holds its type directory, so only componentPath reads the anchor, and only for a path deeper than a direct child of the type directory, where those variants pick the same anchor; the false flip and `>=` are killed by the deep static resource componentPath tests
    const isFolder = dirIndex + 1 < parts.length - 1
    const anchorIndex = isFolder ? dirIndex + 1 : dirIndex

    return new MetadataElement(path, metadataDef, metadataRepo, anchorIndex)
  }

  static fromScan(
    path: string,
    metadataDef: Metadata,
    metadataRepo: MetadataRepository,
    componentName: string
  ): MetadataElement {
    const parts = path.split(PATH_SEP)
    const anchorIndex = this.findComponentIndex(parts, componentName)
    return new MetadataElement(
      path,
      metadataDef,
      metadataRepo,
      anchorIndex >= 0 ? anchorIndex : parts.length - 1
    )
  }

  private static findComponentIndex(
    parts: readonly string[],
    componentName: string
  ): number {
    const exactIndex = parts.lastIndexOf(componentName)
    if (exactIndex >= 0) {
      return exactIndex
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      if (parts[i].startsWith(`${componentName}.`)) {
        return i
      }
    }
    return -1
  }

  get type(): Metadata {
    return this.metadataDef
  }

  get componentName(): string {
    return parse(this.parts[this.parts.length - 1].replace(META_REGEX, '')).name
  }

  get parentName(): string {
    const dirIndex = this.parts.lastIndexOf(this.metadataDef.directoryName)
    if (dirIndex >= 1) {
      return this.parts[dirIndex - 1]
    }
    // Fallback for scan: parent is before the anchor's directory
    if (this.anchorIndex >= 2) {
      return this.parts[this.anchorIndex - 2]
    }
    return ''
  }

  get componentPath(): string {
    if (this.pathAfterType.length > 1) {
      return this.parts.slice(0, this.anchorIndex + 1).join(PATH_SEP)
    }
    return `${this.typeDirectoryPath}${PATH_SEP}${this.componentName}`
  }

  get typeDirectoryPath(): string {
    const dirIndex = this.parts.lastIndexOf(this.metadataDef.directoryName)
    if (dirIndex >= 0) {
      return this.parts.slice(0, dirIndex + 1).join(PATH_SEP)
    }
    // Fallback for scan: go up one from anchor
    return this.parts.slice(0, this.anchorIndex).join(PATH_SEP)
  }

  get pathAfterType(): string[] {
    const dirIndex = this.parts.lastIndexOf(this.metadataDef.directoryName)
    if (dirIndex >= 0) {
      return this.parts.slice(dirIndex + 1)
    }
    // Fallback for scan
    return this.parts.slice(this.anchorIndex)
  }

  getParentType(): Metadata | undefined {
    // Stryker disable next-line ConditionalExpression,BlockStatement -- equivalent for the false flip and the emptied block: a type narrow; without the guard the repository is asked for an undefined name, which no entry is registered under, so the answer is undefined either way; the true flip is killed by the parent metadata test
    if (!this.metadataDef.parentXmlName) {
      return undefined
    }
    return this.metadataRepo.getByXmlName(this.metadataDef.parentXmlName)
  }

  getSharedFolderMetadata(): Map<string, string> {
    return getSharedFolderMetadata(this.metadataRepo)
  }

  getInFileAttributes(): Map<string, SharedFileMetadata> {
    return getInFileAttributes(this.metadataRepo)
  }
}
