#!/usr/bin/env node
// Regenerates the raster images in src/static (social card and PNG icons).
// Development-only: needs Playwright with Chromium available on this machine.
// The output is committed, so Cloudflare never runs this script.
//   npm run build && node scripts/make-images.mjs

import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { compassSvg, skySvg } from '../src/compass.mjs';
import { html } from '../src/lib/html.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const out = join(root, 'src', 'static');

const css = (await readdir(join(dist, 'assets'))).find((f) => f.startsWith('styles.') && f.endsWith('.css'));
if (!css) throw new Error('Run `npm run build` first.');

const card = `<!doctype html>
${html`<html lang="es">
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="./assets/${css}">
  <style>
    html, body { width: 1200px; height: 630px; overflow: hidden; }
    .og { position: relative; width: 1200px; height: 630px; display: grid; grid-template-columns: 1fr 470px; align-items: center; padding: 0 70px 0 78px; }
    .og h1 { font-size: 70px; line-height: 1.02; margin-top: 26px; }
    .og .eyebrow { font-size: 15px; }
    .og__url { margin-top: 44px; font-family: var(--mono); font-size: 21px; letter-spacing: .06em; color: #fff; }
    .og__url span { color: var(--gold); }
    .og .dial { width: 400px; }
    .og .dial__stop-label { display: none; }
  </style>
</head>
<body>
  <div class="top og">
    ${skySvg()}
    <div>
      <p class="eyebrow eyebrow--light">Becas y grants internacionales</p>
      <h1><span>Encuentra tu <em>norte</em>.</span> <span>Estudia fuera con beca.</span></h1>
      <p class="og__url">studycompass<span>.cl</span> · postula desde Chile</p>
    </div>
    ${compassSvg([{ city: '', bearing: 38 }])}
  </div>
</body>
</html>`}`;

const tmp = join(dist, '_og.html');
await writeFile(tmp, card);

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(out, 'og.jpg'), type: 'jpeg', quality: 86 });

  const icon = await readFile(join(out, 'favicon.svg'), 'utf8');
  const square = icon.replace('rx="14"', 'rx="0"'); // full-bleed for iOS and Android masks
  const icons = [
    ['favicon-32.png', 32, icon, true],
    ['apple-touch-icon.png', 180, square, false],
    ['icon-192.png', 192, square, false],
    ['icon-512.png', 512, square, false],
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

console.log('Wrote og.jpg and icons to src/static/');
