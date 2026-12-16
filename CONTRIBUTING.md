# Contributing to SFDX-Git-Delta

We encourage the developer community to contribute to this repository. This guide has instructions to install, build, test and contribute to the framework.

- [Architecture](#architecture)
- [Requirements](#requirements)
- [Installation](#installation)
- [Testing](#testing)
- [Editor Configurations](#editor-configurations)
- [Git Workflow](#git-workflow)
- [Metadata Registry](#metadata-registry)
- [The e2e fixture's API version is frozen](#the-e2e-fixtures-api-version-is-frozen)
- [CLI parameters convention](#cli-parameters-convention)
- [Testing the plugin from a pull request](#testing-the-plugin-from-a-pull-request)

## Architecture

Before diving into the code, read [DESIGN.md](DESIGN.md) for a full architecture reference covering the pipeline stages, handler hierarchy, post-processor chain, error handling strategy, and extensibility points.

## Requirements

- [Node](https://nodejs.org/) >= 20
- [npm](https://www.npmjs.com/) >= 10

## Installation

### 1) Download the repository

```bash
git clone git@github.com:scolladon/sfdx-git-delta.git
```

### 2) Install Dependencies

This will install all the tools needed to contribute

```bash
npm install
```

### Dependency policy

This repository is kept aligned with its three sibling plugins (`sfdx-git-delta`,
`apex-mutation-testing`, `sf-git-merge-driver`, `dataset-loader`), so the rules below are
identical in all four.

- **Every dependency is pinned exactly** — runtime and dev alike. No `^`, no `~`, no ranges.
  A range in a runtime dependency becomes non-determinism for consumers, and a range in a dev
  dependency becomes drift between the four repositories.
- **`.npmrc` sets `save-exact=true`**, so `npm install <package>` records an exact version by
  default. This is the only mechanism enforcing the rule — keep the file. `save-exact` cannot
  be expressed in `package.json`: npm reads it from `.npmrc` or the `npm_config_save_exact`
  environment variable, and `publishConfig` applies at publish time only.
- **Pins track current latest.** Dependabot moves them; its `versioning-strategy: increase`
  raises a pinned requirement in place rather than widening it, so grouped updates stay exact.
- **npm 12 is required** (`engines.npm: ">=12"`), and **no shrinkwrap is shipped**. npm 12
  excludes `npm-shrinkwrap.json` from `npm pack` even when it is listed in `files`, silently
  and with exit 0, so the mechanism is inert rather than merely unused.
- **There is deliberately no lint for this.** `npm outdated` runs as a blocking check in CI
  and catches a pin that has fallen behind latest, but it cannot see a range that still
  resolves to latest. Adding a hand-edited range is caught in review, not by tooling.

What the pinning does and does not buy: it caps only the direct dependencies a consumer
resolves. The transitive majority still floats, and capping those would mean declaring the
whole chain directly.

### 3) Build application

```bash
npm run build
```

Rebuild every time you make a change in the source and need to test locally.

## Testing

The test suite is organized into five buckets, each backed by its own
directory and its own `npm` script. CI splits them across two build jobs:
a `quality` job runs the platform-independent gates once on ubuntu (lint,
build, unit with coverage), while a `platform` matrix job replays the
platform-sensitive buckets (integration, NUT, functional, then the E2E
suite) on every supported os (ubuntu, macos, windows) × Node (22, 24, 26)
pair. Locally, `npm test` aggregates all four non-perf buckets.

| Bucket          | Directory                                  | Vitest config                       | npm script             |
| --------------- | ------------------------------------------ | ----------------------------------- | ---------------------- |
| Unit            | `__tests__/unit/`                          | `vitest.config.ts`                  | `npm run test:unit`    |
| Integration     | `__tests__/integration/`                   | `vitest.integration.config.ts`      | `npm run test:integration` |
| NUT             | `__tests__/nut/` (`*.nut.ts`)              | `vitest.nut.config.ts`              | `npm run test:nut`     |
| Functional      | `__tests__/functional/byteEquality/`       | `vitest.functional.config.ts`       | `npm run test:functional` |
| Performance     | `__tests__/perf/`                          | `vitest.config.perf.ts`             | `npm run test:perf`    |

E2E tests live on dedicated git branches and are run separately — see the
**E2E Testing** section below.

### Unit Testing

Unit tests live in `__tests__/unit/` and are the only bucket whose vitest
config enforces 100% line / branch / function / statement coverage.

```bash
npm run test:unit
```

To run a particular file:

```bash
npm run test:unit -- <path_to_test>
```

Two rules keep the unit bucket and the mutation score honest:

- A test asserts what a caller can observe: a returned value, a warning
  in the result, a written or copied file, a thrown error. It never
  asserts a `Logger` call or its text.
- A test never loads the module under test again inside the test
  (`vi.resetModules()`, `vi.doMock()`, `await import(...)`). Put the mock
  in a hoisted `vi.mock()`, in a file of its own when the other tests of
  the suite must not see it. A re-import makes module-level code run
  during a test, and the mutation run then counts its mutants as covered
  and surviving.

### Integration Testing

Integration tests live in `__tests__/integration/`. They exercise broader
slices of the pipeline (e.g. SDR registry adapters, TypeHandlerFactory)
and run without coverage.

```bash
npm run test:integration
```

Integration tests must not depend on network reachability, and the bucket enforces
it rather than asking for it: `vitest.integration.config.ts` routes every
proxy-honouring HTTPS client through a proxy nothing listens on, and
`__tests__/integration/networkIsolation.test.ts` fails if that stops being true.
`npm run test:integration` is therefore the offline check, locally and in CI; the
config file is part of wireit's fingerprint, so a run skipped as fresh replays one
that was itself offline. A test that genuinely needs the network does not belong in
this bucket.

### NUT Testing

NUT tests (Salesforce CLI plugin testkit) live in `__tests__/nut/` as
`*.nut.ts` files. They drive the packaged CLI through the testkit
runner.

```bash
npm run test:nut
```

### Functional Testing

Functional tests live in `__tests__/functional/byteEquality/`. Each
fixture directory holds `from.xml` + `to.xml`, a hand-authored
`expected.json` sidecar, and — only when the pipeline emits a delta
file for that fixture — an `expected.xml` snapshot.

`expected.json` declares the fixture's expected `hasPackageContent`
flag and its `added` / `modified` / `deleted` manifests as
`{ type, member }` entries. It is required: a fixture without one
fails.

`expected.xml` must exist exactly when a writer fires for that
fixture. Both mismatch directions fail the test, so a stale snapshot
can never silently stop being compared, and a writer can never
silently start or stop firing unnoticed.

```bash
npm run test:functional
```

To regenerate fixtures after intentional output-format changes:

```bash
UPDATE_BYTE_EQUALITY_SNAPSHOTS=1 npm run test:functional
```

This regenerates `expected.xml` only. It never writes or repairs
`expected.json`, never bypasses the missing-sidecar failure, and never
deletes a stale snapshot — a human deletes that after reading the
failure message. A self-regenerating expectation cannot catch a wrong
`hasPackageContent`: the sidecar declares intent, the snapshot records
format, and only format is safe to regenerate.

### Performance Testing

Performance benchmarks live in `__tests__/perf/`. Each bench is a vitest
test that calls the `bench` fixture through
`__tests__/perf/harness/perfBench.ts`, which pins the sample budget
(`time: 1000`, `iterations: 64`, `warmupTime: 250`, `warmupIterations: 16`).
`perfBench(name, fn, hooks?)` takes its hooks as one named object —
`{ beforeEach?, afterRun? }` — never positionally. `beforeEach` runs before
every iteration, warmup included, outside the timed window, so it is the
place to build a sample's inputs (or a per-iteration cold registry) without
that setup counting toward the measured cost; `afterRun` runs once after
every sample is in, for a budget assertion over the whole run.
`__tests__/perf/perfReporter.ts` writes `perf-runtime.json`
(`{name, unit: 'ops/sec', value: round(1000 / latency.mean), range: '±rme%'}`)
and `perf-memory.json` (`{name, unit: 'ms', value: latency.mean to 4 dp,
range}` — despite the name it carries mean latency, kept because it is the
`dev/bench/memory` gh-pages series id). Both arrays hold the same entries in
the same order (file path byte order, then registration order).

Benches that carry a cost budget assert on the **mean over the run**, not on
each sample. A per-sample assertion is a max-over-N: raising the sample budget
raises the breach rate even though nothing got slower, and a single tail draw
then discards all 50 series for that commit.

The `name` is the `bench()` registration name and the join key for
`compareBaseline.mjs`, `preview.mjs` and the gh-pages history, so renaming a
bench orphans its history, and is reported under *Benchmarks missing from
this run*. A throwing bench body fails the run and nothing is written; a
`-t` filter writes partial files.

Benches import the tsc-compiled `lib/`, never `src/`, and run under Node's
native loader (`experimental.viteModuleRunner: false` in
`vitest.config.perf.ts`), so a number measures sgd rather than Vite's export
getters. `npm run test:perf` builds `lib/` and type-checks the perf tree
first; running `vitest bench --config vitest.config.perf.ts` directly
benches whatever `lib/` is on disk, stale or missing. Under the native
loader, imports between perf files use the real `.ts` extension, type-only
imports are marked `type`, and enums, namespaces and parameter properties
are unavailable. `__tests__/perf/tsconfig.json` (run by `npm run
lint:types`) enforces all of this except a `.js` extension on a `.ts`
sibling, which fails the run at module load instead.

```bash
npm run test:perf
```

`test:perf` deliberately declares **no** wireit `files` array, so it is never
fingerprinted and always executes. Wireit caches a script only when both `files`
and `output` are declared, and a benchmark must not be cached: its result depends
on the machine and the moment, not only on its inputs. With `files` present, CI
restored `perf-runtime.json`/`perf-memory.json` for *both* sides of a pull request
comparison and reported a full regression table having run nothing — the comment
still labelled "(same runner)" while comparing two machines. `build` remains cached,
because a build output genuinely is a function of its inputs. Do not add `files` back.

### Mutation Testing

Mutation testing runs via Stryker against the unit-test bucket. The
configured thresholds are `break: 90`, `low: 90`, `high: 95`. The CI job
is opt-in via the `mutation-testing` label and advisory
(`continue-on-error: true`) — a low score never blocks a PR, but a run
that executes no tests against a covered mutant, or holds a mutant
Stryker could not run (`RuntimeError`, `CompileError`), is reported as an
**error**, never as a score: a runner defect must not be mistaken for a
regression.

```bash
npm run test:mutation              # full run (~6 min)
npm run test:mutation:incremental  # only files changed vs origin/main
```

When a mutant survives:

- **If it is killable**, add a test assertion on behaviour.
- **If it sits in a log**, there is nothing to write: log calls and log
  text are not asserted, and the Stryker plugin
  `stryker.logger-ignorer.mjs` ignores every `Logger` call, and every
  `catch` body or arrow function that only logs. Code that only prepares
  or guards a log is not ignored: document it inline with
  `// Stryker disable next-line <Mutator,...> -- observability only: <why>`.
- **If the code it mutates is redundant** (a guard another line already
  enforces, a fallback no input reaches), remove the code, or change a
  type so the check is not needed. A directive is not the answer.
- **If it is equivalent**, document it inline with
  `// Stryker disable next-line <Mutator,...> -- equivalent: <why>`. The
  reason names the flip it covers and the guarantee that makes it
  unobservable. A directive names a mutator, not one replacement: when
  it also hides a flip that a test kills, the reason says so.
- **If it hangs**, keep the directive and say why:
  `-- unaffordable rather than equivalent: <why it hangs>`, for a mutant
  that never advances a loop and times out. Never call it equivalent.
- **Module-level code** (a constant, a regex built when the module
  loads) is skipped by `ignoreStatic: true` and needs no directive, as
  long as no test re-imports the module (see Unit Testing).
  Pure-constant modules (e.g. `src/constant/libConstant.ts`) are excluded
  from `mutate` in `stryker.conf.mjs` for the same reason.
- A `catch` body that logs and then returns is not ignored, and cannot
  carry an inline directive (Biome joins the closing brace of the `try`
  with `catch`). Such mutants are listed, by symbol, in the "Documented survivors" comment
  of `stryker.conf.mjs`.

### E2E Testing

SGD has E2E tests executed at the PR level.
Those tests are located in the branches `e2e/base` and `e2e/head`.
Base scenarios are implemented in the `e2e/base` branch.
Updates to the metadata are implemented in `e2e/head`.

The commit list of both branches is fixed.
Each commit has one purpose and builds one condition of the tests, so the list reads as the list of scenarios.
To change a fixture:

1. Edit the commit that owns it. Never add a commit on top, never drop one.
2. Rebase `e2e/head` onto the new `e2e/base`.
3. Check that authors, dates and subjects are the same as before.
4. Force-push both branches together, with `--atomic` and `--force-with-lease`.

To run the E2E tests locally, clone the repository in another folder and checkout the branch `e2e/head`.
If your own checkout also has local branches named `e2e/base` or `e2e/head` (for example a worktree of this same repository), those are decoys: the E2E commands only ever read the branches inside the cloned folder, so always run git commands there with `git -C e2e …` and compare against `git -C e2e ls-remote origin` before trusting what a ref points to.
The fixture's `<version>` is frozen (see [The e2e fixture's API version is frozen](#the-e2e-fixtures-api-version-is-frozen)); a red local `validate` is far more often a stale local `e2e/*` ref than a real regression.
Then execute:

```bash
# remove expected content
npm run clean
# run the test — prefer the package script, which already carries every flag
npm run test:e2e:local
# check expected is back to normal
npm run validate
```

Run it through the package script rather than by hand. The scripts in
`e2e/package.json` carry flags the baseline depends on — in particular
`--source-dir test`, which keeps the committed `expected/` tree out of the diff
model rather than filtering it back out afterwards. Invoking the CLI directly
without that flag regenerates `expected/` from a diff that contains `expected/`
itself, and the copy it produces is what `npm run validate` then fails on. The
equivalent long form, if you do need to run it by hand:

```bash
sf sgd source delta --from "e2e/base" --to "e2e/head" --output-dir "expected" \
  --generate-delta --repo-dir . --source-dir test \
  --include-file .sgdinclude --include-destructive-file .sgdincludeDestructive \
  --ignore-file .sgdignore --ignore-destructive-file .sgdignoreDestructive \
  --ignore-whitespace --api-version 67.0
```

`e2e/.sgdignore` keeps its `/expected` line on purpose: `--source-dir test` is what scopes the diff away from the baseline, and the ignore line stays as live `--ignore-file` coverage against a real, populated directory, so do not delete it as redundant.

Note: you may want to execute the local plugin using `node` if you have not linked the folder used to develop locally with the plugin.

```bash
node path/to/sfdx-git-delta/bin/run.js sgd source delta --from "e2e/base" --to "e2e/head" \
  --output-dir "expected" --generate-delta --repo-dir . --source-dir test --api-version 67.0
```

## Editor Configurations

Configure your editor to use our lint and code style rules.

### Code formatting and linting

[Biome](https://biomejs.dev/) handles both formatting and linting.

```bash
npm run lint      # check for issues
npm run lint:fix  # auto-fix issues
```

`npm run lint` also type-checks the two directories the published build does not
compile. `tooling/` and `__tests__/` each carry their own `tsconfig.json` project,
run together by `lint:types`:

```bash
npx tsc -p tooling     # tooling scripts, plus the src modules they import
npx tsc -p __tests__   # the whole test tree
```

Biome has no `noPropertyAccessFromIndexSignature` equivalent, so linting these
directories is not the same as type-checking them — errors in either will fail
`npm run lint` and every task that depends on it.

### Commit linting

This repository uses [Commitlint](https://github.com/conventional-changelog/commitlint) to check our commit convention.
We follow the [angular](https://github.com/conventional-changelog/commitlint/tree/master/@commitlint/config-angular) commit convention.
Pre-commit git hooks using husky and pull request checks both validate the commit convention for each commit in a branch.

You can use an interactive command line to help you create supported commit messages:

```bash
npm run commit
```

### PR linting

When a PR is ready for merge we use the PR name to create the squash and merge commit message.
We use the commit convention to auto-generate the content and the type of each release.
It needs to follow our commit lint convention and it will be checked at the PR level.

## Git Workflow

The process of submitting a pull request is straightforward and
generally follows the same pattern each time:

1. [Fork the sfdx-git-delta repo](#fork-the-sfdx-git-delta-repo)
2. [Create a feature branch](#create-a-feature-branch)
3. [Make your changes](#make-your-changes)
4. [Rebase](#rebase)
5. [Check your submission](#check-your-submission)
6. [Create a pull request](#create-a-pull-request)
7. [Update the pull request](#update-the-pull-request)

### Fork the sfdx-git-delta repo

[Fork](https://help.github.com/en/articles/fork-a-repo) the [scolladon/sfdx-git-delta](https://github.com/scolladon/sfdx-git-delta) repo. Clone your fork in your local workspace and [configure](https://help.github.com/en/articles/configuring-a-remote-for-a-fork) your remote repository settings.

```bash
git clone git@github.com:<YOUR-USERNAME>/sfdx-git-delta.git
cd sfdx-git-delta
git remote add upstream git@github.com:scolladon/sfdx-git-delta.git
```

### Create a feature branch

```bash
git checkout main
git pull origin main
git checkout -b feature/<name-of-the-feature>
```

### Make your changes

Change the files, build, test, lint and commit your code using the following command:

```bash
git add <path/to/file/to/commit>
git commit ...
git push origin feature/<name-of-the-feature>
```

Commit your changes using a descriptive commit message.

The above commands will commit the files into your feature branch. You can keep
pushing new changes into the same branch until you are ready to create a pull
request.

### Rebase

Sometimes your feature branch will get stale on the main branch,
and it will need a rebase. Do not use the GitHub UI rebase to keep your commits signed. The following steps can help:

```bash
git checkout main
git pull upstream main
git checkout feature/<name-of-the-feature>
git rebase upstream/main
```

_note: If no conflicts arise, these commands will apply your changes on top of the main branch. Resolve any conflicts._

### Check your submission

#### Lint your changes

```bash
npm run lint
```

The above command may display lint issues not related to your changes.
The recommended way to avoid lint issues is to [configure your
editor](https://biomejs.dev/guides/integrate-in-vcs/) to warn you in real time as you edit the file.

The plugin lints all of the following:
- TypeScript files
- Folder structure
- Plugin parameters
- Plugin output
- Dependencies
- Dead code / configuration

Fixing all existing lint issues is a tedious task so please pitch in by fixing
the ones related to the files you make changes to!

#### Run tests

Test your change by running the unit tests and integration tests. See [testing instructions](#testing).

### Create a pull request

If you've never created a pull request before, follow [these
instructions](https://help.github.com/articles/creating-a-pull-request/). See [pull request samples](https://github.com/scolladon/sfdx-git-delta/pulls) for reference.

### Update the pull request

```bash
git fetch origin
git rebase origin/${base_branch}

# Then force push it
git push origin ${feature_branch} --force-with-lease
```

_note: If your pull request needs more changes, keep working on your feature branch as described above._

CI validates formatting, linting and unit tests once on ubuntu (`quality`
job), and runs the platform-sensitive test buckets on an os × node matrix
(`platform` job).

### Collaborate on the pull request

We use [Conventional Comments](https://conventionalcomments.org/) to ensure every comment expresses the intention and is easy to understand.
Pull Request comments are not enforced, it is more a way to help the reviewers and contributors to collaborate on the pull request.

## Metadata Registry

SGD uses a layered metadata registry system to know which Salesforce metadata types exist and how to handle them.

### Registry layers (by priority)

1. **Internal registry** (`src/metadata/internalRegistry.ts`) — highest priority. Contains types that need special handling (Profile children, Translations children, virtual aggregate types) and SDR gap-fillers for types not yet in SDR.
2. **SDR registry** (`@salesforce/source-deploy-retrieve`) — the Salesforce-maintained registry of metadata types.
3. **Additional metadata registry** (user-provided) — lowest priority. Users can supply extra type definitions via the `--additional-metadata-registry` flag.

### SDR gap-fillers

Some metadata types exist in Salesforce but are not yet covered by SDR. These are added to the internal registry as "gap-fillers". A gap-filler carries only `xmlName`, `directoryName`, `suffix`, `inFolder` and `metaFile`. Any other field (`adapter`, `decomposition`, `xmlTag`, `key`, `content`, etc.) makes the entry an override that the sync never removes, even when the field is present with an `undefined`, empty or `false` value.

Gap-fillers are automatically removable: when SDR adds native support for a type, tooling detects the overlap and removes the gap-filler entry.

### Coverage check and sync tooling

A script in `tooling/` keeps the internal registry clean:

```bash
# Sync internal registry: removes auto-removable gap-fillers that SDR now covers
npm run sync:registry
```

The sync edits `internalRegistry.ts` in place: it deletes only the lines of the
removed entries and keeps comments, field order and every other entry as
written. It lists the SDR-known overrides it keeps (`Keeping N SDR-known
override(s):`). When it cannot match the file to the module's entries, it exits
non-zero and writes nothing, so keep every entry expanded on its own lines
(`  {` ... `  },`) as Biome formats it. It also refuses to remove an entry
that has its own comment directly above it, so that comment never ends up above
the next entry: move or delete the comment, then re-run the sync. The gap-filler
section header is the only comment allowed there.

The sync runs on every pull request in the `quality` CI job, which fails if the
script cannot run or if it leaves `internalRegistry.ts` modified. The CI step therefore
also validates the file mapping on every pull request. It also runs
unattended when dependabot upgrades the SDR dependency, where it gates the
`feat(metadata)` retitle. `dependabot-auto-merge.yml` then builds the bumped
commit with the pull-request build (quality and every platform leg, e2e
included) and squash-merges only when that build is green; re-running a failed
leg re-runs the merge too.

## The e2e fixture's API version is frozen

The e2e baseline pins Salesforce API version `67.0`: in the three `<version>` tags under
`expected/` on the `e2e/head` branch, and in the `--api-version 67.0` flag carried
identically by both scripts in `e2e/package.json`. Nothing recomputes either copy.

This fixture asserts sgd's diff behaviour, not Salesforce's current API version, so the
calendar advancing is not a reason to bump it. The only trigger that should reopen this
decision is sgd's output becoming genuinely version-dependent.

## CLI parameters convention

The plugin uses [sf CLI parameters convention](https://github.com/salesforcecli/cli/wiki/Design-Guidelines-Flags) to define parameters for the CLI.

## Testing the plugin from a pull request

Every push that changes a non-Markdown file publishes an immutable preview build to [pkg.pr.new](https://pkg.pr.new). Previews are addressed by commit, not by pull request: each such push produces a new URL, so re-read the install command instead of re-running the one from a previous commit. There is no cleanup step on close — previews are immutable and expire upstream on their own. Markdown-only pushes and Dependabot pull requests publish no preview, so the latest command may point at an earlier commit.

A preview URL sits under this repository's path but is built from the pull request's own code. Until a maintainer has reviewed that pull request, treat an installed preview as untrusted third-party code.

To test SGD as a Salesforce CLI plugin from a pending pull request:

1. Find the install command in the `github-actions[bot]` comment on the pull request.
2. Run the command — it looks like:

   ```sh
   sf plugins install https://pkg.pr.new/sfdx-git-delta@abc1234
   ```

3. Test the plugin!

The comment is posted only for pull requests from a branch of this repository. A fork's
token is read-only, so no comment is posted there — the preview is still published and the
e2e matrix still runs against it, and the URL can be read from the `preview` job's log.

