import { describe } from 'vitest'
import { TAB } from '../../lib/constant/cliConstants.js'
import { ADDITION } from '../../lib/constant/gitConstants.js'
import { getDefinition } from '../../lib/metadata/metadataManager.js'
import type { Config } from '../../lib/types/config.js'
import { IgnoreHelper } from '../../lib/utils/ignoreHelper.js'
import RepoGitDiff from '../../lib/utils/repoGitDiff.js'
import { ROUND_COUNTER_PAD } from './fixtures/generateFixtures.ts'
import { buildPath, SHAPES, type Shape } from './fixtures/registryShapes.ts'
import { perfBench } from './harness/perfBench.ts'
import { sourceDirs } from './harness/sourceDirs.ts'

// Pins the cost of deriving a cancellation key on a COLD registry — the
// worst case getLines() actually pays once per sgd() invocation. It
// deliberately does not reuse:
//  - phase.bench.ts: its cold benches already rebuild a fresh registry and
//    fresh lines per iteration, but over MetadataRepository lookups, not
//    the cancellation-key derivation this file measures — a different seam
//    entirely, not a blindness to route around here.
//  - gitAdapter.bench.ts: benches GitAdapter's own git IO (resolveCommit,
//    streamDiffLines, getBufferContent, buildTreeIndex) against a fixed
//    synthetic repository — a different seam entirely, not the
//    key-derivation logic this file measures over synthetic diff lines.
// Comparing this bench's number against the same file run over `main` (no
// such file exists there, so the comparison happens in a throwaway checkout)
// is what evidences the key-derivation budget.

// The seam under measurement: RepoGitDiff._extractComparisonName, exercised
// the way getLines() calls it — through a subclass, never by reaching past
// `protected`.
class CancellationKeyProbe extends RepoGitDiff {
  public key(line: string): string {
    return this._extractComparisonName(line)
  }
}

// A single registry build (paid once per round below) would otherwise swamp
// the per-line signal this bench exists to catch: the rule under test costs
// low single-digit microseconds per line, so a round of only one line per
// shape spends most of its time on registry construction, not on the code
// being measured. Repeating one shape this many times per round keeps the
// registry build to a small minority of the round (measured at around a
// tenth or less), so a regression in the key reads at close to its true
// multiple instead of being diluted — without abandoning a cold registry.
const LINES_PER_ROUND = 1500

// Encapsulates the round counter so freshness is an invariant of this one
// generator rather than a module-level mutable a later edit could read out
// of order. Each call renders one shape into a brand-new set of lines:
// reused line strings let a Map lookup's key benefit from work a prior call
// already paid for on that exact string, biasing the reading toward
// whichever side happens to memoize on the caller's own string — this is
// what most of a spurious +66% reading on a prior measurement traced back
// to. The round number rides a directory segment (`round<N>`) that no
// resolution rule reads: extension lookups never see it and the directory
// walk only matches *known* segment names, so it cannot change which shape
// a line resolves to.
const createFreshLinesForShape = (shape: Shape) => {
  let round = 0
  return (): string[] => {
    round += 1
    const lines: string[] = []
    for (let repeat = 0; repeat < LINES_PER_ROUND; repeat++) {
      const n = String(round * LINES_PER_ROUND + repeat).padStart(
        ROUND_COUNTER_PAD,
        '0'
      )
      const root = `force-app/round${n}/main/default`
      lines.push(`${ADDITION}${TAB}${buildPath(shape, root, n)}`)
    }
    return lines
  }
}

// Built once: RepoGitDiff's constructor only pools a lazily-opened
// GitAdapter singleton by repo path (see GitAdapter.getInstance) and never
// touches disk or the pathCache this bench measures, so a shared config
// costs nothing that the ≤3x budget is about.
const baseConfig: Config = {
  to: 'HEAD',
  from: 'HEAD~1',
  mergeBase: false,
  output: '',
  source: sourceDirs('.'),
  repo: process.cwd(),
  ignoreWhitespace: false,
  generateDelta: false,
}

// Never asked: the key is derived without the ignore rules.
const ignoreHelper = IgnoreHelper.of('', '')

describe('cancellation-key-cold-registry', () => {
  for (const shape of SHAPES) {
    const nextRoundLines = createFreshLinesForShape(shape)
    perfBench(`cancellation-key-derivation-cold-${shape}`, async () => {
      // Cold per round: a brand-new registry means pathCache starts empty,
      // so every lookup below pays the full miss cost a fresh sgd()
      // invocation pays on its very first line — the cost getLines() cannot
      // amortise away for a one-shot CLI run.
      const metadata = await getDefinition({})
      const probe = new CancellationKeyProbe(baseConfig, metadata, ignoreHelper)
      for (const line of nextRoundLines()) {
        probe.key(line)
      }
    })
  }
})
