import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: isCI,
  workers: 1,
  retries: isCI ? 0 :  0,

  // 🔹 Clean reporter configuration
  reporter: isCI
    ? [['allure-playwright']]                // CI → Allure only
    : [['line'], ['allure-playwright']],     // Local → Console + Allure

  use: {
    headless: isCI,                          // CI → headless
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
});
