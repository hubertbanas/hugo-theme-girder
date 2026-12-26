// Checks what the cases in tests/cases/ came out as in its build
// (tests/cases/public/). Run after a build with the same baseURL:
//   ./site.sh build-cases
import { readFile } from 'node:fs/promises';

const base = new URL(process.env.SITE_URL || 'https://example.org/hugo-theme-girder/').pathname;
const root = new URL('../tests/cases/public/', import.meta.url);
// Without the quotes that --minify leaves out where it can.
const read = async (file) => (await readFile(new URL(file, root), 'utf8')).replace(/"/g, '');

const problems = [];
let checks = 0;
function check(name, ok) {
  checks++;
  if (!ok) problems.push(name);
}

const files = await read('files/index.html');
const has = (name, text) => check(`${name}: no ${text}`, files.includes(text));
has('a link to a page keeps its query', `href=${base}numbers/?q=a#b`);
has('a link to a bundle file', `<a href=${base}files/notes.txt>Bundle file</a>`);
has('a link to a bundle file with ./', `href=${base}files/notes.txt#end`);
has('a link to a static file', `<a href=${base}images/static.svg>`);
has('a link to a static file with %, # and a space in its name', `images/50%25%20C%23.svg>`);
has('an image in the bundle', `<img src=${base}files/photo.svg`);
has('an image with a space in its name', `<img src=${base}files/site%20plan.svg`);
has('an image under static/', `<img src=${base}images/static.svg`);
has('an image under assets/', `<img src=${base}images/asset.svg`);
has("an image's title", 'title=A title');
has("an image's alt text, escaped once", 'alt=Bundle “image” & more');
check(
  'a download elsewhere opens in a new tab and says so',
  /<a href=https:\/\/example\.com\/report\.pdf target=_blank rel=noopener>Elsewhere<span class=sr-only>/.test(
    files,
  ),
);
check('a download here opens in the same tab', files.includes(`notes.txt>Here</a>`));

has(
  'a // link goes to the other site, in a new tab',
  '<a href=//example.com/numbers/ target=_blank rel=noopener>',
);
check(
  'a download with a # in its name keeps the name and type',
  /Plan%20%232\.pdf>Plan #2\.pdf<.*?download__meta>PDF, /s.test(files),
);

has('a phone link in Markdown', '<a href=tel:5550100>Call</a>');
has('a phone link on a button', '<a href=tel:5550101 class=btn');
has('a phone link on a card', '<a href=tel:5550102>');
check(
  'a menu entry can be a phone link',
  (await read('de/index.html')).includes('<a href=tel:5550103'),
);
check(
  'a social link and a header box can be phone links',
  /<a href=tel:5550104>/.test(files) && /<a href=sms:5550105 class=header-info__box>/.test(files),
);

const contact = await read('contact/index.html');
for (const number of ['+442079460018', '5550106;ext=2', '5550107;ext=34', '5550108000;ext=5']) {
  check(`a phone number dials ${number}`, contact.includes(`<a href=tel:${number}>`));
}
check(
  "an SVG map pin is as tall as Leaflet's, in its own shape",
  contact.includes('data-pin-width=27 data-pin-height=41'),
);

const work = await read('work/index.html');
check(
  'categories that differ only in a sign have a button each',
  work.includes('data-category=C>') &&
    work.includes('data-category=C%23>') &&
    work.includes('data-categories=C C%23'),
);
check(
  "a button in a project's details brings its style",
  (await read(/<link rel=stylesheet href=([^\s>]+)/.exec(work)[1].slice(base.length))).includes(
    '.page-content .btn{',
  ),
);

check(
  'a detail without a value is empty',
  /<dt>No value yet<\/dt><dd><\/dd>/.test(await read('work/one/index.html')),
);

const numbers = await read('numbers/index.html');
for (const value of ['1,500,000<', '1,500,000.5<', '12,345,678.9<', '2,000,000.0<']) {
  check(`a chart prints ${value.slice(0, -1)}`, numbers.includes(value));
}

check(
  "a line chart's scale prints every decimal of its steps",
  ['0.00', '0.25', '0.50', '0.75', '1.00'].every((tick) => numbers.includes(`>${tick}</text>`)),
);
check('a line over its max stays on the chart', !/points=[^>]*,-/.test(numbers));
check('a label can be a number, 0 too', numbers.includes('A label of zero. 0: 7; 1: 3'));
check('a highlight can be a number, for a label from a CSV', /chart__strong>2024</.test(numbers));
check('a value can have thousands separators', numbers.includes('Text: 12,500'));
check(
  "a favicon with a slash in front keeps the site's sub-path",
  files.includes(`<link rel=icon href=${base}images/static.svg`),
);

check(
  "a photo's caption is text for the viewer, which takes HTML",
  /data-title=[^>]*&amp;lt;b &amp;amp; width/.test(await read('photos/index.html')),
);

// A phone photo (400 x 200, EXIF orientation 6: to be turned to 200 x 400).
const turned = await read('turned/index.html');
check(
  'a phone photo is turned as its EXIF says, and its shape with it',
  /<img src=[^ ]+turned\/phone_hu_[0-9a-f]+\.webp width=200 height=400/.test(turned),
);

// Pictures in a page's own bundle, wherever its front matter names one.
const pictures = await read('pictures/index.html');
for (const [name, key] of [
  ['image', 'an image'],
  ['logo-image', 'a logo_image'],
  ['figure', 'a figure'],
  ['card', "a card's image"],
  ['featured', 'a featured image'],
  ['logo', "a logos block's image"],
]) {
  check(
    `${key} in the page's bundle`,
    new RegExp(`<img src=${base}pictures/${name}\\.[0-9a-f]+\\.svg`).test(pictures),
  );
}
check(
  'a card without a link has no link, and its picture none',
  pictures.includes('page-box__title>Unlinked card<') &&
    pictures.includes('<span class=page-box__picture>'),
);
check(
  "an icon in a block's text brings its style",
  (await read(/<link rel=stylesheet href=([^\s>]+)/.exec(pictures)[1].slice(base.length))).includes(
    '.icon-inline',
  ),
);
check(
  "a slide's image beside the home page",
  new RegExp(`<img src=${base}slide\\.[0-9a-f]+\\.svg`).test(await read('index.html')),
);

check(
  'a slide with only a picture has no heading and no caption',
  !/carousel__(caption|heading)/.test(await read('de/index.html')),
);

// Pages without a date, and a blog's second page.
const log = await read('log/index.html');
const log2 = await read('log/page/2/index.html');
check('a dated post shows its date', log.includes('datetime=2026-01-02'));
check('a list of authors is joined', log.includes('By Ann, Bob<'));
check('an undated post is on the second page', log2.includes('Undated post'));
for (const [name, html] of [
  ['its card', log2],
  ['its page', await read('log/undated/index.html')],
]) {
  check(`an undated post shows no date on ${name}`, !html.includes('0001-01-01'));
}
check("a blog's first page has a plain title", log.includes('<title>Log – Cases</title>'));
check("a blog's second page says so", log2.includes('<title>Log – Page 2 – Cases</title>'));

// Links to other sites say that they open in a new tab only to screen
// readers, on the page itself.
const feed = await read('log/index.xml');
check('a feed has the posts', feed.includes('https://example.com/'));
for (const [name, text] of [
  ['a card', log],
  ['a feed', feed],
]) {
  check(`${name} doesn't say (opens in a new tab)`, !text.includes('opens in a new tab)'));
}

const notFound = await read('404.html');
check(
  "the 404 page's sidebar lists the top pages, not every page",
  notFound.includes(`<li><a href=${base}log/>`) && !notFound.includes('log/dated/'),
);
check("the 404 page's title is the theme's", notFound.includes('<title>Page not found – Cases<'));
check('no menu, no menu button or bar', !/navbar__toggle|<nav class=navbar/.test(log));
check(
  'a menu entry with no page is a heading that takes focus, not a link',
  (await read('de/index.html')).includes('<a tabindex=0 class=navbar__link>Heading<'),
);
check(
  'a .ttf font is preloaded as one',
  /<link rel=preload href=[^ ]+\.ttf as=font type=font\/ttf/.test(await read('de/index.html')),
);

// Each language's own language code, colors and fonts.
for (const [page, lang, font, color] of [
  ['index.html', 'en', 'First Font', '#112233'],
  ['de/index.html', 'de-DE', 'Second Font', '#445566'],
]) {
  const html = await read(page);
  check(`${page}: <html lang=${lang}>`, html.includes(`<html lang=${lang}>`));
  const href = /<link rel=stylesheet href=([^\s>]+)/.exec(html)?.[1] ?? '';
  const css = href.startsWith(base) ? await read(href.slice(base.length)) : '';
  check(`${page}: its stylesheet has ${font}`, css.includes(font));
  check(`${page}: its stylesheet has ${color}`, css.includes(color));
}

if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  process.exit(1);
}
console.log(`tests/cases/public/: ${checks} checks passed.`);
