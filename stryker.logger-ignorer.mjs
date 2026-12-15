import { declareValuePlugin, PluginKind } from '@stryker-mutator/api/plugin'

const REASON =
  'observability only: a log call; no return value, warning or written byte depends on it, and logs are not asserted'

const isLoggerCall = node =>
  node.type === 'CallExpression' &&
  node.callee.type === 'MemberExpression' &&
  node.callee.object.type === 'Identifier' &&
  node.callee.object.name === 'Logger'

const isLoggerStatement = node =>
  node.type === 'ExpressionStatement' && isLoggerCall(node.expression)

const onlyLogs = block =>
  block.body.length > 0 && block.body.every(isLoggerStatement)

export const strykerPlugins = [
  declareValuePlugin(PluginKind.Ignore, 'logger', {
    shouldIgnore(path) {
      if (isLoggerStatement(path.node)) return REASON
      if (path.isCallExpression() && isLoggerCall(path.node)) return REASON
      if (path.isCatchClause() && onlyLogs(path.node.body)) return REASON
      if (path.isArrowFunctionExpression() && isLoggerCall(path.node.body)) {
        return REASON
      }
      return undefined
    },
  }),
]
