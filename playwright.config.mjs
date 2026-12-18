import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/web-testing/tests-web',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  expect: {
    timeout: 15_000,
  },
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:14173',
    headless: true,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'npm run build && node tests/web-testing/helpers/serve-dist.mjs',
    url: 'http://127.0.0.1:14173/index.html',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
