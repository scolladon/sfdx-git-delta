import ignore, { type Ignore } from 'ignore'

import { ADDITION, DELETION, MODIFICATION } from '../constant/gitConstants.js'
import { pathOfLine } from './gitLine.js'
import { log } from './LoggingDecorator.js'

export class IgnoreHelper {
  constructor(
    private readonly globalIgnore: Ignore,
    private readonly destructiveIgnore: Ignore
  ) {}

  static of(globalPatterns: string, destructivePatterns: string): IgnoreHelper {
    return new IgnoreHelper(
      ignore().add(globalPatterns),
      ignore().add(destructivePatterns)
    )
  }

  // Whatever the change type: asks the global patterns only.
  public covers(path: string): boolean {
    return this.globalIgnore.ignores(path)
  }

  @log
  public keep(line: string): boolean {
    const changeType = line.charAt(0)

    let ignInstance: Ignore | undefined
    if (changeType === DELETION) {
      ignInstance = this.destructiveIgnore
    } else if (changeType === ADDITION || changeType === MODIFICATION) {
      ignInstance = this.globalIgnore
    }

    const filePath = pathOfLine(line)

    return !ignInstance?.ignores(filePath)
  }
}
