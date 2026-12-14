'use strict'
import { Config } from '@oclif/core'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import SourceDeltaGenerate from '../../../../../../src/commands/sgd/source/delta'
import { CHANGES_MANIFEST_BARE_MARKER } from '../../../../../../src/constant/cliConstants'
import sgd from '../../../../../../src/main'
import { getWork } from '../../../../../__utils__/testWork'

vi.mock('../../../../../../src/main')
vi.mock('../../../../../../src/utils/LoggingService')

// _expandBareChangesManifest is `protected static` — access it via the class
// indexer for focused argv-surgery coverage.
const expand = (argv: string[]): string[] =>
  (
    SourceDeltaGenerate as unknown as {
      _expandBareChangesManifest: (a: string[]) => string[]
    }
  )._expandBareChangesManifest(argv)

describe('SourceDeltaGenerate._expandBareChangesManifest', () => {
  describe('Given --changes-manifest at end of argv (no following token)', () => {
    it('When expanding, Then injects the bare marker so oclif parses the flag as set', () => {
      // Arrange
      const argv = ['--from', 'HEAD~1', '--changes-manifest']

      // Act
      const result = expand(argv)

      // Assert
      expect(result).toEqual([
        '--from',
        'HEAD~1',
        '--changes-manifest',
        CHANGES_MANIFEST_BARE_MARKER,
      ])
    })
  })

  describe('Given -c followed by another flag', () => {
    it('When expanding, Then injects the bare marker before the next flag', () => {
      // Arrange
      const argv = ['-c', '--from', 'HEAD~1']

      // Act
      const result = expand(argv)

      // Assert
      expect(result).toEqual([
        '-c',
        CHANGES_MANIFEST_BARE_MARKER,
        '--from',
        'HEAD~1',
      ])
    })
  })

  describe('Given --changes-manifest followed by a concrete relative path', () => {
    it('When expanding, Then leaves argv unchanged (no injection)', () => {
      // Arrange
      const argv = ['--changes-manifest', 'reports/changes.json']

      // Act
      const result = expand(argv)

      // Assert
      expect(result).toEqual(['--changes-manifest', 'reports/changes.json'])
    })
  })

  describe('Given -c followed by an absolute path', () => {
    it('When expanding, Then leaves argv unchanged', () => {
      // Arrange
      const argv = ['-c', '/tmp/changes.json']

      // Act
      const result = expand(argv)

      // Assert
      expect(result).toEqual(['-c', '/tmp/changes.json'])
    })
  })

  describe('Given argv with no --changes-manifest/-c token', () => {
    it('When expanding, Then returns the argv verbatim', () => {
      // Arrange
      const argv = ['--from', 'HEAD~1', '--to', 'HEAD']

      // Act
      const result = expand(argv)

      // Assert
      expect(result).toEqual(['--from', 'HEAD~1', '--to', 'HEAD'])
    })
  })

  describe('Given two consecutive -c tokens (pathological but observable)', () => {
    it('When expanding, Then each standalone -c gets its own marker injection', () => {
      // Arrange
      const argv = ['-c', '-c']

      // Act
      const result = expand(argv)

      // Assert
      // The first -c sees the second -c (starts with `-`) → inject marker.
      // The second -c has nothing after it → also inject marker.
      expect(result).toEqual([
        '-c',
        CHANGES_MANIFEST_BARE_MARKER,
        '-c',
        CHANGES_MANIFEST_BARE_MARKER,
      ])
    })
  })
})

describe('SourceDeltaGenerate.run', () => {
  let config: Config

  beforeAll(async () => {
    config = await Config.load(process.cwd())
  })

  afterEach(() => {
    process.exitCode = undefined
    vi.mocked(sgd).mockReset()
    vi.restoreAllMocks()
  })

  it('Given a bare -c, an api version and an output dir, When run runs, Then sgd receives the mapped config and the result names the output dir', async () => {
    // Arrange
    vi.mocked(sgd).mockResolvedValue(getWork())
    const sut = SourceDeltaGenerate

    // Act
    const result = await sut.run(
      ['--from', 'HEAD~1', '-c', '--api-version', '60.0', '-o', '__tests__'],
      config
    )

    // Assert
    expect(result).toEqual({ 'output-dir': '__tests__' })
    expect(sgd).toHaveBeenCalledWith(
      expect.objectContaining({
        apiVersion: 60,
        changesManifest: '__tests__/changes.manifest.json',
        from: 'HEAD~1',
        output: '__tests__',
        repo: './',
        source: ['./'],
        to: 'HEAD',
      })
    )
  })

  it('Given sgd resolves with warnings, When run runs, Then each warning is passed to this.warn', async () => {
    // Arrange
    vi.mocked(sgd).mockResolvedValue({
      ...getWork(),
      warnings: [new Error('first'), new Error('second')],
    })
    const warn = vi
      .spyOn(SourceDeltaGenerate.prototype, 'warn')
      .mockImplementation(input => input)
    const sut = SourceDeltaGenerate

    // Act
    await sut.run(['--from', 'HEAD~1'], config)

    // Assert
    expect(warn.mock.calls).toEqual([['first'], ['second']])
  })

  it('Given sgd rejects with an Error, When run runs, Then the result carries its message and the exit code is 1', async () => {
    // Arrange
    vi.mocked(sgd).mockRejectedValue(new Error('boom'))
    const sut = SourceDeltaGenerate

    // Act
    const result = await sut.run(['--from', 'HEAD~1'], config)

    // Assert
    expect(result).toEqual({ 'output-dir': './output', error: 'boom' })
    expect(process.exitCode).toBe(1)
  })

  it('Given sgd rejects with a non-Error, When run runs, Then the result has no error field and the exit code is 1', async () => {
    // Arrange
    vi.mocked(sgd).mockRejectedValue('boom')
    const sut = SourceDeltaGenerate

    // Act
    const result = await sut.run(['--from', 'HEAD~1'], config)

    // Assert
    expect(result).toEqual({ 'output-dir': './output' })
    expect(process.exitCode).toBe(1)
  })

  it('Given no api version, When run runs, Then sgd receives apiVersion undefined', async () => {
    // Arrange
    vi.mocked(sgd).mockResolvedValue(getWork())
    const sut = SourceDeltaGenerate

    // Act
    await sut.run(['--from', 'HEAD~1'], config)

    // Assert
    expect(sgd).toHaveBeenCalledWith(
      expect.objectContaining({ apiVersion: undefined })
    )
  })
})
