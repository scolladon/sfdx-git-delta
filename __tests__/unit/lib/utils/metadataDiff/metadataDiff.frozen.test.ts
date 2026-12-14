'use strict'
import { PassThrough } from 'node:stream'

import { describe, expect, it, vi } from 'vitest'

import {
  getDefinition,
  getInFileAttributes,
} from '../../../../../src/metadata/metadataManager'
import { readPathFromGit } from '../../../../../src/utils/fsHelper'
import MetadataDiff from '../../../../../src/utils/metadataDiff/index.js'
import { getWork } from '../../../../__utils__/testWork'

const { frozen } = vi.hoisted(() => ({ frozen: [] as unknown[] }))

vi.mock('../../../../../src/utils/txmlAdapter', async importOriginal => {
  const actual =
    await importOriginal<
      typeof import('../../../../../src/utils/txmlAdapter')
    >()
  const deepFreeze = <T>(value: T): T => {
    if (value !== null && typeof value === 'object') {
      Object.values(value).forEach(deepFreeze)
      Object.freeze(value)
    }
    return value
  }
  return {
    ...actual,
    tNodeToXmlContent: vi.fn(
      (node: Parameters<typeof actual.tNodeToXmlContent>[0]) => {
        const content = deepFreeze(actual.tNodeToXmlContent(node))
        frozen.push(content)
        return content
      }
    ),
  }
})

vi.mock('../../../../../src/utils/fsHelper', async importOriginal => ({
  ...(await importOriginal<
    typeof import('../../../../../src/utils/fsHelper')
  >()),
  readPathFromGit: vi.fn(),
}))

const XML_HEADER = `<?xml version="1.0" encoding="UTF-8"?>`
const NAMESPACE = `xmlns="http://soap.sforce.com/2006/04/metadata"`

describe('MetadataDiff.run with deep-frozen parsed content', () => {
  const permission = (field: string, editable: string) =>
    `    <fieldPermissions>\n        <editable>${editable}</editable>\n        <field>${field}</field>\n        <readable>true</readable>\n    </fieldPermissions>\n`

  const profile = (editableOfLast: string) =>
    `${XML_HEADER}\n<Profile ${NAMESPACE}>\n` +
    permission('Account.A', 'true') +
    permission('Account.B', 'true') +
    permission('Account.C', editableOfLast) +
    `</Profile>\n`

  it('Given every parsed content deep-frozen, When run runs and its writer renders, Then nothing throws', async () => {
    // Arrange
    const work = getWork()
    work.config.to = 'to-ref'
    work.config.from = 'from-ref'
    work.config.generateDelta = true
    vi.mocked(readPathFromGit).mockImplementation(async ref =>
      ref.oid === work.config.to ? profile('false') : profile('true')
    )
    const metadata = await getDefinition({})
    const sut = new MetadataDiff(work.config, getInFileAttributes(metadata))

    // Act
    const outcome = await sut.run('file/path')
    const out = new PassThrough()
    out.resume()
    const render = outcome.writer!(out)

    // Assert
    await expect(render).resolves.toBeUndefined()
    expect(outcome.hasPackageContent).toBe(true)
    expect(
      frozen.some(
        content =>
          typeof content === 'object' &&
          content !== null &&
          Object.isFrozen(content)
      )
    ).toBe(true)
  })
})
