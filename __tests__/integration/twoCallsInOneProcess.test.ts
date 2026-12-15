'use strict'
import { rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import type { ConfigInput } from '../../src/types/config'
import { FIXTURE_HOOK_BUDGET_MS } from '../__utils__/gitFixtureRepo'
import { createTempDir } from '../__utils__/gitTestHarness'
import {
  add,
  CLASS_BODY_CHANGED,
  classFiles,
  DEFAULT_ROOT,
  file,
  PROJECT_FILE,
  projectJson,
  remove,
  type ScenarioRefs,
} from '../__utils__/pureMoveFixtureRepo'
import {
  type Outcome,
  type PatternOptions,
  usePureMoveHarness,
} from '../__utils__/pureMoveHarness'

const { build, outcomeOf, patternOverrides } = usePureMoveHarness('two-calls')

const CLASS_NAMES = ['Aaa', 'Bbb', 'Ccc', 'Ddd', 'Eee', 'Fff']
const classPath = (name: string): string =>
  `${DEFAULT_ROOT}/classes/${name}.cls`
const named = (name: string): readonly string[] => [`**/${name}.cls*`]
const classMembers = (names: readonly string[]): string[] =>
  names.map(name => `ApexClass:${name}`)

type Manifests = Pick<Outcome, 'pkg' | 'destructive'>

const manifestsOf = ({ pkg, destructive }: Outcome): Manifests => ({
  pkg,
  destructive,
})

type Row = Readonly<{
  option: keyof PatternOptions
  first: string
  second: string
  pkg: readonly string[]
  destructive: readonly string[]
}>

const ROWS: readonly Row[] = [
  {
    option: 'ignore',
    first: 'Aaa',
    second: 'Bbb',
    pkg: ['Aaa'],
    destructive: ['Eee', 'Fff'],
  },
  {
    option: 'ignoreDestructive',
    first: 'Eee',
    second: 'Fff',
    pkg: ['Aaa', 'Bbb'],
    destructive: ['Eee'],
  },
  {
    option: 'include',
    first: 'Ccc',
    second: 'Ddd',
    pkg: ['Aaa', 'Bbb', 'Ddd'],
    destructive: ['Eee', 'Fff'],
  },
  {
    option: 'includeDestructive',
    first: 'Ccc',
    second: 'Ddd',
    pkg: ['Aaa', 'Bbb'],
    destructive: ['Ddd', 'Eee', 'Fff'],
  },
]

describe('Given two calls in one process', () => {
  let refs: ScenarioRefs

  // Aaa and Bbb are modified, Ccc and Ddd stay as they are, Eee and Fff are
  // deleted.
  beforeAll(() => {
    refs = build(
      'two calls',
      [
        file(PROJECT_FILE, projectJson(['force-app'])),
        ...CLASS_NAMES.flatMap(name => classFiles(DEFAULT_ROOT, name)),
      ],
      [
        ...['Aaa', 'Bbb'].map(name => add(classPath(name), CLASS_BODY_CHANGED)),
        ...['Eee', 'Fff'].flatMap(name => [
          remove(classPath(name)),
          remove(`${classPath(name)}-meta.xml`),
        ]),
      ]
    )
  }, FIXTURE_HOOK_BUDGET_MS)

  it.each(ROWS)(
    'When each call sets its own $option file, Then the second call applies its own patterns',
    async ({ option, first, second, pkg, destructive }) => {
      // Arrange
      const firstOverrides = await patternOverrides({ [option]: named(first) })
      const overrides = await patternOverrides({ [option]: named(second) })
      await outcomeOf({ refs, overrides: firstOverrides })

      // Act
      const result = await outcomeOf({ refs, overrides })

      // Assert
      expect(manifestsOf(result)).toEqual({
        pkg: classMembers(pkg),
        destructive: classMembers(destructive),
      })
    }
  )

  it('When the ignore file is rewritten between the calls, Then the second call applies the new content', async () => {
    // Arrange
    const overrides = await patternOverrides({ ignore: named('Aaa') })
    await outcomeOf({ refs, overrides })
    await writeFile(overrides.ignore!, `${named('Bbb').join('\n')}\n`)

    // Act
    const result = await outcomeOf({ refs, overrides })

    // Assert
    expect(result.pkg).toEqual(classMembers(['Aaa']))
  })

  it('When each call ignores another class, Then the second call copies the files the first one hid', async () => {
    // Arrange
    const first = await patternOverrides({ ignore: named('Aaa') })
    const overrides = await patternOverrides({ ignore: named('Bbb') })
    await outcomeOf({ refs, overrides: first })

    // Act
    const result = await outcomeOf({ refs, overrides })

    // Assert
    expect(result.copied).toEqual([
      classPath('Aaa'),
      `${classPath('Aaa')}-meta.xml`,
    ])
  })
})

const widgetXml = (parts: readonly string[]): string =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<Widget xmlns="http://soap.sforce.com/2006/04/metadata">\n${parts
    .map(
      part =>
        `    <widgetParts>\n        <fullName>${part}</fullName>\n    </widgetParts>\n`
    )
    .join('')}</Widget>\n`

const WIDGET_REGISTRY = JSON.stringify([
  {
    directoryName: 'widgets',
    inFolder: false,
    metaFile: false,
    suffix: 'widget',
    xmlName: 'Widget',
    childXmlNames: ['WidgetPart'],
  },
  {
    directoryName: '',
    inFolder: false,
    metaFile: false,
    xmlName: 'WidgetPart',
    parentXmlName: 'Widget',
    xmlTag: 'widgetParts',
    key: 'fullName',
  },
])

describe('Given a type only an additional registry defines', () => {
  const widgetPath = `${DEFAULT_ROOT}/widgets/One.widget-meta.xml`
  let refs: ScenarioRefs
  let registryDir: string
  let overrides: Partial<ConfigInput>

  // P1 stays, P2 is deleted, P3 is added.
  beforeAll(async () => {
    refs = build(
      'additional registry',
      [
        file(PROJECT_FILE, projectJson(['force-app'])),
        file(widgetPath, widgetXml(['P1', 'P2'])),
      ],
      [add(widgetPath, widgetXml(['P1', 'P3']))]
    )
    registryDir = await createTempDir('sgd-two-calls-registry-')
    const path = join(registryDir, 'registry.json')
    await writeFile(path, WIDGET_REGISTRY)
    overrides = { additionalMetadataRegistryPath: path }
  }, FIXTURE_HOOK_BUDGET_MS)

  afterAll(async () => {
    await rm(registryDir, { recursive: true, force: true })
  })

  it('When the first call has no additional registry, Then the second one still compares its in-file elements', async () => {
    // Arrange
    await outcomeOf({ refs })

    // Act
    const result = await outcomeOf({ refs, overrides })

    // Assert
    expect(manifestsOf(result)).toEqual({
      pkg: ['Widget:One', 'WidgetPart:One.P3'],
      destructive: ['WidgetPart:One.P2'],
    })
  })

  it('When only the first call has the additional registry, Then the second one ignores the type', async () => {
    // Arrange
    await outcomeOf({ refs, overrides })

    // Act
    const result = await outcomeOf({ refs })

    // Assert
    expect(manifestsOf(result)).toEqual({ pkg: [], destructive: [] })
  })
})
