// Page templates. All dynamic values go through the auto-escaping html`` tag.

import { html, raw, jsonForScript } from './lib/html.mjs';
import { inline, plain } from './lib/rich.mjs';
import { fill, locales, localize } from './i18n/index.mjs';
import { becasFor, hubIds, hubPath, localGuide, programPath } from './becas/index.mjs';
import { acceptedCountries, countryNames, countryOptions, parseFrom } from './data/countries.mjs';
import { guideFor, guideIds, guidesFor, guidesPublished, guidesUpdated, programSets, resolveLink } from './guides/index.mjs';
import { STAGES } from './match.js';
import { accountPath, privacyPath, summaryIndexed, summaryPath } from './paths.mjs';
import { TRACKS, portfolioFor, portfolioPath, portfolioUpdated, trackPath, trackUpdated } from './portfolio/index.mjs';
import { requirements } from './requirements/index.mjs';
import { site } from './site.mjs';

/**
 * Describe a set of months as one or more ranges, e.g. "oct – ene".
 * `t` is a language from src/i18n; `style` is 1 for short month names, 2 for long ones.
 */
export function monthRanges(months, t = locales[0], style = 1) {
  const on = new Set(months);
  if (on.size === 12) return [t.allYear];
  const spans = [];
  for (let m = 1; m <= 12; m += 1) {
    if (!on.has(m)) continue;
    const last = spans.at(-1);
    if (last && last[1] === m - 1) last[1] = m;
    else spans.push([m, m]);
  }
  // A window that runs through December into January is one span, not two.
  if (spans.length > 1 && spans[0][0] === 1 && spans.at(-1)[1] === 12) {
    spans.at(-1)[1] = spans.shift()[1];
  }
  const name = (m) => t.months[m - 1][style];
  return spans.map(([from, to]) => (from === to ? name(from) : `${name(from)} – ${name(to)}`));
}

// --- Catalogue ------------------------------------------------------------

/** When a programme takes applications, in words: its own caption or one made from its months. */
export function windowCaption(program, t) {
  const count = new Set(program.months).size;
  const auto = count === 12 ? t.openAllYear : count ? `${t.usuallyOpens}: ${monthRanges(program.months, t).join(' · ')}` : '';
  return program.window ?? auto;
}

export function monthStrip(program, t) {
  const on = new Set(program.months);
  const auto = windowCaption({ months: program.months }, t);
  const label = on.size === 12 || !on.size ? program.window ?? auto : `${t.usuallyOpens}: ${monthRanges(program.months, t, 2).join(', ')}`;
  return html`<div class="window">
    <div class="months" role="img" aria-label="${label}">
      ${t.months.map(
        ([initial], i) => html`<span class="months__cell${on.has(i + 1) ? ' is-on' : ''}" data-month="${i + 1}">${initial}</span>`,
      )}
    </div>
    <p class="window__caption">${program.window ?? auto}</p>
  </div>`;
}

/**
 * Link to the official site of a programme. Google Analytics counts a click as `program_click` when the
 * link has the class card__link inside an element with data-card, data-id and data-country.
 */
export const officialLink = (program, t) =>
  html`<a class="card__link" href="${program.url}" target="_blank" rel="noopener noreferrer">${t.official}<span class="visually-hidden">${fill(t.officialSr, { name: program.name })}</span>: ${new URL(program.url).hostname.replace(/^www\./, '')}</a>`;

/** Languages of instruction inside a sentence. Only English writes their names with a capital letter. */
export const languageList = (program, t) =>
  program.lang.map((id) => (t.code === 'en' && id !== 'varios' ? t.languages[id] : t.languages[id].toLowerCase())).join(', ');

/** What src/match.js needs to know about a programme, readable by the scripts of the page. */
export const matchData = (p) =>
  html`data-from="${p.from}" data-stages="${p.stages.join(' ')}" data-types="${p.types.join(' ')}" data-months="${p.months.join(',')}"`;

