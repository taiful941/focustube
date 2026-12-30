
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    environmentOptions: {
      jsdom: {
        url: 'http://localhost:3000',
      },
    },
    setupFiles: './src/test/setup.ts',
    include: ['tests/**/*.test.ts', 'src/**/*.test.ts'],
  },
});
