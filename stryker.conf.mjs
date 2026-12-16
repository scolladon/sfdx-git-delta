const config = {
  // Stryker's sandbox TSConfigPreprocessor calls ts.parseConfigFileTextToJson,
  // removed in TypeScript 7, and crashes the run outright. Pointing at a
  // file that does not exist makes the preprocessor a no-op: it looks the
  // name up in the sandbox and skips when absent. Nothing here needs the
  // rewrite — the vitest runner resolves through vitest.config.ts, not tsc.
  tsconfigFile: 'tsconfig.stryker-absent.json',
  coverageAnalysis: 'perTest',
  // Log calls are not asserted, so no test can kill a mutant inside one. The
  // ignorer leaves out the calls, the `catch` bodies and the arrows that do
  // nothing but log.
  plugins: ['@stryker-mutator/*', './stryker.logger-ignorer.mjs'],
  ignorers: ['logger'],
  // Static mutants live in top-level / module-init code that runs once
  // per worker. With perTest coverage Stryker has to spin up a fresh
  // worker for every static mutant, which Stryker itself reports as
  // ~75% of the wall time on this codebase. Skipping them drops the
  // CI run from ~60min to ~15min while only narrowing scope to mutants
  // that can actually be killed by per-test execution.
  ignoreStatic: true,
  ignorePatterns: ['lib/', 'reports/', 'bin/', 'e2e/'],
  mutate: [
    'src/**/*.ts',
    '!src/metadata/v*.ts',
    // Data only, so it has no mutant to kill. Stryker would still reprint it
    // without its indentation, and internalRegistrySource.test.ts reads that
    // layout: the initial test run would fail.
    '!src/metadata/internalRegistry.ts',
    '!src/commands/**/*.ts',
    // Pure-constant modules: mutants on top-level `const FOO = '...'`
    // bindings cannot be killed under perTest+ignoreStatic, since the
    // module is loaded once per worker and the mutated value never
    // re-propagates between tests. Tests that consume these constants
    // assert their effect via downstream behavior; equivalent here.
    // (xmlHelper.ts is NOT excluded: its constants are static — and so
    // ignored — while its escapeXmlText function is behavioral and killed
    // by its own unit tests.)
    '!src/constant/cliConstants.ts',
    '!src/constant/libConstant.ts',
    '!src/utils/__mocks__/**/*.ts',
  ],
  // Documented survivors, keyed by symbol rather than by line (line numbers
  // rot, and nothing verifies them):
  //   - GitAdapter.buildTreeIndex, the BlockStatement mutant that empties its
  //     `catch` body. The body only logs the swallowed tree-walk failure at
  //     debug level before `return undefined`; the emptied body falls off to
  //     the same implicit `undefined`, so no test can tell them apart. Biome
  //     joins the closing `}` of the `try` with `catch`, so no
  //     `// Stryker disable next-line` comment can sit before the body.
  //   - PureMoveResolver.probe, the BlockStatement mutant that empties its
  //     `catch` body. The body only logs the swallowed probe failure at debug
  //     level before `return undefined`; the emptied body falls off to the
  //     same implicit `undefined`, so no test can tell them apart. Same Biome
  //     layout as above.
  //   - RenameResolver._resolve, the BlockStatement mutant that empties its
  //     `catch` body. The body only logs the swallowed pair failure at warn
  //     level before `return null`; the emptied body returns `undefined`,
  //     which `resolve` drops like `null`, so no test can tell them apart.
  //     Same Biome layout as above.
  //   - RepoGitDiff._vouchingHeldNames, the `if (vouching.size > 0)` guard
  //     around the "held addition(s) survive" Logger.debug call (its
  //     ConditionalExpression, EqualityOperator and BlockStatement variants).
  //     `Logger.debug` already gates on `coreLogger.shouldLog` before using
  //     its argument, so the guard's only job is to skip the eager
  //     `[...vouching].join(...)`: the interpolations of a tagged template
  //     run before the tag function is called. No mutant of it changes what
  //     getLines() yields.
  reporters: ['html', 'progress', 'json'],
  htmlReporter: {
    fileName: 'reports/mutation/index.html',
  },
  jsonReporter: {
    fileName: 'reports/mutation/mutation.json',
  },
  testRunner: 'vitest',
  vitest: {
    configFile: 'vitest.stryker.config.ts',
  },
  thresholds: {
    high: 95,
    low: 90,
    break: 90,
  },
}
export default config