/** Who may apply, by country, in a few words. The full list is on the summary page. */
export function fromLabel(program, t) {
  const { mode, codes } = parseFrom(program.from);
  if (mode === '*') return t.from.all;
  if (codes.length > 5) return fill(t.from.many, { n: acceptedCountries(program.from).length });
  const list = codes.map((code) => countryNames(t)[code]).join(', ');
  return fill(mode === '-' ? t.from.except : t.from.only, { list });
}

/**
 * What is different for people from one country, e.g. an agency to go through. Readable by everyone without
 * scripts; with them, src/app.js leaves it only to visitors from that country.
 */
function localNotes(program, t) {
  const country = becasFor(t)?.country;
  const codes = Object.keys(program.local ?? {});
  if (programPath(program.id, t) && !codes.includes(country)) codes.push(country);
  return codes.map((code) => {
    const local = program.local?.[code];
    const guide = localGuide(program.id, code, t);
    return html`<div class="local" data-local="${code}"${local?.months ? html` data-months="${local.months.join(',')}"` : ''}>
        <p><strong>${fill(t.from.local, { country: countryNames(t)[code] })}.</strong> ${local?.note ?? ''}${guide ? html` <a href="${guide.path}">${guide.label}</a>` : ''}</p>
        ${local?.months ? monthStrip(local, t) : ''}
      </div>`;
  });
}

/** The button that puts a programme on the visitor's list. It appears only when scripts run. */
export const trackButton = (program, t) =>
  html`<button class="btn" type="button" data-track="${program.id}" aria-pressed="false" hidden><span data-t-on="${t.track.on}" data-t-off="${t.track.off}">${t.track.off}</span><span class="visually-hidden">${fill(t.track.name, { name: program.name })}</span></button>`;

function card(entry, t) {
  const program = localize(entry, t);
  const levels = program.levels.map((id) => t.levels[id]);
  return html`<li class="card" data-card data-id="${program.id}" data-level="${program.levels.join(' ')}" data-country="${program.dest}" data-funding="${program.funding}" data-language="${program.lang.join(' ')}" ${matchData(program)}>
    <article>
      <p class="card__meta">${t.countries[program.dest]} · ${levels.join(' · ')}</p>
      <h3><a href="${summaryPath(program.id, t)}">${program.name}</a></h3>
      <p class="card__org">${program.org}</p>
      <p>${program.summary}</p>
      <p><strong>${t.coverage}: ${t.fundings[program.funding].toLowerCase()}.</strong> ${program.covers}</p>
      <p><strong>${t.teaching}:</strong> ${languageList(program, t)}.</p>
      <p><strong>${t.from.title}:</strong> ${fromLabel(program, t)}.</p>
      ${program.note ? html`<p><strong>${t.note}:</strong> ${program.note}</p>` : ''}
      ${localNotes(program, t)}
      <div class="card__end">
        <div data-general>${monthStrip(program, t)}</div>
        <p class="actions">${trackButton(program, t)} <a href="${summaryPath(program.id, t)}">${t.summary.link}</a></p>
        ${officialLink(program, t)}
      </div>
    </article>
  </li>`;
}

/** One <select> per filter, listing only the values that some programme actually uses. */
function filters(data, t) {
  const used = (ids, pick) => ids.filter((id) => data.programs.some((p) => [pick(p)].flat().includes(id)));
  const groups = [
    ['level', used(data.levels, (p) => p.levels), t.levels],
    ['country', used(data.destinations, (p) => p.dest), t.countries],
    ['funding', used(data.fundings, (p) => p.funding), t.fundings],
    ['language', used(data.languages, (p) => p.lang), t.languages],
  ];
  return html`<div class="filters" data-filters hidden>
    ${groups.map(
      ([name, ids, labels]) => html`<label class="filters__group">
        <span>${t.filters[name]}</span>
        <select data-filter="${name}">
          <option value="">${t.all}</option>
          ${ids.map((id) => html`<option value="${id}">${labels[id]}</option>`)}
        </select>
      </label>`,
    )}
  </div>`;
}

