const config = {
  // Stryker's sandbox TSConfigPreprocessor calls ts.parseConfigFileTextToJson,
  // removed in TypeScript 7, and crashes the run outright. Pointing at a
  // file that does not exist makes the preprocessor a no-op: it looks the
  // name up in the sandbox and skips when absent. Nothing here needs the
  // rewrite — the vitest runner resolves through vitest.config.ts, not tsc.
  tsconfigFile: 'tsconfig.stryker-absent.json',
  coverageAnalysis: 'perTest',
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
  //   - IOExecutor._executeGitDirCopy, the BlockStatement mutant that empties
  //     its `catch` body. The body only logs the swallowed failure at debug
  //     level, and log calls are not asserted. Biome joins the closing `}` of
  //     the `try` with `catch`, so no `// Stryker disable next-line` comment
  //     can sit on its own line before the body.
  //   - readPathFromGit, the BlockStatement mutant that empties its `catch`
  //     body. The body only logs the swallowed read failure at debug level;
  //     the emptied body leaves the initial `''` returned, the same value, so
  //     no test can tell them apart. Same Biome layout as above.
  //   - GitAdapter.close, the BlockStatement mutant that empties its `catch`
  //     body. The body only logs the swallowed release failure at debug
  //     level, and log calls are not asserted. Same Biome layout as above.
  //   - GitAdapter.buildTreeIndex, the BlockStatement mutant that empties its
  //     `catch` body. The body only logs the swallowed tree-walk failure at
  //     debug level before `return undefined`; the emptied body falls off to
  //     the same implicit `undefined`, so no test can tell them apart. Same
  //     Biome layout as above.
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
  //     ConditionalExpression, EqualityOperator and BlockStatement variants,
  //     and the ArrayDeclaration/StringLiteral mutants on the message it
  //     builds), and the StringLiteral on _visibleNamesAtTo's fail-closed
  //     debug message. Log text is not asserted, and `Logger.debug` already
  //     gates on `coreLogger.shouldLog(LoggerLevel.DEBUG)` before using its
  //     argument, so the guard's only functional job is to skip the eager
  //     `[...vouching].join(...)` spread — a tagged template's interpolations
  //     run before the tag function (`lazy`) is even called, so that join
  //     would otherwise happen on every run whether or not the message ends
  //     up used. The EqualityOperator mutants (`>= 0` / `<= 0`) only change
  //     when that join runs, never what getLines() yields.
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
