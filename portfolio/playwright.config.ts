// End-to-end tests for the built site, in real browser engines (npm run test:e2e).
// Runs against `astro preview` of dist/, so build first (npm run build). Neon is served at /,
// Paper at /v2 (locally there is no middleware, so both designs can be tested side by side).
// The live-site checks have their own config: playwright.live.config.ts (npm run test:live).
// Astro allows one preview server at a time: stop any other `astro preview` before running these.
import { defineConfig, devices } from '@playwright/test';

const PORT = 4329;
const CI = !!process.env.CI;

export default defineConfig({
  testDir: './e2e',
  testIgnore: /live\.spec\.ts/,
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 1 : 0,
  workers: CI ? 2 : undefined,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop-chrome', use: { ...devices['Desktop Chrome'] } },
    { name: 'desktop-firefox', use: { ...devices['Desktop Firefox'] } },
    // WebKit is the engine behind Safari on every iPhone and iPad
    { name: 'iphone', use: { ...devices['iPhone 14'] } },
    { name: 'android', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npm run preview -- --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !CI,
    timeout: 60_000,
  },
});
