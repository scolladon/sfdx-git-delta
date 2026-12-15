'use strict'
import { Config } from '@oclif/core'
import { Spinner } from '@salesforce/sf-plugins-core'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import SourceDeltaGenerate from '../../../../../../src/commands/sgd/source/delta'
import { CHANGES_MANIFEST_BARE_MARKER } from '../../../../../../src/constant/cliConstants'
import sgd from '../../../../../../src/main'
import { MessageService } from '../../../../../../src/utils/MessageService'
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

const messages = new MessageService()

const EVERY_FLAG = [
  '--from',
  'HEAD~1',
  '--to',
  'main',
  '--merge-base',
  '--generate-delta',
  '--output-dir',
  '__tests__',
  '--repo-dir',
  'src',
  '--source-dir',
  'src',
  '--source-dir',
  '__tests__',
  '--ignore-file',
  'package.json',
  '--ignore-destructive-file',
  'tsconfig.json',
  '--include-file',
  'biome.json',
  '--include-destructive-file',
  'knip.config.ts',
  '--additional-metadata-registry',
  'stryker.conf.mjs',
  '--changes-manifest',
  'reports/changes.json',
  '--ignore-whitespace',
  '--api-version',
  '60.0',
]

// Loading the repository's own plugin makes oclif import the compiled
// commands whenever lib is built and no manifest file exists: the whole
// source graph is then loaded twice and counted twice by the coverage.
const PLUGIN_WITHOUT_COMMANDS = {
  name: 'sgd-unit-test',
  version: '0.0.0',
  oclif: {},
}

describe('SourceDeltaGenerate.run', () => {
  let config: Config

  beforeAll(async () => {
    config = await Config.load({
      root: process.cwd(),
      pjson: PLUGIN_WITHOUT_COMMANDS,
      ignoreManifest: true,
      userPlugins: false,
      devPlugins: false,
    })
  })

  afterEach(() => {
    process.exitCode = undefined
    vi.mocked(sgd).mockReset()
    vi.restoreAllMocks()
  })

  it('Given every flag, When run runs, Then sgd receives the whole mapped config', async () => {
    // Arrange
    vi.mocked(sgd).mockResolvedValue(getWork())
    const sut = SourceDeltaGenerate

    // Act
    await sut.run(EVERY_FLAG, config)

    // Assert
    expect(vi.mocked(sgd).mock.calls).toStrictEqual([
      [
        {
          apiVersion: 60,
          additionalMetadataRegistryPath: 'stryker.conf.mjs',
          changesManifest: 'reports/changes.json',
          from: 'HEAD~1',
          generateDelta: true,
          ignore: 'package.json',
          ignoreDestructive: 'tsconfig.json',
          ignoreWhitespace: true,
          include: 'biome.json',
          includeDestructive: 'knip.config.ts',
          mergeBase: true,
          output: '__tests__',
          repo: 'src',
          source: ['src', '__tests__'],
          to: 'main',
        },
      ],
    ])
  })

  it('Given only --from, When run runs, Then sgd receives the defaults and nothing else', async () => {
    // Arrange
    vi.mocked(sgd).mockResolvedValue(getWork())
    const sut = SourceDeltaGenerate

    // Act
    const result = await sut.run(['--from', 'HEAD~1'], config)

    // Assert
    expect(result).toEqual({ 'output-dir': './output' })
    expect(vi.mocked(sgd).mock.calls).toStrictEqual([
      [
        {
          apiVersion: undefined,
          additionalMetadataRegistryPath: undefined,
          changesManifest: undefined,
          from: 'HEAD~1',
          generateDelta: undefined,
          ignore: undefined,
          ignoreDestructive: undefined,
          ignoreWhitespace: undefined,
          include: undefined,
          includeDestructive: undefined,
          mergeBase: undefined,
          output: './output',
          repo: './',
          source: ['./'],
          to: 'HEAD',
        },
      ],
    ])
  })

  it('Given a bare -c and an output dir, When run runs, Then the changes manifest defaults under the output dir', async () => {
    // Arrange
    vi.mocked(sgd).mockResolvedValue(getWork())
    const sut = SourceDeltaGenerate

    // Act
    const result = await sut.run(
      ['--from', 'HEAD~1', '-c', '-o', '__tests__'],
      config
    )

    // Assert
    expect(result).toEqual({ 'output-dir': '__tests__' })
    expect(sgd).toHaveBeenCalledWith(
      expect.objectContaining({
        changesManifest: '__tests__/changes.manifest.json',
      })
    )
  })

  it('Given sgd resolves, When run runs, Then the sponsorship line is printed and the spinner stops on the success message', async () => {
    // Arrange
    vi.mocked(sgd).mockResolvedValue(getWork())
    const stop = vi.spyOn(Spinner.prototype, 'stop')
    const info = vi
      .spyOn(SourceDeltaGenerate.prototype, 'info')
      .mockImplementation(() => undefined)
    const sut = SourceDeltaGenerate

    // Act
    await sut.run(['--from', 'HEAD~1'], config)

    // Assert
    expect(info.mock.calls).toEqual([
      [messages.getMessage('info.EncourageSponsorship')],
    ])
    expect(stop.mock.calls).toEqual([
      [messages.getMessage('info.CommandSuccess')],
    ])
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

  it('Given sgd rejects with an Error, When run runs, Then the result carries its message, the spinner stops on the failure and the exit code is 1', async () => {
    // Arrange
    vi.mocked(sgd).mockRejectedValue(new Error('boom'))
    const stop = vi.spyOn(Spinner.prototype, 'stop')
    const sut = SourceDeltaGenerate

    // Act
    const result = await sut.run(['--from', 'HEAD~1'], config)

    // Assert
    expect(result).toEqual({ 'output-dir': './output', error: 'boom' })
    expect(stop.mock.calls).toEqual([
      [`${messages.getMessage('info.CommandFailure')}: boom`],
    ])
    expect(process.exitCode).toBe(1)
  })

  it('Given sgd rejects with a non-Error, When run runs, Then the result carries the rejection as text, the spinner stops on the failure and the exit code is 1', async () => {
    // Arrange
    vi.mocked(sgd).mockRejectedValue('boom')
    const stop = vi.spyOn(Spinner.prototype, 'stop')
    const sut = SourceDeltaGenerate

    // Act
    const result = await sut.run(['--from', 'HEAD~1'], config)

    // Assert
    expect(result).toEqual({ 'output-dir': './output', error: 'boom' })
    expect(stop.mock.calls).toEqual([
      [`${messages.getMessage('info.CommandFailure')}: boom`],
    ])
    expect(process.exitCode).toBe(1)
  })
})
