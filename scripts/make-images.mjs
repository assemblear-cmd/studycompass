#!/usr/bin/env node
// Regenerates the raster images in src/static (a social card per language and the PNG icons).
// Development-only: needs Playwright with Chromium available on this machine.
// The output is committed, so Cloudflare never runs this script.
//   npm run build && node scripts/make-images.mjs

import { readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { locales } from '../src/i18n/index.mjs';
import { ogImage } from '../src/page.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const out = join(root, 'src', 'static');

const card = (t) => `<!doctype html>
<html lang="${t.htmlLang}">
<head>
  <meta charset="utf-8">
  <style>
    body { margin: 0; width: 1200px; height: 630px; box-sizing: border-box; padding: 80px; background: #fff; color: #000;
      font-family: system-ui, 'Helvetica Neue', Arial, sans-serif; display: flex; flex-direction: column; justify-content: space-between; }
    h1 { margin: 0; max-width: 900px; font-size: 84px; font-weight: 600; line-height: 1.05; letter-spacing: -0.02em; }
    p { margin: 0; font-size: 30px; font-weight: 700; }
  </style>
</head>
<body>
  <h1>${t.h1}</h1>
  <p>studycompass.cl</p>
</body>
</html>`;

const tmp = join(dist, '_og.html');

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const t of locales) {
    await writeFile(tmp, card(t));
    await page.goto(pathToFileURL(tmp).href);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: join(out, ogImage(t)), type: 'jpeg', quality: 86 });
  }

  const icon = await readFile(join(out, 'favicon.svg'), 'utf8');
  const icons = [
    ['favicon-32.png', 32, icon, false],
    ['apple-touch-icon.png', 180, icon, false],
    ['icon-192.png', 192, icon, false],
    ['icon-512.png', 512, icon, false],
  ];
  for (const [name, size, svg, transparent] of icons) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(
      `<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`,
    );
    await page.screenshot({ path: join(out, name), omitBackground: transparent });
  }
} finally {
  await browser.close();
  await rm(tmp, { force: true });
}

console.log('Wrote the social cards and icons to src/static/');
