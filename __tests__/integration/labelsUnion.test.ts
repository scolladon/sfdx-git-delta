'use strict'
import { beforeAll, describe, expect, it } from 'vitest'

import { FIXTURE_HOOK_BUDGET_MS } from '../__utils__/gitFixtureRepo'
import {
  A1,
  add,
  asPairs,
  B1,
  B2,
  CLASS_BODY,
  CLASS_BODY_CHANGED,
  CLASS_META,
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
  move,
  moveLabels,
  OTHER,
  otherFormatOf,
  PROJECT_FILE,
  projectJson,
  remove,
  type ScenarioRefs,
  workflowXml,
} from '../__utils__/pureMoveFixtureRepo'
import {
  type Case,
  expectOutcome,
  NOTHING,
  usePureMoveHarness,
} from '../__utils__/pureMoveHarness'

const PROJECT = file(PROJECT_FILE, projectJson(['force-app']))
const TWO_ENTRIES = file(PROJECT_FILE, projectJson(['force-app', 'billing']))
const BILLING_LABELS = 'billing/labels/CustomLabels.labels-meta.xml'
const BILLING_OTHER_LABELS = 'billing/labels/Other.labels-meta.xml'
const WORKFLOW_A = 'force-app/a/workflows/Account.workflow-meta.xml'
const BILLING_WORKFLOW = 'billing/workflows/Account.workflow-meta.xml'
const { build, outcomeOf, patternOverrides } =
  usePureMoveHarness('labels-union')

const L1_CHANGED: LabelEntry = ['L1', 'one changed']
const A2: LabelEntry = ['A2', 'a2']
const C1: LabelEntry = ['C1', 'c1']
const D1: LabelEntry = ['D1', 'd1']
const O1: LabelEntry = ['O1', 'o1']
const O2: LabelEntry = ['O2', 'o2']

const X1: LabelEntry = ['X', 'x']
const X1_CHANGED: LabelEntry = ['X', 'x changed']
const N1: LabelEntry = ['N', 'n']
const K1: LabelEntry = ['K', 'k']

const formatPairCases = (pair: LabelsFormatPair): readonly Case[] => {
  const { deletedIn, addedIn } = pair
  const other = otherFormatOf(pair)('u')
  const added = addedIn('y')
  const base = [PROJECT, file(deletedIn('c'), labelsXml([C1, X1]))]
  const change = [remove(deletedIn('c')), add(added, labelsXml([X1, N1]))]
  const oneLostOneAdded = {
    changes: ['add:CustomLabel:N', 'delete:CustomLabel:C1'],
    pkg: labelMembers(['N']),
    destructive: labelMembers(['C1']),
    copied: [added],
    elements: { [added]: asPairs([N1]) },
  }
  return [
    {
      title: `${pair.pair}: a deleted labels file and an added one sharing a label`,
      base,
      change,
      expected: oneLostOneAdded,
    },
    {
      title: `${pair.pair}: the same next to an unchanged file of the other format`,
      base: [...base, file(other, labelsXml([K1]))],
      change,
      expected: oneLostOneAdded,
    },
    {
      title: `${pair.pair}: every label moved, one of them into a file of the other format`,
      base: [...base, file(other, labelsXml([K1]))],
      change: [
        remove(deletedIn('c')),
        add(added, labelsXml([X1])),
        add(other, labelsXml([K1, C1])),
      ],
      expected: {},
    },
    {
      title: `${pair.pair}: a label edited while moving`,
      base,
      change: [remove(deletedIn('c')), add(added, labelsXml([C1, X1_CHANGED]))],
      expected: {
        changes: ['modify:CustomLabel:X'],
        pkg: labelMembers(['X']),
        copied: [added],
        elements: { [added]: asPairs([X1_CHANGED]) },
      },
    },
  ]
}

