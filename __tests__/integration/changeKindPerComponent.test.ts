'use strict'
import { beforeAll, describe, expect, it } from 'vitest'

import { FIXTURE_HOOK_BUDGET_MS } from '../__utils__/gitFixtureRepo'
import {
  add,
  DEFAULT_ROOT,
  file,
  lwcFiles,
  MOVED_ROOT,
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

const PS_DIR = `${DEFAULT_ROOT}/permissionsets/PS1`
const PS_BODY =
  '<PermissionSet xmlns="http://soap.sforce.com/2006/04/metadata"/>\n'
const PS_CHILD =
  '<ObjectSettings xmlns="http://soap.sforce.com/2006/04/metadata"/>\n'

describe('Given a decomposed permission set that gains a file', () => {
  let refs: ScenarioRefs
  beforeAll(() => {
    refs = build(
      'permission-set-gains-file',
      [
        PROJECT,
        file(`${PS_DIR}/PS1.permissionset-meta.xml`, PS_BODY),
        file(
          `${PS_DIR}/objectSettings/Account.objectSettings-meta.xml`,
          PS_CHILD
        ),
      ],
      [add(`${PS_DIR}/classAccesses/MyClass.classAccess-meta.xml`, PS_CHILD)]
    )
  }, FIXTURE_HOOK_BUDGET_MS)

  it('When the changes manifest is read, Then the permission set is modify', async () => {
    // Act
    const { pkg, destructive, changes } = await outcomeOf({ refs })

    // Assert
    expect({ pkg, destructive, changes }).toEqual({
      pkg: ['PermissionSet:PS1'],
      destructive: [],
      changes: ['modify:PermissionSet:PS1'],
    })
  })
})

describe('Given a decomposed permission set created with its first files', () => {
  let refs: ScenarioRefs
  beforeAll(() => {
    refs = build(
      'permission-set-created',
      [PROJECT],
      [
        add(`${PS_DIR}/PS1.permissionset-meta.xml`, PS_BODY),
        add(
          `${PS_DIR}/objectSettings/Account.objectSettings-meta.xml`,
          PS_CHILD
        ),
      ]
    )
  }, FIXTURE_HOOK_BUDGET_MS)

  it('When the changes manifest is read, Then the permission set is add', async () => {
    // Act
    const { pkg, destructive, changes } = await outcomeOf({ refs })

    // Assert
    expect({ pkg, destructive, changes }).toEqual({
      pkg: ['PermissionSet:PS1'],
      destructive: [],
      changes: ['add:PermissionSet:PS1'],
    })
  })
})

const BOT_META = 'bots/B/B.bot-meta.xml'
const BOT_VERSION = 'bots/B/v1.botVersion-meta.xml'
const BOT_BODY = '<Bot xmlns="http://soap.sforce.com/2006/04/metadata"/>\n'
const versionBody = (label: string): string =>
  `<BotVersion xmlns="http://soap.sforce.com/2006/04/metadata"><fullName>${label}</fullName></BotVersion>\n`

describe('Given a bot moved to another directory with one version changed', () => {
  let refs: ScenarioRefs
  beforeAll(() => {
    refs = build(
      'bot-moved-version-changed',
      [
        PROJECT,
        file(`${DEFAULT_ROOT}/${BOT_META}`, BOT_BODY),
        file(`${DEFAULT_ROOT}/${BOT_VERSION}`, versionBody('one')),
      ],
      [
        move(`${DEFAULT_ROOT}/${BOT_META}`, `${MOVED_ROOT}/${BOT_META}`),
        remove(`${DEFAULT_ROOT}/${BOT_VERSION}`),
        add(`${MOVED_ROOT}/${BOT_VERSION}`, versionBody('two')),
      ]
    )
  }, FIXTURE_HOOK_BUDGET_MS)

  it('When the changes manifest is read, Then the bot and its version are modify', async () => {
    // Act
    const { pkg, destructive, changes } = await outcomeOf({ refs })

    // Assert
    expect({ pkg, destructive, changes }).toEqual({
      pkg: ['Bot:B', 'BotVersion:B.v1'],
      destructive: [],
      changes: ['modify:Bot:B', 'modify:BotVersion:B.v1'],
    })
  })
})
