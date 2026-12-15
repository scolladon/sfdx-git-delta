'use strict'
import { beforeAll, describe, it } from 'vitest'

import { FIXTURE_HOOK_BUDGET_MS } from '../__utils__/gitFixtureRepo'
import {
  add,
  classFiles,
  DEFAULT_ROOT,
  file,
  LWC_JS,
  lwcFiles,
  PROJECT_FILE,
  projectJson,
  type ScenarioRefs,
} from '../__utils__/pureMoveFixtureRepo'
import {
  expectOutcome,
  type Outcome,
  type PatternOptions,
  usePureMoveHarness,
} from '../__utils__/pureMoveHarness'

const PROJECT = file(PROJECT_FILE, projectJson(['force-app']))
const { build, outcomeOf, patternOverrides } = usePureMoveHarness(
  'include-under-ignore'
)

const FOO = classFiles(DEFAULT_ROOT, 'Foo')
const BAR = classFiles('force-app/other', 'Bar')
const BAR_ADDED = BAR.map(({ path, content }) => add(path, content))
const FOO_CLASS_PATH = `${DEFAULT_ROOT}/classes/Foo.cls`
const FOO_META_PATH = `${DEFAULT_ROOT}/classes/Foo.cls-meta.xml`
const IGNORED_DIR = ['force-app/main/']
const BAR_COPIED = BAR.map(({ path }) => path)

type IncludeCase = Readonly<{
  title: string
  then: string
  patterns: PatternOptions
  expected: Partial<Outcome>
}>

const includeCases: readonly IncludeCase[] = [
  {
    title:
      'a class the include file names under a directory the ignore file covers',
    then: 'it is listed and both its files are copied',
    patterns: {
      ignore: IGNORED_DIR,
      include: ['**/Foo.cls', '**/Foo.cls-meta.xml'],
    },
    expected: {
      pkg: ['ApexClass:Bar', 'ApexClass:Foo'],
      copied: [...BAR_COPIED, FOO_CLASS_PATH, FOO_META_PATH].sort(),
      changes: ['add:ApexClass:Bar', 'add:ApexClass:Foo'],
    },
  },
  {
    title:
      'only the class file the include file names under a directory the ignore file covers',
    then: 'only that file is copied',
    patterns: { ignore: IGNORED_DIR, include: ['**/Foo.cls'] },
    expected: {
      pkg: ['ApexClass:Bar', 'ApexClass:Foo'],
      copied: [...BAR_COPIED, FOO_CLASS_PATH].sort(),
      changes: ['add:ApexClass:Bar', 'add:ApexClass:Foo'],
    },
  },
  {
    title:
      'a class under a directory the ignore file covers that no include file names',
    then: 'it is neither listed nor copied',
    patterns: { ignore: IGNORED_DIR },
    expected: {
      pkg: ['ApexClass:Bar'],
      copied: BAR_COPIED,
      changes: ['add:ApexClass:Bar'],
    },
  },
  {
    title:
      'a class the include-destructive file names under a directory the ignore file covers',
    then: 'it is retired and nothing of it is copied',
    patterns: {
      ignore: IGNORED_DIR,
      includeDestructive: ['**/Foo.cls', '**/Foo.cls-meta.xml'],
    },
    expected: {
      pkg: ['ApexClass:Bar'],
      destructive: ['ApexClass:Foo'],
      copied: BAR_COPIED,
      changes: ['add:ApexClass:Bar', 'delete:ApexClass:Foo'],
    },
  },
]

describe.each(includeCases)('Given $title', ({ patterns, expected, then }) => {
  let refs: ScenarioRefs
  beforeAll(() => {
    refs = build(then, [PROJECT, ...FOO], BAR_ADDED)
  }, FIXTURE_HOOK_BUDGET_MS)

  it(`When sgd runs, Then ${then}`, async () => {
    // Act
    const result = await outcomeOf({
      refs,
      overrides: await patternOverrides(patterns),
    })

    // Assert
    expectOutcome(result, expected)
  })
})

const BUNDLE = lwcFiles(DEFAULT_ROOT, 'cmp')
const SECRET_PATH = `${DEFAULT_ROOT}/lwc/cmp/.env`
const BUNDLE_ADDED = [...BUNDLE, file(SECRET_PATH, LWC_JS)].map(
  ({ path, content }) => add(path, content)
)
const BUNDLE_COPIED = BUNDLE.map(({ path }) => path).sort()

describe('Given a bundle under a directory the include file names that holds a file the ignore file names', () => {
  let refs: ScenarioRefs
  beforeAll(() => {
    refs = build('include-names-directory', [PROJECT], BUNDLE_ADDED)
  }, FIXTURE_HOOK_BUDGET_MS)

  it('When sgd runs, Then the bundle is listed and copied without that file', async () => {
    // Act
    const result = await outcomeOf({
      refs,
      overrides: await patternOverrides({
        ignore: ['**/.env'],
        include: [`${DEFAULT_ROOT}/lwc/`],
      }),
    })

    // Assert
    expectOutcome(result, {
      pkg: ['LightningComponentBundle:cmp'],
      copied: BUNDLE_COPIED,
      changes: ['add:LightningComponentBundle:cmp'],
    })
  })
})
