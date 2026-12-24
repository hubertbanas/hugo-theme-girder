// Serves the demo's build under the sub-path of the address it's for, as
// GitHub Pages does, for the browser tests (playwright.config.mjs starts it).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../exampleSite/public', import.meta.url));
const base = new URL(process.env.SITE_URL || 'https://example.org/hugo-theme-girder/').pathname;
const types = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const send = async (status, path) => {
    const body = await readFile(path);
    response.writeHead(status, {
      'content-type': types[extname(path)] ?? 'application/octet-stream',
    });
    response.end(body);
  };
  try {
    if (!pathname.startsWith(base)) throw new Error('outside the site');
    const path = normalize(join(root, decodeURI(pathname.slice(base.length)) || '/'));
    if (path !== root && !path.startsWith(root + sep)) throw new Error('outside the folder');
    await send(200, pathname.endsWith('/') ? join(path, 'index.html') : path);
  } catch {
    await send(404, join(root, '404.html')).catch(() => response.writeHead(404).end());
  }
}).listen(4173, '127.0.0.1');
