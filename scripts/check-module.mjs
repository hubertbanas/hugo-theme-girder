// Fails if a file the theme needs would be missing when a site imports it as
// a Hugo Module. Hugo downloads modules with Go, and Go's module zips leave
// out every file under a vendor/ folder and every folder with its own go.mod
// (a nested module), whatever the theme's git repo holds.
//
// Usage: node scripts/check-module.mjs   (checks every file git tracks)
import { execFileSync } from 'node:child_process';

const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' })
  .split('\0')
  .filter(Boolean);

const nested = files.filter((f) => f.endsWith('/go.mod')).map((f) => f.slice(0, -'go.mod'.length));
const dropped = files.filter(
  (f) => /(^|\/)vendor\//.test(f) || nested.some((dir) => f.startsWith(dir)),
);

if (dropped.length) {
  console.error(
    `${dropped.length} file(s) would be left out of the Hugo Module download (under a vendor/ folder or a nested go.mod):`,
  );
  for (const f of dropped.slice(0, 20)) console.error(`  - ${f}`);
  if (dropped.length > 20) console.error(`  … and ${dropped.length - 20} more`);
  console.error('Rename the folder, and mount it at the old path in hugo.toml if needed.');
  process.exit(1);
}
console.log(`All ${files.length} tracked files would be in the Hugo Module download.`);
