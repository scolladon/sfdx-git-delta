'use strict'
import { beforeAll, describe, expect, it } from 'vitest'

import { FIXTURE_HOOK_BUDGET_MS } from '../__utils__/gitFixtureRepo'
import {
  DEFAULT_ROOT,
  file,
  lwcFiles,
  move,
  PROJECT_FILE,
  projectJson,
  remove,
  type ScenarioRefs,
} from '../__utils__/pureMoveFixtureRepo'
import { usePureMoveHarness } from '../__utils__/pureMoveHarness'

const PROJECT = file(PROJECT_FILE, projectJson(['force-app']))
const { build, outcomeOf } = usePureMoveHarness('change-kind')

const LWC = `${DEFAULT_ROOT}/lwc`
const BUNDLES = [
  PROJECT,
  ...lwcFiles(DEFAULT_ROOT, 'a'),
  ...lwcFiles(DEFAULT_ROOT, 'b'),
]

describe('Given a bundle moved whole into a bundle the from revision holds', () => {
  let refs: ScenarioRefs
  beforeAll(() => {
    refs = build('bundle-into-existing', BUNDLES, [
      move(`${LWC}/a/a.js`, `${LWC}/b/extra.js`),
      remove(`${LWC}/a/a.html`),
      remove(`${LWC}/a/a.js-meta.xml`),
    ])
  }, FIXTURE_HOOK_BUDGET_MS)

  it('When the changes manifest is read, Then every member carries one kind', async () => {
    // Act
    const { pkg, destructive, changes } = await outcomeOf({ refs })

    // Assert
    expect({ pkg, destructive, changes }).toEqual({
      pkg: ['LightningComponentBundle:b'],
      destructive: ['LightningComponentBundle:a'],
      changes: [
        'delete:LightningComponentBundle:a',
        'modify:LightningComponentBundle:b',
      ],
    })
  })
})

describe('Given one file of a surviving bundle renamed into a bundle the from revision holds', () => {
  let refs: ScenarioRefs
  beforeAll(() => {
    refs = build('file-into-existing', BUNDLES, [
      move(`${LWC}/a/a.html`, `${LWC}/b/extra.html`),
    ])
  }, FIXTURE_HOOK_BUDGET_MS)

  it('When the changes manifest is read, Then every member carries one kind', async () => {
    // Act
    const { pkg, destructive, changes } = await outcomeOf({ refs })

    // Assert
    expect({ pkg, destructive, changes }).toEqual({
      pkg: ['LightningComponentBundle:a', 'LightningComponentBundle:b'],
      destructive: [],
      changes: [
        'modify:LightningComponentBundle:a',
        'modify:LightningComponentBundle:b',
      ],
    })
  })
})
