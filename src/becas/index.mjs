// Scholarship pages (/becas/{id}/), hubs (/becas/nivel/magister/ …) and the full list (/becas/).
// The catalogue itself stays in src/data/programs.mjs; this folder holds what the pages add to it.
//
// Every language is a folder (es/ for now) that exports { root, country, ui, programs, hubs }; `country` is the
// one its pages are written for (es/: applying from Chile). A programme or
// a hub gets a page in a language as soon as its text is there; until then the site links to the
// official page instead, and the language switcher leads to the home page of that language.
//
// A programme page (es/<id>.mjs) — the id is the one in programs.mjs, also `program_id` in GA:
//   name         as in the title and the heading, with "Beca"/"Becas": 'Beca Chevening'
//   short        for breadcrumbs and links: 'Chevening'
//   year         the year of the call in the title
//   title, h1    optional, replace the automatic ones
//   description  meta description, 140–160 characters: who funds, what it covers, when, where to apply
//   checked      ISO date of the last check against the official sources; also the sitemap date
//   published    ISO date of first publication
//   lead         opening paragraphs
//   applyAt      where the application is handed in, for the fact table
//   calls        [{ name, opens, closes, state, dates }] the current calls. `opens` and `closes` are ISO
//                dates; the page works out "open / closed / not yet" from them on the day it is read.
//                Without dates set `state`: 'open', 'closed', 'soon' or 'varies'. `dates` is the text.
//   status       blocks under the calls
//   who, covers, steps, documents, calendar, compatibility   blocks of each section
//   faq          4–6 × { q, a: [paragraph, …] }
//   related      3–4 ids of programmes that have a page
//   guide        id of the guide that helps most
//   sources      [[label, https url], …] official pages the facts were checked against
//
// A hub (es/hubs.mjs):
//   path         under the root: 'nivel/magister'
//   label        for menus: 'Becas de magíster'
//   seeAll       link next to the catalogue filters
//   title, description, h1, intro (100–150 words), choose, faq (3–4), neighbours (other hub ids)
//   {n} in a text is the number of programmes in the hub.
//
// Blocks and inline links are the same as in the guides, see src/guides/index.mjs. Extra link targets:
//   beca:<id>   a programme page      hub:<id>   a hub      becas   the full list

import es from './es/index.mjs';

const byLocale = { es };

/** Which programmes a hub lists; `query` is the same selection as catalogue filters, when there is one. */
export const hubSets = {
  magister: { filter: (p) => p.levels.includes('magister'), query: 'level=magister' },
  doctorado: { filter: (p) => p.levels.includes('doctorado'), query: 'level=doctorado' },
  completa: { filter: (p) => p.funding === 'completa', query: 'funding=completa' },
  europa: { filter: (p) => ['eu', 'fr', 'hu', 'uk', 'es', 'de', 'ch'].includes(p.dest) },
  pregrado: { filter: (p) => p.levels.includes('pregrado'), query: 'level=pregrado' },
  investigacion: { filter: (p) => p.levels.includes('investigacion'), query: 'level=investigacion' },
  canada: { filter: (p) => p.dest === 'ca', query: 'country=ca' },
  espana: { filter: (p) => p.dest === 'es', query: 'country=es' },
  alemania: { filter: (p) => p.dest === 'de', query: 'country=de' },
};
export const hubIds = Object.keys(hubSets);

/** First path segments under the root that hubs use, so no programme can take them. */
export const reservedIds = ['nivel', 'cobertura', 'destino'];

/** The scholarship section of a language: { root, ui, programs, hubs }, or undefined when it has none. */
export const becasFor = (t) => byLocale[t.code];

/** The step-by-step page about applying from one country, or undefined: { path, label }. */
export function localGuide(id, code, t) {
  const section = becasFor(t);
  const path = programPath(id, t);
  return path && section.country === code ? { path, label: section.ui.localGuide } : undefined;
}

/** Address of a programme's own page, or '' when it has none in this language. */
export function programPath(id, t) {
  const section = becasFor(t);
  return section && Object.hasOwn(section.programs, id) ? `${section.root}${id}/` : '';
}

export function hubPath(id, t) {
  const section = becasFor(t);
  return section && Object.hasOwn(section.hubs, id) ? `${section.root}${section.hubs[id].path}/` : '';
}

/** 'open', 'closed', 'soon' or 'varies' on a given ISO day. src/app.js repeats this in the browser. */
export function callState({ opens, closes, state }, day) {
  if (opens && day < opens) return 'soon';
  if (closes && day > closes) return 'closed';
  return state ?? 'open';
}

// --- Checks -----------------------------------------------------------------

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const STATES = ['open', 'closed', 'soon', 'varies'];
const SECTIONS = ['status', 'who', 'covers', 'steps', 'documents', 'calendar', 'compatibility'];
/** The point of these pages is what the catalogue card and the official site do not say. */
const MIN_WORDS = 600;

