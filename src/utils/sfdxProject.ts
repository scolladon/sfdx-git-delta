'use strict'
import { z } from 'zod'

import type GitAdapter from '../adapter/GitAdapter.js'
import { getErrorMessage, SgdError } from './errorUtils.js'

export const SFDX_PROJECT_FILE = 'sfdx-project.json'

export type RootFileReader = Pick<GitAdapter, 'getRootFileContent'>

export class SfdxProjectError extends SgdError {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options)
    this.name = 'SfdxProjectError'
  }
}

export class SfdxProjectReadError extends SgdError {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options)
    this.name = 'SfdxProjectReadError'
  }
}

const projectSchema = z.looseObject({
  packageDirectories: z.array(z.looseObject({ path: z.string() })).optional(),
  sourceApiVersion: z.unknown().optional(),
})

// An issue on the document itself has no path to name.
const describeIssue = (issue: z.core.$ZodIssue): string =>
  issue.path.length === 0
    ? issue.message
    : `${issue.path.join('.')}: ${issue.message}`

// ZodError's own message is multi-line JSON; user-facing messages are capped
// single lines, so keep only each issue's path and text.
const describeParseFailure = (error: unknown): string =>
  error instanceof z.ZodError
    ? error.issues.map(describeIssue).join('; ')
    : getErrorMessage(error)

export class SfdxProject {
  static readonly ABSENT = new SfdxProject(undefined)

  private constructor(readonly sourceApiVersion: unknown) {}

  static parse(json: string): SfdxProject {
    try {
      const contents = projectSchema.parse(JSON.parse(json))
      return new SfdxProject(contents.sourceApiVersion)
    } catch (error) {
      throw new SfdxProjectError(
        `Invalid ${SFDX_PROJECT_FILE}: ${describeParseFailure(error)}`,
        { cause: error }
      )
    }
  }
}

const readProjectFile = async (
  reader: RootFileReader,
  revision: string
): Promise<string | undefined> => {
  try {
    return await reader.getRootFileContent(revision, SFDX_PROJECT_FILE)
  } catch (error) {
    throw new SfdxProjectReadError(
      `Cannot read ${SFDX_PROJECT_FILE}: ${getErrorMessage(error)}`,
      { cause: error }
    )
  }
}

export const loadSfdxProject = async (
  reader: RootFileReader,
  revision: string
): Promise<SfdxProject> => {
  const content = await readProjectFile(reader, revision)
  return content === undefined ? SfdxProject.ABSENT : SfdxProject.parse(content)
}
