// Health check of the live site (npm run test:live). Read-only: it never signs in or changes
// anything. GitHub Actions runs it every morning, so a broken page or a missing security header
// shows up as a failed run (GitHub emails the repository owner).
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: /live\.spec\.ts/,
  retries: 2, // the network to the live site can blip; a real failure fails all three tries
  reporter: process.env.CI ? [['github'], ['list']] : [['list']],
  use: { baseURL: 'https://theabhinavsaxena.in', ...devices['Desktop Chrome'] },
});