/** Filters, counter and cards. With `openOnly`, the script keeps only what is open this month. */
function listing(data, t, openOnly) {
  const total = data.programs.length;
  return html`${filters(data, t)}

    <p class="mine" data-mine hidden>
      <label class="check" data-mine-toggle hidden><input type="checkbox" data-only-mine> <span>${t.mine.toggle}<span data-mine-answers></span></span></label>
      <a href="${accountPath(t)}" data-t-change="${t.mine.change}">${t.mine.setUp}</a>
    </p>

    <div class="catalogue__bar">
      <p data-count role="status">${fill(t.count, { n: total, total })}</p>
      <ul class="legend" aria-hidden="true">
        <li><span class="months__cell is-on legend__swatch"></span>${t.legendOpen}</li>
        <li><span class="months__cell is-now legend__swatch"></span>${t.legendNow}</li>
      </ul>
    </div>

    <ul class="cards" data-cards${openOnly ? raw(' data-open-only') : ''} data-t-count="${t.count}" data-t-more="${t.showAll}" data-t-now="${t.openThisMonth}" data-t-stages="${JSON.stringify(t.stages)}" data-t-interests="${JSON.stringify(t.interests)}">
      ${data.programs.map((p) => card(p, t))}
    </ul>

    <p class="more" data-more hidden>
      <button class="btn" type="button" data-more-button>${fill(t.showAll, { total })}</button>
    </p>

    <div class="empty" data-empty hidden>
      <p>${openOnly ? t.openEmpty : t.empty}</p>
      <button class="btn" type="button" data-reset>${t.reset}</button>
    </div>

    <p class="small">
      ${t.reviewed} <time datetime="${data.reviewed.iso}">${t.reviewedLabel}</time>.
    </p>`;
}

// --- Finder -----------------------------------------------------------------

export const countrySelect = (t, attributes, empty) => html`<select ${raw(attributes)}>
        <option value="">${empty}</option>
        ${countryOptions(t).map(([code, name]) => html`<option value="${code}">${name}</option>`)}
      </select>`;

export const stageSelect = (t, attributes, empty) => html`<select ${raw(attributes)}>
        <option value="">${empty}</option>
        ${STAGES.map((id) => html`<option value="${id}">${t.stages[id]}</option>`)}
      </select>`;

/** Country and education, at the top of the home page: what turns the catalogue into the visitor's own list. */
const finder = (t) => html`<form class="finder" data-finder data-t-result="${t.finder.result}" aria-label="${t.finder.label}" hidden>
    <label class="field"><span>${t.finder.country}</span>
      ${countrySelect(t, 'name="country" autocomplete="country"', t.finder.choose)}
    </label>
    <label class="field"><span>${t.finder.stage}</span>
      ${stageSelect(t, 'name="stage"', t.finder.choose)}
    </label>
    <button class="btn btn--main" type="submit">${t.finder.submit}</button>
    <p class="finder__result" data-finder-result role="status"></p>
    <p class="small" data-finder-guess hidden>${t.finder.guess}</p>
  </form>`;

// --- Static sections ------------------------------------------------------

const catalogue = (data, t) => html`<section class="section" id="becas" aria-labelledby="becas-title">
  <h2 id="becas-title">${t.catalogueTitle}</h2>
  <p class="section__intro">${t.catalogueIntro}</p>
  ${hubLinks(t)}
  ${listing(data, t, false)}
</section>`;

/** Next to the filters: the pages that cover a level, a coverage or a destination in full. */
function hubLinks(t) {
  const section = becasFor(t);
  if (!section) return '';
  return html`<ul class="hub-links small" aria-label="${section.ui.hubsLabel}">
    ${hubIds.map((id) => html`<li><a href="${hubPath(id, t)}">${section.hubs[id].seeAll}</a></li>`)}
  </ul>`;
}

/** Cards that link to the guides; `except` leaves out the guide being read. */
export const guideCards = (t, except) => html`<ul class="grid grid--3 guides">
  ${guidesFor(t)
    .filter((g) => g.id !== except)
    .map((g) => html`<li><h3><a href="${g.path}">${g.label}</a></h3><p>${g.teaser}</p></li>`)}
</ul>`;

