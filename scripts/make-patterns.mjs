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
//   node scripts/make-patterns.mjs --check  fail if _colors.scss doesn't hold them
import { readFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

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

// An 8-bit grey + alpha PNG: every pixel is the same grey, see-through
// except the given ones.
export function png({ size, pixels, rgb, alpha }) {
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
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const urls = Object.entries(PATTERNS).map(([name, tile]) => [
  name,
  `data:image/png;base64,${png(tile).toString('base64')}`,
]);

if (process.argv.includes('--check')) {
  const scss = readFileSync(new URL('../assets/scss/_colors.scss', import.meta.url), 'utf8');
  const missing = urls.filter(([, url]) => !scss.includes(url)).map(([name]) => name);
  if (missing.length) {
    console.error(
      `assets/scss/_colors.scss doesn't hold the current ${missing.join(', ')} tile: run node scripts/make-patterns.mjs and paste its URLs in.`,
    );
    process.exit(1);
  }
  console.log(`check-patterns: ${urls.length} tiles match _colors.scss`);
} else {
  for (const [name, url] of urls) console.log(`${name}: ${url}`);
}
