import ignore, { type Ignore } from 'ignore'

import { ADDITION, DELETION, MODIFICATION } from '../constant/gitConstants.js'
import { readFile } from './fsUtils.js'
import { pathOfLine } from './gitLine.js'
import { log } from './LoggingDecorator.js'

export class IgnoreHelper {
  private static ignoreInstance: IgnoreHelper | null = null
  private static includeInstance: IgnoreHelper | null = null

  constructor(
    public readonly globalIgnore: Ignore,
    protected readonly destructiveIgnore: Ignore
  ) {}

  static of(globalPatterns: string, destructivePatterns: string): IgnoreHelper {
    return new IgnoreHelper(
      ignore().add(globalPatterns),
      ignore().add(destructivePatterns)
    )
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

  static resetIgnoreInstance() {
    IgnoreHelper.ignoreInstance = null
  }

  static resetIncludeInstance() {
    IgnoreHelper.includeInstance = null
  }

  static async buildIgnore(
    ignorePath: string | undefined,
    ignoreDestructive: string | undefined
  ): Promise<IgnoreHelper> {
    if (!IgnoreHelper.ignoreInstance) {
      const globalIgnore = await _buildIgnore(ignorePath)
      const destructiveIgnore = await _buildIgnore(
        ignoreDestructive || ignorePath
      )
      IgnoreHelper.ignoreInstance = new IgnoreHelper(
        globalIgnore,
        destructiveIgnore
      )
    }
    return IgnoreHelper.ignoreInstance
  }

  static async buildInclude(
    include: string | undefined,
    includeDestructive: string | undefined
  ): Promise<IgnoreHelper> {
    if (!IgnoreHelper.includeInstance) {
      const globalIgnore = await _buildIgnore(include)
      const destructiveIgnore = await _buildIgnore(includeDestructive)
      IgnoreHelper.includeInstance = new IgnoreHelper(
        globalIgnore,
        destructiveIgnore
      )
    }
    return IgnoreHelper.includeInstance
  }
}

export const buildIgnoreHelper = ({
  ignore: ignorePath,
  ignoreDestructive,
}: {
  ignore?: string | undefined
  ignoreDestructive?: string | undefined
}): Promise<IgnoreHelper> =>
  IgnoreHelper.buildIgnore(ignorePath, ignoreDestructive)

export const buildIncludeHelper = ({
  include,
  includeDestructive,
}: {
  include?: string | undefined
  includeDestructive?: string | undefined
}): Promise<IgnoreHelper> =>
  IgnoreHelper.buildInclude(include, includeDestructive)

const _buildIgnore = async (ignorePath: string | undefined) => {
  const ign = ignore()
  if (ignorePath) {
    const content = await readFile(ignorePath)
    ign.add(content.toString())
  }
  return ign
}
