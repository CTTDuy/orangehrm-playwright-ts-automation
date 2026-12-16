import { defineConfig, devices } from '@playwright/test';

/**
 * Public demo site is slow — give actions and navigation generous timeouts.
 * Reporting is tuned for both humans (HTML) and CI (JUnit/JSON), with rich
 * failure artifacts (trace + video + screenshot) for fast triage.
 */
export default defineConfig({
  testDir: '.',
  // Per-step screenshots + slow demo site need more than the 30s default.
  timeout: 60_000,
  // Assertions poll for 5s by default, which the demo's redirects regularly exceed.
  expect: { timeout: 15_000 },
  fullyParallel: true,
  // Public demo site is slow and rate-limits under load. Cap concurrency so
  // parallel workers don't trigger timeouts/bounces. Raise for a real env.
  workers: 2,
  retries: 2, // demo site is flaky; retries absorb network blips/rate-limits

  // Metadata stamped into the HTML report header — anchors every run to an
  // environment and build so a failure is traceable to a context.
  metadata: {
    environment: process.env.TEST_ENV ?? 'demo',
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    build: process.env.BUILD_NUMBER ?? 'local',
    runBy: process.env.USER ?? 'local',
  },

  // Multi-format reporting: HTML for humans, JUnit/JSON for CI dashboards.
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ['junit', { outputFile: 'reports/junit/results.xml' }],
    ['json', { outputFile: 'reports/json/results.json' }],
    // Allure: trend graphs, flakiness history, severity dashboards across runs.
    ['allure-playwright', { resultsDir: 'allure-results', environmentInfo: {
      Environment: process.env.TEST_ENV ?? 'demo',
      Browser: 'chromium',
      BaseURL: 'https://opensource-demo.orangehrmlive.com',
    } }],
  ],

  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    actionTimeout: 15_000,
    navigationTimeout: 45_000, // public demo can be very slow under load
    // Rich failure artifacts — capture on ANY failure, not just retries.
    trace: 'retain-on-failure',     // full time-travel recording (DOM/net/console)
    video: 'retain-on-failure',     // visual proof of HOW the failure happened
    screenshot: 'only-on-failure',  // per-test success shots come from afterEach hook
  },

  projects: [
    // 1. Auth setup — logs in once, saves storageState for the e2e project.
    {
      name: 'setup',
      testMatch: /e2e\/auth\.setup\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },

    // 2. Login suite — runs UNAUTHENTICATED (it tests login itself).
    {
      name: 'login-tests',
      testDir: './tests',
      use: { ...devices['Desktop Chrome'] },
    },

    // 3. E2E module suite — starts ALREADY authenticated via storageState,
    //    depends on the setup project running first.
    {
      name: 'e2e',
      testDir: './e2e/specs',
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'], storageState: '.auth/admin.json' },
    },

    // Uncomment for cross-browser coverage of the e2e suite:
    // { name: 'e2e-firefox', testDir: './e2e/specs', dependencies: ['setup'],
    //   use: { ...devices['Desktop Firefox'], storageState: '.auth/admin.json' } },
  ],
});
