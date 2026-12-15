'use strict'
import { beforeAll, describe, expect, it } from 'vitest'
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
  LABELS_FORMAT_PAIRS,
  type LabelEntry,
  type LabelsFormatPair,
  labelMembers,
  labels,
  labelsAdd,
  labelsPath,
  labelsXml,
  mdapiLabelsPath,
  moveLabels,
  OTHER,
  otherFormatOf,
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

const N1: LabelEntry = ['N', 'n']

const formatPairCases = (pair: LabelsFormatPair): readonly Case[] => {
  const { deletedIn, addedIn } = pair
  const added = addedIn('y')
  const base = [PROJECT, file(deletedIn('c'), labelsXml([C1, X1]))]
  const change = [remove(deletedIn('c')), add(added, labelsXml([X1, N1]))]
  return [
    {
      title: `${pair.pair}: a deleted file next to an edited one under the destructive ignore file`,
      base: [
        PROJECT,
        file(deletedIn('c'), labelsXml([C1])),
        file(addedIn('b'), labelsXml([X1])),
      ],
      change: [
        remove(deletedIn('c')),
        add(addedIn('b'), labelsXml([['X', 'x2']])),
      ],
      ignoreDestructive: ['force-app/b/'],
      expected: {
        changes: ['delete:CustomLabel:C1', 'modify:CustomLabel:X'],
        pkg: labelMembers(['X']),
        destructive: labelMembers(['C1']),
        copied: [addedIn('b')],
        elements: { [addedIn('b')]: asPairs([['X', 'x2']]) },
      },
    },
    {
      title: `${pair.pair}: a lost label an unchanged file of the other format holds under the ignore file`,
      base: [...base, file(otherFormatOf(pair)('z'), labelsXml([C1]))],
      change,
      ignore: ['force-app/z/'],
      expected: {
        changes: ['add:CustomLabel:N'],
        pkg: labelMembers(['N']),
        copied: [added],
        elements: { [added]: asPairs([N1]) },
      },
    },
    {
      title: `${pair.pair}: a lost label next to an added file under the ignore file`,
      base,
      change,
      ignore: ['force-app/y/'],
      expected: {
        changes: ['delete:CustomLabel:C1'],
        destructive: labelMembers(['C1']),
      },
    },
  ]
}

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
      'a label lost by a deleted file next to one lost by a modified file under the destructive ignore file',
    base: [PROJECT, labels('a', [A1, X1]), labels('b', [B1, B2], OTHER)],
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
      'a label moved out of a deleted file into a modified file under the destructive ignore file',
    base: [PROJECT, labels('a', [A1, X1]), labels('b', [B1], OTHER)],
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
      'a labels file deleted alone next to an unchanged copy of one of its labels under the ignore file',
    base: [PROJECT, labels('a', [L1, L2]), labels('y', [L1], OTHER)],
    change: [remove(labelsPath('a'))],
    ignore: ['force-app/y/'],
    expected: {
      changes: ['delete:CustomLabel:L2'],
      destructive: labelMembers(['L2']),
    },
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
      'a metadata API format labels file deleted next to an added one that holds its label under the ignore file',
    base: [PROJECT, file(mdapiLabelsPath('c'), labelsXml([X1]))],
    change: [
      remove(mdapiLabelsPath('c')),
      add(mdapiLabelsPath('y'), labelsXml([X1])),
    ],
    ignore: ['force-app/y/'],
    expected: {},
  },
  {
    title:
      'a metadata API format labels file deleted next to an added source format one that holds its label under the ignore file',
    base: [PROJECT, file(mdapiLabelsPath('c'), labelsXml([X1]))],
    change: [remove(mdapiLabelsPath('c')), labelsAdd('y', [X1])],
    ignore: ['force-app/y/'],
    expected: {},
  },
  {
    title:
      'a labels file deleted next to an added metadata API format one that holds its label under the ignore file',
    base: [PROJECT, labels('c', [X1])],
    change: [
      remove(labelsPath('c')),
      add(mdapiLabelsPath('y'), labelsXml([X1])),
    ],
    ignore: ['force-app/y/'],
    expected: {},
  },
]

describe.each([
  ...labelsCases,
  ...LABELS_FORMAT_PAIRS.flatMap(formatPairCases),
])('Given $title', ({ title, base, change, expected, ...ignores }) => {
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
})

describe.each(LABELS_FORMAT_PAIRS)(
  'Given a malformed labels file under the ignore file next to a $pair labels move',
  ({ pair, deletedIn, addedIn }) => {
    const malformed = addedIn('z')
    let refs: ScenarioRefs
    beforeAll(() => {
      refs = build(
        `malformed ignored ${pair}`,
        [
          PROJECT,
          file(deletedIn('c'), labelsXml([C1, X1])),
          file(malformed, '<CustomLabels><labels>\n'),
        ],
        [remove(deletedIn('c')), add(addedIn('y'), labelsXml([X1]))]
      )
    }, FIXTURE_HOOK_BUDGET_MS)

    it('When sgd runs, Then one warning names the malformed file', async () => {
      // Act
      const result = await outcomeOf({
        refs,
        overrides: await patternOverrides({ ignore: ['force-app/z/'] }),
      })

      // Assert
      expect(result.warnings).toHaveLength(1)
      expect(result.warnings[0]).toContain(`could not process '${malformed}'`)
    })
  }
)
