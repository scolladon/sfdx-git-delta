'use strict'
import { describe, expect, it } from 'vitest'

import {
  add,
  DEFAULT_ROOT,
  file,
  PROJECT_FILE,
  projectJson,
} from '../__utils__/pureMoveFixtureRepo'
import { usePureMoveHarness } from '../__utils__/pureMoveHarness'

const PROJECT = file(PROJECT_FILE, projectJson(['force-app']))
const PROFILE_PATH = `${DEFAULT_ROOT}/profiles/Sales.profile-meta.xml`
const { build, outcomeOf, copiedContentOf } = usePureMoveHarness(
  'profile-login-flows'
)

const loginFlow = (flow: string): string =>
  `    <loginFlows>
        <flow>${flow}</flow>
        <flowType>UI</flowType>
        <friendlyName>Terms</friendlyName>
        <uiLoginFlowType>VisualWorkflow</uiLoginFlowType>
    </loginFlows>
`

const profile = (loginFlows = ''): string =>
  `<?xml version="1.0" encoding="UTF-8"?>
<Profile xmlns="http://soap.sforce.com/2006/04/metadata">
    <custom>true</custom>
${loginFlows}</Profile>
`

const FIRST_FLOW = loginFlow('First_Flow')
const SECOND_FLOW = loginFlow('Second_Flow')

describe('Given a profile where only loginFlows changes', () => {
  it.each([
    { change: 'added', before: '', after: FIRST_FLOW },
    { change: 'modified', before: FIRST_FLOW, after: SECOND_FLOW },
  ])(
    'When the element is $change, Then the profile is packaged and the delta file holds the element',
    async ({ change, before, after }) => {
      // Arrange
      const refs = build(
        `login-flows-${change}`,
        [PROJECT, file(PROFILE_PATH, profile(before))],
        [add(PROFILE_PATH, profile(after))]
      )

      // Act
      const { pkg, destructive } = await outcomeOf({ refs })
      const copied = await copiedContentOf({ refs })

      // Assert
      expect({ pkg, destructive }).toEqual({
        pkg: ['Profile:Sales'],
        destructive: [],
      })
      expect(copied[PROFILE_PATH]).toContain(after)
    }
  )

  it('When the element is deleted, Then the profile is in neither manifest and is not copied', async () => {
    // Arrange
    const refs = build(
      'login-flows-deleted',
      [PROJECT, file(PROFILE_PATH, profile(FIRST_FLOW))],
      [add(PROFILE_PATH, profile())]
    )

    // Act
    const { pkg, destructive, copied } = await outcomeOf({ refs })

    // Assert
    expect({ pkg, destructive, copied }).toEqual({
      pkg: [],
      destructive: [],
      copied: [],
    })
  })
})
