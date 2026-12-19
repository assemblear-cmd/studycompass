#!/usr/bin/env node
// Static site generator for studycompass.cl. Zero dependencies.
//   node scripts/build.mjs            → writes ./dist
//   node scripts/build.mjs --check    → also validates the catalogue data

import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { destinations, faq, levels, programs, regions, reviewed } from '../src/data/programs.mjs';
import { bearing, compassPoint, distanceKm } from '../src/lib/geo.mjs';
import { indexPage, notFoundPage } from '../src/page.mjs';
import { site } from '../src/site.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');

// --- Validate data ---------------------------------------------------------

function validate() {
  const errors = [];
  const ids = new Set();
  const levelIds = new Set(levels.map((l) => l.id));
  const regionIds = new Set(regions.map((r) => r.id));

  for (const [key, dest] of Object.entries(destinations)) {
    if (!regionIds.has(dest.region)) errors.push(`destination "${key}": unknown region "${dest.region}"`);
  }
  for (const p of programs) {
    const where = `programme "${p.id}"`;
    if (!p.id || ids.has(p.id)) errors.push(`${where}: missing or duplicate id`);
    ids.add(p.id);
    for (const field of ['name', 'org', 'summary', 'covers', 'url']) {
      if (typeof p[field] !== 'string' || !p[field].trim()) errors.push(`${where}: missing ${field}`);
    }
    if (!destinations[p.dest]) errors.push(`${where}: unknown destination "${p.dest}"`);
    if (!p.levels?.length || p.levels.some((l) => !levelIds.has(l))) errors.push(`${where}: invalid levels`);
    if (!['completa', 'parcial', 'variable'].includes(p.funding)) errors.push(`${where}: invalid funding`);
    if (!Array.isArray(p.months) || p.months.some((m) => !Number.isInteger(m) || m < 1 || m > 12)) {
      errors.push(`${where}: months must be integers 1–12`);
    }
    if (Array.isArray(p.months) && !p.months.length && !p.window) errors.push(`${where}: no months and no window caption`);
    try {
      if (new URL(p.url).protocol !== 'https:') errors.push(`${where}: url must be https`);
    } catch {
      errors.push(`${where}: url is not a valid URL`);
    }
  }
  if (errors.length) {
    throw new Error(`Invalid catalogue data:\n  - ${errors.join('\n  - ')}`);
  }
}

// --- Derive view data ------------------------------------------------------

function deriveDestinations() {
  const out = {};
  for (const [key, dest] of Object.entries(destinations)) {
    const located = typeof dest.lat === 'number';
    out[key] = {
      ...dest,
      key,
      regionLabel: regions.find((r) => r.id === dest.region).label,
      bearing: located ? bearing(dest) : null,
      km: located ? distanceKm(dest) : null,
      point: located ? compassPoint(bearing(dest)) : null,
      count: programs.filter((p) => p.dest === key).length,
    };
  }
  return out;
}

/** Order compass stops so consecutive ones are far apart and the needle really swings. */
function compassStops(dests) {
  const sorted = Object.values(dests)
    .filter((d) => d.bearing != null && d.count > 0)
    .sort((a, b) => a.bearing - b.bearing);
  const n = sorted.length;
  if (n < 3) return sorted;
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  let stride = Math.max(2, Math.round(n / 3));
  while (gcd(stride, n) !== 1) stride += 1;
  return sorted.map((_, i) => sorted[(i * stride) % n]);
}

// --- Write -----------------------------------------------------------------

async function hashed(file, name, ext) {
  const content = await readFile(join(src, file));
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 10);
  const out = `/assets/${name}.${hash}.${ext}`;
  await writeFile(join(dist, out), content);
  return out;
}

async function build() {
  validate();

  await rm(dist, { recursive: true, force: true });
  await mkdir(join(dist, 'assets'), { recursive: true });
  await cp(join(src, 'static'), dist, { recursive: true });

  const assets = {
    css: await hashed('styles.css', 'styles', 'css'),
    js: await hashed('app.js', 'app', 'js'),
  };

  const dests = deriveDestinations();
  const stops = compassStops(dests);
  const data = {
    programs,
    levels,
    regions,
    faq,
    reviewed,
    destinations: dests,
    stops,
    stats: [
      [String(programs.length), 'Programas'],
      [String(stops.length), 'Destinos'],
      [String(levels.length), 'Niveles de estudio'],
    ],
    year: reviewed.iso.slice(0, 4),
  };

  // Drop template indentation. Line breaks are kept, so inline whitespace is unchanged.
  const tidy = (markup) => markup.replace(/[ \t]*\n\s*/g, '\n');
  await writeFile(join(dist, 'index.html'), tidy(indexPage(data, assets)));
  await writeFile(join(dist, '404.html'), tidy(notFoundPage(data, assets)));
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site.url}/</loc>
    <lastmod>${reviewed.iso}</lastmod>
  </url>
</urlset>
`,
  );
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

  console.log(`Built ${programs.length} programmes, ${stops.length} compass stops → dist/`);
}

build().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
