import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /*
   * Reporters:
   * - list: one line per test in the terminal, useful while learning
   * - html: a report you open with `npm run report` after the run
   * open: 'never' stops Playwright from popping a browser at the end of every run.
   */
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Lets page.goto('/practice-test-login/') skip repeating the domain. */
    baseURL: 'https://practicetestautomation.com',

    /* Save a screenshot only when a test fails. Passed tests stay clean. */
    screenshot: 'only-on-failure',

    /* A trace is a recording of actions, network, and DOM. View it with `npx playwright show-trace`. */
    trace: 'on-first-retry',

    /*
     * Video is optional and slow, so it stays off on your machine.
     * On GitHub Actions (CI=true) a video is kept only when a test fails.
     * To record locally, change this to 'retain-on-failure' or 'on'.
     */
    video: process.env.CI ? 'retain-on-failure' : 'off',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      // API tests do not need a browser, so they are excluded from the UI projects.
      testIgnore: /api\//,
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      testIgnore: /api\//,
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      testIgnore: /api\//,
      use: { ...devices['Desktop Safari'] },
    },

    {
      name: 'api',
      testMatch: /api\/.*\.spec\.ts/,
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
