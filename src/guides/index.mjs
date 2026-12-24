// Guides: one landing page per search topic, in every language of the site.
// The texts are in es.mjs, en.mjs and ru.mjs; this file holds what they share.
//
// A guide is:
//   slug         last part of the URL, e.g. 'estudiar-en-el-extranjero'
//   label        short name for menus, breadcrumbs and cards
//   teaser       one line under the label on cards
//   title        <title> (the site name is appended), up to 60 characters
//   description  meta description, 110–165 characters
//   h1, lead     heading and opening paragraphs
//   sections     [{ id, title, body }] — `id` is the same in every language
//   faq          [{ q, a: [paragraph, …] }]
//   sources      [[label, https url], …] official pages the facts were checked against
//
// A section body is a list of blocks:
//   'text'                                   paragraph
//   { list: [item, …] }                      bullet list; an item is 'text' or ['term', 'text']
//   { steps: [['title', 'text'], …] }        numbered steps
//   { table: { head: […], rows: [[…], …] } } table; the first cell of a row is its header
//   { programs: 'full' }                     programmes from the catalogue, see `programSets`
//
// Texts accept [label](target) links and **bold**, see src/lib/rich.mjs. Link targets:
//   guide:<id>   another guide           home, open   the home page, the "applications open" page
//   catalogue    the catalogue, optionally filtered: catalogue?level=magister&funding=completa
//   beca:<id>    the page of a programme  hub:<id>, becas  a scholarship hub, the full list
//                (only in languages that have them, see src/becas/index.mjs)
//   summary:<id>  the requirements of a programme               account, privacy   those pages
//   portfolio, portfolio:<track>   the overview of the portfolio section, one of its directions
//   prep, faq    the checklist and the questions on the home page
//   https://…    an external page (opens in a new tab)

import es from './es.mjs';
import en from './en.mjs';
import ru from './ru.mjs';
import { becasFor, hubPath, programPath } from '../becas/index.mjs';
import { programs } from '../data/programs.mjs';
import { accountPath, privacyPath, summaryPath } from '../paths.mjs';
import { TRACKS, portfolioPath, trackPath } from '../portfolio/index.mjs';

/** Order of the guides in menus. */
export const guideIds = ['study-abroad', 'admission', 'free', 'scholarships', 'how-to-scholarship', 'internships'];

/** First publication and last editorial review of the guides. */
export const guidesPublished = '2026-12-20';
export const guidesUpdated = '2026-12-24';

const byLocale = { es, en, ru };

/** The guides of a language, in menu order, each with its `id` and `path`. */
export const guidesFor = (t) =>
  guideIds.map((id) => {
    const guide = byLocale[t.code]?.[id];
    if (!guide) throw new Error(`${t.code}: no guide "${id}"`);
    return { ...guide, id, path: `${t.home}${guide.slug}/` };
  });

export const guideFor = (t, id) => {
  const guide = guidesFor(t).find((g) => g.id === id);
  if (!guide) throw new Error(`${t.code}: unknown guide "${id}"`);
  return guide;
};

/** Selections of the catalogue that a guide can list; `query` is the same selection as catalogue filters. */
export const programSets = {
  full: { filter: (p) => p.funding === 'completa', query: 'funding=completa' },
  pregrado: { filter: (p) => p.levels.includes('pregrado'), query: 'level=pregrado' },
  magister: { filter: (p) => p.levels.includes('magister'), query: 'level=magister' },
  doctorado: { filter: (p) => p.levels.includes('doctorado'), query: 'level=doctorado' },
  intercambio: { filter: (p) => p.levels.includes('intercambio'), query: 'level=intercambio' },
  investigacion: { filter: (p) => p.levels.includes('investigacion'), query: 'level=investigacion' },
};

const FILTER_PARAMS = ['level', 'country', 'funding', 'language'];

