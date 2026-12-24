// "How to strengthen your portfolio": what selections reward and what to do about it before the deadline.
// One page per direction (tracks) in every language, an overview that links to them, and, for the
// directions that lead to a degree or an exchange, advice for each programme of the catalogue.
//
// Texts of a language (es.mjs, en.mjs, ru.mjs):
//   root         address of the overview; the pages of the tracks are under it
//   label        name of the section for menus; title, description, h1, lead, sections as in a guide
//   ui           small texts of the templates
//   tracks       { <track>: { slug, label, teaser, title, description, h1, lead, sections, faq, sources } }
//                the same fields and blocks as in the guides, see src/guides/index.mjs
//
// Advice for a programme (programs/<id>.mjs, id from src/data/programs.mjs):
//   checked      ISO date of the last check against the official sources
//   sources      [[label, https url], …] official pages with the selection criteria
//   es, en, ru   the same lists with the same number of items in each language:
//     values     what the selection assesses, in the programme's own terms
//     do         what to do about it, the most effective first
//     tracks     { bachelor, master, phd, exchange }: what holds only for that level. Needed exactly for
//                the tracks of the programme when it has more than one, otherwise {}
//   An item is ['term', 'text']. Plain text: no links and no markup.

import { programs } from '../data/programs.mjs';
import es from './es.mjs';
import en from './en.mjs';
import ru from './ru.mjs';

/** Order of the directions in the overview. */
export const TRACKS = ['bachelor', 'master', 'phd', 'exchange', 'language', 'aid'];

const byLocale = { es, en, ru };
export const portfolioFor = (t) => byLocale[t.code];
export const portfolioPath = (t) => portfolioFor(t).root;
export const trackPath = (track, t) => `${portfolioFor(t).root}${portfolioFor(t).tracks[track].slug}/`;

const TRACK_OF_LEVEL = { pregrado: 'bachelor', magister: 'master', doctorado: 'phd', investigacion: 'phd', intercambio: 'exchange' };

/** The directions a programme belongs to. A short stay for enrolled students is an exchange at any level. */
export function tracksOf(program) {
  if (program.types.includes('exchange') && !program.types.includes('scholarship')) return ['exchange'];
  const found = program.levels.map((level) => TRACK_OF_LEVEL[level]);
  return TRACKS.filter((track) => found.includes(track));
}

const files = await Promise.all(programs.map((p) => import(`./programs/${p.id}.mjs`)));
export const advice = Object.fromEntries(programs.map((p, i) => [p.id, files[i].default]));

/** Newest check among the programmes of a track; the general texts have their own date. */
export const portfolioUpdated = '2026-12-24';
export const trackUpdated = (track) =>
  [portfolioUpdated, ...programs.filter((p) => tracksOf(p).includes(track)).map((p) => advice[p.id].checked)].sort().at(-1);

// --- Checks -----------------------------------------------------------------

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MARKUP = /<[a-z/]|\]\(|\*\*|https?:/i;
const okItem = (item) => Array.isArray(item) && item.length === 2 && item.every((part) => typeof part === 'string' && part.trim() && !MARKUP.test(part));

function pageErrors(page, where, isTrack) {
  const errors = [];
  for (const field of ['label', 'title', 'description', 'h1', ...(isTrack ? ['slug', 'teaser'] : [])]) {
    if (typeof page[field] !== 'string' || !page[field].trim()) errors.push(`${where}: missing ${field}`);
  }
  if ((page.title ?? '').length > 60) errors.push(`${where}: title is ${page.title.length} characters (max 60)`);
  const length = (page.description ?? '').length;
  if (length < 110 || length > 165) errors.push(`${where}: description is ${length} characters (110–165)`);
  if (!page.lead?.length || !page.sections?.length) errors.push(`${where}: no lead or no sections`);
  if (isTrack && (!page.faq?.length || !SLUG.test(page.slug ?? ''))) errors.push(`${where}: no faq or a bad slug`);
  const ids = (page.sections ?? []).map((section) => section.id);
  if (ids.some((id) => !SLUG.test(id ?? '') || ['programs', 'faq', 'fuentes', 'contenido'].includes(id)) || new Set(ids).size !== ids.length) {
    errors.push(`${where}: bad or repeated section id`);
  }
  for (const [label, url] of page.sources ?? []) {
    if (!label?.trim() || !URL.canParse(url) || new URL(url).protocol !== 'https:') errors.push(`${where}: bad source "${label}"`);
  }
  return errors;
}

/** Structural checks on the texts and the advice in every language. Returns a list of problems (empty = fine). */
export function portfolioErrors(locales) {
  const errors = [];
  const shape = (page) => [page.sections.map((s) => s.id).join(' '), page.faq?.length ?? 0].join('|');
  const [reference] = locales;
  for (const t of locales) {
    const texts = portfolioFor(t);
    errors.push(...pageErrors(texts, `${t.code} portfolio`, false));
    if (Object.keys(texts.tracks).join() !== TRACKS.join()) errors.push(`${t.code} portfolio: tracks must be ${TRACKS.join(', ')}`);
    if (Object.keys(texts.ui).sort().join() !== Object.keys(portfolioFor(reference).ui).sort().join()) errors.push(`${t.code} portfolio: ui texts differ`);
    if (shape(texts) !== shape(portfolioFor(reference))) errors.push(`${t.code} portfolio: sections differ from ${reference.code}`);
    for (const track of TRACKS) {
      const page = texts.tracks[track];
      if (!page) continue;
      errors.push(...pageErrors(page, `${t.code} portfolio "${track}"`, true));
      if (shape(page) !== shape(portfolioFor(reference).tracks[track])) errors.push(`${t.code} portfolio "${track}": sections differ from ${reference.code}`);
    }
  }
  for (const program of programs) {
    const entry = advice[program.id];
    const where = `portfolio advice "${program.id}"`;
    const tracks = tracksOf(program);
    const expected = tracks.length > 1 ? tracks : [];
    if (!tracks.length) errors.push(`${where}: the programme belongs to no track`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.checked ?? '')) errors.push(`${where}: checked must be an ISO date`);
    if (!entry.sources?.length) errors.push(`${where}: no official sources`);
    for (const [label, url] of entry.sources ?? []) {
      if (!label?.trim() || !URL.canParse(url) || new URL(url).protocol !== 'https:') errors.push(`${where}: bad source "${label}"`);
    }
    const size = (lists) => JSON.stringify([lists?.values?.length, lists?.do?.length, ...expected.map((track) => lists?.tracks?.[track]?.length)]);
    for (const t of locales) {
      const lists = entry[t.code];
      if (Object.keys(lists?.tracks ?? {}).join() !== expected.join()) errors.push(`${where}: ${t.code} tracks must be ${expected.join(', ') || 'empty'}`);
      const all = [lists?.values, lists?.do, ...expected.map((track) => lists?.tracks?.[track])];
      if (all.some((list) => !list?.length || !list.every(okItem))) errors.push(`${where}: ${t.code} has an empty list or a malformed item`);
      if (size(lists) !== size(entry[reference.code])) errors.push(`${where}: ${t.code} differs in length from ${reference.code}`);
    }
  }
  return errors;
}
