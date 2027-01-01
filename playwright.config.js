import { defineConfig, devices } from '@playwright/test';
const slowMo = process.env.CI ? 0 : Number(process.env.PLAYWRIGHT_SLOW_MO || 500);
export default defineConfig({
 testDir: './tests', forbidOnly: !!process.env.CI, retries: process.env.CI ? 2 : 0,
 workers: process.env.CI ? 1 : undefined, timeout: 30000,
 reporter: [['list'], ['html', {open:'never'}], ['json',{outputFile:'artifacts/results.json'}]],
 use: {
  baseURL:process.env.BASE_URL || 'http://127.0.0.1:8000',
  headless: process.env.CI ? true : process.env.HEADLESS === '1',
  launchOptions: {
   slowMo,
  },
  trace:'on-first-retry',
  screenshot:'only-on-failure',
  video:'retain-on-failure'
 },
 projects:[{name:'chromium',use:{...devices['Desktop Chrome']}}]
});
