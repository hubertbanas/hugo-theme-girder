// The tests' page: nothing leaves the machine (the map's tiles come back
// empty), and an error in a page's scripts, or a file it can't load, fails
// the test.
import { test as base, expect } from '@playwright/test';

export { expect };
export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const origin = new URL(baseURL).origin;
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400 && response.request().resourceType() !== 'document') {
        errors.push(`${response.status()} ${response.url()}`);
      }
    });
    await page.route(
      (url) => url.origin !== origin,
      (route) => route.fulfill({ status: 204 }),
    );
    await use(page);
    expect(errors).toEqual([]);
  },
});

export const isPhone = (testInfo) => testInfo.project.name === 'phone';
