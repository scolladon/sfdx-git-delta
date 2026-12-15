'use strict'
import { beforeAll, describe, it } from 'vitest'
import { FIXTURE_HOOK_BUDGET_MS } from '../__utils__/gitFixtureRepo'
import {
  A1,
  add,
  asPairs,
  B1,
  B2,
  file,
  L1,
  L2,
  type LabelEntry,
  labelMembers,
  labels,
  labelsAdd,
  labelsPath,
  move,
  moveLabels,
  OTHER,
  PROJECT_FILE,
  projectJson,
  remove,
  type ScenarioRefs,
} from '../__utils__/pureMoveFixtureRepo'
import {
  type Case,
  expectOutcome,
  usePureMoveHarness,
} from '../__utils__/pureMoveHarness'

const PROJECT = file(PROJECT_FILE, projectJson(['force-app']))
const { build, outcomeOf, patternOverrides } = usePureMoveHarness(
  'labels-union-ignore'
)

const C1: LabelEntry = ['C1', 'c1']
const B3: LabelEntry = ['B3', 'b3']
const X1: LabelEntry = ['X', 'x']
const O1: LabelEntry = ['O1', 'o1']
const O2: LabelEntry = ['O2', 'o2']

const BILLING = 'billing'

const APEX_META =
  '<?xml version="1.0" encoding="UTF-8"?>\n<ApexClass xmlns="http://soap.sforce.com/2006/04/metadata"><apiVersion>60.0</apiVersion><status>Active</status></ApexClass>\n'
const apexClass = (directory: string, body: string) => [
  file(
    `force-app/${directory}/classes/Foo.cls`,
    `public class Foo { ${body} }\n`
  ),
  file(`force-app/${directory}/classes/Foo.cls-meta.xml`, APEX_META),
]
const moveClass = (from: string, to: string) =>
  ['cls', 'cls-meta.xml'].map(extension =>
    move(
      `force-app/${from}/classes/Foo.${extension}`,
      `force-app/${to}/classes/Foo.${extension}`
    )
  )
const removeClass = (directory: string) =>
  ['cls', 'cls-meta.xml'].map(extension =>
    remove(`force-app/${directory}/classes/Foo.${extension}`)
  )

