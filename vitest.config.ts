import { defineConfig } from 'vitest/config';

// One test run for the whole repo. Client tests can be added later with a jsdom environment.
export default defineConfig({
  test: {
    include: ['shared/src/**/*.test.ts', 'server/src/**/*.test.ts', 'scripts/**/*.test.ts'],
    environment: 'node',
  },
});
