'use strict'
import { join, parse } from 'node:path/posix'
import type { Writable } from 'node:stream'

import {
  FLOW_DEFINITIONS_KEY,
  FLOW_XML_NAME,
  META_REGEX,
  METAFILE_SUFFIX,
  TRANSLATION_EXTENSION,
  TRANSLATION_TYPE,
} from '../constant/metadataConstants.js'
import type {
  CopyOperation,
  HandlerResult,
  ManifestElement,
} from '../types/handlerResult.js'
import {
  ChangeKind,
  CopyOperationKind,
  emptyResult,
  ManifestTarget,
} from '../types/handlerResult.js'
import type ChangeSet from '../utils/changeSet.js'
import { eachLimit } from '../utils/concurrency/index.js'
import { getConcurrencyThreshold } from '../utils/concurrencyUtils.js'
import { grepContentMatching, readPathFromGit } from '../utils/fsHelper.js'
import { isSamePath, isSubDir, pathExists, readFile } from '../utils/fsUtils.js'
import { buildIgnoreHelper, IgnoreHelper } from '../utils/ignoreHelper.js'
import { log } from '../utils/LoggingDecorator.js'
import {
  parseFromSideSwallowing,
  type RootCapture,
} from '../utils/metadataDiff/xmlEventReader.js'
import { writeXmlDocument } from '../utils/metadataDiff/xmlWriter.js'
import type { XmlContent } from '../utils/xmlHelper.js'
import BaseProcessor, {
  emptyOutcome,
  type ProcessorOutcome,
} from './baseProcessor.js'

const TRANSLATIONS_ROOT_KEY = 'Translations'
const TRANSLATIONS_NAMESPACE = 'http://soap.sforce.com/2006/04/metadata'
const DEFAULT_XML_HEADER: XmlContent = {
  '?xml': { '@_version': '1.0', '@_encoding': 'UTF-8' },
}
const DEFAULT_ROOT_ATTRIBUTES: Record<string, string> = {
  '@_xmlns': TRANSLATIONS_NAMESPACE,
}

const EXTENSION = `.${TRANSLATION_EXTENSION}`

interface FlowDefinition {
  fullName?: string
  [key: string]: unknown
}

// Accumulator built by stream-parsing an existing output translation file.
// Preserves the document-order of direct-child subTypes so the writer can
// emit them in the original sequence. flowDefinitions is tracked separately
// because it gets merged with this.translations[path] before the write.
// `seenFullNames` is populated while parsing so the merge step is O(new
// flows) instead of rebuilding a Set per path.
type TranslationMerge = {
  rootCapture: RootCapture
  orderedChildren: Array<[string, unknown[]]>
  flowsIndex: number
  seenFullNames: Set<string | undefined>
}

const getTranslationName = (translationPath: string) =>
  // Stryker disable next-line StringLiteral -- equivalent: the paths come from the *.translation-meta.xml pathspec and the replacement text holds no dot or separator, so parse() drops it together with the .translation extension and the name is unchanged
  parse(translationPath.replace(META_REGEX, '')).name

const emptyTranslationMerge = (): TranslationMerge => ({
  rootCapture: {
    xmlHeader: DEFAULT_XML_HEADER,
    rootKey: TRANSLATIONS_ROOT_KEY,
    rootAttributes: DEFAULT_ROOT_ATTRIBUTES,
  },
  orderedChildren: [[FLOW_DEFINITIONS_KEY, []]],
  flowsIndex: 0,
  seenFullNames: new Set<string | undefined>(),
})

export default class FlowTranslationProcessor extends BaseProcessor {
  protected readonly translations: Map<string, FlowDefinition[]> = new Map()
  protected ignoreHelper: IgnoreHelper | undefined
  protected isOutputEqualsToRepo: boolean | undefined
  protected packagedFlows: Set<string> = new Set()

  override get isCollector(): boolean {
    return true
  }

  @log
  public override async process(
    _changes: ChangeSet
  ): Promise<ProcessorOutcome> {
    // No-op: FlowTranslationProcessor is handled via transformAndCollect()
    return emptyOutcome()
  }