const labelsCases: readonly Case[] = [
  {
    title:
      'an unmoved labels file under the destructive ignore file losing a label',
    base: [PROJECT, labels('a', [A1]), labels('b', [B1, B2], OTHER)],
    change: [
      remove(labelsPath('a')),
      labelsAdd('c', [A1]),
      labelsAdd('b', [B1], OTHER),
    ],
    ignoreDestructive: ['force-app/b/'],
    expected: {},
  },
  {
    title:
      'a label in a modified file under the destructive ignore file and in a deleted file',
    base: [PROJECT, labels('a', [A1, X1]), labels('b', [B1, X1], OTHER)],
    change: [
      remove(labelsPath('a')),
      labelsAdd('c', [A1]),
      labelsAdd('b', [B1, B3], OTHER),
    ],
    ignoreDestructive: ['force-app/b/'],
    expected: {
      changes: ['add:CustomLabel:B3', 'delete:CustomLabel:X'],
      pkg: labelMembers(['B3']),
      destructive: labelMembers(['X']),
      copied: [labelsPath('b', OTHER)],
      elements: { [labelsPath('b', OTHER)]: asPairs([B3]) },
    },
  },
  {
    title:
      'a label kept by a modified file under the destructive ignore file and in a deleted file',
    base: [PROJECT, labels('a', [A1, X1]), labels('b', [B1, X1], OTHER)],
    change: [
      remove(labelsPath('a')),
      labelsAdd('c', [A1]),
      labelsAdd('b', [B1, X1, B3], OTHER),
    ],
    ignoreDestructive: ['force-app/b/'],
    expected: {
      changes: ['add:CustomLabel:B3'],
      pkg: labelMembers(['B3']),
      copied: [labelsPath('b', OTHER)],
      elements: { [labelsPath('b', OTHER)]: asPairs([B3]) },
    },
  },
  {
    title:
      'an unchanged labels file under the destructive ignore file next to a deleted and an added file',
    base: [PROJECT, labels('b', [B1], OTHER), labels('a', [A1])],
    change: [remove(labelsPath('a')), labelsAdd('c', [A1, B1])],
    ignoreDestructive: ['force-app/b/'],
    expected: {},
  },
  {
    title:
      'an unmoved labels file whose package directory changes next to a moved one',
    base: [PROJECT, labels(BILLING, [B1]), labels('a', [A1])],
    change: [
      add(PROJECT_FILE, projectJson(['force-app', `force-app/${BILLING}`])),
      moveLabels('a', 'x'),
    ],
    expected: {},
  },
  {
    title: 'a labels file moved out of a directory under both ignore files',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [moveLabels('a', 'x')],
    ignore: ['force-app/a/'],
    ignoreDestructive: ['force-app/a/'],
    expected: {
      changes: ['add:CustomLabel:L1', 'add:CustomLabel:L2'],
      pkg: labelMembers(['L1', 'L2']),
      copied: [labelsPath('x')],
      elements: { [labelsPath('x')]: asPairs([L1, L2]) },
    },
  },
  {
    title:
      'a labels file deleted alone whose label an added labels file under the ignore file holds',
    base: [PROJECT, labels('a', [L1])],
    change: [remove(labelsPath('a')), labelsAdd('y', [L1], OTHER)],
    ignore: ['force-app/y/'],
    expected: {},
  },
  {
    title:
      'a labels file deleted next to an unrelated labels edit whose label an added labels file under the ignore file holds',
    base: [PROJECT, labels('a', [L1]), labels('o', [O1], OTHER)],
    change: [
      remove(labelsPath('a')),
      labelsAdd('y', [L1], OTHER),
      labelsAdd('o', [O1, O2], OTHER),
    ],
    ignore: ['force-app/y/'],
    expected: {
      changes: ['add:CustomLabel:O2'],
      pkg: labelMembers(['O2']),
      copied: [labelsPath('o', OTHER)],
      elements: { [labelsPath('o', OTHER)]: asPairs([O2]) },
    },
  },
  {
    title:
      'a labels file deleted next to an added labels file of the same name under the ignore file',
    base: [PROJECT, labels('c', [C1])],
    change: [labelsAdd('y', [L1]), remove(labelsPath('c'))],
    ignore: ['force-app/y/'],
    expected: {
      changes: ['delete:CustomLabel:C1'],
      destructive: labelMembers(['C1']),
    },
  },
  {
    title:
      'a labels file moved unchanged under the ignore file next to a deleted labels file',
    base: [PROJECT, labels('a', [L1]), labels('c', [C1])],
    change: [moveLabels('a', 'y'), remove(labelsPath('c'))],
    ignore: ['force-app/y/'],
    expected: {
      changes: ['delete:CustomLabel:C1'],
      destructive: labelMembers(['C1']),
    },
  },
  {
    title: 'a labels file moved under the ignore file with a label removed',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [remove(labelsPath('a')), labelsAdd('y', [L1])],
    ignore: ['force-app/y/'],
    expected: {
      changes: ['delete:CustomLabel:L2'],
      destructive: labelMembers(['L2']),
    },
  },
  {
    title:
      'a labels file moved unchanged under the ignore file next to a labels file of another name',
    base: [PROJECT, labels('a', [L1, L2]), labels('b', [B1], OTHER)],
    change: [moveLabels('a', 'y')],
    ignore: ['force-app/y/'],
    expected: {},
  },
  {
    title: 'a lone labels file moved unchanged under the ignore file',
    base: [PROJECT, labels('a', [L1])],
    change: [moveLabels('a', 'y')],
    ignore: ['force-app/y/'],
    expected: {},
  },
  {
    title:
      'an apex class moved under the ignore file next to a deleted class of the same name',
    base: [PROJECT, ...apexClass('a', 'A'), ...apexClass('c', 'C')],
    change: [...moveClass('a', 'y'), ...removeClass('c')],
    ignore: ['force-app/y/'],
    expected: {},
  },
]

describe.each(labelsCases)(
  'Given $title',
  ({ title, base, change, expected, ...ignores }) => {
    let refs: ScenarioRefs
    beforeAll(() => {
      refs = build(title.slice(0, 40), base, change)
    }, FIXTURE_HOOK_BUDGET_MS)

    it('When sgd runs with and without the changes manifest, Then both manifests and the copied content match the expectation', async () => {
      // Act
      const result = await outcomeOf({
        refs,
        overrides: await patternOverrides(ignores),
      })

      // Assert
      expectOutcome(result, expected)
    })
  }
)
