'use strict'

import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest'

vi.mock('../../../../src/utils/LoggingService')

import { log } from '../../../../src/utils/LoggingDecorator.js'
import { Logger } from '../../../../src/utils/LoggingService.js'

const mockedTrace = Logger.trace as Mock

describe('LoggingDecorator', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('log', () => {
    describe('Given a sync method', () => {
      it('When called, Then traces entry and exit', () => {
        // Arrange
        class TestClass {
          @log
          syncMethod() {
            return 'result'
          }
        }
        const sut = new TestClass()

        // Act
        const result = sut.syncMethod()

        // Assert
        expect(result).toBe('result')
        expect(mockedTrace).toHaveBeenCalledTimes(2)
        const entryMsg = (mockedTrace.mock.calls[0][0] as () => string)()
        const exitMsg = (mockedTrace.mock.calls[1][0] as () => string)()
        expect(entryMsg).toContain('syncMethod: entry')
        expect(exitMsg).toContain('syncMethod: exit')
      })

      it('When called with arguments, Then passes arguments through', () => {
        // Arrange
        class TestClass {
          @log
          syncMethod(a: string, b: number) {
            return `${a}-${b}`
          }
        }
        const sut = new TestClass()

        // Act
        const result = sut.syncMethod('hello', 42)

        // Assert
        expect(result).toBe('hello-42')
      })
    })

    describe('Given an async method', () => {
      it('When called, Then traces entry and exit', async () => {
        // Arrange
        class TestClass {
          @log
          async asyncMethod() {
            return 'async-result'
          }
        }
        const sut = new TestClass()

        // Act
        const result = await sut.asyncMethod()

        // Assert
        expect(result).toBe('async-result')
        expect(mockedTrace).toHaveBeenCalledTimes(2)
        const entryMsg = (mockedTrace.mock.calls[0][0] as () => string)()
        const exitMsg = (mockedTrace.mock.calls[1][0] as () => string)()
        expect(entryMsg).toContain('asyncMethod: entry')
        expect(exitMsg).toContain('asyncMethod: exit')
      })

      it('When called with arguments, Then passes arguments through', async () => {
        // Arrange
        class TestClass {
          @log
          async asyncMethod(a: string, b: number) {
            return `${a}-${b}`
          }
        }
        const sut = new TestClass()

        // Act
        const result = await sut.asyncMethod('hello', 42)

        // Assert
        expect(result).toBe('hello-42')
      })
    })

    describe('Given an async method that is still pending', () => {
      it('When called, Then traces exit only once the promise settles', async () => {
        // Arrange
        let settle: () => void = () => undefined
        class TestClass {
          @log
          async asyncMethod(): Promise<void> {
            await new Promise<void>(resolve => {
              settle = resolve
            })
          }
        }
        const sut = new TestClass()

        // Act
        const pending = sut.asyncMethod()

        // Assert
        expect(mockedTrace).toHaveBeenCalledTimes(1)
        settle()
        await pending
        expect(mockedTrace).toHaveBeenCalledTimes(2)
      })
    })

    describe('Given an async generator method', () => {
      it('When drained, Then yields every value and traces exit once iteration ends', async () => {
        // Arrange
        class TestClass {
          @log
          async *generate() {
            yield 1
            yield 2
          }
        }
        const sut = new TestClass()

        // Act
        const iterator = sut.generate()
        const traceCountOnCall = mockedTrace.mock.calls.length
        const values: number[] = []
        for await (const value of iterator) {
          values.push(value)
        }

        // Assert
        expect(values).toEqual([1, 2])
        expect(traceCountOnCall).toBe(1)
        expect(mockedTrace).toHaveBeenCalledTimes(2)
        const entryMsg = (mockedTrace.mock.calls[0][0] as () => string)()
        const exitMsg = (mockedTrace.mock.calls[1][0] as () => string)()
        expect(entryMsg).toContain('generate: entry')
        expect(exitMsg).toContain('generate: exit')
      })

      it('When closed early, Then traces exit', async () => {
        // Arrange
        class TestClass {
          @log
          async *generate() {
            yield 1
            yield 2
          }
        }
        const sut = new TestClass()
        const iterator = sut.generate()
        await iterator.next()

        // Act
        await iterator.return(undefined)

        // Assert
        expect(mockedTrace).toHaveBeenCalledTimes(2)
        const exitMsg = (mockedTrace.mock.calls[1][0] as () => string)()
        expect(exitMsg).toContain('generate: exit')
      })

      it('When iteration throws, Then traces exit before propagating the error', async () => {
        // Arrange
        class TestClass {
          @log
          async *generate(): AsyncGenerator<number> {
            yield 1
            throw new Error('generator boom')
          }
        }
        const sut = new TestClass()

        // Act
        const drain = async () => {
          for await (const _ of sut.generate()) {
            // draining only
          }
        }

        // Assert
        await expect(drain()).rejects.toThrow('generator boom')
        expect(mockedTrace).toHaveBeenCalledTimes(2)
      })
    })

    describe('Given a sync method that throws', () => {
      it('When called, Then traces entry and exit before rethrowing', () => {
        // Arrange
        class TestClass {
          @log
          syncMethod(): string {
            throw new Error('sync boom')
          }
        }
        const sut = new TestClass()

        // Act
        const act = () => sut.syncMethod()

        // Assert
        expect(act).toThrow('sync boom')
        expect(mockedTrace).toHaveBeenCalledTimes(2)
        const entryMsg = (mockedTrace.mock.calls[0][0] as () => string)()
        const exitMsg = (mockedTrace.mock.calls[1][0] as () => string)()
        expect(entryMsg).toContain('syncMethod: entry')
        expect(exitMsg).toContain('syncMethod: exit')
      })
    })

    describe('Given an async method that rejects', () => {
      it('When awaited, Then traces entry and exit before propagating the rejection', async () => {
        // Arrange
        class TestClass {
          @log
          async asyncMethod(): Promise<string> {
            throw new Error('async boom')
          }
        }
        const sut = new TestClass()

        // Act & Assert
        await expect(sut.asyncMethod()).rejects.toThrow('async boom')
        expect(mockedTrace).toHaveBeenCalledTimes(2)
        const entryMsg = (mockedTrace.mock.calls[0][0] as () => string)()
        const exitMsg = (mockedTrace.mock.calls[1][0] as () => string)()
        expect(entryMsg).toContain('asyncMethod: entry')
        expect(exitMsg).toContain('asyncMethod: exit')
      })
    })

    describe('Given Logger mock receives non-function message', () => {
      it('When called with a string, Then does not throw', () => {
        // Act & Assert
        expect(() => Logger.debug('plain string message')).not.toThrow()
        expect(() => Logger.warn('plain string warning')).not.toThrow()
      })
    })
  })
})
