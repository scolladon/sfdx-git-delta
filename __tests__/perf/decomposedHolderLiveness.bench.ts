import { describe } from 'vitest'
import { TreeIndex } from '../../lib/adapter/treeIndex.js'
import { createTreeReader } from '../../lib/adapter/treeReader.js'
import { TAB } from '../../lib/constant/cliConstants.js'
import { DELETION } from '../../lib/constant/gitConstants.js'
import { getDefinition } from '../../lib/metadata/metadataManager.js'
import DiffLineInterpreter from '../../lib/service/diffLineInterpreter.js'
import type { Config } from '../../lib/types/config.js'
import { benchContext } from './harness/benchContext.ts'
import {
  assertScalesLinearly,
  perfBench,
  type SampledRow,
} from './harness/perfBench.ts'
import { sourceDirs } from './harness/sourceDirs.ts'

// N deletions under one decomposed permission set holder that still holds N
// files: the run stays linear only if the holder check does not list the
// holder once per deletion.

const TO = 'to-sha'
const FROM = 'from-sha'
const HOLDER = 'force-app/main/default/permissionsets/Admin'
const ROWS_2K = 2_000
const ROWS_4K = 4_000

type RowCheck = (name: string, elapsedMs: readonly number[]) => void

const BASELINE_ONLY: RowCheck = () => undefined

const metadata = await getDefinition({})

const config: Config = {
  source: sourceDirs('force-app/main/default'),
  output: '/tmp/output',
  generateDelta: true,
  to: TO,
  from: FROM,
  mergeBase: false,
  ignore: '',
  ignoreDestructive: '',
  apiVersion: -1,
  repo: '.',
  ignoreWhitespace: false,
  include: '',
  includeDestructive: '',
}

const heldFile = (i: number): string =>
  `${HOLDER}/fieldPermissions/Account.F${i}__c.fieldPermission-meta.xml`

const deletedFile = (i: number): string =>
  `${HOLDER}/objectSettings/O${i}.objectSettings-meta.xml`

const holderWithDeletions = (rowCount: number) => {
  const toIndex = new TreeIndex()
  const fromIndex = new TreeIndex()
  for (let i = 0; i < rowCount; i++) {
    toIndex.add(heldFile(i))
    fromIndex.add(heldFile(i))
    fromIndex.add(deletedFile(i))
  }
  return {
    trees: createTreeReader(
      new Map([
        [TO, toIndex],
        [FROM, fromIndex],
      ])
    ),
    buildLines: () =>
      Array.from(
        { length: rowCount },
        (_, i) => `${DELETION}${TAB}${deletedFile(i)}`
      ),
  }
}

const runRow = (
  name: string,
  { trees, buildLines }: ReturnType<typeof holderWithDeletions>,
  check: RowCheck
): SampledRow => {
  const ctx = benchContext({ config, metadata, trees })
  const elapsedMs: number[] = []
  let lines: string[] = []
  describe(name, () => {
    perfBench(
      name,
      async () => {
        const start = performance.now()
        await new DiffLineInterpreter(ctx).process(lines)
        elapsedMs.push(performance.now() - start)
      },
      {
        afterRun: () => check(name, elapsedMs),
        beforeEach: () => {
          lines = buildLines()
        },
      }
    )
  })
  return { label: name, samplesMs: elapsedMs }
}

const linearFrom =
  (baseline: SampledRow, sizeRatio: number): RowCheck =>
  (name, elapsedMs) =>
    assertScalesLinearly(
      baseline,
      { label: name, samplesMs: elapsedMs },
      sizeRatio
    )

const deletions2k = runRow(
  'decomposed-holder-deletions-2k',
  holderWithDeletions(ROWS_2K),
  BASELINE_ONLY
)
runRow(
  'decomposed-holder-deletions-4k',
  holderWithDeletions(ROWS_4K),
  linearFrom(deletions2k, ROWS_4K / ROWS_2K)
)
