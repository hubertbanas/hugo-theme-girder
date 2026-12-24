// Checks the vendored libraries against assets/third-party/versions.json,
// the list Renovate watches (.github/renovate.json5). When a library has a
// new release, Renovate's pull request changes its version there and
// nothing else, so these checks fail on it until the update is done:
// docs/development.md, "Vendored libraries", has the steps.
//
//   node scripts/check-third-party.mjs            (npm run check:third-party)
//     - every file in a library's folders is one of its listed files, and
//       each listed file exists,
//     - every file in its mentions states its version: in CREDITS.md, in
//       the library's own row of the table; elsewhere, anywhere.
//   node scripts/check-third-party.mjs --release  (npm run check:vendored)
//     - the same, then each library's release is downloaded from the npm
//       registry, checked against the registry's integrity hash, and every
//       listed file must be the same, byte for byte, as the release's file
//       it names. So a file that wasn't replaced fails, even one, such as
//       Bootstrap Icons' sprite, that doesn't state its version.
//
// Needs the network and tar for --release.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const LIST = 'assets/third-party/versions.json';
const release = process.argv.includes('--release');
const { libraries } = JSON.parse(readFileSync(LIST, 'utf8'));
const problems = [];

for (const { name, version, folders, files, mentions } of libraries) {
  const listed = Object.keys(files);
  for (const folder of folders) {
    if (!existsSync(folder)) {
      problems.push(`${name}: no folder ${folder}`);
      continue;
    }
    for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const path = join(entry.parentPath, entry.name).split('\\').join('/');
      if (!listed.includes(path)) problems.push(`${name}: ${path} isn't in ${LIST}'s files`);
    }
  }
  for (const path of listed) {
    if (!existsSync(path)) problems.push(`${name}: no file ${path}`);
  }
  for (const file of mentions) {
    if (!existsSync(file)) {
      problems.push(`${name}: no file ${file}`);
      continue;
    }
    const text = readFileSync(file, 'utf8');
    if (file === 'CREDITS.md') {
      const row = text.split('\n').find((line) => line.startsWith(`| [${name}](`));
      if (!row) problems.push(`${name}: no row in CREDITS.md's table`);
      else if (!row.split('|').some((cell) => cell.trim() === version)) {
        problems.push(`${name}: CREDITS.md's row doesn't say ${version}`);
      }
    } else if (!text.includes(version)) {
      problems.push(`${name}: ${file} doesn't mention ${version}`);
    }
  }
}

// The release's package, unpacked in a temporary folder (only read, never
// run). Returns the folder, or throws.
async function unpack(pkg, version, work) {
  const meta = await fetch(`https://registry.npmjs.org/${pkg}/${version}`);
  if (!meta.ok) throw new Error(`the npm registry has no ${pkg}@${version} (${meta.status})`);
  const { dist } = await meta.json();
  const response = await fetch(dist.tarball);
  if (!response.ok) throw new Error(`downloading ${dist.tarball}: ${response.status}`);
  const tarball = Buffer.from(await response.arrayBuffer());
  const [algorithm, expected] = dist.integrity.split(/-(.*)/s);
  const actual = createHash(algorithm).update(tarball).digest('base64');
  if (actual !== expected)
    throw new Error(`${dist.tarball} doesn't match the registry's integrity`);
  const dir = join(work, pkg);
  const file = join(work, `${pkg}.tgz`);
  writeFileSync(file, tarball);
  mkdirSync(dir, { recursive: true });
  execFileSync('tar', ['-xzf', file, '-C', dir]);
  return join(dir, 'package');
}

if (release && !problems.length) {
  const work = mkdtempSync(join(tmpdir(), 'check-third-party-'));
  try {
    for (const { name, package: pkg, version, files } of libraries) {
      let dir;
      try {
        dir = await unpack(pkg, version, work);
      } catch (error) {
        problems.push(`${name}: ${error.message}`);
        continue;
      }
      for (const [path, from] of Object.entries(files)) {
        const source = join(dir, from);
        if (!existsSync(source)) {
          problems.push(`${name} ${version}: the release has no ${from} (for ${path})`);
        } else if (!readFileSync(source).equals(readFileSync(path))) {
          problems.push(`${name}: ${path} isn't ${version}'s ${from}`);
        }
      }
    }
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  console.error(
    `\nEach library's files, and the places that name its version, must match ${LIST}` +
      ' (docs/development.md, "Vendored libraries").',
  );
  process.exit(1);
}
const summary = libraries.map((l) => `${l.name} ${l.version}`).join(', ');
console.log(
  release
    ? `Vendored libraries: ${summary}; every file is the release's own.`
    : `Vendored libraries: ${summary}, as ${LIST} says.`,
);