  public override async transformAndCollect(
    changes: ChangeSet
  ): Promise<HandlerResult> {
    const packaged = changes.forPackageManifest().get(FLOW_XML_NAME)
    if (packaged === undefined) {
      return emptyResult()
    }

    await this._buildFlowDefinitionsMap(packaged)
    return await this._collectFlowTranslations()
  }

  async _buildFlowDefinitionsMap(packaged: Set<string>) {
    this.translations.clear()
    this.packagedFlows = packaged

    const pathspecs = this.config.source.map(
      s => `${s}/*${EXTENSION}${METAFILE_SUFFIX}`
    )
    const translationPaths = await grepContentMatching(
      FLOW_DEFINITIONS_KEY,
      pathspecs,
      this.config
    )

    // Eager-init ignoreHelper + isOutputEqualsToRepo BEFORE the parallel
    // loop: under eachLimit multiple workers would otherwise race the
    // `if (!this.ignoreHelper)` guard, each triggering a redundant
    // buildIgnoreHelper and then racing to assign the result.
    await this._initIgnoreHelper()

    // Translation files are independent; parse them in parallel under the
    // shared concurrency cap. this.translations.set is keyed by distinct
    // translationPath values so per-file writes do not overlap.
    await eachLimit(
      translationPaths,
      getConcurrencyThreshold(),
      async (translationPath: string) => {
        if (this._canParse(translationPath)) {
          await this._parseTranslationFile(translationPath)
        }
      }
    )
  }

  protected async _initIgnoreHelper(): Promise<void> {
    if (this.ignoreHelper) return
    this.ignoreHelper = await buildIgnoreHelper(this.config)
    this.isOutputEqualsToRepo = isSamePath(this.config.output, this.config.repo)
  }

  protected _canParse(translationPath: string): boolean {
    // _initIgnoreHelper is awaited by _buildFlowDefinitionsMap before any
    // worker runs, so the helper is guaranteed initialised here.
    return (
      !this.ignoreHelper!.globalIgnore.ignores(translationPath) &&
      (this.isOutputEqualsToRepo ||
        !isSubDir(this.config.output, translationPath))
    )
  }

  protected async _collectFlowTranslations(): Promise<HandlerResult> {
    const elements: ManifestElement[] = []
    const copies: CopyOperation[] = []

    for (const translationPath of this.translations.keys()) {
      elements.push({
        target: ManifestTarget.Package,
        type: TRANSLATION_TYPE,
        member: getTranslationName(translationPath),
        changeKind: ChangeKind.Modify,
      })
      if (this.config.generateDelta) {
        const actualFlowDefinitions = this.translations.get(translationPath)!
        // AugmentedContent runs after the in-file handler's writer for the
        // same locale file, so the merge below reads that pruned output.
        copies.push({
          kind: CopyOperationKind.AugmentedContent,
          path: translationPath,
          writer: async (out: Writable, written: string | undefined) => {
            const merge = await this._mergeTranslationWithOutput(
              translationPath,
              written
            )
            this._mergeActualFlows(merge, actualFlowDefinitions)
            await writeXmlDocument(
              out,
              merge.rootCapture,
              merge.orderedChildren
            )
          },
        })
      }
    }

    return { elements, copies, warnings: [] }
  }

  /**
   * Stream-parses the translation this run already wrote at the path (or,
   * when the output is the repository, the repository's own file), bucketing
   * each direct-child element into an ordered-children list keyed by
   * subType. The streaming builder drops each element from the in-progress
   * tree on close so peak memory is bounded by the current element rather
   * than the full translation document. Non-flowDefinitions children are
   * retained as-is; flowDefinitions are merged downstream with the
   * per-path actual flows we collected from the to-revision translation.
   */
  protected async _mergeTranslationWithOutput(
    translationPath: string,
    written: string | undefined
  ): Promise<TranslationMerge> {
    const xml = written ?? (await this._readTranslationInPlace(translationPath))
    const orderedChildren: Array<[string, unknown[]]> = []
    const indexByKey = new Map<string, number>()
    const seenFullNames = new Set<string | undefined>()
    const capture = await parseFromSideSwallowing(xml, (subType, element) => {
      let idx = indexByKey.get(subType)
      if (idx === undefined) {
        idx = orderedChildren.length
        indexByKey.set(subType, idx)
        orderedChildren.push([subType, []])
      }
      orderedChildren[idx]![1].push(element)
      if (subType === FLOW_DEFINITIONS_KEY) {
        // Stryker disable next-line OptionalChaining -- equivalent: the reader emits an object ({} for an empty element) or a string for a flowDefinitions child, never null or undefined, so the chain never short-circuits
        seenFullNames.add((element as FlowDefinition)?.fullName)
      }
    })
    if (capture === null) return emptyTranslationMerge()
    let flowsIndex = indexByKey.get(FLOW_DEFINITIONS_KEY)
    if (flowsIndex === undefined) {
      flowsIndex = orderedChildren.length
      orderedChildren.push([FLOW_DEFINITIONS_KEY, []])
    }
    return { rootCapture: capture, orderedChildren, flowsIndex, seenFullNames }
  }

