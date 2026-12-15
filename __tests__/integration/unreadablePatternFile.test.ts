'use strict'
import { beforeAll, describe, expect, it } from 'vitest'

import { FIXTURE_HOOK_BUDGET_MS } from '../__utils__/gitFixtureRepo'
import {
  add,
  CLASS_BODY_CHANGED,
  classFiles,
  DEFAULT_ROOT,
  file,
  PROJECT_FILE,
  projectJson,
  type ScenarioRefs,
} from '../__utils__/pureMoveFixtureRepo'
import { usePureMoveHarness } from '../__utils__/pureMoveHarness'

const { build, outcomeOf } = usePureMoveHarness('unreadable-pattern')

describe('Given a pattern file that does not exist', () => {
  let refs: ScenarioRefs

  beforeAll(() => {
    refs = build(
      'unreadable pattern',
      [
        file(PROJECT_FILE, projectJson(['force-app'])),
        ...classFiles(DEFAULT_ROOT, 'Foo'),
      ],
      [add(`${DEFAULT_ROOT}/classes/Foo.cls`, CLASS_BODY_CHANGED)]
    )
  }, FIXTURE_HOOK_BUDGET_MS)

  it.each(['ignore', 'ignoreDestructive', 'include', 'includeDestructive'])(
    'When %s points to it, Then the run fails and names the file',
    async option => {
      // Arrange
      const path = `missing-${option}.txt`

      // Act
      const result = outcomeOf({ refs, overrides: { [option]: path } })

      // Assert
      await expect(result).rejects.toThrow(path)
    }
  )
})
