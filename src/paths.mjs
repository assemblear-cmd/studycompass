// Addresses of the pages that exist for every programme or only once per language.
// Never change a published address: search engines and saved links point to it.

import { programPath } from './becas/index.mjs';
import { locales } from './i18n/index.mjs';
import { portfolioPath } from './portfolio/index.mjs';

const PATHS = {
  es: { summary: '/resumen/', account: '/cuenta/', privacy: '/privacidad/' },
  en: { summary: '/en/summary/', account: '/en/account/', privacy: '/en/privacy/' },
  ru: { summary: '/ru/summary/', account: '/ru/account/', privacy: '/ru/privacy/' },
};

export const summaryPath = (id, t) => `${PATHS[t.code].summary}${id}/`;
export const summaryTextPath = (id, t) => `${PATHS[t.code].summary}${id}/${id}.txt`;
export const accountPath = (t) => PATHS[t.code].account;
export const privacyPath = (t) => PATHS[t.code].privacy;

/** First path segments used here, so that no guide takes them. */
export const reservedSegments = [
  ...Object.values(PATHS).flatMap((paths) => Object.values(paths)),
  ...locales.map(portfolioPath),
].flatMap((path) => path.split('/'));

/** Whether the summary is offered to search engines: not where a full page covers the same programme. */
export const summaryIndexed = (id, t) => !programPath(id, t);
