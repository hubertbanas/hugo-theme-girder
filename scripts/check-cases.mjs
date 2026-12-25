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

const numbers = await read('numbers/index.html');
for (const value of ['1,500,000<', '1,500,000.5<', '12,345,678.9<', '2,000,000.0<']) {
  check(`a chart prints ${value.slice(0, -1)}`, numbers.includes(value));
}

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
