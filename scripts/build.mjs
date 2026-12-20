#!/usr/bin/env node
// Static site generator for studycompass.cl. Zero dependencies.
//   node scripts/build.mjs            → writes ./dist
//   node scripts/build.mjs --check    → also validates the catalogue data

import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { destinations, fundings, languages, levels, programs, reviewed } from '../src/data/programs.mjs';
import { locales } from '../src/i18n/index.mjs';
import { indexPage, notFoundPage, openPage } from '../src/page.mjs';
import { site } from '../src/site.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');

// --- Validate data ---------------------------------------------------------

function validate() {
  const errors = [];
  const ids = new Set();
  const TEXT = ['name', 'org', 'summary', 'covers'];

  for (const p of programs) {
    const where = `programme "${p.id}"`;
    if (!p.id || ids.has(p.id)) errors.push(`${where}: missing or duplicate id`);
    ids.add(p.id);
    for (const field of [...TEXT, 'url']) {
      if (typeof p[field] !== 'string' || !p[field].trim()) errors.push(`${where}: missing ${field}`);
    }
    if (!destinations.includes(p.dest)) errors.push(`${where}: unknown destination "${p.dest}"`);
    if (!p.levels?.length || p.levels.some((l) => !levels.includes(l))) errors.push(`${where}: invalid levels`);
    if (!p.lang?.length || p.lang.some((l) => !languages.includes(l))) errors.push(`${where}: invalid lang`);
    if (!fundings.includes(p.funding)) errors.push(`${where}: invalid funding`);
    if (!Array.isArray(p.months) || p.months.some((m) => !Number.isInteger(m) || m < 1 || m > 12)) {
      errors.push(`${where}: months must be integers 1–12`);
    }
    if (Array.isArray(p.months) && !p.months.length && !p.window) errors.push(`${where}: no months and no window caption`);
    try {
      if (new URL(p.url).protocol !== 'https:') errors.push(`${where}: url must be https`);
    } catch {
      errors.push(`${where}: url is not a valid URL`);
    }
    // Every other language needs the same texts as the Spanish entry.
    for (const t of locales.slice(1)) {
      const tr = t.programs?.[p.id];
      for (const field of [...TEXT, 'note', 'window']) {
        if (Boolean(p[field]) !== Boolean(tr?.[field]?.trim())) errors.push(`${where}: "${field}" differs in ${t.code}`);
      }
    }
  }
  for (const t of locales) {
    for (const [group, list] of [['levels', levels], ['fundings', fundings], ['languages', languages], ['countries', destinations]]) {
      for (const id of list) if (!t[group]?.[id]) errors.push(`${t.code}: no label for ${group}.${id}`);
    }
  }
  if (site.googleTag && !/^(G|GTM)-[A-Z0-9]{4,20}$/.test(site.googleTag)) {
    errors.push(`site.googleTag "${site.googleTag}" is not a Google tag ID (expected "GTM-XXXXXXX" or "G-XXXXXXXXXX")`);
  }
  if (errors.length) {
    throw new Error(`Invalid catalogue data:\n  - ${errors.join('\n  - ')}`);
  }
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
    analytics: site.googleTag ? await hashed('analytics.js', 'analytics', 'js') : '',
  };

  const data = { programs, levels, fundings, languages, destinations, reviewed, year: reviewed.iso.slice(0, 4) };

  // Drop template indentation. Line breaks are kept, so inline whitespace is unchanged.
  const tidy = (markup) => markup.replace(/[ \t]*\n\s*/g, '\n');
  const write = async (path, markup) => {
    const file = join(dist, path, 'index.html');
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, tidy(markup));
  };
  for (const t of locales) {
    await write(t.home, indexPage(data, assets, t));
    await write(t.open, openPage(data, assets, t));
  }
  await writeFile(join(dist, '404.html'), tidy(notFoundPage(data, assets)));

  const urls = locales.flatMap((t) => [t.home, t.open]);
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url>\n    <loc>${site.url}${path}</loc>\n    <lastmod>${reviewed.iso}</lastmod>\n  </url>`).join('\n')}
</urlset>
`,
  );
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

  console.log(`Built ${programs.length} programmes in ${locales.length} languages → dist/`);
}

build().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
