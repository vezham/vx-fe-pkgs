import nx from '@nx/eslint-plugin'

import baseConfig from '../../../eslint.config.mjs'

export default [
  { ignores: ['src/vendor/**', 'out-tsc/**'] },
  ...nx.configs['flat/react'],
  ...baseConfig
]