/** Cards that link to the directions; `except` leaves out the one being read. */
export const trackCards = (t, except) => html`<ul class="grid grid--3 guides">
  ${TRACKS.filter((track) => track !== except).map((track) => {
    const { label, teaser } = portfolioFor(t).tracks[track];
    return html`<li><h3><a href="${trackPath(track, t)}">${label}</a></h3><p>${teaser}</p></li>`;
  })}
</ul>`;

const portfolioSection = (t) => html`<section class="section" id="portfolio" aria-labelledby="portfolio-title">
  <h2 id="portfolio-title"><a href="${portfolioPath(t)}">${portfolioFor(t).h1}</a></h2>
  <p class="section__intro">${portfolioFor(t).ui.homeIntro}</p>
  ${trackCards(t)}
</section>`;

const guidesSection = (t) => html`<section class="section" id="guias" aria-labelledby="guias-title">
  <h2 id="guias-title">${t.guidesTitle}</h2>
  <p class="section__intro">${t.guidesIntro}</p>
  ${guideCards(t)}
</section>`;

const how = (t) => html`<section class="section" id="como-funciona" aria-labelledby="how-title">
  <h2 id="how-title">${t.howTitle}</h2>
  <ol class="grid grid--3 steps">
    ${t.steps.map(([title, text]) => html`<li><h3>${title}</h3><p>${text}</p></li>`)}
  </ol>
</section>`;

const prep = (t) => html`<section class="section" id="preparacion" aria-labelledby="prep-title">
  <h2 id="prep-title">${t.prepTitle}</h2>
  <p class="section__intro">${t.prepIntro}</p>
  <ul class="grid grid--2">
    ${t.checklist.map(([title, text]) => html`<li><h3>${title}</h3><p>${text}</p></li>`)}
  </ul>
</section>`;

export const faqList = (faq, text = (p) => p) => html`<div class="faq">
  ${faq.map(
    ({ q, a }) => html`<details>
      <summary>${q}</summary>
      ${a.map((p) => html`<p>${text(p)}</p>`)}
    </details>`,
  )}
</div>`;

const faqSection = (t) => html`<section class="section" id="preguntas" aria-labelledby="faq-title">
  <h2 id="faq-title">${t.faqTitle}</h2>
  ${faqList(t.faq)}
  <p class="section__intro">${t.contact} <a href="mailto:${site.email}">${site.email}</a>.</p>
</section>`;

function becasFooter(t) {
  const section = becasFor(t);
  if (!section) return '';
  return html`<nav aria-label="${section.ui.hubsLabel}">
    <ul class="footer-links">
      <li><a href="${section.root}">${section.ui.indexLabel}</a></li>
      ${hubIds.map((id) => html`<li><a href="${hubPath(id, t)}">${section.hubs[id].label}</a></li>`)}
    </ul>
  </nav>`;
}

export const footer = (year, t) => html`<footer class="site-footer small">
  <nav aria-label="${t.footerLabel}">
    <ul class="footer-links">
      <li><a href="${t.home}#becas">${t.catalogueTitle}</a></li>
      <li><a href="${t.open}">${t.openNow}</a></li>
      <li><a href="${accountPath(t)}">${t.account.label}</a></li>
      <li><a href="${portfolioPath(t)}">${portfolioFor(t).label}</a></li>
      ${guidesFor(t).map((g) => html`<li><a href="${g.path}">${g.label}</a></li>`)}
    </ul>
  </nav>
  ${becasFooter(t)}
  <p>${t.legal}</p>
  ${site.googleTag ? html`<p class="no-print">${t.analyticsNote}</p>` : ''}
  <p>© ${year} ${site.name} · <a href="${privacyPath(t)}">${t.privacy.label}</a> · <a href="mailto:${site.email}">${site.email}</a></p>
</footer>`;

// --- Pages and their addresses ----------------------------------------------

export const pathsOf = (pick) => locales.map((l) => ({ code: l.code, path: pick(l) }));
const HOME = pathsOf((l) => l.home);
const OPEN = pathsOf((l) => l.open);
const guidePaths = (id) => pathsOf((l) => guideFor(l, id).path);
/** This page in another language, or the home page of that language when it is not translated. */
const pathIn = (paths, t) => paths.find((p) => p.code === t.code)?.path ?? t.home;

