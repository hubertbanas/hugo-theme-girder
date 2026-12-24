// The browser tests (tests/browser/), on the demo's build
// (exampleSite/public/): ./site.sh build, then ./site.sh test. SITE_URL is
// the address the build is for, as for npm run check:build; a small server
// (tests/browser/server.mjs) serves it here under the same sub-path.
import { defineConfig } from '@playwright/test';

const site = process.env.SITE_URL || 'https://example.org/hugo-theme-girder/';
const base = `http://127.0.0.1:4173${new URL(site).pathname}`;

export default defineConfig({
  testDir: 'tests/browser',
  outputDir: 'test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: { baseURL: base, browserName: 'chromium', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1366, height: 900 } } },
    { name: 'phone', use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
  ],
  webServer: { command: 'node tests/browser/server.mjs', url: base, reuseExistingServer: false },
});
