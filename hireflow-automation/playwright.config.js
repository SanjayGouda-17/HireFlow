// @ts-check
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');

// Configure Chromium as the default browser in package.json (`npm test`),
// with Firefox and WebKit available as optional projects (`--project=firefox`, `--project=webkit`).
const projects = [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] }
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] }
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] }
  }
];

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Generate a clean HTML report and show test progress in the terminal
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],

  use: {
    baseURL: 'http://127.0.0.1:3000',
    // Capture screenshots and traces automatically whenever a test fails
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  },

  projects,

  // Automatically start the lightweight local HireFlow demo app before running tests
  webServer: {
    command: 'node server.js',
    cwd: path.resolve(__dirname, '..', 'hireflow-demo-app'),
    url: 'http://127.0.0.1:3000/health',
    reuseExistingServer: !process.env.CI,
    timeout: 30000
  }
});