/**
 * Every indexable page: its address in each language and the date it last changed.
 * The sitemap is written from this list, so it always matches the hreflang links in the pages.
 */
export function pageGroups(data) {
  const later = (a, b) => (a > b ? a : b);
  return [
    { key: 'home', paths: HOME, lastmod: later(data.reviewed.iso, guidesUpdated) },
    { key: 'open', paths: OPEN, lastmod: data.reviewed.iso },
    ...guideIds.map((id) => ({ key: `guide:${id}`, paths: guidePaths(id), lastmod: guidesUpdated })),
    { key: 'portfolio', paths: pathsOf(portfolioPath), lastmod: portfolioUpdated },
    ...TRACKS.map((track) => ({ key: `track:${track}`, paths: pathsOf((l) => trackPath(track, l)), lastmod: trackUpdated(track) })),
    ...becasGroups(data),
    ...data.programs.map((p) => summaryGroup(p.id)),
  ].filter((group) => group.paths.length);
}

/** Summary pages: a language that has a full page about the programme offers that one to search engines instead. */
export const summaryGroup = (id) => ({
  key: `summary:${id}`,
  paths: pathsOf((l) => summaryPath(id, l)).filter((p) => summaryIndexed(id, locales.find((l) => l.code === p.code))),
  lastmod: requirements[id].checked,
});
/** Pages for people, not for search engines: they are never in the sitemap. */
export const ACCOUNT = pathsOf(accountPath);
export const PRIVACY = pathsOf(privacyPath);

/** The scholarship section. A page is listed only in the languages where its text exists. */
function becasGroups(data) {
  const inLocales = (pick) => locales.map((l) => ({ code: l.code, path: pick(l) })).filter((p) => p.path);
  const sections = locales.map(becasFor).filter(Boolean);
  const newest = (days) => days.filter(Boolean).sort().at(-1);
  const checked = (id) => newest(sections.map((s) => s.programs[id]?.checked));
  const programIds = [...new Set(sections.flatMap((s) => Object.keys(s.programs)))];
  // Lists show the catalogue data and link to every page, so they change when either does.
  const lists = newest([data.reviewed.iso, ...programIds.map(checked), ...sections.map((s) => s.updated)]);
  return [
    { key: 'becas', paths: inLocales((l) => becasFor(l)?.root), lastmod: lists },
    ...programIds.map((id) => ({ key: `beca:${id}`, paths: inLocales((l) => programPath(id, l)), lastmod: checked(id) })),
    ...hubIds.map((id) => ({ key: `hub:${id}`, paths: inLocales((l) => hubPath(id, l)), lastmod: lists })),
  ];
}

// --- Structured data --------------------------------------------------------

export const publisher = () => ({
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: { '@type': 'ImageObject', url: `${site.url}/icon-512.png`, width: 512, height: 512 },
});

/** Where a list sends the reader for a programme: its full page if there is one, or else its summary. */
export const itemPath = (program, t) => programPath(program.id, t) || summaryPath(program.id, t);
export const itemUrl = (program, t) => `${site.url}${itemPath(program, t)}`;

