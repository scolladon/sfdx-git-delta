'use strict'

import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import GitAdapter from '../../../src/adapter/GitAdapter'
import { IgnoreHelper } from '../../../src/utils/ignoreHelper'
import {
  CLASS_BODY,
  CLASS_BODY_CHANGED,
  CLASS_META,
  DEFAULT_ROOT,
  type FixtureFile,
  file,
  L1,
  L2,
  type LabelEntry,
  LWC_CSS,
  LWC_HTML,
  LWC_JS,
  LWC_JS_CHANGED,
  LWC_META,
  labels,
  labelsXml,
  MOVED_ROOT,
  PROJECT_FILE,
  projectJson,
  workflowXml,
} from '../../__utils__/pureMoveFixtureRepo'
import {
  type Outcome,
  type PatternOptions,
  usePureMoveHarness,
} from '../../__utils__/pureMoveHarness'

// The laws that compare the tool with itself. No expected
// manifest is written here: each state is a tree, every ordered pair of
// states of one kit is a (from, to) run, and the laws relate those runs.

const KIT_BUDGET_MS = 600_000

const NS = 'xmlns="http://soap.sforce.com/2006/04/metadata"'
const xml = (root: string, body = ''): string =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<${root} ${NS}>${body}</${root}>\n`
const at = (path: string, content: string): FixtureFile =>
  file(`${DEFAULT_ROOT}/${path}`, content)

const PROJECT = file(PROJECT_FILE, projectJson(['force-app']))
const BYSTANDER_MEMBER = 'ApexClass:Bystander'
const BYSTANDER: readonly FixtureFile[] = [
  at('classes/Bystander.cls', CLASS_BODY),
  at('classes/Bystander.cls-meta.xml', CLASS_META),
]

type State = Readonly<{ name: string; files: readonly FixtureFile[] }>
type Kit = Readonly<{
  name: string
  states: readonly State[]
  options?: PatternOptions
  project?: FixtureFile
}>

const state = (name: string, ...files: FixtureFile[]): State => ({
  name,
  files,
})
const ABSENT = state('absent')

const classAt = (root: string, body: string): FixtureFile[] => [
  file(`${root}/classes/Foo.cls`, body),
  file(`${root}/classes/Foo.cls-meta.xml`, CLASS_META),
]

const L1_CHANGED: LabelEntry = ['L1', 'uno']
const BILLING_LABELS = 'billing/labels/CustomLabels.labels-meta.xml'
const BILLING_WORKFLOW = 'billing/workflows/Account.workflow-meta.xml'

const OBJECT = at(
  'objects/Account/Account.object-meta.xml',
  xml('CustomObject', '<label>Account</label>')
)
const field = (type: string): FixtureFile =>
  at(
    'objects/Account/fields/S__c.field-meta.xml',
    xml('CustomField', `<fullName>S__c</fullName><type>${type}</type>`)
  )

const RESOURCE_META = at(
  'staticresources/Res.resource-meta.xml',
  xml('StaticResource', '<contentType>application/zip</contentType>')
)
const resourceFile = (name: string, content: string): FixtureFile =>
  at(`staticresources/Res/${name}`, content)

const reportFolder = (name: string): FixtureFile =>
  at(`reports/${name}.reportFolder-meta.xml`, xml('ReportFolder'))
const report = (folder: string, body = ''): FixtureFile =>
  at(`reports/${folder}/R.report-meta.xml`, xml('Report', body))

const TRANSLATION_DIR = 'objectTranslations/Account-fr'
const translation = (body = ''): FixtureFile =>
  at(
    `${TRANSLATION_DIR}/Account-fr.objectTranslation-meta.xml`,
    xml('CustomObjectTranslation', body)
  )
const fieldTranslation = (label: string): FixtureFile =>
  at(
    `${TRANSLATION_DIR}/Foo__c.fieldTranslation-meta.xml`,
    xml('CustomFieldTranslation', `<label>${label}</label><name>Foo__c</name>`)
  )

const BOT = at('bots/TestBot/TestBot.bot-meta.xml', xml('Bot'))
const botVersion = (name: string, body = ''): FixtureFile =>
  at(`bots/TestBot/${name}.botVersion-meta.xml`, xml('BotVersion', body))

const MODEL = at(
  'territory2Models/EU/EU.territory2Model-meta.xml',
  xml('Territory2Model', '<name>EU</name>')
)
const territory = (body: string): FixtureFile =>
  at(
    'territory2Models/EU/territories/France.territory2-meta.xml',
    xml('Territory2', body)
  )
const RULE = at(
  'territory2Models/EU/rules/Location.territory2Rule-meta.xml',
  xml('Territory2Rule', '<active>true</active>')
)

const DOCUMENT_FOLDER = at(
  'documents/folder.documentFolder-meta.xml',
  xml('DocumentFolder')
)
const documentMeta = (body = ''): FixtureFile =>
  at('documents/folder/doc.document-meta.xml', xml('Document', body))
const documentBody = (content: string): FixtureFile =>
  at('documents/folder/doc.txt', content)

const AURA_CMP = (body: string): FixtureFile =>
  at('aura/myComp/myComp.cmp', `<aura:component>${body}</aura:component>\n`)
const AURA_META = at(
  'aura/myComp/myComp.cmp-meta.xml',
  xml('AuraDefinitionBundle', '<apiVersion>60.0</apiVersion>')
)
const AURA_HELPER = at('aura/myComp/myCompHelper.js', '({})\n')

const flow = (body: string): FixtureFile =>
  at('flows/MyFlow.flow-meta.xml', xml('Flow', body))

const sharingRule = (name: string, access = 'Read'): string =>
  `<sharingCriteriaRules><fullName>${name}</fullName><accessLevel>${access}</accessLevel><label>${name}</label></sharingCriteriaRules>`
const sharingRules = (...rules: string[]): FixtureFile =>
  at(
    'sharingRules/Account.sharingRules-meta.xml',
    xml('SharingRules', rules.join(''))
  )

const workflow = (alerts: readonly string[], suffix = ''): FixtureFile =>
  at('workflows/Account.workflow-meta.xml', workflowXml(alerts, suffix))

const ESR_META = (body = ''): FixtureFile =>
  at(
    'externalServiceRegistrations/Svc.externalServiceRegistration-meta.xml',
    xml('ExternalServiceRegistration', body)
  )
const ESR_YAML = (content: string): FixtureFile =>
  at('externalServiceRegistrations/Svc.yaml', content)

const UI_BUNDLE_META = at(
  'uiBundles/myApp/myApp.uibundle-meta.xml',
  '<UIBundle/>\n'
)
const UI_BUNDLE_JSON = at(
  'uiBundles/myApp/ui-bundle.json',
  '{"outputDir":"dist"}\n'
)
const uiSource = (name: string, content: string): FixtureFile =>
  at(`uiBundles/myApp/src/${name}.ts`, content)

const FOO = ['**/Foo.cls', '**/Foo.cls-meta.xml']
const CLASS_STATES: readonly State[] = [
  ABSENT,
  state('v1', ...classAt(DEFAULT_ROOT, CLASS_BODY)),
  state('v2', ...classAt(DEFAULT_ROOT, CLASS_BODY_CHANGED)),
  state('moved-v1', ...classAt(MOVED_ROOT, CLASS_BODY)),
  state('moved-v2', ...classAt(MOVED_ROOT, CLASS_BODY_CHANGED)),
]

const LABELS_STATES: readonly State[] = [
  ABSENT,
  state('l1', labels('main/default', [L1])),
  state('l1-changed', labels('main/default', [L1_CHANGED])),
  state('l1-l2', labels('main/default', [L1, L2])),
  state('l2', labels('main/default', [L2])),
]

const KITS: readonly Kit[] = [
  {
    name: 'ui-bundle',
    states: [
      ABSENT,
      state(
        'v1',
        UI_BUNDLE_META,
        UI_BUNDLE_JSON,
        uiSource('app', 'export const a = 1\n')
      ),
      state(
        'app-changed',
        UI_BUNDLE_META,
        UI_BUNDLE_JSON,
        uiSource('app', 'export const a = 2\n')
      ),
      state(
        'extra-added',
        UI_BUNDLE_META,
        UI_BUNDLE_JSON,
        uiSource('app', 'export const a = 1\n'),
        uiSource('extra', 'export const b = 1\n')
      ),
    ],
  },
  {
    name: 'class',
    states: CLASS_STATES,
  },
  {
    name: 'class-include-destructive',
    states: CLASS_STATES,
    options: { includeDestructive: FOO },
  },
  {
    name: 'class-included',
    states: CLASS_STATES,
    options: { include: FOO },
  },
  {
    name: 'labels-included',
    states: LABELS_STATES,
    options: { include: ['**/*.labels-meta.xml'] },
  },
  {
    name: 'class-included-ignored-dir',
    states: CLASS_STATES,
    options: { include: FOO, ignore: ['force-app/main/'] },
  },
  {
    name: 'class-ignored-dir',
    states: CLASS_STATES,
    options: { ignore: ['force-app/main/'] },
  },
  {
    name: 'class-ignored-dir-unrelated-destructive',
    states: CLASS_STATES,
    options: { ignore: ['force-app/main/'], ignoreDestructive: ['unrelated/'] },
  },
  {
    name: 'class-destructive-ignored-dir',
    states: CLASS_STATES,
    options: { ignoreDestructive: ['force-app/main/'] },
  },
  {
    name: 'lwc',
    states: [
      ABSENT,
      state(
        'v1',
        at('lwc/cmp/cmp.js', LWC_JS),
        at('lwc/cmp/cmp.html', LWC_HTML),
        at('lwc/cmp/cmp.js-meta.xml', LWC_META)
      ),
      state(
        'js-changed',
        at('lwc/cmp/cmp.js', LWC_JS_CHANGED),
        at('lwc/cmp/cmp.html', LWC_HTML),
        at('lwc/cmp/cmp.js-meta.xml', LWC_META)
      ),
      state(
        'css-added',
        at('lwc/cmp/cmp.js', LWC_JS),
        at('lwc/cmp/cmp.html', LWC_HTML),
        at('lwc/cmp/cmp.js-meta.xml', LWC_META),
        at('lwc/cmp/cmp.css', LWC_CSS)
      ),
      state(
        'html-removed',
        at('lwc/cmp/cmp.js', LWC_JS),
        at('lwc/cmp/cmp.js-meta.xml', LWC_META)
      ),
    ],
  },
  {
    name: 'labels',
    states: LABELS_STATES,
  },
  {
    name: 'labels-two-dirs',
    states: [
      ABSENT,
      state('a-l1', labels('a', [L1])),
      state('b-l1', labels('b', [L1])),
      // No state holds one label in two files.
      state('a-l1+b-l2', labels('a', [L1]), labels('b', [L2])),
      state('a-l1-changed+b-l2', labels('a', [L1_CHANGED]), labels('b', [L2])),
    ],
  },
  {
    name: 'two-entries',
    project: file(PROJECT_FILE, projectJson(['force-app', 'billing'])),
    states: [
      ABSENT,
      state('a', labels('a', [L1, L2]), workflow(['R1', 'R2'])),
      state(
        'b',
        file(BILLING_LABELS, labelsXml([L1, L2])),
        file(BILLING_WORKFLOW, workflowXml(['R1', 'R2']))
      ),
      state(
        'b-changed',
        file(BILLING_LABELS, labelsXml([L1_CHANGED])),
        file(BILLING_WORKFLOW, workflowXml(['R1'], ' changed'))
      ),
    ],
  },
  {
    name: 'workflow',
    states: [
      ABSENT,
      state('a1', workflow(['A1'])),
      state('a1-changed', workflow(['A1'], ' changed')),
      state('a1-a2', workflow(['A1', 'A2'])),
      state('a2', workflow(['A2'])),
    ],
  },
  {
    name: 'sharing-rules',
    states: [
      ABSENT,
      state('r1', sharingRules(sharingRule('R1'))),
      state('r1-changed', sharingRules(sharingRule('R1', 'Edit'))),
      state('r1-r2', sharingRules(sharingRule('R1'), sharingRule('R2'))),
      state('r2', sharingRules(sharingRule('R2'))),
    ],
  },
  {
    name: 'object-field',
    states: [
      ABSENT,
      state('object', OBJECT),
      state('object+field', OBJECT, field('Text')),
      state('object+field-changed', OBJECT, field('Number')),
      state('field-only', field('Text')),
      state('object+master-detail', OBJECT, field('MasterDetail')),
    ],
  },
  {
    name: 'static-resource',
    states: [
      ABSENT,
      state('a', RESOURCE_META, resourceFile('a.txt', 'a\n')),
      state('a-changed', RESOURCE_META, resourceFile('a.txt', 'A\n')),
      state(
        'a+b',
        RESOURCE_META,
        resourceFile('a.txt', 'a\n'),
        resourceFile('b.txt', 'b\n')
      ),
      state('b', RESOURCE_META, resourceFile('b.txt', 'b\n')),
    ],
  },
  {
    name: 'report',
    states: [
      ABSENT,
      state('folder', reportFolder('MyFolder')),
      state('folder+report', reportFolder('MyFolder'), report('MyFolder')),
      state(
        'folder+report-changed',
        reportFolder('MyFolder'),
        report('MyFolder', '<name>R</name>')
      ),
      state(
        'report-in-other-folder',
        reportFolder('MyFolder'),
        reportFolder('Other'),
        report('Other')
      ),
    ],
  },
  {
    name: 'object-translation',
    states: [
      ABSENT,
      state('parent', translation()),
      state('parent+field', translation(), fieldTranslation('Foo')),
      state('parent+field-changed', translation(), fieldTranslation('Fou')),
      state(
        'parent-changed+field',
        translation('<caseValues><plural>false</plural></caseValues>'),
        fieldTranslation('Foo')
      ),
    ],
  },
  {
    name: 'bot',
    states: [
      ABSENT,
      state('bot', BOT),
      state('bot+v1', BOT, botVersion('v1')),
      state('bot+v1-changed', BOT, botVersion('v1', '<fullName>v1</fullName>')),
      state('bot+v1+v2', BOT, botVersion('v1'), botVersion('v2')),
    ],
  },
  {
    name: 'territory',
    states: [
      ABSENT,
      state('model', MODEL),
      state('model+territory', MODEL, territory('<name>France</name>')),
      state('model+territory-changed', MODEL, territory('<name>FR</name>')),
      state(
        'model+territory+rule',
        MODEL,
        territory('<name>France</name>'),
        RULE
      ),
    ],
  },
  {
    name: 'document',
    states: [
      ABSENT,
      state('folder', DOCUMENT_FOLDER),
      state('doc', DOCUMENT_FOLDER, documentMeta(), documentBody('one\n')),
      state(
        'doc-body-changed',
        DOCUMENT_FOLDER,
        documentMeta(),
        documentBody('two\n')
      ),
      state(
        'doc-meta-changed',
        DOCUMENT_FOLDER,
        documentMeta('<public>true</public>'),
        documentBody('one\n')
      ),
    ],
  },
  {
    name: 'aura',
    states: [
      ABSENT,
      state('v1', AURA_CMP(''), AURA_META),
      state('cmp-changed', AURA_CMP('<div/>'), AURA_META),
      state('helper-added', AURA_CMP(''), AURA_META, AURA_HELPER),
    ],
  },
  {
    name: 'flow',
    states: [
      ABSENT,
      state('v1', flow('<label>one</label>')),
      state('v2', flow('<label>two</label>')),
    ],
  },
  {
    name: 'external-service',
    states: [
      ABSENT,
      state('meta', ESR_META()),
      state('meta+yaml', ESR_META(), ESR_YAML('openapi: 3.0.0\n')),
      state('meta+yaml-changed', ESR_META(), ESR_YAML('openapi: 3.0.1\n')),
      state(
        'meta-changed+yaml',
        ESR_META('<label>Svc</label>'),
        ESR_YAML('openapi: 3.0.0\n')
      ),
    ],
  },
]

type Manifests = Pick<Outcome, 'pkg' | 'destructive'>

// Design rules a strict law does not know. Each entry was surfaced by a law
// failure and checked against DESIGN.md; its `rule` text states it. A failure
// that matches none of them is a finding.
type DesignRule = Readonly<{
  rule: string
  law: string
  kits: readonly string[]
  matches: RegExp
}>
const INCLUDE_DESTRUCTIVE =
  'an include-destructive member the diff does not add or modify is retired'
const IN_FILE_KITS = ['workflow', 'sharing-rules']
const CLASS_IGNORE_KITS = [
  'class-ignored-dir',
  'class-ignored-dir-unrelated-destructive',
]
const CONTAINER_RULE =
  'an in-file container is packaged with an added or changed element and never retired on its own'
const REPORT_FOLDER_MOVE =
  'a report moved to another folder with an edit is reported added, the org relocates its record'
const DESTRUCTIVE_IGNORED_DELETION =
  'a deletion the destructive ignore file drops is not retired'
const IGNORED_DELETION = 'a deletion the ignore file drops is not retired'
// The kept diff is what the ignore files leave of the diff.
const INCLUDED_ADDED =
  'an included member the kept diff does not modify is reported added'
const INCLUDED_ADDED_IGNORED_DELETION = `${INCLUDED_ADDED}, and the ignore file drops its deletion`
const MOVE_OUT_OF_IGNORED =
  'a component moved out of a directory the ignore file covers is modified, the tree held it'
const ABSENT_KEPT_DELETION =
  'a deletion the destructive ignore file keeps is not mirrored by an addition the global ignore file drops'

// A pair of states that hold the same version of Foo, in either directory.
const SAME_VERSION = '(?:moved-)?(v[12])>(?:moved-)?\\1'
const MEMBERS = '\\[[^\\]]*\\]'
const EMPTY_MEMBERS = '\\[\\]'
// Pairs whose kept diff modifies Foo: the member is reported modified there.
const FOO_MODIFIED_BY_KEPT_DIFF =
  '(?:v[12]>moved-v[12]|moved-(?<kept>v[12])>moved-(?!\\k<kept>)v[12])'
// Pairs that cross a state holding the old L1 with the one holding the changed L1.
const L1_CHANGED_BY_KEPT_DIFF =
  '(?:l1-changed>l1(?:-l2)?|l1(?:-l2)?>l1-changed)'
const FOO_MEMBER = '\\[ApexClass:Foo\\]'
const CONTAINER_MEMBER = '\\[(?:Workflow|SharingRules):Account\\]'
const INCLUDED_LABELS = '\\[CustomLabel:L[12](?:, CustomLabel:L2)?\\]'
const FOO_FILES_LEFT = new RegExp(
  '^\\S+>\\S+ leaves \\[force-app/main/default/classes/Foo\\.cls(?:, force-app/main/default/classes/Foo\\.cls-meta\\.xml)?\\] out of the copy$'
)
const BY_DESIGN: readonly DesignRule[] = [
  {
    rule: 'a container that only lost elements is not copied, the destructive manifest carries the removal',
    law: 'changed-files-copied',
    kits: ['labels', ...IN_FILE_KITS],
    matches:
      /^(l1-l2>l[12]|a1-a2>a[12]|r1-r2>r[12]) leaves \[force-app\/main\/default\/(labels\/CustomLabels\.labels|workflows\/Account\.workflow|sharingRules\/Account\.sharingRules)-meta\.xml\] out of the copy$/,
  },
  {
    rule: INCLUDE_DESTRUCTIVE,
    law: 'identity',
    kits: ['class-include-destructive'],
    matches: new RegExp(
      `^(\\S+)>\\1 lists ${FOO_MEMBER} in the destructive manifest$`
    ),
  },
  {
    rule: INCLUDE_DESTRUCTIVE,
    law: 'reversal-delete',
    kits: ['class-include-destructive'],
    matches: new RegExp(
      `^${SAME_VERSION} deletes ${FOO_MEMBER} that \\S+ does not package \\(pkg \\[\\]\\)$`
    ),
  },
  {
    rule: INCLUDE_DESTRUCTIVE,
    law: 'kind-matches-presence',
    kits: ['class-include-destructive'],
    matches: new RegExp(
      `^${SAME_VERSION} reports ${FOO_MEMBER} as deleted, (?:moved-)?\\1 still holds it$`
    ),
  },
  {
    rule: INCLUDE_DESTRUCTIVE,
    law: 'deletes-the-living',
    kits: ['class-include-destructive'],
    matches: new RegExp(
      `^${SAME_VERSION} deletes ${FOO_MEMBER} that (?:moved-)?\\1 still holds$`
    ),
  },
  {
    rule: INCLUDE_DESTRUCTIVE,
    law: 'reversal-kinds',
    kits: ['class-include-destructive'],
    matches: new RegExp(
      `^${SAME_VERSION} brings \\[\\] but \\S+ retires ${FOO_MEMBER}, unmatched ${FOO_MEMBER}$`
    ),
  },
  {
    rule: 'an included member is listed in the package whatever the diff',
    law: 'identity',
    kits: ['class-included', 'class-included-ignored-dir'],
    matches: new RegExp(`^(\\S+)>\\1 lists ${FOO_MEMBER} in the package$`),
  },
  {
    rule: 'an included member is listed in the package whatever the diff',
    law: 'identity',
    kits: ['labels-included'],
    matches: new RegExp(`^(\\S+)>\\1 lists ${INCLUDED_LABELS} in the package$`),
  },
  {
    rule: INCLUDED_ADDED,
    law: 'kind-matches-presence',
    kits: ['class-included'],
    matches: new RegExp(
      `^${SAME_VERSION} reports ${FOO_MEMBER} as added, (?:moved-)?\\1 already holds it$`
    ),
  },
  {
    rule: INCLUDED_ADDED,
    law: 'kind-matches-presence',
    kits: ['class-included-ignored-dir'],
    matches: new RegExp(
      `^(?!${FOO_MODIFIED_BY_KEPT_DIFF} )\\S+>\\S+ reports ${FOO_MEMBER} as added, \\S+ already holds it$`
    ),
  },
  {
    rule: INCLUDED_ADDED,
    law: 'kind-matches-presence',
    kits: ['labels-included'],
    matches: new RegExp(
      `^(?!${L1_CHANGED_BY_KEPT_DIFF} )\\S+>\\S+ reports ${INCLUDED_LABELS} as added, \\S+ already holds it$`
    ),
  },
  {
    rule: MOVE_OUT_OF_IGNORED,
    law: 'modified-held-on-both-sides',
    kits: CLASS_IGNORE_KITS,
    matches: new RegExp(
      `^v[12]>moved-v[12] reports ${FOO_MEMBER} as modified, v[12] does not hold it$`
    ),
  },
  {
    rule: 'a file under the ignore file is not copied',
    law: 'changed-files-copied',
    kits: CLASS_IGNORE_KITS,
    matches: FOO_FILES_LEFT,
  },
  {
    rule: 'a labels file whose labels all moved unchanged is not copied',
    law: 'changed-files-copied',
    kits: ['labels-two-dirs'],
    matches:
      /^b-l1>a-l1\+b-l2 leaves \[force-app\/a\/labels\/CustomLabels\.labels-meta\.xml\] out of the copy$/,
  },
  {
    rule: ABSENT_KEPT_DELETION,
    law: 'reversal-delete',
    kits: ['class-ignored-dir-unrelated-destructive'],
    matches: new RegExp(
      `^v([12])>absent deletes ${FOO_MEMBER} that absent>v\\1 does not package \\(pkg \\[\\]\\)$`
    ),
  },
  {
    rule: ABSENT_KEPT_DELETION,
    law: 'reversal-kinds',
    kits: ['class-ignored-dir-unrelated-destructive'],
    matches: new RegExp(
      `^absent>(v[12]) brings \\[\\] but \\1>absent retires ${FOO_MEMBER}, unmatched ${FOO_MEMBER}$`
    ),
  },
  {
    rule: CONTAINER_RULE,
    law: 'reversal-kinds',
    kits: [...IN_FILE_KITS, 'two-entries'],
    matches: new RegExp(
      `^absent>\\S+ brings ${MEMBERS} but \\S+>absent retires ${MEMBERS}, unmatched ${CONTAINER_MEMBER}$`
    ),
  },
  {
    rule: CONTAINER_RULE,
    law: 'reversal-kinds',
    kits: IN_FILE_KITS,
    matches: new RegExp(
      `^\\S+>\\S+ modifies ${EMPTY_MEMBERS} but \\S+ modifies ${MEMBERS}, unmatched ${CONTAINER_MEMBER}$|^\\S+>\\S+ modifies ${MEMBERS} but \\S+ modifies ${EMPTY_MEMBERS}, unmatched ${CONTAINER_MEMBER}$`
    ),
  },
  {
    rule: CONTAINER_RULE,
    law: 'inventory',
    kits: [...IN_FILE_KITS, 'two-entries'],
    matches: new RegExp(
      `^([^>]+)>absent does not retire ${CONTAINER_MEMBER} that only \\1 holds$`
    ),
  },
  {
    rule: 'a Bot is packaged beside an added or changed version and not listed beside a deleted one',
    law: 'reversal-kinds',
    kits: ['bot'],
    matches:
      /^(bot>bot\+v1(\+v2|-changed)?|bot\+v1>bot\+v1\+v2) modifies \[Bot:TestBot\] but \S+ modifies \[\], unmatched \[Bot:TestBot\]$/,
  },
  {
    rule: REPORT_FOLDER_MOVE,
    law: 'reversal-kinds',
    kits: ['report'],
    matches: new RegExp(
      `^(folder\\+report-changed>report-in-other-folder|report-in-other-folder>folder\\+report-changed) brings ${MEMBERS} but \\S+ retires ${MEMBERS}, unmatched \\[Report:(?:MyFolder|Other)/R\\]$`
    ),
  },
  {
    rule: REPORT_FOLDER_MOVE,
    law: 'inventory',
    kits: ['report'],
    matches:
      /^(folder\+report-changed>report-in-other-folder|report-in-other-folder>folder\+report-changed) does not retire \[Report:(MyFolder|Other)\/R\] that only (folder\+report-changed|report-in-other-folder) holds$/,
  },
  {
    rule: REPORT_FOLDER_MOVE,
    law: 'composition',
    kits: ['report'],
    matches:
      /^\S+>\S+ mentions \[Report:(MyFolder|Other)\/R\] that neither half via (report-in-other-folder|folder\+report-changed) mentions$/,
  },
  {
    rule: DESTRUCTIVE_IGNORED_DELETION,
    law: 'reversal-kinds',
    kits: ['class-destructive-ignored-dir'],
    matches: new RegExp(
      `^absent>(v[12]) brings ${FOO_MEMBER} but \\1>absent retires \\[\\], unmatched ${FOO_MEMBER}$`
    ),
  },
  {
    rule: DESTRUCTIVE_IGNORED_DELETION,
    law: 'inventory',
    kits: ['class-destructive-ignored-dir'],
    matches: new RegExp(
      `^v([12])>absent does not retire ${FOO_MEMBER} that only v\\1 holds$`
    ),
  },
  {
    rule: DESTRUCTIVE_IGNORED_DELETION,
    law: 'composition',
    kits: ['class-destructive-ignored-dir'],
    matches: new RegExp(
      `^moved-v([12])>absent mentions ${FOO_MEMBER} that neither half via v\\1 mentions$`
    ),
  },
  {
    rule: INCLUDED_ADDED,
    law: 'reversal-kinds',
    kits: ['class-included'],
    matches: new RegExp(
      `^${SAME_VERSION} brings ${FOO_MEMBER} but \\S+ retires \\[\\], unmatched ${FOO_MEMBER}$`
    ),
  },
  {
    rule: INCLUDED_ADDED_IGNORED_DELETION,
    law: 'reversal-kinds',
    kits: ['class-included-ignored-dir'],
    matches: new RegExp(
      `^(?!${FOO_MODIFIED_BY_KEPT_DIFF} )\\S+>\\S+ brings ${FOO_MEMBER} but \\S+ retires \\[\\], unmatched ${FOO_MEMBER}$`
    ),
  },
  {
    rule: INCLUDED_ADDED,
    law: 'reversal-kinds',
    kits: ['labels-included'],
    matches: new RegExp(
      `^(?!${L1_CHANGED_BY_KEPT_DIFF} )\\S+>\\S+ brings ${INCLUDED_LABELS} but \\S+ retires (?:\\[\\]|${INCLUDED_LABELS}), unmatched \\[CustomLabel:L[12]\\]$`
    ),
  },
  {
    rule: MOVE_OUT_OF_IGNORED,
    law: 'reversal-kinds',
    kits: [...CLASS_IGNORE_KITS, 'class-included-ignored-dir'],
    matches: new RegExp(
      `^moved-v[12]>v[12] modifies \\[\\] but v[12]>moved-v[12] modifies ${FOO_MEMBER}, unmatched ${FOO_MEMBER}$`
    ),
  },
  {
    rule: 'a component moved into a directory the ignore file covers is not retired, the tree still holds it',
    law: 'inventory',
    kits: CLASS_IGNORE_KITS,
    matches: new RegExp(
      `^moved-v([12])>v[12] does not retire ${FOO_MEMBER} that only moved-v\\1 holds$`
    ),
  },
  {
    rule: IGNORED_DELETION,
    law: 'inventory',
    kits: ['class-included-ignored-dir'],
    matches: new RegExp(
      `^v([12])>absent does not retire ${FOO_MEMBER} that only v\\1 holds$`
    ),
  },
  {
    rule: IGNORED_DELETION,
    law: 'composition',
    kits: ['class-ignored-dir'],
    matches: new RegExp(
      `^moved-v[12]>absent mentions ${FOO_MEMBER} that neither half via v[12] mentions$`
    ),
  },
]

// Which entries absorbed which details, per law and kit.
const claimsOf = new Map<string, DesignRule[]>()
const claimedIn = new Map<string, Set<DesignRule>>()
// The law and kit pairs the run evaluated: a filtered run leaves some out,
// and an entry is only judged on the pairs that ran.
const evaluated = new Set<string>()
const pairOf = (law: string, kit: string): string => `${law} | ${kit}`
const designRulesOf = (
  law: string,
  kit: string,
  detail: string
): DesignRule[] => {
  const claimed = BY_DESIGN.filter(
    entry =>
      entry.law === law &&
      entry.kits.includes(kit) &&
      entry.matches.test(detail)
  )
  if (claimed.length) {
    claimsOf.set(`${pairOf(law, kit)} | ${detail}`, claimed)
    const pair = pairOf(law, kit)
    claimedIn.set(pair, new Set([...(claimedIn.get(pair) ?? []), ...claimed]))
  }
  return claimed
}

afterAll(() => {
  const kitNames = new Set(KITS.map(kit => kit.name))
  const nameOf = ({ law, kits, rule }: DesignRule): string =>
    `${law} | ${kits.join(', ')} | ${rule}`
  const namesUnknownKit = BY_DESIGN.filter(entry =>
    entry.kits.some(kit => !kitNames.has(kit))
  ).map(nameOf)
  const absorbsNothing = BY_DESIGN.flatMap(entry =>
    entry.kits
      .filter(kit => {
        const pair = pairOf(entry.law, kit)
        return evaluated.has(pair) && !claimedIn.get(pair)?.has(entry)
      })
      .map(kit => `${kit} | ${nameOf(entry)}`)
  )
  const absorbedTwice = [...claimsOf]
    .filter(([, entries]) => entries.length > 1)
    .map(([detail]) => detail)
  expect({ namesUnknownKit, absorbsNothing, absorbedTwice }).toEqual({
    namesUnknownKit: [],
    absorbsNothing: [],
    absorbedTwice: [],
  })
})

const { build, outcomeOf, patternOverrides } = usePureMoveHarness('laws')

const minus = (left: readonly string[], right: readonly string[]): string[] =>
  left.filter(member => !right.includes(member))
const union = (left: readonly string[], right: readonly string[]): string[] => [
  ...new Set([...left, ...right]),
]
const duplicatesOf = (members: readonly string[]): string[] =>
  members.filter((member, index) => members.indexOf(member) !== index)
const show = (members: readonly string[]): string => `[${members.join(', ')}]`
const unmatched = (
  left: readonly string[],
  right: readonly string[]
): string[] => [...minus(left, right), ...minus(right, left)]
const sameSet = (left: readonly string[], right: readonly string[]): boolean =>
  show([...new Set(left)].sort()) === show([...new Set(right)].sort())

// The changes manifest as member sets. A rename is a member gone and a member
// born: `rename:Report:A/R>B/R` retires `Report:A/R` and brings `Report:B/R`.
type Kinds = Readonly<{
  born: readonly string[]
  modified: readonly string[]
  gone: readonly string[]
}>
const RENAME = 'rename'
const kindsOf = (changes: readonly string[]): Kinds => {
  const of = (kind: string): string[] =>
    changes
      .filter(entry => entry.startsWith(`${kind}:`))
      .map(entry => entry.slice(kind.length + 1))
  const renames = of(RENAME).map(entry => {
    const type = entry.slice(0, entry.indexOf(':'))
    const [from, to] = entry.slice(type.length + 1).split('>')
    return { from: `${type}:${from}`, to: `${type}:${to}` }
  })
  return {
    born: [...of('add'), ...renames.map(({ to }) => to)],
    modified: of('modify'),
    gone: [...of('delete'), ...renames.map(({ from }) => from)],
  }
}

const mentioned = ({ born, modified, gone }: Kinds): string[] =>
  union(union(born, modified), gone)

const releaseRunState = async (): Promise<void> => {
  await GitAdapter.closeAll()
  IgnoreHelper.resetIgnoreInstance()
  IgnoreHelper.resetIncludeInstance()
}

describe.each(KITS)('Given every state of the $name kit', kit => {
  const names = kit.states.map(({ name }) => name)
  const filesOf = new Map<string, readonly string[]>()
  const contentOf = new Map<string, ReadonlyMap<string, string>>()
  // A file is changed when to holds it with a content from does not hold at
  // that path. A file that only moved (its content left another path) is not.
  const changedFiles = (from: string, to: string): string[] => {
    const before = contentOf.get(from) ?? new Map<string, string>()
    const after = contentOf.get(to) ?? new Map<string, string>()
    const departed = [...before]
      .filter(([path]) => !after.has(path))
      .map(([, content]) => content)
    return [...after]
      .filter(([path, content]) => before.get(path) !== content)
      .filter(([, content]) => !departed.includes(content))
      .map(([path]) => path)
  }
  const withDelta = new Map<string, Outcome>()
  const withoutDelta = new Map<string, Manifests>()
  const broken: string[] = []
  const key = (from: string, to: string): string => `${from}>${to}`
  const pairs = names.flatMap(from => names.map(to => [from, to] as const))
  const distinctPairs = pairs.filter(([from, to]) => from !== to)

  const report = (law: string, found: readonly string[]): void => {
    evaluated.add(pairOf(law, kit.name))
    expect(
      found.filter(detail => !designRulesOf(law, kit.name, detail).length)
    ).toEqual([])
  }

  beforeAll(async () => {
    const commits = new Map<string, string>()
    for (const { name, files } of kit.states) {
      const tree = [kit.project ?? PROJECT, ...BYSTANDER, ...files]
      filesOf.set(
        name,
        tree.map(({ path }) => path)
      )
      contentOf.set(
        name,
        new Map(tree.map(({ path, content }) => [path, content]))
      )
      commits.set(name, build(`${kit.name}-${name}`, tree, []).from)
    }
    const overrides = await patternOverrides(kit.options ?? {})
    for (const [from, to] of pairs) {
      const refs = {
        from: commits.get(from) as string,
        to: commits.get(to) as string,
      }
      try {
        const outcome = await outcomeOf({ refs, overrides })
        withDelta.set(key(from, to), outcome)
        await releaseRunState()
        const { pkg, destructive } = await outcomeOf({
          refs,
          overrides: { ...overrides, generateDelta: false },
        })
        withoutDelta.set(key(from, to), { pkg, destructive })
      } catch (error) {
        broken.push(
          `${key(from, to)}: ${(error as Error).message.slice(0, 300)}`
        )
      } finally {
        await releaseRunState()
      }
    }
  }, KIT_BUDGET_MS)

  const run = (from: string, to: string): Outcome | undefined =>
    withDelta.get(key(from, to))

  it('When each pair runs, Then the run completes and the changes manifest does not alter the manifests', () => {
    report('changes-manifest', broken)
  })

  it('When a tree is compared with itself, Then both manifests are empty', () => {
    const found = names.flatMap(name => {
      const outcome = run(name, name)
      if (!outcome) return []
      return [
        ...(outcome.pkg.length
          ? [`${key(name, name)} lists ${show(outcome.pkg)} in the package`]
          : []),
        ...(outcome.destructive.length
          ? [
              `${key(name, name)} lists ${show(outcome.destructive)} in the destructive manifest`,
            ]
          : []),
      ]
    })
    report('identity', found)
  })

  it('When a pair runs in both directions, Then what one deletes the other packages', () => {
    const found = distinctPairs.flatMap(([from, to]) => {
      const forward = run(from, to)
      const backward = run(to, from)
      if (!forward || !backward) return []
      const unpackaged = minus(forward.destructive, backward.pkg)
      return unpackaged.length
        ? [
            `${key(from, to)} deletes ${show(unpackaged)} that ${key(to, from)} does not package (pkg ${show(backward.pkg)})`,
          ]
        : []
    })
    report('reversal-delete', found)
  })

  it('When a pair runs in both directions, Then what one brings the other retires and both modify the same members', () => {
    const found = distinctPairs.flatMap(([from, to]) => {
      const forward = run(from, to)
      const backward = run(to, from)
      if (!forward || !backward) return []
      const there = kindsOf(forward.changes)
      const back = kindsOf(backward.changes)
      return [
        ...(sameSet(there.born, back.gone)
          ? []
          : [
              `${key(from, to)} brings ${show(there.born)} but ${key(to, from)} retires ${show(back.gone)}, unmatched ${show(unmatched(there.born, back.gone))}`,
            ]),
        ...(from < to && !sameSet(there.modified, back.modified)
          ? [
              `${key(from, to)} modifies ${show(there.modified)} but ${key(to, from)} modifies ${show(back.modified)}, unmatched ${show(unmatched(there.modified, back.modified))}`,
            ]
          : []),
      ]
    })
    report('reversal-kinds', found)
  })

  it('When a pair is split at a third state, Then the two halves mention every member the whole mentions', () => {
    const found = distinctPairs.flatMap(([from, to]) =>
      names
        .filter(middle => middle !== from && middle !== to)
        .flatMap(middle => {
          const whole = run(from, to)
          const first = run(from, middle)
          const second = run(middle, to)
          if (!whole || !first || !second) return []
          const extra = minus(
            mentioned(kindsOf(whole.changes)),
            union(
              mentioned(kindsOf(first.changes)),
              mentioned(kindsOf(second.changes))
            )
          )
          return extra.length
            ? [
                `${key(from, to)} mentions ${show(extra)} that neither half via ${middle} mentions`,
              ]
            : []
        })
    )
    report('composition', found)
  })

  it('When a pair runs, Then each member has one change kind', () => {
    const found = pairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      if (!outcome) return []
      const { born, modified, gone } = kindsOf(outcome.changes)
      const several = duplicatesOf([...born, ...modified, ...gone])
      return several.length
        ? [
            `${key(from, to)} gives ${show(several)} several kinds: ${show(outcome.changes)}`,
          ]
        : []
    })
    report('one-kind', found)
  })

  it('When a pair runs, Then every member the manifests list has a change kind', () => {
    const found = pairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      if (!outcome) return []
      const { born, modified, gone } = kindsOf(outcome.changes)
      const listed = union(outcome.pkg, outcome.destructive)
      const unreported = minus(listed, [...born, ...modified, ...gone])
      return unreported.length
        ? [
            `${key(from, to)} lists ${show(unreported)} with no change kind: ${show(outcome.changes)}`,
          ]
        : []
    })
    report('every-member-has-a-kind', found)
  })

  it('When a pair runs, Then what it brings is new and what it retires is gone', () => {
    const found = pairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      const before = run(ABSENT.name, from)
      const after = run(ABSENT.name, to)
      if (!outcome || !before || !after) return []
      const { born, gone } = kindsOf(outcome.changes)
      const notNew = born.filter(member => before.pkg.includes(member))
      const notGone = gone.filter(member => after.pkg.includes(member))
      return [
        ...(notNew.length
          ? [
              `${key(from, to)} reports ${show(notNew)} as added, ${from} already holds it`,
            ]
          : []),
        ...(notGone.length
          ? [
              `${key(from, to)} reports ${show(notGone)} as deleted, ${to} still holds it`,
            ]
          : []),
      ]
    })
    report('kind-matches-presence', found)
  })

  it('When a pair runs, Then what it modifies is held on both sides', () => {
    const found = pairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      const before = run(ABSENT.name, from)
      const after = run(ABSENT.name, to)
      if (!outcome || !before || !after) return []
      const { modified } = kindsOf(outcome.changes)
      const notBefore = modified.filter(member => !before.pkg.includes(member))
      const notAfter = modified.filter(member => !after.pkg.includes(member))
      return [
        ...(notBefore.length
          ? [
              `${key(from, to)} reports ${show(notBefore)} as modified, ${from} does not hold it`,
            ]
          : []),
        ...(notAfter.length
          ? [
              `${key(from, to)} reports ${show(notAfter)} as modified, ${to} does not hold it`,
            ]
          : []),
      ]
    })
    report('modified-held-on-both-sides', found)
  })

  it('When a pair runs, Then it deletes nothing the tool would deploy from scratch at to', () => {
    const found = pairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      const inventory = run(ABSENT.name, to)
      if (!outcome || !inventory) return []
      const alive = outcome.destructive.filter(member =>
        inventory.pkg.includes(member)
      )
      return alive.length
        ? [`${key(from, to)} deletes ${show(alive)} that ${to} still holds`]
        : []
    })
    report('deletes-the-living', found)
  })

  it('When a pair runs, Then it packages what only to holds and retires what only from holds', () => {
    const found = pairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      const before = run(ABSENT.name, from)
      const after = run(ABSENT.name, to)
      if (!outcome || !before || !after) return []
      const unpackaged = minus(minus(after.pkg, before.pkg), outcome.pkg)
      const unretired = minus(
        minus(before.pkg, after.pkg),
        kindsOf(outcome.changes).gone
      )
      return [
        ...(unpackaged.length
          ? [
              `${key(from, to)} does not package ${show(unpackaged)} that only ${to} holds`,
            ]
          : []),
        ...(unretired.length
          ? [
              `${key(from, to)} does not retire ${show(unretired)} that only ${from} holds`,
            ]
          : []),
      ]
    })
    report('inventory', found)
  })

  it('When a pair runs, Then no member is listed twice or in both manifests', () => {
    const found = pairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      if (!outcome) return []
      const both = outcome.pkg.filter(member =>
        outcome.destructive.includes(member)
      )
      const twice = union(
        duplicatesOf(outcome.pkg),
        duplicatesOf(outcome.destructive)
      )
      return [
        ...(both.length
          ? [`${key(from, to)} lists ${show(both)} in both manifests`]
          : []),
        ...(twice.length
          ? [`${key(from, to)} lists ${show(twice)} twice`]
          : []),
      ]
    })
    report('disjoint', found)
  })

  it('When a pair runs without --generate-delta, Then the manifests are the same', () => {
    const found = pairs.flatMap(([from, to]) => {
      const on = run(from, to)
      const off = withoutDelta.get(key(from, to))
      if (!on || !off) return []
      const same =
        show(on.pkg) === show(off.pkg) &&
        show(on.destructive) === show(off.destructive)
      return same
        ? []
        : [
            `${key(from, to)} gives pkg ${show(on.pkg)} destructive ${show(on.destructive)} with the delta, pkg ${show(off.pkg)} destructive ${show(off.destructive)} without`,
          ]
    })
    report('generate-delta', found)
  })

  it('When a pair runs with --generate-delta, Then every copied file exists at to', () => {
    const found = pairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      if (!outcome) return []
      const strangers = minus(outcome.copied, filesOf.get(to) ?? [])
      return strangers.length
        ? [
            `${key(from, to)} copies ${show(strangers)} that ${to} does not hold`,
          ]
        : []
    })
    report('copied-exists', found)
  })

  it('When a pair runs with --generate-delta, Then every changed file is copied', () => {
    const found = distinctPairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      if (!outcome) return []
      const left = minus(changedFiles(from, to), outcome.copied)
      return left.length
        ? [`${key(from, to)} leaves ${show(left)} out of the copy`]
        : []
    })
    report('changed-files-copied', found)
  })

  it('When a pair runs, Then the untouched bystander is in neither manifest', () => {
    const found = pairs.flatMap(([from, to]) => {
      const outcome = run(from, to)
      if (!outcome) return []
      return union(outcome.pkg, outcome.destructive).includes(BYSTANDER_MEMBER)
        ? [`${key(from, to)} lists the bystander`]
        : []
    })
    report('bystander', found)
  })
})
