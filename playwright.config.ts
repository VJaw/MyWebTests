import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Directory where tests live
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Fail the build if any test.only is left in source
  forbidOnly: !!process.env.CI,

  // Retry failed tests on CI only
  retries: process.env.CI ? 2 : 0,

  // Use 4 workers on CI, default locally
  workers: process.env.CI ? 4 : undefined,

  // Reporter — HTML report + GitHub Actions annotations
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ...(process.env.CI ? [['github'] as ['github']] : [])
  ],

  // Shared settings for all tests
  use: {
    // Target web app URL — using Playwright's public demo app
    baseURL: 'https://demo.playwright.dev/todomvc',

    // Take screenshot on failure
    screenshot: 'only-on-failure',

    // Record video on failure
    video: 'retain-on-failure',

    // Record trace on failure (great for debugging)
    trace: 'retain-on-failure',
  },

  // Test on 3 browsers — Chrome, Firefox, Safari
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    // Mobile viewport tests
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
});
