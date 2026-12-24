// Compares two builds of a site (two public/ folders) and shows what
// changed: files added or removed, and a diff of each changed text file.
// For a change meant to leave the pages as they are (a refactor), no output
// is the proof; for one meant to change them, the diff is the review.
//
//   node scripts/compare-builds.mjs BEFORE AFTER
//
// ./site.sh compare uses it for the demo; any site that uses the theme can
// be checked the same way (docs/development.md). To keep the diff to what
// changed, the hash in a fingerprinted file's name (main.<sha256>.css) and
// integrity="sha256-…" values are masked: a changed stylesheet then shows as
// a change to the stylesheet, not to every page that links to it. Minified
// HTML, CSS, JS and JSON are split into lines first, so a change shows as a
// few lines rather than one long one. Other files are compared byte for
// byte.
//
// Exits 0 when the builds are the same, 1 when they differ, 2 on an error.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const [before, after] = process.argv.slice(2);
if (!before || !after) {
  console.error('Usage: node scripts/compare-builds.mjs BEFORE AFTER (two public/ folders)');
  process.exit(2);
}

const TEXT = /\.(html|xml|css|js|json|txt|svg|webmanifest|csv)$/;
const mask = (s) =>
  s.replace(/\.[0-9a-f]{64}\./g, '.HASH.').replace(/sha256-[A-Za-z0-9+/]{43}=/g, 'sha256-HASH');

// A text file's lines as they're compared: masked, and minified output
// broken up after tags, braces and semicolons.
function lines(path, text) {
  text = mask(text);
  if (/\.(html|xml|svg)$/.test(path)) return text.replace(/>\s*</g, '>\n<');
  if (/\.(css|js)$/.test(path)) return text.replace(/([{};])/g, '$1\n');
  if (path.endsWith('.json')) {
    try {
      return JSON.stringify(JSON.parse(text), null, 1);
    } catch {
      return text;
    }
  }
  return text;
}

// A build's files by their masked path. Two files whose paths are the same
// once masked (unlikely) are told apart by a #2, #3 … in the order found.
function files(root) {
  const out = new Map();
  let names;
  try {
    names = readdirSync(root, { recursive: true, withFileTypes: true });
  } catch (error) {
    console.error(`${root}: ${error.message}`);
    process.exit(2);
  }
  const paths = names
    .filter((d) => d.isFile())
    .map((d) =>
      join(d.parentPath, d.name)
        .slice(root.length)
        .replace(/^[/\\]+/, ''),
    )
    .map((p) => p.split('\\').join('/'))
    .sort();
  for (const path of paths) {
    let key = mask(path);
    for (let n = 2; out.has(key); n++) key = `${mask(path)}#${n}`;
    out.set(key, join(root, path));
  }
  return out;
}

const a = files(before);
const b = files(after);
const added = [...b.keys()].filter((k) => !a.has(k));
const removed = [...a.keys()].filter((k) => !b.has(k));
const changed = [];
const work = mkdtempSync(join(tmpdir(), 'compare-builds-'));

try {
  for (const [key, fileA] of a) {
    const fileB = b.get(key);
    if (!fileB) continue;
    const bytesA = readFileSync(fileA);
    const bytesB = readFileSync(fileB);
    if (bytesA.equals(bytesB)) continue;
    if (!TEXT.test(key)) {
      changed.push({ key });
      continue;
    }
    const textA = lines(key, bytesA.toString('utf8'));
    const textB = lines(key, bytesB.toString('utf8'));
    if (textA === textB) continue; // only a masked hash differs
    for (const [side, text] of [
      ['before', textA],
      ['after', textB],
    ]) {
      const out = join(work, side, key);
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, text.endsWith('\n') ? text : `${text}\n`);
    }
    changed.push({ key, text: true });
  }

  for (const key of removed) console.log(`removed  ${key}`);
  for (const key of added) console.log(`added    ${key}`);
  for (const { key, text } of changed) console.log(`changed  ${key}${text ? '' : ' (binary)'}`);

  if (changed.some((c) => c.text)) {
    console.log('');
    let diff = '';
    try {
      execFileSync('diff', ['-ru', 'before', 'after'], { cwd: work, encoding: 'utf8' });
    } catch (error) {
      if (error.status !== 1) throw error;
      diff = error.stdout;
    }
    // Without the temporary files' times, which say nothing here.
    process.stdout.write(diff.replace(/^((?:---|\+\+\+) \S+)\t.*$/gm, '$1'));
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

const total = added.length + removed.length + changed.length;
if (total) {
  console.error(
    `\n${total} file(s) differ: ${changed.length} changed, ${added.length} added, ${removed.length} removed (of ${a.size} before, ${b.size} after).`,
  );
  process.exit(1);
}
console.log(`The builds are the same: ${a.size} files.`);
