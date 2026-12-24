// Fails unless every file that states a vendored library's version states
// the one in assets/third-party/versions.json.
//
// versions.json is the list Renovate watches (.github/renovate.json5): when
// a library has a new release, Renovate's pull request changes the version
// there, and this check fails on that pull request until the library's
// files are replaced with the new release's and the other mentions
// (CREDITS.md, a comment in a template) are updated too. So an update can't
// be merged half done. docs/development.md, "Vendored libraries", has the
// steps.
//
// In CREDITS.md the version must be in the library's own row of the table;
// in any other file, anywhere.
//
// Usage: node scripts/check-third-party.mjs
import { existsSync, readFileSync } from 'node:fs';

const LIST = 'assets/third-party/versions.json';
const { libraries } = JSON.parse(readFileSync(LIST, 'utf8'));
const problems = [];

for (const { name, version, folders, mentions } of libraries) {
  for (const folder of folders) {
    if (!existsSync(folder)) problems.push(`${name}: no folder ${folder}`);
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

if (problems.length) {
  console.error(problems.map((p) => `FAIL ${p}`).join('\n'));
  console.error(
    `\nEach library's files, and the places that name its version, must match ${LIST}` +
      ' (docs/development.md, "Vendored libraries").',
  );
  process.exit(1);
}
console.log(
  `Vendored libraries: ${libraries.map((l) => `${l.name} ${l.version}`).join(', ')}, as ${LIST} says.`,
);
