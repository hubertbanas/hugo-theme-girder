// Writes the background patterns' PNG tiles, as the data: URLs that
// assets/scss/_colors.scss holds: thin lines rising left to right, 8px for
// the page background, 16px with 2px lines for the title band.
//
// The tiles are see-through apart from the lines, which are black (light
// scheme) or white (dark scheme) at a low opacity, so they lay a slightly
// darker or lighter shade over whatever color is underneath: a site's own
// colors keep their pattern. Over the light scheme's white backdrop, black at
// 22/255 is #e9e9e9; white at 10/255 is the dark scheme's 4% lighter shade.
//
// They're raster images, not SVG, because WebKit (Safari) redraws an SVG
// tile for every copy of it: on a busy device a page-sized SVG pattern stops
// the page from drawing at all.
//
//   node scripts/make-patterns.mjs          print the URLs
//   node scripts/make-patterns.mjs --check  fail if _colors.scss's tiles differ
//
// The check compares the tiles' pixels, not their bytes: zlib builds (Node
// versions) compress the same pixels differently.
import { readFileSync } from 'node:fs';
import { deflateSync, inflateSync } from 'node:zlib';

// The opaque pixels, as [x, y].
const narrow = Array.from({ length: 8 }, (_, i) => [7 - i, i]);
const wide = [
  [0, 0],
  [0, 15],
  ...Array.from({ length: 15 }, (_, i) => [
    [15 - i, i],
    [15 - i, i + 1],
  ]).flat(),
];

export const PATTERNS = {
  'lines-light': { size: 8, pixels: narrow, rgb: 0, alpha: 22 },
  'lines-dark': { size: 8, pixels: narrow, rgb: 255, alpha: 10 },
  // Over the light scheme's #f2f2f2 band, black at 9/255 is #e9e9e9.
  'lines-wide-light': { size: 16, pixels: wide, rgb: 0, alpha: 9 },
  'lines-wide-dark': { size: 16, pixels: wide, rgb: 255, alpha: 10 },
};

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(bytes) {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])), 0);
  return Buffer.concat([head, data, crc]);
}

const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

// An 8-bit grey + alpha image: its header, and its rows (each after a 0,
// "no filter"). Every pixel is the same grey, see-through except the given
// ones.
function image({ size, pixels, rgb, alpha }) {
  const rows = Buffer.alloc(size * (1 + size * 2));
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) rows[y * (1 + size * 2) + 1 + x * 2] = rgb;
  }
  for (const [x, y] of pixels) rows[y * (1 + size * 2) + 1 + x * 2 + 1] = alpha;
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8; // bit depth
  header[9] = 4; // grey + alpha
  return { header, rows };
}

export function png(tile) {
  const { header, rows } = image(tile);
  return Buffer.concat([
    SIGNATURE,
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// A PNG's header and its rows, uncompressed.
function decode(bytes) {
  if (!bytes.subarray(0, 8).equals(SIGNATURE)) throw new Error('not a PNG');
  let header = Buffer.alloc(0);
  const data = [];
  for (let at = 8; at < bytes.length;) {
    const length = bytes.readUInt32BE(at);
    const type = bytes.toString('ascii', at + 4, at + 8);
    const body = bytes.subarray(at + 8, at + 8 + length);
    if (type === 'IHDR') header = body;
    if (type === 'IDAT') data.push(body);
    at += 12 + length;
  }
  return { header, rows: inflateSync(Buffer.concat(data)) };
}

// Whether _colors.scss's $<name> holds this tile: same size and pixels.
function holds(scss, name, tile) {
  const found = new RegExp(String.raw`\$${name}: url\('data:image/png;base64,([^']+)'\)`).exec(
    scss,
  );
  if (!found) return false;
  const want = image(tile);
  let got;
  try {
    got = decode(Buffer.from(found[1], 'base64'));
  } catch {
    return false; // not a PNG, or its data is broken
  }
  return got.header.equals(want.header) && got.rows.equals(want.rows);
}

if (process.argv.includes('--check')) {
  const scss = readFileSync(new URL('../assets/scss/_colors.scss', import.meta.url), 'utf8');
  const wrong = Object.entries(PATTERNS)
    .filter(([name, tile]) => !holds(scss, name, tile))
    .map(([name]) => `$${name}`);
  if (wrong.length) {
    console.error(
      `assets/scss/_colors.scss: ${wrong.join(', ')} missing or not the right tile: run node scripts/make-patterns.mjs and paste its URLs in.`,
    );
    process.exit(1);
  }
  console.log(`check-patterns: ${Object.keys(PATTERNS).length} tiles match _colors.scss`);
} else {
  for (const [name, tile] of Object.entries(PATTERNS)) {
    console.log(`${name}: data:image/png;base64,${png(tile).toString('base64')}`);
  }
}
