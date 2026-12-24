// Fails if the places that state the oldest Hugo the theme supports
// disagree: hugo.toml's [module.hugoVersion] min (which Hugo itself reads,
// and ./site.sh build-min builds with), theme.toml's min_version (Hugo's
// theme gallery) and the README's Requirements.
//
// Usage: node scripts/check-hugo-version.mjs
import { readFileSync } from 'node:fs';

const sources = [
  ['hugo.toml', /^\s*min\s*=\s*"([0-9.]+)"/m],
  ['theme.toml', /^min_version\s*=\s*"([0-9.]+)"/m],
  ['README.md', /^- Hugo \*\*extended\*\* ([0-9.]+) or later/m],
];

const found = sources.map(([file, re]) => [file, readFileSync(file, 'utf8').match(re)?.[1]]);
const missing = found.filter(([, v]) => !v);
const versions = new Set(found.map(([, v]) => v));

if (missing.length || versions.size !== 1) {
  console.error('The minimum Hugo version must be stated, the same, in each of:');
  for (const [file, v] of found) console.error(`  - ${file}: ${v ?? 'not found'}`);
  process.exit(1);
}
console.log(`Minimum Hugo ${found[0][1]}, the same in ${found.map(([f]) => f).join(', ')}.`);
