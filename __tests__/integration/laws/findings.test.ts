'use strict'
import { beforeAll, describe, it } from 'vitest'

import { FIXTURE_HOOK_BUDGET_MS } from '../../__utils__/gitFixtureRepo'
import {
  add,
  DEFAULT_ROOT,
  file,
  LWC_CSS,
  LWC_JS_CHANGED,
  lwcFiles,
  PROJECT_FILE,
  projectJson,
  remove,
  type ScenarioRefs,
} from '../../__utils__/pureMoveFixtureRepo'
import {
  type Case,
  expectOutcome,
  usePureMoveHarness,
} from '../../__utils__/pureMoveHarness'

// Each scenario pins the change kind of a bundle as a component: a bundle that
// gains, loses or changes a file while it exists on both sides is modified,
// once.

const PROJECT = file(PROJECT_FILE, projectJson(['force-app']))
const { build, outcomeOf } = usePureMoveHarness('findings')

const CMP = lwcFiles(DEFAULT_ROOT, 'cmp')
const CMP_PATHS = CMP.map(({ path }) => path)
const CMP_JS = `${DEFAULT_ROOT}/lwc/cmp/cmp.js`
const CMP_HTML = `${DEFAULT_ROOT}/lwc/cmp/cmp.html`
const CMP_CSS = `${DEFAULT_ROOT}/lwc/cmp/cmp.css`
const MODIFIED = {
  pkg: ['LightningComponentBundle:cmp'],
  changes: ['modify:LightningComponentBundle:cmp'],
}

const findings: readonly Case[] = [
  {
    title: 'a file added to an existing bundle while another one changes',
    base: [PROJECT, ...CMP],
    change: [add(CMP_JS, LWC_JS_CHANGED), add(CMP_CSS, LWC_CSS)],
    expected: { ...MODIFIED, copied: [...CMP_PATHS, CMP_CSS].sort() },
  },
  {
    title: 'a file added to an existing bundle',
    base: [PROJECT, ...CMP],
    change: [add(CMP_CSS, LWC_CSS)],
    expected: { ...MODIFIED, copied: [...CMP_PATHS, CMP_CSS].sort() },
  },
  {
    title: 'a file removed from a bundle that stays',
    base: [PROJECT, ...CMP],
    change: [remove(CMP_HTML)],
    expected: {
      ...MODIFIED,
      copied: CMP_PATHS.filter(path => path !== CMP_HTML).sort(),
    },
  },
]

describe.each(findings)('Given $title', ({ title, base, change, expected }) => {
  let refs: ScenarioRefs
  beforeAll(() => {
    refs = build(title.slice(0, 40), base, change)
  }, FIXTURE_HOOK_BUDGET_MS)

  it('When the delta runs, Then the bundle is reported as modified, once', async () => {
    // Act
    const result = await outcomeOf({ refs })

    // Assert
    expectOutcome(result, expected)
  })
})