const formatChangedInPlace = LABELS_FORMAT_PAIRS.filter(
  ({ deletedIn, addedIn }) => deletedIn !== addedIn
).map(
  ({ pair, deletedIn, addedIn }): Case => ({
    title: `${pair}: a labels file whose format changes in place`,
    base: [PROJECT, file(deletedIn('c'), labelsXml([C1, X1]))],
    change: [remove(deletedIn('c')), add(addedIn('c'), labelsXml([C1, X1]))],
    expected: {},
  })
)

const labelsCases: readonly Case[] = [
  {
    title: 'a labels file moved with identical content',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [moveLabels('a', 'x')],
    expected: {},
  },
  {
    title: 'a labels file moved with one value changed',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [remove(labelsPath('a')), labelsAdd('x', [L1_CHANGED, L2])],
    expected: {
      changes: ['modify:CustomLabel:L1'],
      pkg: labelMembers(['L1']),
      copied: [labelsPath('x')],
      elements: { [labelsPath('x')]: asPairs([L1_CHANGED]) },
    },
  },
  {
    title: 'a labels file moved with one label removed',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [remove(labelsPath('a')), labelsAdd('x', [L1])],
    expected: {
      changes: ['delete:CustomLabel:L2'],
      destructive: labelMembers(['L2']),
    },
  },
  {
    title: 'a labels file moved into another package directory',
    base: [TWO_ENTRIES, labels('a', [L1, L2])],
    change: [move(labelsPath('a'), BILLING_LABELS)],
    expected: {},
  },
  {
    title:
      'a labels file moved into another package directory with one label changed and one removed',
    base: [TWO_ENTRIES, labels('a', [L1, L2])],
    change: [
      remove(labelsPath('a')),
      add(BILLING_LABELS, labelsXml([L1_CHANGED])),
    ],
    expected: {
      changes: ['delete:CustomLabel:L2', 'modify:CustomLabel:L1'],
      pkg: labelMembers(['L1']),
      destructive: labelMembers(['L2']),
      copied: [BILLING_LABELS],
      elements: { [BILLING_LABELS]: asPairs([L1_CHANGED]) },
    },
  },
  {
    title:
      'a labels file moved into a package directory declared only at the destination revision',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [
      move(labelsPath('a'), BILLING_LABELS),
      add(PROJECT_FILE, projectJson(['force-app', 'billing'])),
    ],
    expected: {},
  },
  {
    title:
      'a labels file moved into a package directory already holding an unrelated labels file',
    base: [
      TWO_ENTRIES,
      labels('a', [L1, L2]),
      file(BILLING_OTHER_LABELS, labelsXml([B1])),
    ],
    change: [move(labelsPath('a'), BILLING_LABELS)],
    expected: {},
  },
  {
    title:
      'a labels file moved into another package directory out of a directory only the destructive ignore file covers',
    base: [TWO_ENTRIES, labels('a', [L1, L2])],
    change: [move(labelsPath('a'), BILLING_LABELS)],
    ignoreDestructive: ['force-app/'],
    expected: {},
  },
  {
    title: 'a workflow moved into another package directory',
    base: [TWO_ENTRIES, file(WORKFLOW_A, workflowXml(['R1', 'R2']))],
    change: [move(WORKFLOW_A, BILLING_WORKFLOW)],
    expected: {},
  },
  {
    title:
      'a workflow moved into another package directory with one element removed and another changed',
    base: [TWO_ENTRIES, file(WORKFLOW_A, workflowXml(['R1', 'R2']))],
    change: [
      remove(WORKFLOW_A),
      add(BILLING_WORKFLOW, workflowXml(['R1'], ' changed')),
    ],
    expected: {
      changes: [
        'delete:WorkflowAlert:Account.R2',
        'modify:Workflow:Account',
        'modify:WorkflowAlert:Account.R1',
      ],
      pkg: ['Workflow:Account', 'WorkflowAlert:Account.R1'],
      destructive: ['WorkflowAlert:Account.R2'],
      copied: [BILLING_WORKFLOW],
      elements: { [BILLING_WORKFLOW]: ['R1=R1 changed'] },
    },
  },
  {
    title: 'two labels files moved, one of them losing a label',
    base: [PROJECT, labels('a', [A1, A2]), labels('b', [B1, B2], OTHER)],
    change: [
      moveLabels('a', 'x'),
      remove(labelsPath('b', OTHER)),
      labelsAdd('y', [B1], OTHER),
    ],
    expected: {
      changes: ['delete:CustomLabel:B2'],
      destructive: labelMembers(['B2']),
    },
  },
  {
    title:
      'a labels file deleted while another one with the same name is added',
    base: [PROJECT, labels('a', [A1, A2])],
    change: [remove(labelsPath('a')), labelsAdd('c', [C1])],
    expected: {
      changes: [
        'add:CustomLabel:C1',
        'delete:CustomLabel:A1',
        'delete:CustomLabel:A2',
      ],
      pkg: labelMembers(['C1']),
      destructive: labelMembers(['A1', 'A2']),
      copied: [labelsPath('c')],
      elements: { [labelsPath('c')]: asPairs([C1]) },
    },
  },
  {
    title: 'two labels files merged into one',
    base: [PROJECT, labels('a', [A1]), labels('b', [B1], OTHER)],
    change: [
      remove(labelsPath('a')),
      remove(labelsPath('b', OTHER)),
      labelsAdd('z', [A1, B1]),
    ],
    expected: {},
  },
  {
    title: 'one labels file split into two',
    base: [PROJECT, labels('z', [A1, B1])],
    change: [
      remove(labelsPath('z')),
      labelsAdd('a', [A1]),
      labelsAdd('b', [B1], OTHER),
    ],
    expected: {},
  },
  {
    title: 'a labels file deleted whose label moves into a modified sibling',
    base: [PROJECT, labels('a', [A1, A2]), labels('b', [B1], OTHER)],
    change: [
      remove(labelsPath('a')),
      labelsAdd('b', [B1, A1], OTHER),
      labelsAdd('c', [C1]),
    ],
    expected: {
      changes: ['add:CustomLabel:C1', 'delete:CustomLabel:A2'],
      pkg: labelMembers(['C1']),
      destructive: labelMembers(['A2']),
      copied: [labelsPath('c')],
      elements: { [labelsPath('c')]: asPairs([C1]) },
    },
  },
  {
    title: 'a deleted label that a modified file of another name now holds',
    base: [PROJECT, labels('o', [O1], OTHER), labels('a', [A1])],
    change: [
      labelsAdd('o', [O1, A1], OTHER),
      remove(labelsPath('a')),
      labelsAdd('c', [C1]),
    ],
    expected: {
      changes: ['add:CustomLabel:C1'],
      pkg: labelMembers(['C1']),
      copied: [labelsPath('c')],
      elements: { [labelsPath('c')]: asPairs([C1]) },
    },
  },
  {
    title: 'labels carried over by an added file under the ignore file',
    base: [PROJECT, labels('a', [A1, A2])],
    change: [
      remove(labelsPath('a')),
      labelsAdd('c', [A2]),
      labelsAdd('y', [A1], OTHER),
    ],
    ignore: ['force-app/y/'],
    expected: {},
  },
  {
    title:
      'a file under the destructive ignore file next to a moved labels file',
    base: [PROJECT, labels('a', [A1]), labels('d', [D1], OTHER)],
    change: [
      remove(labelsPath('a')),
      labelsAdd('c', [A1]),
      remove(labelsPath('d', OTHER)),
      labelsAdd('e', [D1], OTHER),
    ],
    ignoreDestructive: ['force-app/d/'],
    expected: {},
  },
  {
    title: 'a label that reappears as a decomposed label file',
    base: [PROJECT, labels('a', [A1, A2])],
    change: [
      remove(labelsPath('a')),
      labelsAdd('c', [A2]),
      add(
        'force-app/c/labels/A1.label-meta.xml',
        '<CustomLabel xmlns="http://soap.sforce.com/2006/04/metadata"><fullName>A1</fullName><language>en_US</language><protected>false</protected><shortDescription>A1</shortDescription><value>a1</value></CustomLabel>\n'
      ),
    ],
    expected: {
      changes: ['modify:CustomLabel:A1'],
      pkg: labelMembers(['A1']),
      copied: ['force-app/c/labels/A1.label-meta.xml'],
    },
  },
  {
    title: 'a labels file moved out of a directory the ignore file covers',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [moveLabels('a', 'x')],
    ignore: ['force-app/a/'],
    ignoreDestructive: ['unrelated/'],
    expected: {
      changes: ['add:CustomLabel:L1', 'add:CustomLabel:L2'],
      pkg: labelMembers(['L1', 'L2']),
      copied: [labelsPath('x')],
      elements: { [labelsPath('x')]: asPairs([L1, L2]) },
    },
  },
  {
    title:
      'a labels file moved out of a directory only the destructive ignore file covers',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [moveLabels('a', 'x')],
    ignoreDestructive: ['force-app/a/'],
    expected: {},
  },
  {
    title:
      'a labels file moved into a directory only the destructive ignore file covers',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [moveLabels('a', 'x')],
    ignoreDestructive: ['force-app/x/'],
    expected: {},
  },
  {
    title: 'a workflow moved with one element removed',
    base: [
      PROJECT,
      file(
        'force-app/a/workflows/Account.workflow-meta.xml',
        workflowXml(['R1', 'R2'])
      ),
    ],
    change: [
      remove('force-app/a/workflows/Account.workflow-meta.xml'),
      add(
        'force-app/x/workflows/Account.workflow-meta.xml',
        workflowXml(['R1'])
      ),
    ],
    expected: {
      changes: ['delete:WorkflowAlert:Account.R2'],
      destructive: ['WorkflowAlert:Account.R2'],
    },
  },
  {
    title: 'a workflow moved with one element removed and another changed',
    base: [
      PROJECT,
      file(
        'force-app/a/workflows/Account.workflow-meta.xml',
        workflowXml(['R1', 'R2'])
      ),
    ],
    change: [
      remove('force-app/a/workflows/Account.workflow-meta.xml'),
      add(
        'force-app/x/workflows/Account.workflow-meta.xml',
        workflowXml(['R1'], ' changed')
      ),
    ],
    expected: {
      changes: [
        'delete:WorkflowAlert:Account.R2',
        'modify:Workflow:Account',
        'modify:WorkflowAlert:Account.R1',
      ],
      pkg: ['Workflow:Account', 'WorkflowAlert:Account.R1'],
      destructive: ['WorkflowAlert:Account.R2'],
      copied: ['force-app/x/workflows/Account.workflow-meta.xml'],
      elements: {
        'force-app/x/workflows/Account.workflow-meta.xml': ['R1=R1 changed'],
      },
    },
  },
  {
    title: 'an unchanged labels file next to an unrelated change',
    base: [
      PROJECT,
      labels('o', [O1], OTHER),
      file('force-app/main/classes/Foo.cls', CLASS_BODY),
      file('force-app/main/classes/Foo.cls-meta.xml', CLASS_META),
    ],
    change: [add('force-app/main/classes/Foo.cls', CLASS_BODY_CHANGED)],
    expected: {
      changes: ['modify:ApexClass:Foo'],
      pkg: ['ApexClass:Foo'],
      copied: [
        'force-app/main/classes/Foo.cls',
        'force-app/main/classes/Foo.cls-meta.xml',
      ],
    },
  },
  {
    title:
      'a label moved unchanged to an added labels file while its old file gains another label',
    base: [PROJECT, labels('b', [L1])],
    change: [labelsAdd('a', [L1]), labelsAdd('b', [L2])],
    expected: {
      changes: ['add:CustomLabel:L2'],
      pkg: labelMembers(['L2']),
      copied: [labelsPath('b')],
      elements: { [labelsPath('b')]: asPairs([L2]) },
    },
  },
  {
    title:
      'a label moved with a change to an added labels file while its old file gains another label',
    base: [PROJECT, labels('b', [L1])],
    change: [labelsAdd('a', [L1_CHANGED]), labelsAdd('b', [L2])],
    expected: {
      changes: ['add:CustomLabel:L2', 'modify:CustomLabel:L1'],
      pkg: labelMembers(['L1', 'L2']),
      copied: [labelsPath('a'), labelsPath('b')],
      elements: {
        [labelsPath('a')]: asPairs([L1_CHANGED]),
        [labelsPath('b')]: asPairs([L2]),
      },
    },
  },
  {
    title:
      'a labels file deleted while its label moves unchanged to another labels file that loses one',
    base: [PROJECT, labels('a', [L1]), labels('b', [L2])],
    change: [remove(labelsPath('a')), labelsAdd('b', [L1])],
    expected: {
      changes: ['delete:CustomLabel:L2'],
      destructive: labelMembers(['L2']),
    },
  },
  {
    title: 'the only labels file of a package directory deleted',
    base: [PROJECT, labels('a', [L1, L2])],
    change: [remove(labelsPath('a'))],
    expected: {
      changes: ['delete:CustomLabel:L1', 'delete:CustomLabel:L2'],
      destructive: labelMembers(['L1', 'L2']),
    },
  },
  {
    title: 'one of two labels files deleted while the other is unchanged',
    base: [PROJECT, labels('a', [L1]), labels('b', [L2])],
    change: [remove(labelsPath('b'))],
    expected: {
      changes: ['delete:CustomLabel:L2'],
      destructive: labelMembers(['L2']),
    },
  },
  {
    title:
      'a labels file deleted while its label moves unchanged to a modified labels file',
    base: [PROJECT, labels('a', [L1]), labels('b', [L2])],
    change: [remove(labelsPath('a')), labelsAdd('b', [L1, L2])],
    expected: {},
  },
  {
    title: 'a labels file deleted next to an unrelated edit of another one',
    base: [
      PROJECT,
      labels('a', [L1]),
      labels('b', [L2], OTHER),
      labels('o', [O1], OTHER),
    ],
    change: [remove(labelsPath('b', OTHER)), labelsAdd('o', [O1, O2], OTHER)],
    expected: {
      changes: ['add:CustomLabel:O2', 'delete:CustomLabel:L2'],
      pkg: labelMembers(['O2']),
      destructive: labelMembers(['L2']),
      copied: [labelsPath('o', OTHER)],
      elements: { [labelsPath('o', OTHER)]: asPairs([O2]) },
    },
  },
  {
    title:
      'a labels file deleted alone under the destructive ignore file next to an unchanged labels file',
    base: [PROJECT, labels('a', [L1]), labels('b', [L2], OTHER)],
    change: [remove(labelsPath('b', OTHER))],
    ignoreDestructive: ['force-app/b/'],
    expected: {},
  },
  {
    title:
      'two labels files deleted alone, one under the destructive ignore file',
    base: [
      PROJECT,
      labels('a', [A1]),
      labels('b', [B1], OTHER),
      labels('c', [C1]),
    ],
    change: [remove(labelsPath('b', OTHER)), remove(labelsPath('c'))],
    ignoreDestructive: ['force-app/b/'],
    expected: {
      changes: ['delete:CustomLabel:C1'],
      destructive: labelMembers(['C1']),
    },
  },
]

describe.each([
  ...labelsCases,
  ...LABELS_FORMAT_PAIRS.flatMap(formatPairCases),
  ...formatChangedInPlace,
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

describe('Given a malformed labels file at the destination of a move', () => {
  let refs: ScenarioRefs
  beforeAll(() => {
    refs = build(
      'malformed shield',
      [PROJECT, labels('a', [L1, L2])],
      [
        remove(labelsPath('a')),
        add(labelsPath('x'), '<CustomLabels><labels>\n'),
      ]
    )
  }, FIXTURE_HOOK_BUDGET_MS)

  it('When sgd runs, Then it warns and gives the same manifests as without the union', async () => {
    // Act
    const result = await outcomeOf({ refs })

    // Assert
    expect({ ...result, warnings: [] }).toEqual(NOTHING)
    expect(result.warnings).toHaveLength(1)
    expect(result.warnings[0]).toContain(
      `could not process '${labelsPath('x')}'`
    )
  })
})
