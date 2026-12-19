#!/usr/bin/env node
// Tiny local preview server for ./dist (development only — production is served by Cloudflare).
//   node scripts/serve.mjs [port]

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = Number(process.argv[2]) || 4173;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

// Reuse the production Content-Security-Policy so local previews catch CSP mistakes.
async function securityHeaders() {
  try {
    const file = await readFile(join(dist, '_headers'), 'utf8');
    const csp = file.match(/^\s*Content-Security-Policy:\s*(.+)$/m)?.[1];
    // upgrade-insecure-requests would break plain-http localhost in some browsers.
    return csp ? { 'Content-Security-Policy': csp.replace(/;\s*upgrade-insecure-requests/, '') } : {};
  } catch {
    return {};
  }
}

const server = createServer(async (req, res) => {
  const headers = { 'X-Content-Type-Options': 'nosniff', ...(await securityHeaders()) };
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    let rel = normalize(decodeURIComponent(pathname));
    if (rel.endsWith(sep)) rel = join(rel, 'index.html');
    const file = join(dist, rel);
    // Never serve anything outside ./dist, and keep deploy-only files private.
    if (!file.startsWith(dist + sep) || rel === `${sep}_headers`) throw new Error('not found');
    const body = await readFile(file);
    res.writeHead(200, { ...headers, 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    const body = await readFile(join(dist, '404.html')).catch(() => 'Not found');
    res.writeHead(404, { ...headers, 'Content-Type': TYPES['.html'] });
    res.end(body);
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Preview: http://127.0.0.1:${port}`);
});
