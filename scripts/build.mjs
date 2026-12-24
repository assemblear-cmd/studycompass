#!/usr/bin/env node
// Static site generator for studycompass.cl. Zero dependencies.
//   node scripts/build.mjs            → writes ./dist
// The catalogue data, the guides and the site settings are validated first; a mistake stops the build.

import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

import { accountPage, privacyPage } from '../src/account/pages.mjs';
import { countryCodes, fromErrors } from '../src/data/countries.mjs';
import { destinations, fundings, languages, levels, programs, reviewed } from '../src/data/programs.mjs';
import { becasErrors, becasFor, hubIds, hubPath, programPath } from '../src/becas/index.mjs';
import { becasIndexPage, hubPage, programPage } from '../src/becas/pages.mjs';
import { guideErrors, guideIds, guidesFor } from '../src/guides/index.mjs';
import { locales, localize } from '../src/i18n/index.mjs';
import { INTERESTS, STAGES, acceptsFrom } from '../src/match.js';
import { guidePage, indexPage, notFoundPage, openPage, pageGroups } from '../src/page.mjs';
import { TRACKS, portfolioErrors, portfolioPath, trackPath } from '../src/portfolio/index.mjs';
import { portfolioPage, trackPage } from '../src/portfolio/pages.mjs';
import { accountPath, privacyPath, reservedSegments, summaryPath, summaryTextPath } from '../src/paths.mjs';
import { requirementErrors } from '../src/requirements/index.mjs';
import { accountsErrors, accountsOn, site } from '../src/site.mjs';
import { summaryPage, summaryText } from '../src/summary/pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const dist = join(root, 'dist');

// --- Validate data ---------------------------------------------------------