/** Turn a link target from a guide text into { href, external }. Throws on anything unknown. */
export function resolveLink(target, t) {
  if (target === 'home') return { href: t.home };
  if (target === 'open') return { href: t.open };
  if (target === 'prep') return { href: `${t.home}#preparacion` };
  if (target === 'faq') return { href: `${t.home}#preguntas` };
  if (target === 'guides') return { href: `${t.home}#guias` };
  const becas = target === 'becas' ? becasFor(t)?.root : target.startsWith('beca:') ? programPath(target.slice(5), t) : target.startsWith('hub:') ? hubPath(target.slice(4), t) : '';
  if (becas) return { href: becas };
  if (target === 'portfolio') return { href: portfolioPath(t) };
  if (target.startsWith('portfolio:') && TRACKS.includes(target.slice(10))) return { href: trackPath(target.slice(10), t) };
  if (target === 'account') return { href: accountPath(t) };
  if (target === 'privacy') return { href: privacyPath(t) };
  if (target.startsWith('summary:') && programs.some((p) => p.id === target.slice(8))) return { href: summaryPath(target.slice(8), t) };
  if (target.startsWith('guide:')) return { href: guideFor(t, target.slice(6)).path };
  if (target === 'catalogue' || target.startsWith('catalogue?')) {
    const query = target.slice('catalogue?'.length);
    const params = new URLSearchParams(query);
    for (const [name, value] of params) {
      if (!FILTER_PARAMS.includes(name) || !/^[a-z]+$/.test(value)) throw new Error(`bad catalogue filter in "${target}"`);
    }
    return { href: `${t.home}${query ? `?${query}` : ''}#becas` };
  }
  let url;
  try {
    url = new URL(target);
  } catch {
    throw new Error(`unknown link target "${target}"`);
  }
  if (url.protocol !== 'https:') throw new Error(`link "${target}" must be https`);
  return { href: url.href, external: true };
}

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const BLOCKS = ['list', 'steps', 'table', 'programs'];
// Ids the page template uses itself; a section id ending in "-title" would clash with a heading id.
const TAKEN_IDS = ['contenido', 'faq', 'fuentes'];

/** Structural checks on the guides of every language. Returns a list of problems (empty = fine). */
export function guideErrors(locales, reserved = []) {
  const errors = [];
  const shape = (guide) => guide.sections.map((s) => s.id).join(' ');
  const reference = locales[0];
  for (const t of locales) {
    let guides;
    try {
      guides = guidesFor(t);
    } catch (error) {
      errors.push(error.message);
      continue;
    }
    const slugs = new Set(reserved);
    for (const g of guides) {
      const where = `${t.code} guide "${g.id}"`;
      for (const field of ['slug', 'label', 'teaser', 'title', 'description', 'h1']) {
        if (typeof g[field] !== 'string' || !g[field].trim()) errors.push(`${where}: missing ${field}`);
      }
      if (!SLUG.test(g.slug ?? '')) errors.push(`${where}: slug must be lowercase words joined by hyphens`);
      if (slugs.has(g.slug)) errors.push(`${where}: slug "${g.slug}" is already taken`);
      slugs.add(g.slug);
      if ((g.title ?? '').length > 60) errors.push(`${where}: title is ${g.title.length} characters (max 60)`);
      const length = (g.description ?? '').length;
      if (length < 110 || length > 165) errors.push(`${where}: description is ${length} characters (110–165)`);
      if (!g.lead?.length) errors.push(`${where}: no lead`);
      if (!g.sections?.length) errors.push(`${where}: no sections`);
      if (!g.faq?.length) errors.push(`${where}: no faq`);
      const ids = new Set();
      for (const section of g.sections ?? []) {
        if (!SLUG.test(section.id ?? '') || ids.has(section.id)) errors.push(`${where}: bad or repeated section id "${section.id}"`);
        if (TAKEN_IDS.includes(section.id) || section.id?.endsWith('-title')) errors.push(`${where}: section id "${section.id}" is used by the page template`);
        ids.add(section.id);
        if (!section.title?.trim() || !section.body?.length) errors.push(`${where}: section "${section.id}" is empty`);
        for (const block of section.body ?? []) {
          if (typeof block === 'string') continue;
          const type = Object.keys(block)[0];
          if (!BLOCKS.includes(type)) errors.push(`${where}: unknown block "${type}" in "${section.id}"`);
          if (type === 'programs' && !programSets[block.programs]) errors.push(`${where}: unknown programme set "${block.programs}"`);
        }
      }
      for (const [label, url] of g.sources ?? []) {
        try {
          if (!label?.trim() || new URL(url).protocol !== 'https:') errors.push(`${where}: bad source "${label}"`);
        } catch {
          errors.push(`${where}: source "${label}" has no valid URL`);
        }
      }
      // Every language tells the same guide: same sections, in the same order.
      if (t !== reference) {
        const original = guideFor(reference, g.id);
        if (shape(g) !== shape(original)) errors.push(`${where}: sections differ from ${reference.code}`);
        if (g.faq?.length !== original.faq.length) errors.push(`${where}: faq length differs from ${reference.code}`);
      }
    }
  }
  return errors;
}