/** `trail` is [[name, path], …] from the home page down to the current page. */
export const breadcrumbList = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site.url}${path}` })),
});

export const faqPage = (faq) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a.map(plain).join(' ') },
  })),
});

// --- Documents ------------------------------------------------------------

/** The picture shown when a page is shared, with the headline of the site in that language. */
export const ogImage = (t) => (t === locales[0] ? '/og.jpg' : `/og-${t.code}.jpg`);

/** `paths` is the address of this page in every language it exists in, for the canonical link and hreflang. */
export function head({ t, paths, title, description, assets, noindex = false, jsonLd = [], type = 'website', modified = '', script = assets.js, analytics = true }) {
  const canonical = `${site.url}${pathIn(paths, t)}`;
  const verification = [
    ['google-site-verification', site.verification?.google],
    ['yandex-verification', site.verification?.yandex],
    ['msvalidate.01', site.verification?.bing],
  ].filter(([, code]) => code);
  return html`<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${noindex
    ? raw('<meta name="robots" content="noindex">')
    : html`<link rel="canonical" href="${canonical}">
  ${paths.length > 1
    ? html`${paths.map((p) => html`<link rel="alternate" hreflang="${p.code}" href="${site.url}${p.path}">`)}
  <link rel="alternate" hreflang="x-default" href="${site.url}${paths[0].path}">`
    : ''}
  ${verification.map(([name, code]) => html`<meta name="${name}" content="${code}">`)}`}
  <meta name="theme-color" content="${site.themeColor}">
  <meta name="color-scheme" content="light">
  <link rel="stylesheet" href="${assets.css}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="${site.name}">
  <meta property="og:locale" content="${t.ogLocale}">
  ${locales.filter((l) => l !== t && paths.some((p) => p.code === l.code)).map((l) => html`<meta property="og:locale:alternate" content="${l.ogLocale}">`)}
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.url}${ogImage(t)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${t.ogAlt}">
  ${modified ? html`<meta property="article:modified_time" content="${modified}">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  ${jsonLd.map((block) => html`<script type="application/ld+json">${jsonForScript(block)}</script>`)}
  ${script ? html`<script type="module" src="${script}"></script>` : ''}
  ${site.googleTag && analytics ? html`<script src="${assets.analytics}" data-google-tag="${site.googleTag}" defer></script>` : ''}`;
}

const NAV = [
  ['becas', 'becas'],
  ['guias', 'guides'],
  ['preparacion', 'prep'],
  ['preguntas', 'faq'],
];

/** `paths` is this page in every language, for the language switcher. */
export function header(t, paths, isOpen = false) {
  const link = ([id, key]) => html`<li><a href="${t.home}#${id}">${t.nav[key]}</a></li>`;
  return html`<header class="site-header">
  <a class="brand" href="${t.home}">${site.name}</a>
  <nav aria-label="${t.navLabel}">
    <ul>
      ${NAV.slice(0, 1).map(link)}
      <li><a href="${portfolioPath(t)}"${paths[0].path === portfolioPath(locales[0]) ? raw(' aria-current="page"') : ''}>${portfolioFor(t).label}</a></li>
      ${NAV.slice(1).map(link)}
    </ul>
  </nav>
  <a class="open-now" href="${t.open}"${isOpen ? raw(' aria-current="page"') : ''}>${t.openNow}<span data-open-count></span></a>
  <a class="account-link" href="${accountPath(t)}"${paths === ACCOUNT ? raw(' aria-current="page"') : ''}>${t.account.label}<span data-tracked-count></span></a>
  <ul class="langs" aria-label="${t.langLabel}">
    ${locales.map(
      (l) => html`<li><a href="${pathIn(paths, l)}" lang="${l.code}" hreflang="${l.code}"${l === t ? raw(' aria-current="true"') : ''}>${l.code.toUpperCase()}</a></li>`,
    )}
  </ul>
</header>`;
}

export const document_ = (t, headMarkup, body) => `<!doctype html>
${html`<html lang="${t.htmlLang}">
<head>
  ${headMarkup}
</head>
<body>
  <a class="skip" href="#contenido">${t.skip}</a>
  ${body}
</body>
</html>`}
`;

export function indexPage(data, assets, t = locales[0]) {
  const programs = data.programs.map((p) => localize(p, t));
  const rich = (text) => inline(text, (target) => resolveLink(target, t), t.newTab);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.name,
      url: `${site.url}${t.home}`,
      inLanguage: t.htmlLang,
      description: t.description,
      publisher: publisher(),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: t.itemListName,
      numberOfItems: programs.length,
      itemListElement: programs.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: itemUrl(p, t) })),
    },
    faqPage(t.faq),
  ];
  return document_(
    t,
    head({ t, paths: HOME, title: t.title, description: t.description, assets, jsonLd }),
    html`${header(t, HOME)}
  <main id="contenido">
    <div class="intro">
      <h1>${t.h1}</h1>
      <p>${t.intro}</p>
      ${finder(t)}
      <p>${rich(t.start)}</p>
    </div>
    ${catalogue(data, t)}
    ${portfolioSection(t)}
    ${guidesSection(t)}
    ${how(t)}
    ${prep(t)}
    ${faqSection(t)}
  </main>
  ${footer(data.year, t)}`,
  );
}

