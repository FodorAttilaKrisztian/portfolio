import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
// Imported from 'vitest/config' rather than 'vite', because the `test` block
// below is Vitest's. Vite's own defineConfig does not know about it, and
// `npm run build` fails on the type error.
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // Test setup. Run with `npm test`.
  test: {
    // A lightweight fake browser, so components can be rendered and inspected
    // without opening a real one.
    environment: 'happy-dom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
