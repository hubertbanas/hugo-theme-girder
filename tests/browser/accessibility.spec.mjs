// axe's WCAG 2.2 A and AA rules on a page of each kind, in both color
// schemes. What axe can't see (focus order, wording) still needs a person.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from './fixtures.mjs';

const pages = {
  home: '',
  'home, right to left': 'ar/',
  page: 'about/history/',
  'page with a sidebar': 'about/offices/north/',
  section: 'services/',
  blocks: 'blocks/',
  charts: 'charts/',
  elements: 'elements/',
  gallery: 'gallery/',
  contact: 'contact/',
  projects: 'projects/',
  project: 'projects/sea-crossing/',
  blog: 'news/',
  post: 'news/new-bridge-contract/',
  terms: 'categories/',
  search: 'search/?q=bridge',
  blank: 'coming-soon/',
  'not found': 'no-such-page/',
};

for (const colorScheme of ['light', 'dark']) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme, contextOptions: { reducedMotion: 'reduce' } });
    for (const [name, path] of Object.entries(pages)) {
      test(name, async ({ page }) => {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        if (name === 'search')
          await expect(page.locator('.search-results__item')).not.toHaveCount(0);
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(
          violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
        ).toEqual([]);
      });
    }
  });
}
