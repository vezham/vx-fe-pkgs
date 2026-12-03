import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'

import { defineConfig } from '@vezham/config/vitest/react'

export default defineConfig({
  root: import.meta.dirname,
  envPrefix: ['V_', 'VITE_'],
  resolve: { tsconfigPaths: true },
  define: { 'process.env.NODE_ENV': JSON.stringify('test') },
  plugins: [tailwindcss(), react()],
  test: {
    globals: true,
    include: ['tests-browser/**/*.test.tsx'],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }]
    }
  }
})
