// Page templates. All dynamic values go through the auto-escaping html`` tag.

import { html, raw, jsonForScript } from './lib/html.mjs';
import { fill, locales, localize } from './i18n/index.mjs';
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

function monthStrip(program, t) {
  const on = new Set(program.months);
  const auto =
    on.size === 12 ? t.openAllYear : on.size ? `${t.usuallyOpens}: ${monthRanges(program.months, t).join(' · ')}` : '';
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

function card(source, t) {
  const program = localize(source, t);
  const levels = program.levels.map((id) => t.levels[id]);
  return html`<li class="card" data-card data-id="${program.id}" data-level="${program.levels.join(' ')}" data-country="${program.dest}" data-funding="${program.funding}" data-language="${program.lang.join(' ')}" data-months="${program.months.join(',')}">
    <article>
      <p class="card__meta">${t.countries[program.dest]} · ${levels.join(' · ')}</p>
      <h3>${program.name}</h3>
      <p class="card__org">${program.org}</p>
      <p>${program.summary}</p>
      <p><strong>${t.coverage}: ${t.fundings[program.funding].toLowerCase()}.</strong> ${program.covers}</p>
      <p><strong>${t.teaching}:</strong> ${program.lang.map((id) => t.languages[id].toLowerCase()).join(', ')}.</p>
      ${program.note ? html`<p><strong>${t.note}:</strong> ${program.note}</p>` : ''}
      ${monthStrip(program, t)}
      <a class="card__link" href="${program.url}" target="_blank" rel="noopener noreferrer">${t.official}<span class="visually-hidden">${fill(t.officialSr, { name: program.name })}</span>: ${new URL(program.url).hostname.replace(/^www\./, '')}</a>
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

    <div class="catalogue__bar">
      <p data-count role="status">${fill(t.count, { n: total, total })}</p>
      <ul class="legend" aria-hidden="true">
        <li><span class="months__cell is-on legend__swatch"></span>${t.legendOpen}</li>
        <li><span class="months__cell is-now legend__swatch"></span>${t.legendNow}</li>
      </ul>
    </div>

    <ul class="cards" data-cards${openOnly ? raw(' data-open-only') : ''} data-t-count="${t.count}" data-t-more="${t.showAll}" data-t-now="${t.openThisMonth}">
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

// --- Static sections ------------------------------------------------------

const catalogue = (data, t) => html`<section class="section" id="becas" aria-labelledby="becas-title">
  <h2 id="becas-title">${t.catalogueTitle}</h2>
  <p class="section__intro">${t.catalogueIntro}</p>
  ${listing(data, t, false)}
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

const faqSection = (t) => html`<section class="section" id="preguntas" aria-labelledby="faq-title">
  <h2 id="faq-title">${t.faqTitle}</h2>
  <div class="faq">
    ${t.faq.map(
      ({ q, a }) => html`<details>
        <summary>${q}</summary>
        ${a.map((p) => html`<p>${p}</p>`)}
      </details>`,
    )}
  </div>
  <p class="section__intro">${t.contact} <a href="mailto:${site.email}">${site.email}</a>.</p>
</section>`;

const footer = (year, t) => html`<footer class="site-footer small">
  <p>${t.legal}</p>
  ${site.googleTag ? html`<p>${t.analyticsNote}</p>` : ''}
  <p>© ${year} ${site.name} · <a href="mailto:${site.email}">${site.email}</a></p>
</footer>`;

// --- Documents ------------------------------------------------------------

/** `kind` is 'home' or 'open': the path of that page in every language, for hreflang and the switcher. */
function head({ t, kind, title, description, assets, noindex = false, jsonLd = [] }) {
  const canonical = `${site.url}${t[kind]}`;
  return html`<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${noindex
    ? raw('<meta name="robots" content="noindex">')
    : html`<link rel="canonical" href="${canonical}">
  ${locales.map((l) => html`<link rel="alternate" hreflang="${l.code}" href="${site.url}${l[kind]}">`)}
  <link rel="alternate" hreflang="x-default" href="${site.url}${locales[0][kind]}">`}
  <meta name="theme-color" content="${site.themeColor}">
  <meta name="color-scheme" content="light">
  <link rel="stylesheet" href="${assets.css}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${site.name}">
  <meta property="og:locale" content="${t.ogLocale}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.url}/og.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${t.ogAlt}">
  <meta name="twitter:card" content="summary_large_image">
  ${jsonLd.map((block) => html`<script type="application/ld+json">${jsonForScript(block)}</script>`)}
  <script src="${assets.js}" defer></script>
  ${site.googleTag ? html`<script src="${assets.analytics}" data-google-tag="${site.googleTag}" defer></script>` : ''}`;
}

const NAV = [
  ['becas', 'becas'],
  ['como-funciona', 'how'],
  ['preparacion', 'prep'],
  ['preguntas', 'faq'],
];

const header = (t, kind) => html`<header class="site-header">
  <a class="brand" href="${t.home}">${site.name}</a>
  <nav aria-label="${t.navLabel}">
    <ul>
      ${NAV.map(([id, key]) => html`<li><a href="${t.home}#${id}">${t.nav[key]}</a></li>`)}
    </ul>
  </nav>
  <a class="open-now" href="${t.open}"${kind === 'open' ? raw(' aria-current="page"') : ''}>${t.openNow}<span data-open-count></span></a>
  <ul class="langs" aria-label="${t.langLabel}">
    ${locales.map(
      (l) => html`<li><a href="${l[kind]}" lang="${l.code}" hreflang="${l.code}"${l === t ? raw(' aria-current="true"') : ''}>${l.code.toUpperCase()}</a></li>`,
    )}
  </ul>
</header>`;

const document_ = (t, headMarkup, body) => `<!doctype html>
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
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.name,
      url: `${site.url}${t.home}`,
      inLanguage: t.htmlLang,
      description: t.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: t.itemListName,
      numberOfItems: programs.length,
      itemListElement: programs.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: p.url })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a.join(' ') },
      })),
    },
  ];
  return document_(
    t,
    head({ t, kind: 'home', title: t.title, description: t.description, assets, jsonLd }),
    html`${header(t, 'home')}
  <main id="contenido">
    <div class="intro">
      <h1>${t.h1}</h1>
      <p>${t.intro}</p>
    </div>
    ${catalogue(data, t)}
    ${how(t)}
    ${prep(t)}
    ${faqSection(t)}
  </main>
  ${footer(data.year, t)}`,
  );
}

/** Programmes whose call is usually open in the visitor's current month (filtered in the browser). */
export function openPage(data, assets, t = locales[0]) {
  return document_(
    t,
    head({ t, kind: 'open', title: t.openTitle, description: t.openDescription, assets }),
    html`${header(t, 'open')}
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

export function notFoundPage(data, assets, t = locales[0]) {
  return document_(
    t,
    head({ t, kind: 'home', title: t.notFoundTitle, description: t.notFoundText, assets, noindex: true }),
    html`${header(t, 'home')}
  <main class="intro" id="contenido">
    <h1>${t.notFoundH1}</h1>
    <p>${t.notFoundText}</p>
    <p><a href="${t.home}">${t.notFoundBack}</a></p>
  </main>`,
  );
}
