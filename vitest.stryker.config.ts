import { mergeConfig } from 'vitest/config'

import baseConfig from './vitest.config.ts'

// Stryker's sandbox symlinks node_modules back to the project, so every
// dependency resolves outside the sandbox root as an `/@fs/...` id. Vitest's
// fs module cache then serves those ids through the `.js`-stripping alias
// and workers fail with "Cannot find module", which Stryker scores as
// RuntimeError instead of killed or survived.
export default mergeConfig(baseConfig, {
  test: { fsModuleCache: false },
})