function validate() {
  const errors = [];
  const ids = new Set();
  const TEXT = ['name', 'org', 'summary', 'covers'];
  const badMonths = (months) => !Array.isArray(months) || new Set(months).size !== months.length || months.some((m) => !Number.isInteger(m) || m < 1 || m > 12);
  const badUrl = (url) => !URL.canParse(url) || new URL(url).protocol !== 'https:';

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
    errors.push(...fromErrors(p.from).map((e) => `${where}: from: ${e}`));
    if (!p.stages?.length || p.stages.some((id) => !STAGES.includes(id))) errors.push(`${where}: invalid stages`);
    if (!p.types?.length || p.types.some((id) => !INTERESTS.includes(id))) errors.push(`${where}: invalid types`);
    if (badMonths(p.months)) errors.push(`${where}: months must be different integers 1–12`);
    else if (!p.months.length && !p.window) errors.push(`${where}: no months and no window caption`);
    if (badUrl(p.url)) errors.push(`${where}: url must be a valid https address`);
    for (const [code, local] of Object.entries(p.local ?? {})) {
      if (!countryCodes.includes(code) || !acceptsFrom(p.from, code)) errors.push(`${where}: local.${code} is not a country that can apply`);
      if (!local.note?.trim()) errors.push(`${where}: local.${code} has no note`);
      if (local.months && (badMonths(local.months) || !local.months.length)) errors.push(`${where}: local.${code}.months must be different integers 1–12`);
      if (local.url && badUrl(local.url)) errors.push(`${where}: local.${code}.url must be a valid https address`);
    }
    // Every other language needs the same texts as the Spanish entry.
    for (const t of locales.slice(1)) {
      const tr = t.programs?.[p.id];
      for (const field of [...TEXT, 'note', 'window']) {
        if (Boolean(p[field]) !== Boolean(tr?.[field]?.trim())) errors.push(`${where}: "${field}" differs in ${t.code}`);
      }
      if (tr?.url && badUrl(tr.url)) errors.push(`${where}: url in ${t.code} must be a valid https address`);
      const [locals, translated] = [Object.keys(p.local ?? {}), Object.keys(tr?.local ?? {})];
      if (locals.join() !== translated.join()) errors.push(`${where}: local differs in ${t.code}`);
      for (const code of locals) {
        for (const field of ['note', 'window']) {
          if (Boolean(p.local[code][field]) !== Boolean(tr?.local?.[code]?.[field]?.trim())) errors.push(`${where}: local.${code}.${field} differs in ${t.code}`);
        }
      }
    }
  }
  for (const t of locales) {
    for (const [group, list] of [['levels', levels], ['fundings', fundings], ['languages', languages], ['countries', destinations], ['stages', STAGES], ['interests', INTERESTS]]) {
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
  errors.push(...accountsErrors(site.accounts), ...requirementErrors(locales), ...portfolioErrors(locales));
  // A guide lives at /<slug>/ next to these paths, so it must not take their names.
  const reserved = ['assets', ...reservedSegments, ...locales.flatMap((t) => [t.home, t.open, becasFor(t)?.root ?? ''].flatMap((path) => path.split('/')))].filter(Boolean);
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
  return writeAsset(await readFile(join(src, file)), name, ext);
}

async function writeAsset(content, name, ext) {
  const hash = createHash('sha256').update(content).digest('hex').slice(0, 10);
  const out = `/assets/${name}.${hash}.${ext}`;
  await writeFile(join(dist, out), content);
  return out;
}

// `import … from './x.js'` and `import('./x.js')` in the browser modules.
const IMPORT = /(\bfrom |\bimport\()'(\.\.?\/[\w./-]+\.js)'/g;

/**
 * Publish a browser module and everything it imports. Each file is named after its content with the final
 * addresses of its imports in it, so a change anywhere below gives every module above a new address.
 */
function module_(file, written = new Map()) {
  if (!written.has(file)) {
    written.set(file, (async () => {
      let code = await readFile(join(src, file), 'utf8');
      const files = [...new Set([...code.matchAll(IMPORT)].map(([, , specifier]) => specifier))];
      const published = Object.fromEntries(
        await Promise.all(files.map(async (specifier) => [specifier, await module_(posix.join(posix.dirname(file), specifier), written)])),
      );
      code = code.replace(IMPORT, (_, before, specifier) => `${before}'${published[specifier]}'`);
      if (file === 'cloud.js') code = code.replace('__ACCOUNTS_URL__', site.accounts.url).replace('__ACCOUNTS_KEY__', site.accounts.key);
      return writeAsset(code, posix.basename(file, '.js'), 'js');
    })());
  }
  return written.get(file);
}

/** What the reminder e-mails need (supabase/functions/remind): names, calendars and addresses, nothing personal. */
const reminderData = () => ({
  programs: programs.map((p) => ({
    id: p.id,
    months: p.months,
    local: Object.fromEntries(Object.entries(p.local ?? {}).filter(([, local]) => local.months).map(([code, local]) => [code, local.months])),
    names: Object.fromEntries(locales.map((t) => [t.code, localize(p, t).name])),
    pages: Object.fromEntries(locales.map((t) => [t.code, `${site.url}${summaryPath(p.id, t)}`])),
  })),
  accounts: Object.fromEntries(locales.map((t) => [t.code, `${site.url}${accountPath(t)}`])),
});

/** The response headers, with the account service among the allowed connections when accounts are on. */
async function writeHeaders() {
  const file = join(dist, '_headers');
  const headers = await readFile(file, 'utf8');
  if (!headers.includes("connect-src 'self'")) throw new Error('_headers: connect-src not found');
  if (accountsOn()) await writeFile(file, headers.replace("connect-src 'self'", `connect-src 'self' ${new URL(site.accounts.url).origin}`));
}

async function build() {
  validate();

  await rm(dist, { recursive: true, force: true });
  await mkdir(join(dist, 'assets'), { recursive: true });
  await cp(join(src, 'static'), dist, { recursive: true });
  await writeHeaders();

  const modules = new Map();
  const assets = {
    css: await hashed('styles.css', 'styles', 'css'),
    js: await module_('app.js', modules),
    account: await module_('account.js', modules),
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
    for (const { id } of programs) {
      await write(summaryPath(id, t), summaryPage(data, assets, t, id));
      // The mark at the start tells old text editors that the file is UTF-8.
      await writeFile(join(dist, summaryTextPath(id, t)), `\uFEFF${summaryText(data, t, id)}`);
    }
    await write(portfolioPath(t), portfolioPage(data, assets, t));
    for (const track of TRACKS) await write(trackPath(track, t), trackPage(data, assets, t, track));
    await write(accountPath(t), accountPage(data, assets, t));
    await write(privacyPath(t), privacyPage(data, assets, t));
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
  await writeFile(join(dist, 'programs.json'), JSON.stringify(reminderData()));
  // The search engines read this file to check that an IndexNow request really comes from the site.
  if (site.indexNowKey) await writeFile(join(dist, `${site.indexNowKey}.txt`), site.indexNowKey);

  console.log(`Built ${programs.length} programmes and ${guideIds.length} guides in ${locales.length} languages → dist/`);
  console.log(accountsOn() ? '  accounts: on' : '  accounts: off (SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY are not set), answers stay in the browser');
  for (const t of locales) {
    const pages = becasFor(t)?.programs;
    if (pages) console.log(`  ${t.code}: ${Object.keys(pages).length} scholarship pages, ${hubIds.length} hubs`);
  }
}

build().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