const texts = (value) => {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.values(value).flatMap(texts);
  return [];
};
const words = (value) => texts(value).join(' ').replace(/\]\([^)\s]+\)/g, '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Structural checks on every language that has the section. Returns a list of problems (empty = fine). */
export function becasErrors(locales, programs, guideIds) {
  const errors = [];
  for (const p of programs) {
    if (!SLUG.test(p.id) || reservedIds.includes(p.id)) errors.push(`programme "${p.id}": the id is a page address and cannot be used`);
  }
  for (const t of locales) {
    const section = becasFor(t);
    if (!section) continue;

    for (const [id, page] of Object.entries(section.programs)) {
      const where = `${t.code} scholarship page "${id}"`;
      if (!programs.some((p) => p.id === id)) errors.push(`${where}: not in the catalogue`);
      for (const field of ['name', 'short', 'applyAt', 'description']) {
        if (!page[field]?.trim()) errors.push(`${where}: missing ${field}`);
      }
      const length = (page.description ?? '').length;
      if (length < 140 || length > 160) errors.push(`${where}: description is ${length} characters (140–160)`);
      if (!Number.isInteger(page.year)) errors.push(`${where}: missing year`);
      for (const field of ['checked', 'published']) if (!DAY.test(page[field] ?? '')) errors.push(`${where}: ${field} must be an ISO date`);
      for (const field of ['lead', ...SECTIONS]) if (!page[field]?.length) errors.push(`${where}: section "${field}" is empty`);
      if (!page.calls?.length) errors.push(`${where}: no calls`);
      for (const call of page.calls ?? []) {
        if (!call.name || !call.dates) errors.push(`${where}: a call needs a name and dates`);
        for (const day of [call.opens, call.closes]) if (day && !DAY.test(day)) errors.push(`${where}: "${day}" is not an ISO date`);
        if (call.state && !STATES.includes(call.state)) errors.push(`${where}: unknown state "${call.state}"`);
        if (!call.closes && !call.state) errors.push(`${where}: call "${call.name}" needs a closing date or a state`);
      }
      if (!(page.faq?.length >= 4 && page.faq.length <= 6)) errors.push(`${where}: 4–6 questions expected`);
      if (!(page.related?.length >= 3 && page.related.length <= 4)) errors.push(`${where}: 3–4 related programmes expected`);
      for (const other of page.related ?? []) {
        if (other === id || !section.programs[other]) errors.push(`${where}: related "${other}" has no page`);
      }
      if (!guideIds.includes(page.guide)) errors.push(`${where}: unknown guide "${page.guide}"`);
      errors.push(...sourceErrors(page.sources, where));
      const total = words([page.lead, ...SECTIONS.map((s) => page[s]), page.faq]);
      if (total < MIN_WORDS) errors.push(`${where}: ${total} words, at least ${MIN_WORDS} expected`);
    }

    const paths = new Set();
    for (const id of hubIds) {
      const hub = section.hubs[id];
      const where = `${t.code} hub "${id}"`;
      if (!hub) {
        errors.push(`${where}: missing`);
        continue;
      }
      for (const field of ['path', 'label', 'seeAll', 'title', 'description', 'h1']) if (!hub[field]?.trim()) errors.push(`${where}: missing ${field}`);
      const [group, slug, ...rest] = (hub.path ?? '').split('/');
      if (!reservedIds.includes(group) || !SLUG.test(slug ?? '') || rest.length || paths.has(hub.path)) errors.push(`${where}: bad or repeated path "${hub.path}"`);
      paths.add(hub.path);
      const length = (hub.description ?? '').length;
      if (length < 110 || length > 165) errors.push(`${where}: description is ${length} characters (110–165)`);
      const intro = words(hub.intro);
      if (intro < 100 || intro > 160) errors.push(`${where}: intro is ${intro} words (100–150)`);
      if (!hub.choose?.length) errors.push(`${where}: no "how to choose"`);
      if (!(hub.faq?.length >= 3 && hub.faq.length <= 4)) errors.push(`${where}: 3–4 questions expected`);
      for (const other of hub.neighbours ?? []) if (other === id || !hubSets[other]) errors.push(`${where}: unknown neighbour "${other}"`);
      const count = programs.filter(hubSets[id].filter).length;
      if (count < 3) errors.push(`${where}: only ${count} programmes, a hub needs three`);
    }
  }
  return errors;
}

function sourceErrors(sources, where) {
  if (!sources?.length) return [`${where}: no official sources`];
  return sources.flatMap(([label, url]) => {
    try {
      return label?.trim() && new URL(url).protocol === 'https:' ? [] : [`${where}: bad source "${label}"`];
    } catch {
      return [`${where}: source "${label}" has no valid URL`];
    }
  });
}
