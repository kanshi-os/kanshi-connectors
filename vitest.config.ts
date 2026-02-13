import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: false,
    environment: 'node',
    include: ['connectors/**/tests/**/*.test.ts', 'tests/**/*.test.ts']
  }
})
