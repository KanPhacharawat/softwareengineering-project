import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    globalSetup: ['tests/global-setup.ts'],
    setupFiles: ['tests/setup-env.ts'],
    // Integration tests share one database, so run test files one at a time.
    fileParallelism: false,
    // Allow up to 15s because bcrypt hashing for all seed users (cost 10 since #124) can take a few seconds on Windows environments.
    testTimeout: 15000,
  },
});
