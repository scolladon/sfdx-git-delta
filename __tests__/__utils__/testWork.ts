'use strict'
import ignore, { type Ignore } from 'ignore'

import { EMPTY_TREE_READER } from '../../src/adapter/treeReader'
import type { Config } from '../../src/types/config'
import {
  NO_RELOCATIONS,
  NO_UNIONS,
  type RunContext,
} from '../../src/types/runContext'
import type { Work } from '../../src/types/work'
import ChangeSet from '../../src/utils/changeSet'
import type { IgnoreHelper } from '../../src/utils/ignoreHelper'
import { createParentDiffMemo } from '../../src/utils/metadataDiff/parentDiffMemo'
import type { RunPatterns } from '../../src/utils/runPatterns'
import { sourceDirs } from './sourceDirs'
import { createMetadataRepositoryMock } from './testMetadataRepository'

export const getConfig = (): Config => ({
  source: sourceDirs('./'),
  output: 'output',
  generateDelta: true,
  to: '',
  from: '',
  mergeBase: false,
  ignore: '',
  ignoreDestructive: '',
  apiVersion: -1,
  repo: '',
  ignoreWhitespace: false,
  include: '',
  includeDestructive: '',
})

export const getWork = (): Work => ({
  changes: new ChangeSet(),
  config: getConfig(),
  warnings: [],
})

// Built from the type alone, so a suite that mocks the ignoreHelper module
// still gets a context. Without a stub it matches nothing.
export const stubHelper = (
  stub: Readonly<{
    keep?: (line: string) => boolean
    globalIgnore?: Pick<Ignore, 'ignores'>
  }> = {}
): IgnoreHelper =>
  ({
    globalIgnore: ignore(),
    keep: () => true,
    ...stub,
  }) as unknown as IgnoreHelper

export const getPatterns = (
  overrides: Partial<RunPatterns> = {}
): RunPatterns => ({
  ignore: stubHelper(),
  include: stubHelper(),
  includeText: '',
  ...overrides,
})

export const getContext = (
  overrides: Partial<RunContext> = {}
): RunContext => ({
  config: getConfig(),
  metadata: createMetadataRepositoryMock(),
  trees: EMPTY_TREE_READER,
  patterns: getPatterns(),
  unions: NO_UNIONS,
  relocated: NO_RELOCATIONS,
  parentDiffs: createParentDiffMemo(),
  ...overrides,
})
