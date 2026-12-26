// What the theme's scripts (assets/js/) do, on the demo.
import { expect, isPhone, test } from './fixtures.mjs';

test('no page is wider than the window', async ({ page }) => {
  for (const path of ['', 'ar/', 'charts/', 'blocks/', 'elements/', 'gallery/', 'news/']) {
    await page.goto(path);
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(extra, path || 'home').toBe(0);
  }
});

test.describe('menu', () => {
  test('phone: MENU opens it, and a submenu button its submenu', async ({ page }, testInfo) => {
    test.skip(!isPhone(testInfo));
    await page.goto('');
    const menu = page.locator('#primary-menu');
    const button = page.getByRole('button', { name: 'MENU', exact: true });
    await expect(menu).toBeHidden();
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).toBeVisible();

    const link = menu.getByRole('link', { name: 'Structural Design' });
    const caret = page.getByRole('button', { name: 'Show Services submenu' });
    await expect(link).toBeHidden();
    await caret.click();
    await expect(link).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(link).toBeHidden();
    await expect(caret).toBeFocused();

    await button.click();
    await expect(menu).toBeHidden();
  });

  test('phone: opened before the page has loaded, it stays open', async ({ page }, testInfo) => {
    test.skip(!isPhone(testInfo));
    let load;
    const loading = new Promise((resolve) => (load = resolve));
    await page.route('**/*.webp', async (route) => {
      await loading;
      await route.continue();
    });
    await page.goto('', { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: 'MENU', exact: true }).click();
    load();
    await page.waitForLoadState('load');
    await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 100)));
    await expect(page.locator('#primary-menu')).toBeVisible();
  });

  test('wide touch screen: a tap opens a submenu, the next follows the link', async ({
    page,
  }, testInfo) => {
    test.skip(!isPhone(testInfo));
    await page.setViewportSize({ width: 1180, height: 820 });
    await page.goto('');
    const services = page.locator('#primary-menu').getByRole('link', { name: 'Services' });
    await services.tap();
    await expect(
      page.locator('#primary-menu').getByRole('link', { name: 'Structural Design' }),
    ).toBeVisible();
    await services.tap();
    await expect(page).toHaveURL(/\/services\/$/);
  });

  test('desktop: focus opens a submenu, and Escape closes it', async ({ page }, testInfo) => {
    test.skip(isPhone(testInfo));
    await page.goto('');
    const services = page.locator('#primary-menu').getByRole('link', { name: 'Services' });
    const link = page.locator('#primary-menu').getByRole('link', { name: 'Structural Design' });
    await services.focus();
    await expect(link).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(link).toBeHidden();
    await expect(services).toBeFocused();
  });

  test('desktop: a submenu at the edge opens to the other side', async ({ page }, testInfo) => {
    test.skip(isPhone(testInfo));
    await page.setViewportSize({ width: 992, height: 800 });
    await page.goto('');
    // The demo's third level is in the middle of the menu: move it to the end.
    await page.evaluate(() => {
      const menu = document.getElementById('primary-menu');
      menu.append(menu.querySelector('.navbar__subitem--dropdown').closest('.navbar__item'));
      window.dispatchEvent(new Event('resize'));
    });
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(extra).toBe(0);
    await page.locator('#primary-menu').getByRole('link', { name: 'About' }).hover();
    await page.locator('#primary-menu').getByRole('link', { name: 'Offices' }).hover();
    await expect(
      page.locator('#primary-menu').getByRole('link', { name: 'North Office' }),
    ).toBeInViewport({ ratio: 1 });
  });

  test('desktop: it stays in view as the page scrolls', async ({ page }, testInfo) => {
    test.skip(isPhone(testInfo));
    await page.goto('');
    await page.mouse.wheel(0, 900);
    await expect(page.locator('.site-header')).toHaveClass(/is-stuck/);
    await expect(page.locator('.navbar')).toBeInViewport();
  });
});

test.describe('carousel', () => {
  test('moves by itself until it is paused', async ({ page }) => {
    await page.clock.install();
    await page.goto('');
    const active = page.locator('.carousel__slide.is-active');
    await expect(active).toHaveAccessibleName('1 of 4');
    await page.clock.runFor(6000);
    await expect(active).toHaveAccessibleName('2 of 4');
    await page.getByRole('button', { name: 'Pause slides' }).click();
    await page.mouse.move(0, 0);
    await page.clock.runFor(20000);
    await expect(active).toHaveAccessibleName('2 of 4');
    await expect(page.getByRole('button', { name: 'Play slides' })).toBeVisible();
  });

  test('its arrows go both ways, around the ends', async ({ page }) => {
    await page.goto('');
    const active = page.locator('.carousel__slide.is-active');
    await page.getByRole('button', { name: 'Previous slide' }).click();
    await expect(active).toHaveAccessibleName('4 of 4');
    await expect(page.locator('.carousel__slide.is-entering')).toHaveCount(0);
    await page.getByRole('button', { name: 'Next slide' }).click();
    await expect(active).toHaveAccessibleName('1 of 4');
  });

  test('starts paused for visitors who prefer less motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('');
    await expect(page.getByRole('button', { name: 'Play slides' })).toBeVisible();
  });
});