/** Programmes whose call is usually open in the visitor's current month (filtered in the browser). */
export function openPage(data, assets, t = locales[0]) {
  const jsonLd = [breadcrumbList([[t.crumbHome, t.home], [t.openNow, t.open]])];
  return document_(
    t,
    head({ t, paths: OPEN, title: t.openTitle, description: t.openDescription, assets, jsonLd }),
    html`${header(t, OPEN, true)}
  <main id="contenido">
    <div class="intro">
      <h1>${t.openH1}</h1>
      <p>${t.openIntro}</p>
      <noscript><p>${t.openNoscript}</p></noscript>
      <p><a href="${t.home}#becas">${t.allPrograms}</a></p>
    </div>
    <section class="section section--list" aria-label="${t.openH1}">
      ${listing(data, t, true)}
    </section>
  </main>
  ${footer(data.year, t)}`,
  );
}

// --- Guides -----------------------------------------------------------------

/** A full date in the language of the page, e.g. "24 de diciembre de 2026". */
export const longDate = (iso, t) =>
  new Intl.DateTimeFormat(t.htmlLang, { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(`${iso}T00:00:00Z`))
    .replace(/\sг\.$/, '');

/** Month and year of an ISO date in the language of the page, e.g. "diciembre de 2026". */
export const monthYear = (iso, t) =>
  new Intl.DateTimeFormat(t.htmlLang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));

/** A run-in heading for a list item: "Term." */
const term = (text) => (/[.!?:…]$/.test(text) ? text : `${text}.`);

/** The name of a programme as a link to its page on this site. */
export const programLink = (program, t) => html`<a href="${itemPath(program, t)}">${program.name}</a>`;

/** Compact list of the catalogue programmes in one of the `programSets`, with a link to the filtered catalogue. */
function programList(setId, data, t) {
  const set = programSets[setId];
  const programs = data.programs.filter(set.filter).map((p) => localize(p, t));
  return html`<ul class="plist">
    ${programs.map(
      (p) => html`<li data-card data-id="${p.id}" data-country="${p.dest}">
        ${programLink(p, t)}
        <span>${t.countries[p.dest]} · ${p.levels.map((id) => t.levels[id]).join(' · ')} · ${t.coverage.toLowerCase()}: ${t.fundings[p.funding].toLowerCase()}</span>
        <span>${windowCaption(p, t)}</span>
      </li>`,
    )}
  </ul>
  <p><a href="${t.home}?${set.query}#becas">${fill(t.seeInCatalogue, { n: programs.length })}</a></p>`;
}

export function guideBlock(block, data, t, rich) {
  if (typeof block === 'string') return html`<p>${rich(block)}</p>`;
  if (block.list) {
    return html`<ul>
      ${block.list.map((item) =>
        Array.isArray(item) ? html`<li><strong>${term(item[0])}</strong> ${rich(item[1])}</li>` : html`<li>${rich(item)}</li>`,
      )}
    </ul>`;
  }
  if (block.steps) {
    return html`<ol class="steps">
      ${block.steps.map(([title, text]) => html`<li><h3>${title}</h3><p>${rich(text)}</p></li>`)}
    </ol>`;
  }
  if (block.table) {
    const { head: columns, rows } = block.table;
    return html`<div class="table-wrap">
      <table class="table">
        <thead>
          <tr>${columns.map((column) => html`<th scope="col">${column}</th>`)}</tr>
        </thead>
        <tbody>
          ${rows.map(
            (row) => html`<tr>
              ${row.map((cell, i) =>
                i === 0 ? html`<th scope="row">${rich(cell)}</th>` : html`<td data-label="${columns[i]}">${rich(cell)}</td>`,
              )}
            </tr>`,
          )}
        </tbody>
      </table>
    </div>`;
  }
  if (block.programs) return programList(block.programs, data, t);
  throw new Error(`unknown block ${JSON.stringify(block)}`);
}

