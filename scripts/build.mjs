#!/usr/bin/env node
// Static site generator for studycompass.cl. Zero dependencies.
//   node scripts/build.mjs            → writes ./dist
// The catalogue data, the guides and the site settings are validated first; a mistake stops the build.

import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { destinations, fundings, languages, levels, programs, reviewed } from '../src/data/programs.mjs';
import { becasErrors, becasFor, hubIds, hubPath, programPath } from '../src/becas/index.mjs';
import { becasIndexPage, hubPage, programPage } from '../src/becas/pages.mjs';
import { guideErrors, guideIds, guidesFor } from '../src/guides/index.mjs';
import { locales } from '../src/i18n/index.mjs';
import { guidePage, indexPage, notFoundPage, openPage, pageGroups } from '../src/page.mjs';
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
  for (const [engine, code] of Object.entries(site.verification ?? {})) {
    if (code && !/^[A-Za-z0-9_-]{8,100}$/.test(code)) {
      errors.push(`site.verification.${engine} must be the code alone (letters, digits, "-" and "_"), not the whole <meta> tag`);
    }
  }
  if (site.indexNowKey && !/^[A-Za-z0-9-]{8,128}$/.test(site.indexNowKey)) {
    errors.push('site.indexNowKey must be 8–128 letters, digits or dashes');
  }
  // A guide lives at /<slug>/ next to these paths, so it must not take their names.
  const reserved = ['assets', ...locales.flatMap((t) => [t.home, t.open, becasFor(t)?.root ?? ''].flatMap((path) => path.split('/')))].filter(Boolean);
  errors.push(...guideErrors(locales, reserved), ...becasErrors(locales, programs, guideIds));
  if (errors.length) {
    throw new Error(`Invalid site data:\n  - ${errors.join('\n  - ')}`);
  }
}

// --- Search engine files ---------------------------------------------------

// Every page is listed with its translations, if any, so a search engine can offer each reader their language.
function sitemap(groups) {
  const alternates = (paths) =>
    [...paths.map((p) => [p.code, p.path]), ['x-default', paths[0].path]]
      .map(([lang, path]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${site.url}${path}"/>`)
      .join('\n');
  const urls = groups.flatMap((group) =>
    group.paths.map(
      ({ path }) => `  <url>
    <loc>${site.url}${path}</loc>
    <lastmod>${group.lastmod}</lastmod>${group.paths.length > 1 ? `\n${alternates(group.paths)}` : ''}
  </url>`,
    ),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

// Catalogue filters and ad-click labels change the address but not the page. Google and Bing follow
// the canonical link; Yandex is told here (Clean-param is its own directive, others ignore the group).
const CLEAN_PARAMS = ['level', 'country', 'funding', 'language', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'yclid', 'fbclid'];

const robots = () => `User-agent: *
Allow: /

User-agent: Yandex
Allow: /
Clean-param: ${CLEAN_PARAMS.join('&')}

Sitemap: ${site.url}/sitemap.xml
`;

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
    for (const guide of guidesFor(t)) await write(guide.path, guidePage(data, assets, t, guide.id));
    const section = becasFor(t);
    if (section) {
      await write(section.root, becasIndexPage(data, assets, t));
      for (const id of Object.keys(section.programs)) await write(programPath(id, t), programPage(data, assets, t, id));
      for (const id of hubIds) await write(hubPath(id, t), hubPage(data, assets, t, id));
    }
  }
  await writeFile(join(dist, '404.html'), tidy(notFoundPage(data, assets)));

  await writeFile(join(dist, 'sitemap.xml'), sitemap(pageGroups(data)));
  await writeFile(join(dist, 'robots.txt'), robots());
  // The search engines read this file to check that an IndexNow request really comes from the site.
  if (site.indexNowKey) await writeFile(join(dist, `${site.indexNowKey}.txt`), site.indexNowKey);

  console.log(`Built ${programs.length} programmes and ${guideIds.length} guides in ${locales.length} languages → dist/`);
  for (const t of locales) {
    const pages = becasFor(t)?.programs;
    if (pages) console.log(`  ${t.code}: ${Object.keys(pages).length} scholarship pages, ${hubIds.length} hubs`);
  }
}

build().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