  // When the delta is written into the repository itself, the locale file at
  // the output path is the user's own file, never a leftover of another run.
  protected async _readTranslationInPlace(
    translationPath: string
  ): Promise<string | undefined> {
    if (!this.isOutputEqualsToRepo) return undefined
    const outputPath = join(this.config.output, translationPath)
    if (!(await pathExists(outputPath))) return undefined
    return await readFile(outputPath)
  }

  /**
   * Appends actual flows from the to-revision translation into the merge's
   * flowDefinitions bucket, skipping any whose fullName is already present
   * in the output-side flows (output-wins-on-conflict — matches the
   * legacy `_scrapTranslationFile` semantics).
   *
   * In-place append into `merge.orderedChildren` is intentional: the merge
   * object is single-use, freshly built per translationPath by the caller,
   * and the writer closure captures the same reference.
   */
  protected _mergeActualFlows(
    merge: TranslationMerge,
    actualFlowDefinitions: FlowDefinition[]
  ): void {
    const bucket = merge.orderedChildren[
      merge.flowsIndex
    ]![1] as FlowDefinition[]
    for (const flowDef of actualFlowDefinitions) {
      // Stryker disable next-line OptionalChaining -- equivalent: flowDef is always an object; _addFlowPerTranslation only receives definitions whose fullName passed the checks of _parseTranslationFile
      if (merge.seenFullNames.has(flowDef?.fullName)) continue
      bucket.push(flowDef)
      // Stryker disable next-line OptionalChaining -- equivalent: flowDef is always an object; _addFlowPerTranslation only receives definitions whose fullName passed the checks of _parseTranslationFile
      merge.seenFullNames.add(flowDef?.fullName)
    }
  }

  // Uses the streaming xmlEventReader so non-flowDefinitions direct
  // children of the Translations root (customFieldTranslations, etc.)
  // are discarded as they are emitted, and flowDefinitions whose
  // fullName is not in packagedFlows never reach this.translations.
  // The callback-level early-filter makes _addFlowPerTranslation a
  // plain append. The underlying reader (xmlEventReader) parses one
  // element at a time via txml's parseNode primitive, so peak memory
  // stays bounded by the largest single subtree rather than the full
  // document.
  protected async _parseTranslationFile(translationPath: string) {
    const source = await readPathFromGit(
      { path: translationPath, oid: this.config.to },
      this.config
    )
    await parseFromSideSwallowing(source, (subType, element) => {
      if (subType !== FLOW_DEFINITIONS_KEY) return
      const flowDefinition = element as FlowDefinition
      // Stryker disable next-line ConditionalExpression -- equivalent: only the false flip is unobservable (the true flip is killed by every collection test); a flow definition with no fullName gives has(undefined) and one with an empty fullName element parses to {} giving has({}), both false because packagedFlows only holds manifest member names, so the next line skips it either way
      if (!flowDefinition.fullName) return
      if (!this.packagedFlows.has(flowDefinition.fullName)) return
      this._addFlowPerTranslation({ translationPath, flowDefinition })
    })
  }

  // Caller has already filtered by packagedFlows; this is pure append.
  protected _addFlowPerTranslation({
    translationPath,
    flowDefinition,
  }: {
    translationPath: string
    flowDefinition: FlowDefinition
  }) {
    let list = this.translations.get(translationPath)
    if (list === undefined) {
      list = []
      this.translations.set(translationPath, list)
    }
    list.push(flowDefinition)
  }
}
