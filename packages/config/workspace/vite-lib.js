import { loadConfig } from './loader.cjs'

export const { defineConfig, declarationImportExtensions } = loadConfig(
  '../src/lib/integrations/vite-lib'
)
