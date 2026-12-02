import {
  declarationImportExtensions,
  defineConfig
} from '@vezham/config/vite-lib'

export default defineConfig({
  root: import.meta.dirname,
  plugins: [declarationImportExtensions()]
})
