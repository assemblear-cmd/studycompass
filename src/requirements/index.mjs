// Requirements of every programme in every language, for the summaries (src/summary/).
//
// One file per programme, <id>.mjs, with the id from src/data/programs.mjs:
//   checked   ISO date of the last check against the official sources
//   sources   [[label, https url], …] official pages the facts were checked against
//   es, en, ru  the same lists with the same number of items in each language:
//     who         requirements of the scholarship itself
//     admission   what it takes to be admitted to the university or host institution
//     documents   checklist, one document per item
//     steps       how to apply, in order
//     after       obligations of those who get it (may be empty)
//     local       optional, { CL: [ … ] }: what is different for applicants from one country
// An item is 'text' or ['term', 'text']. Plain text: no links and no markup.
// The lists hold for applicants from any country that may apply (`from` in the catalogue).

import { programs } from '../data/programs.mjs';

export const LISTS = ['who', 'admission', 'documents', 'steps', 'after'];

const files = await Promise.all(programs.map((p) => import(`./${p.id}.mjs`)));
export const requirements = Object.fromEntries(programs.map((p, i) => [p.id, files[i].default]));

const okItem = (item) =>
  typeof item === 'string' ? Boolean(item.trim()) : Array.isArray(item) && item.length === 2 && item.every((part) => typeof part === 'string' && part.trim());

/** Structural checks. Returns a list of problems (empty = fine). */
export function requirementErrors(locales) {
  const errors = [];
  for (const [id, entry] of Object.entries(requirements)) {
    const where = `requirements "${id}"`;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.checked ?? '')) errors.push(`${where}: checked must be an ISO date`);
    if (!entry.sources?.length) errors.push(`${where}: no official sources`);
    for (const [label, url] of entry.sources ?? []) {
      if (!label?.trim() || !URL.canParse(url) || new URL(url).protocol !== 'https:') errors.push(`${where}: bad source "${label}"`);
    }
    const shape = (lists) => JSON.stringify([...LISTS.map((name) => lists?.[name]?.length ?? -1), Object.entries(lists?.local ?? {}).map(([code, items]) => [code, items.length])]);
    const reference = shape(entry[locales[0].code]);
    for (const t of locales) {
      const lists = entry[t.code];
      for (const name of LISTS) {
        if (!Array.isArray(lists?.[name]) || (name !== 'after' && !lists[name].length)) errors.push(`${where}: ${t.code} has no "${name}"`);
      }
      const items = [...LISTS.flatMap((name) => lists?.[name] ?? []), ...Object.values(lists?.local ?? {}).flat()];
      if (!items.every(okItem)) errors.push(`${where}: ${t.code} has an empty or malformed item`);
      if (items.flat().some((text) => /<[a-z/]|\]\(|\*\*|https?:/i.test(text))) errors.push(`${where}: ${t.code} has markup or a link in a text`);
      if (shape(lists) !== reference) errors.push(`${where}: ${t.code} differs in length from ${locales[0].code}`);
    }
  }
  return errors;
}
