import { declarationImportExtensions } from '@vezham/config/vite-lib'
import { defineConfig } from '@vezham/config/vite-lib/react'

export default defineConfig({
  root: import.meta.dirname,
  plugins: [declarationImportExtensions()]
})
