// @ts-check
import { defineConfig, devices } from '@playwright/test';



export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  

  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',   // SauceDemo uses data-test
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    launchOptions: {
       args: ['--start-maximized'],  
      slowMo: 1000
                     // 1 second between actions (learning only)
    },
  },
  

  projects: [
  { name: 'setup', testMatch: /auth\.setup\.js/ },
  {
    name: 'chromium',
    use: {
      ...devices['Desktop Chrome'],
      storageState: 'playwright/.auth/standard.json',
    },
    dependencies: ['setup'],
  },
],
});