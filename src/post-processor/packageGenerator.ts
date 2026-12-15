'use strict'

import { promises as fsPromises } from 'node:fs'
import { dirname, join } from 'node:path/posix'
import type { Manifest } from '../types/work.js'
import type ChangeSet from '../utils/changeSet.js'
import { log } from '../utils/LoggingDecorator.js'
import PackageBuilder from '../utils/packageHelper.js'
import { asOutputWrite, writeStreamed } from '../utils/streamedWrite.js'
import BaseProcessor, { type ProcessorOutcome } from './baseProcessor.js'

const DESTRUCTIVE_CHANGES_FILE_NAME = 'destructiveChanges'
const PACKAGE_FILE_NAME = 'package'
const XML_FILE_EXTENSION = 'xml'

type WriteOp = {
  filename: string
  folder: string
  manifest: Manifest
}

const manifestOps = (changes: ChangeSet): readonly WriteOp[] => [
  {
    filename: `${DESTRUCTIVE_CHANGES_FILE_NAME}.${XML_FILE_EXTENSION}`,
    folder: DESTRUCTIVE_CHANGES_FILE_NAME,
    // ChangeSet.forDestructiveManifest() already cancels delete entries that
    // have been re-added or re-modified in the same diff — no local cleanup
    // needed here.
    manifest: changes.forDestructiveManifest(),
  },
  {
    filename: `${PACKAGE_FILE_NAME}.${XML_FILE_EXTENSION}`,
    folder: PACKAGE_FILE_NAME,
    manifest: changes.forPackageManifest(),
  },
  {
    filename: `${PACKAGE_FILE_NAME}.${XML_FILE_EXTENSION}`,
    folder: DESTRUCTIVE_CHANGES_FILE_NAME,
    manifest: new Map(),
  },
]

const rejectionOf = (result: PromiseSettledResult<void>): readonly unknown[] =>
  result.status === 'rejected' ? [result.reason] : []

export default class PackageGenerator extends BaseProcessor {
  @log
  public override async process(changes: ChangeSet): Promise<ProcessorOutcome> {
    const builder = new PackageBuilder(this.config)
    const settled = await Promise.allSettled(
      manifestOps(changes).map(op => this._writeManifest(builder, op))
    )
    return { warnings: settled.flatMap(rejectionOf) }
  }

  private async _writeManifest(
    builder: PackageBuilder,
    op: WriteOp
  ): Promise<void> {
    const dst = join(this.config.output, op.folder, op.filename)
    await asOutputWrite(dst, () =>
      fsPromises.mkdir(dirname(dst), { recursive: true })
    )
    await writeStreamed(dst, out =>
      builder.buildPackageStream(op.manifest, out)
    )
  }
}
