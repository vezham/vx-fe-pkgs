import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'

import { defineConfig } from '@vezham/config/vitest/docs'

export default defineConfig({
  root: import.meta.dirname,
  envPrefix: ['V_', 'VITE_'],
  resolve: { tsconfigPaths: true },
  define: { 'process.env.NODE_ENV': JSON.stringify('test') },
  plugins: [tailwindcss(), react()],
  test: {
    globals: true,
    include:
      process.env.VITE_NATIVE_MEDIA_PROBE === '1'
        ? ['tests-browser-manual/**/*.test.tsx']
        : ['tests-browser/**/*.test.tsx'],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }]
    }
  }
})