/** One guide: a landing page for a search topic, see src/guides/. */
export function guidePage(data, assets, t, id) {
  const guide = guideFor(t, id);
  const paths = guidePaths(id);
  const canonical = `${site.url}${guide.path}`;
  const title = `${guide.title} — ${site.name}`;
  const rich = (text) => {
    try {
      return inline(text, (target) => resolveLink(target, t), t.newTab);
    } catch (error) {
      throw new Error(`${t.code} guide "${id}": ${error.message}`);
    }
  };
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.h1,
      description: guide.description,
      inLanguage: t.htmlLang,
      mainEntityOfPage: canonical,
      image: `${site.url}${ogImage(t)}`,
      datePublished: guidesPublished,
      dateModified: guidesUpdated,
      author: publisher(),
      publisher: publisher(),
    },
    breadcrumbList([[t.crumbHome, t.home], [guide.label, guide.path]]),
    faqPage(guide.faq),
  ];
  return document_(
    t,
    head({ t, paths, title, description: guide.description, assets, jsonLd, type: 'article', modified: guidesUpdated, script: false }),
    html`${header(t, paths)}
  <main id="contenido">
    <nav class="crumbs" aria-label="${t.crumbsLabel}">
      <ol>
        <li><a href="${t.home}">${t.crumbHome}</a></li>
        <li><a href="${t.home}#guias">${t.guidesTitle}</a></li>
        <li aria-current="page">${guide.label}</li>
      </ol>
    </nav>
    <article>
      <div class="intro intro--guide">
        <h1>${guide.h1}</h1>
        ${guide.lead.map((text) => html`<p class="lead">${rich(text)}</p>`)}
        <p class="small">${t.updated} <time datetime="${guidesUpdated}">${monthYear(guidesUpdated, t)}</time></p>
      </div>
      <nav class="toc" aria-labelledby="toc-title">
        <h2 id="toc-title">${t.tocTitle}</h2>
        <ol>
          ${guide.sections.map((section) => html`<li><a href="#${section.id}">${section.title}</a></li>`)}
          <li><a href="#faq">${t.guideFaqTitle}</a></li>
        </ol>
      </nav>
      ${guide.sections.map(
        (section) => html`<section class="section prose" id="${section.id}" aria-labelledby="${section.id}-title">
        <h2 id="${section.id}-title">${section.title}</h2>
        ${section.body.map((block) => guideBlock(block, data, t, rich))}
      </section>`,
      )}
      <section class="section" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">${t.guideFaqTitle}</h2>
        ${faqList(guide.faq, rich)}
      </section>
      ${guide.sources?.length
        ? html`<section class="section prose" id="fuentes" aria-labelledby="sources-title">
        <h2 id="sources-title">${t.sourcesTitle}</h2>
        <p>${t.sourcesIntro}</p>
        <ul>
          ${guide.sources.map(
            ([label, url]) => html`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}<span class="visually-hidden">${t.newTab}</span></a></li>`,
          )}
        </ul>
      </section>`
        : ''}
    </article>
    <section class="section" aria-labelledby="more-title">
      <h2 id="more-title">${t.moreGuides}</h2>
      ${guideCards(t, id)}
      <p class="section__intro"><a href="${t.home}#becas">${t.allPrograms}</a></p>
    </section>
  </main>
  ${footer(data.year, t)}`,
  );
}

export function notFoundPage(data, assets, t = locales[0]) {
  return document_(
    t,
    head({ t, paths: HOME, title: t.notFoundTitle, description: t.notFoundText, assets, noindex: true }),
    html`${header(t, HOME)}
  <main class="intro" id="contenido">
    <h1>${t.notFoundH1}</h1>
    <p>${t.notFoundText}</p>
    <p><a href="${t.home}">${t.notFoundBack}</a></p>
  </main>`,
  );
}
