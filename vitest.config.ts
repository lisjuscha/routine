import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    // Unit tests only — keep Playwright e2e specs (e2e/*.spec.ts) out of vitest.
    include: ['src/**/*.test.ts'],
  },
})