test('the color scheme button changes the page and is remembered', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');
  const background = () =>
    page.evaluate(
      () => getComputedStyle(document.querySelector('.boxed-container')).backgroundColor,
    );
  const light = await background();
  await page.getByRole('button', { name: 'Color scheme: automatic' }).click();
  await expect(page.getByRole('button', { name: 'Color scheme: dark' })).toBeVisible();
  const dark = await background();
  expect(dark).not.toBe(light);
  await page.goto('about/');
  await expect(page.locator('html')).toHaveAttribute('data-color-scheme', 'dark');
  expect(await background()).toBe(dark);
});

test.describe('search', () => {
  test('finds pages, marks the words and says how many', async ({ page }) => {
    await page.goto('search/');
    await page.locator('main').getByRole('searchbox').fill('bridge');
    await page.locator('main').getByRole('button', { name: 'Search' }).click();
    await expect(page.locator('[data-search-status]')).toHaveText(/^\d+ results? for “bridge”$/);
    await expect(page.locator('.search-results mark').first()).toHaveText(/bridge/i);
    await expect(page).toHaveURL(/\?q=bridge$/);
  });

  test('says when there is nothing', async ({ page }) => {
    await page.goto('search/?q=zzzzzz');
    await expect(page.locator('[data-search-status]')).toHaveText('No results for “zzzzzz”');
  });

  test('shows the words as typed, whatever they are', async ({ page }) => {
    await page.goto(`search/?q=${encodeURIComponent('$& zzzzzz')}`);
    await expect(page.locator('[data-search-status]')).toHaveText('No results for “$& zzzzzz”');
  });

  test('tries again after its index failed to load', async ({ page }) => {
    await page.route('**/search-index*.json', (route) => route.abort(), { times: 1 });
    await page.goto('search/?q=bridge');
    const status = page.locator('[data-search-status]');
    await expect(status).toHaveText(/try again later/);
    await page.locator('main').getByRole('button', { name: 'Search' }).click();
    await expect(status).toHaveText(/^\d+ results? for “bridge”$/);
  });

  test('works from the 404 page', async ({ page }) => {
    await page.goto('no-such-page/');
    await page.locator('main').getByRole('searchbox').fill('harbor');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/search\/\?q=harbor$/);
    await expect(page.locator('.search-results__item')).not.toHaveCount(0);
  });
});

test('the project buttons show one category at a time', async ({ page }) => {
  await page.goto('projects/');
  const cards = page.locator('.project-card:visible');
  const all = await cards.count();
  const button = page.locator('.projects__filter-button').nth(1);
  await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
  expect(await cards.count()).toBeLessThan(all);
  await expect(page.locator('[data-projects-status]')).toHaveText(/projects? shown$/);
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await expect(cards).toHaveCount(all);
});

test('on paper, a title on a photo is printed without the photo', async ({ page }) => {
  for (const [path, photo] of [
    ['about/history/', '.page-header__image'],
    ['coming-soon/', '.blank-page__image'],
  ]) {
    await page.emulateMedia({ media: 'screen' });
    await page.goto(path);
    await expect(page.locator(photo)).toBeVisible();
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator(photo)).toBeHidden();
  }
});

test("a chart's legend and numbers keep their own spacing and side", async ({ page }) => {
  await page.goto('charts/');
  const style = (selector, property) =>
    page
      .locator(selector)
      .first()
      .evaluate((element, name) => getComputedStyle(element)[name], property);
  expect(await style('.chart__split + .chart__legend', 'marginTop')).toBe('12px');
  expect(await style('.chart__note', 'marginTop')).toBe('10px');
  expect(await style('.chart__data td', 'textAlign')).toBe('end');
});

test("a list of pages has its own headings, not the text's", async ({ page }) => {
  await page.goto('about/');
  const title = page.locator('.page-list__title').first();
  const style = (name, pseudo) =>
    title.evaluate((element, [n, p]) => getComputedStyle(element, p)[n], [name, pseudo]);
  expect(await style('fontSize')).toBe('16px');
  expect(await style('borderBottomWidth')).toBe('0px');
  expect(await style('content', '::after')).toBe('none');
});

test('a gallery photo opens in the photo viewer', async ({ page }) => {
  await page.goto('gallery/');
  await page.locator('a.glightbox').first().click();
  const viewer = page.getByRole('dialog', { name: 'Photo viewer' });
  await expect(viewer).toBeVisible();
  await expect(viewer.locator('.gslide.current img')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
});

test('the contact page draws its map', async ({ page }) => {
  await page.goto('contact/');
  await expect(page.locator('.leaflet-marker-icon')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Zoom in' })).toBeVisible();
});

test('the countdown counts down', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.goto('coming-soon/');
  const seconds = page.locator('[data-unit="seconds"]');
  await expect(seconds).toBeVisible();
  const before = await seconds.textContent();
  await page.clock.runFor(1000);
  await expect(seconds).not.toHaveText(before);
});
