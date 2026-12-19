// Page templates. All dynamic values go through the auto-escaping html`` tag.

import { html, raw, jsonForScript } from './lib/html.mjs';
import { compassSvg, skySvg } from './compass.mjs';
import { site } from './site.mjs';

const MONTHS = [
  ['E', 'ene', 'enero'],
  ['F', 'feb', 'febrero'],
  ['M', 'mar', 'marzo'],
  ['A', 'abr', 'abril'],
  ['M', 'may', 'mayo'],
  ['J', 'jun', 'junio'],
  ['J', 'jul', 'julio'],
  ['A', 'ago', 'agosto'],
  ['S', 'sep', 'septiembre'],
  ['O', 'oct', 'octubre'],
  ['N', 'nov', 'noviembre'],
  ['D', 'dic', 'diciembre'],
];

const fmtKm = (km) => new Intl.NumberFormat('es-CL').format(Math.round(km / 10) * 10);
const fmtBearing = (deg) => `${String(Math.round(deg) % 360).padStart(3, '0')}°`;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const listEs = (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} y ${items.at(-1)}`);

/** Describe a set of months as one or more ranges, e.g. "oct – ene". */
export function monthRanges(months, style = 1) {
  const on = new Set(months);
  if (on.size === 12) return ['todo el año'];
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
  const name = (m) => MONTHS[m - 1][style];
  return spans.map(([from, to]) => (from === to ? name(from) : `${name(from)} – ${name(to)}`));
}

// --- Small pieces ---------------------------------------------------------

const icon = (name, cls = 'icon') =>
  html`<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

const sprite = raw(`<svg class="sprite" aria-hidden="true" focusable="false">
  <symbol id="i-out" viewBox="0 0 16 16"><path d="M5 3h8v8M13 3 3.5 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-right" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-left" viewBox="0 0 16 16"><path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-pause" viewBox="0 0 16 16"><path d="M5.5 3.5v9M10.5 3.5v9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></symbol>
  <symbol id="i-play" viewBox="0 0 16 16"><path d="M5 3.2v9.6L12.5 8z" fill="currentColor"/></symbol>
  <symbol id="i-check" viewBox="0 0 16 16"><path d="m3 8.5 3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="i-plus" viewBox="0 0 16 16"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
  <symbol id="i-rose" viewBox="0 0 16 16"><path d="M8 1.5 9.6 6.4 14.5 8 9.6 9.6 8 14.5 6.4 9.6 1.5 8 6.4 6.4z" fill="currentColor"/></symbol>
  <symbol id="i-mark" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" stroke-width="1.5" opacity=".55"/><g transform="rotate(38 16 16)"><path d="M16 4.5 19.4 16h-6.8z" fill="#FF6A4D"/><path d="M16 27.5 19.4 16h-6.8z" fill="currentColor"/></g><circle cx="16" cy="16" r="1.7" fill="#081120"/></symbol>
</svg>`);

const brand = (cls = 'brand') => html`<a class="${cls}" href="/" aria-label="${site.name}, inicio">
  <svg class="brand__mark" aria-hidden="true" focusable="false"><use href="#i-mark"/></svg>
  <span class="brand__name">Study<span>Compass</span></span>
</a>`;

const NAV = [
  ['#becas', 'Becas'],
  ['#como-funciona', 'Cómo funciona'],
  ['#preparacion', 'Antes de postular'],
  ['#preguntas', 'Preguntas'],
];

// --- Hero -----------------------------------------------------------------

function stopReadout(stop) {
  return {
    bearing: `${fmtBearing(stop.bearing)} ${stop.point}`,
    place: `${stop.city}, ${stop.country}`,
    meta: `${fmtKm(stop.km)} km desde Santiago · ${plural(stop.count, 'programa', 'programas')}`,
    link: `Ver becas en ${stop.regionLabel}`,
    region: stop.region,
  };
}

function hero({ stops, stats }) {
  const first = stopReadout(stops[0]);
  return html`<section class="hero" aria-labelledby="hero-title">
    ${skySvg()}
    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="eyebrow eyebrow--light">Becas y grants internacionales · Postula desde Chile</p>
        <h1 id="hero-title"><span>Encuentra tu <em>norte</em>.</span> <span>Estudia fuera con beca.</span></h1>
        <p class="lede">
          ${site.name} reúne becas y grants de gobiernos, universidades y fundaciones a los que puedes postular
          desde Chile. Cada ficha te dice quién financia, qué cubre, en qué meses suele abrir la convocatoria y
          dónde postular oficialmente.
        </p>
        <div class="hero__cta">
          <a class="btn btn--gold" href="#becas">Explorar becas ${icon('right')}</a>
          <a class="btn btn--line" href="#como-funciona">Cómo funciona</a>
        </div>
        <dl class="stats">
          ${stats.map(
            ([value, label]) => html`<div class="stats__item"><dt>${label}</dt><dd>${value}</dd></div>`,
          )}
        </dl>
      </div>

      <div class="hero__instrument">
        <div class="compass" data-compass>
          ${compassSvg(stops)}
          <div class="readout">
            <p class="readout__bearing"><span class="readout__label">Rumbo</span> <span data-readout="bearing">${first.bearing}</span></p>
            <p class="readout__place" data-readout="place">${first.place}</p>
            <p class="readout__meta" data-readout="meta">${first.meta}</p>
            <div class="readout__actions">
              <a class="readout__link" href="#becas" data-readout="link" data-region="${first.region}"><span data-readout="link-text">${first.link}</span> ${icon('right')}</a>
              <div class="readout__controls" data-compass-controls hidden>
                <button class="iconbtn" type="button" data-compass-prev aria-label="Destino anterior">${icon('left')}</button>
                <button class="iconbtn" type="button" data-compass-toggle aria-label="Pausar la brújula" aria-pressed="false">
                  ${icon('pause', 'icon icon--pause')}${icon('play', 'icon icon--play')}
                </button>
                <button class="iconbtn" type="button" data-compass-next aria-label="Destino siguiente">${icon('right')}</button>
              </div>
            </div>
          </div>
          <script type="application/json" data-compass-stops>${jsonForScript(
            stops.map((s) => ({ b: Math.round(s.bearing * 10) / 10, ...stopReadout(s) })),
          )}</script>
        </div>
      </div>
    </div>
  </section>`;
}

// --- Catalogue ------------------------------------------------------------

const FUNDING = { completa: 'Completa', parcial: 'Parcial', variable: 'Variable' };

function bearingGlyph(deg) {
  return html`<svg class="card__needle" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M8 1.2 11.6 13.6 8 11 4.4 13.6z" transform="rotate(${Math.round(deg)} 8 8)" fill="currentColor"/>
  </svg>`;
}

function monthStrip(program) {
  const on = new Set(program.months);
  const longRanges = monthRanges(program.months, 2);
  const label =
    on.size === 12
      ? 'Recibe postulaciones durante todo el año'
      : on.size === 0
        ? 'Sin una ventana de postulación común'
        : `Suele recibir postulaciones ${listEs(
            longRanges.map((r) => (r.includes(' – ') ? `de ${r.replace(' – ', ' a ')}` : `en ${r}`)),
          )}`;
  const caption = program.window ?? `Suele abrir: ${monthRanges(program.months, 1).join(' · ')}`;
  return html`<div class="window">
    <div class="months" role="img" aria-label="${label}">
      ${MONTHS.map(
        ([initial], i) => html`<span class="months__cell${on.has(i + 1) ? ' is-on' : ''}" data-month="${i + 1}">${initial}</span>`,
      )}
    </div>
    <p class="window__caption">${on.size === 12 && !program.window ? 'Postulación abierta todo el año' : caption}</p>
  </div>`;
}

function card(program, { levels, destinations }) {
  const dest = destinations[program.dest];
  const levelLabel = (id) => levels.find((l) => l.id === id).short;
  return html`<li class="card" data-card data-levels="${program.levels.join(' ')}" data-region="${dest.region}" data-months="${program.months.join(',')}">
    <article>
      <p class="card__place">
        ${dest.bearing == null
          ? html`${icon('rose', 'card__needle')}<span>${dest.country}</span>`
          : html`${bearingGlyph(dest.bearing)}<span>${dest.country}</span><span class="card__bearing" aria-hidden="true">${fmtBearing(dest.bearing)}</span>`}
      </p>
      <h3 class="card__title">${program.name}</h3>
      <p class="card__org">${program.org}</p>
      <p class="card__summary">${program.summary}</p>
      <ul class="tags" aria-label="Niveles">
        ${program.levels.map((id) => html`<li class="tag">${levelLabel(id)}</li>`)}
        ${(program.extraTags ?? []).map((t) => html`<li class="tag tag--soft">${t}</li>`)}
      </ul>
      <dl class="facts">
        <div class="facts__row">
          <dt>Cobertura</dt>
          <dd><strong>${FUNDING[program.funding]}.</strong> ${program.covers}</dd>
        </div>
        ${program.note
          ? html`<div class="facts__row"><dt>Ten en cuenta</dt><dd>${program.note}</dd></div>`
          : ''}
      </dl>
      ${monthStrip(program)}
      <a class="card__link" href="${program.url}" target="_blank" rel="noopener noreferrer">
        <span>Sitio oficial<span class="visually-hidden"> de ${program.name} (se abre en una pestaña nueva)</span></span>
        <span class="card__host" aria-hidden="true">${new URL(program.url).hostname.replace(/^www\./, '')}</span>
        ${icon('out')}
      </a>
    </article>
  </li>`;
}

function filterGroup(name, legend, options) {
  const id = `filtro-${name}`;
  return html`<div class="filters__group" role="group" aria-labelledby="${id}" data-filter="${name}">
    <p class="filters__legend" id="${id}">${legend}</p>
    <div class="chips">
      <button class="chip is-active" type="button" data-value="" aria-pressed="true">Todos</button>
      ${options.map(
        (o) => html`<button class="chip" type="button" data-value="${o.id}" aria-pressed="false">${o.label}</button>`,
      )}
    </div>
  </div>`;
}

function catalogue(data) {
  const { programs, levels, regions, reviewed } = data;
  const usedRegions = regions.filter((r) => programs.some((p) => data.destinations[p.dest].region === r.id));
  return html`<section class="section catalogue" id="becas" aria-labelledby="becas-title">
    <div class="wrap">
      <header class="section__head">
        <p class="eyebrow">Catálogo</p>
        <h2 id="becas-title">Programas a los que puedes postular desde Chile</h2>
        <p class="section__intro">
          Una selección de convocatorias abiertas a postulantes chilenos. La franja de meses muestra cuándo
          suele recibir postulaciones cada programa. Las fechas exactas cambian cada año: confírmalas siempre
          en el sitio oficial antes de postular.
        </p>
      </header>

      <div class="filters" data-filters hidden>
        ${filterGroup('level', 'Nivel', levels)}
        ${filterGroup('region', 'Destino', usedRegions)}
      </div>

      <div class="catalogue__bar">
        <p class="catalogue__count" data-count role="status">${plural(programs.length, 'programa', 'programas')}</p>
        <ul class="legend" aria-hidden="true">
          <li><span class="months__cell is-on legend__swatch"></span>Meses en que suele abrir</li>
          <li><span class="months__cell is-now legend__swatch"></span>Mes actual</li>
        </ul>
      </div>

      <ul class="cards" data-cards>
        ${programs.map((p) => card(p, data))}
      </ul>

      <div class="more" data-more hidden>
        <button class="btn btn--night" type="button" data-more-button>Ver todos los programas</button>
      </div>

      <div class="empty" data-empty hidden>
        <p class="empty__title">Ningún programa coincide con esos filtros.</p>
        <p>Prueba con otro nivel o destino.</p>
        <button class="btn btn--night btn--sm" type="button" data-reset>Quitar filtros</button>
      </div>

      <p class="catalogue__foot">
        Última revisión de las fichas: <time datetime="${reviewed.iso}">${reviewed.label}</time>.
        ${site.name} es una guía informativa: los requisitos, montos y plazos vigentes son los que publica cada institución.
      </p>
    </div>
  </section>`;
}

// --- Static sections ------------------------------------------------------

const STEPS = [
  [
    'Filtra por nivel y destino',
    'Elige si buscas pregrado, magíster, doctorado o financiamiento para investigar, y hacia dónde quieres ir.',
  ],
  [
    'Compara cobertura y calendario',
    'Revisa qué paga cada programa y en qué meses suele abrir, para ordenar tus postulaciones con tiempo.',
  ],
  [
    'Postula en la fuente oficial',
    'Cada ficha enlaza al sitio de la institución que entrega la beca. Ahí están las bases, los formularios y las fechas vigentes.',
  ],
];

const how = () => html`<section class="section section--tint" id="como-funciona" aria-labelledby="how-title">
  <div class="wrap">
    <header class="section__head">
      <p class="eyebrow">Cómo funciona</p>
      <h2 id="how-title">De la idea a la postulación, en tres pasos</h2>
    </header>
    <ol class="steps">
      ${STEPS.map(
        ([title, text], i) => html`<li class="step">
          <span class="step__num" aria-hidden="true">${i + 1}</span>
          <h3 class="step__title">${title}</h3>
          <p>${text}</p>
        </li>`,
      )}
    </ol>
  </div>
</section>`;

const CHECKLIST = [
  ['Pasaporte vigente', 'Con vigencia que cubra todo el período de estudios. Si está por vencer, renuévalo antes de postular.'],
  [
    'Título y concentración de notas',
    'Muchas convocatorias piden copias legalizadas o apostilladas y, a veces, traducción oficial.',
  ],
  [
    'Certificado de idioma',
    'IELTS o TOEFL para inglés; DELF/DALF, TestDaF, JLPT o TOPIK según el destino. Los cupos de examen se agotan: resérvalo con meses de margen.',
  ],
  [
    'Cartas de recomendación',
    'Dos o tres, académicas o laborales. Avisa a quienes te recomiendan con al menos un mes de anticipación.',
  ],
  [
    'Carta de motivación y ensayos',
    'Qué quieres estudiar, por qué en ese lugar y qué harás con ello. Es lo que más pesa cuando los puntajes son parecidos.',
  ],
  [
    'Currículum actualizado',
    'Una o dos páginas, con logros concretos. Algunos programas exigen un formato propio.',
  ],
  [
    'Propuesta de investigación',
    'Para doctorado y estadías de investigación. Varios programas piden además contacto previo con un profesor guía.',
  ],
  [
    'Admisión a la universidad',
    'Algunas becas exigen postular en paralelo al programa de estudios, o tener ya una carta de aceptación.',
  ],
];

const prep = () => html`<section class="section section--night" id="preparacion" aria-labelledby="prep-title">
  <div class="wrap prep">
    <header class="section__head prep__head">
      <p class="eyebrow eyebrow--light">Antes de postular</p>
      <h2 id="prep-title">Lo que casi todas las becas te van a pedir</h2>
      <p class="section__intro">
        Reunir estos documentos toma más tiempo que llenar el formulario. Empieza entre 12 y 18 meses antes de
        la fecha en que quieres partir.
      </p>
    </header>
    <ul class="checklist">
      ${CHECKLIST.map(
        ([title, text]) => html`<li class="checklist__item">
          <span class="checklist__tick">${icon('check')}</span>
          <div>
            <h3 class="checklist__title">${title}</h3>
            <p>${text}</p>
          </div>
        </li>`,
      )}
    </ul>
  </div>
</section>`;

const faqSection = (faq) => html`<section class="section" id="preguntas" aria-labelledby="faq-title">
  <div class="wrap faq">
    <header class="section__head faq__head">
      <p class="eyebrow">Preguntas frecuentes</p>
      <h2 id="faq-title">Dudas que conviene resolver antes de empezar</h2>
      <p class="section__intro">
        ¿Falta una beca o encontraste un dato desactualizado? Escríbenos a
        <a href="mailto:${site.email}">${site.email}</a>.
      </p>
    </header>
    <div class="faq__list">
      ${faq.map(
        ({ q, a }) => html`<details class="faq__item">
          <summary><span>${q}</span>${icon('plus', 'icon faq__icon')}</summary>
          <div class="faq__answer">${a.map((p) => html`<p>${p}</p>`)}</div>
        </details>`,
      )}
    </div>
  </div>
</section>`;

const closing = () => html`<section class="closing" aria-labelledby="closing-title">
  <div class="wrap closing__inner">
    <h2 id="closing-title">Tu ruta empieza con una fecha en el calendario.</h2>
    <p>Elige un programa, anota su ventana de postulación y empieza hoy a reunir tus documentos.</p>
    <a class="btn btn--gold" href="#becas">Explorar becas ${icon('right')}</a>
  </div>
</section>`;

const footer = (year) => html`<footer class="site-footer">
  <div class="wrap site-footer__grid">
    <div class="site-footer__about">
      ${brand('brand brand--footer')}
      <p>Guía independiente de becas y grants internacionales para postular desde Chile.</p>
    </div>
    <nav class="site-footer__nav" aria-label="Secciones">
      <ul>
        ${NAV.map(([href, label]) => html`<li><a href="${href}">${label}</a></li>`)}
      </ul>
    </nav>
    <div class="site-footer__contact">
      <p class="site-footer__label">Contacto</p>
      <a href="mailto:${site.email}">${site.email}</a>
    </div>
  </div>
  <div class="wrap">
    <div class="site-footer__legal">
      <p>
        ${site.name} no otorga becas ni gestiona postulaciones, y no está afiliada a los gobiernos, universidades ni
        fundaciones mencionadas. Los nombres de los programas pertenecen a sus respectivos titulares. La información
        es referencial: verifica requisitos y plazos en la fuente oficial.
      </p>
      <p>© ${year} ${site.name}</p>
    </div>
  </div>
</footer>`;

// --- Documents ------------------------------------------------------------

function head({ title, description, canonical, assets, noindex = false, jsonLd = [] }) {
  return html`<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${noindex ? raw('<meta name="robots" content="noindex">') : html`<link rel="canonical" href="${canonical}">`}
  <meta name="theme-color" content="${site.themeColor}">
  <meta name="color-scheme" content="light">
  <link rel="preload" href="/fonts/fraunces-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/instrument-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${assets.css}">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${site.name}">
  <meta property="og:locale" content="${site.locale}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.url}/og.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${site.name}: becas y grants internacionales para postular desde Chile">
  <meta name="twitter:card" content="summary_large_image">
  ${jsonLd.map((block) => html`<script type="application/ld+json">${jsonForScript(block)}</script>`)}
  <script src="${assets.js}" defer></script>`;
}

// `base` is '' on the home page (in-page anchors) and '/' everywhere else.
const header = (base = '') => html`<header class="site-header">
  <div class="wrap site-header__inner">
    ${brand()}
    <nav class="site-nav" aria-label="Principal">
      <ul>
        ${NAV.map(([href, label]) => html`<li><a href="${base}${href}">${label}</a></li>`)}
      </ul>
    </nav>
    <a class="btn btn--line btn--sm site-header__cta" href="${base}#becas">Explorar becas</a>
  </div>
</header>`;

export function indexPage(data, assets) {
  const { programs, faq, stops, stats, year } = data;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.name,
      url: `${site.url}/`,
      inLanguage: site.lang,
      description: site.description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Becas y grants internacionales para postular desde Chile',
      numberOfItems: programs.length,
      itemListElement: programs.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: p.url,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a.join(' ') },
      })),
    },
  ];
  return `<!doctype html>
${html`<html lang="${site.lang}">
<head>
  ${head({ title: site.title, description: site.description, canonical: `${site.url}/`, assets, jsonLd })}
</head>
<body>
  ${sprite}
  <a class="skip" href="#contenido">Saltar al contenido</a>
  <div class="top">
    ${header()}
    ${hero({ stops, stats })}
  </div>
  <main id="contenido">
    ${catalogue(data)}
    ${how()}
    ${prep()}
    ${faqSection(faq)}
  </main>
  ${closing()}
  ${footer(year)}
</body>
</html>`}
`;
}

export function notFoundPage(data, assets) {
  return `<!doctype html>
${html`<html lang="${site.lang}">
<head>
  ${head({
    title: `Página no encontrada — ${site.name}`,
    description: 'La página que buscas no existe o cambió de dirección.',
    canonical: `${site.url}/`,
    assets,
    noindex: true,
  })}
</head>
<body class="lost">
  ${sprite}
  <div class="top top--full">
    ${header('/')}
    <main class="lost__main">
      ${skySvg()}
      <div class="wrap lost__inner">
        <p class="eyebrow eyebrow--light">Error 404 · Rumbo perdido</p>
        <h1>Esta página no está en el mapa.</h1>
        <p class="lede">Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.</p>
        <a class="btn btn--gold" href="/">Volver al inicio ${icon('right')}</a>
      </div>
    </main>
  </div>
</body>
</html>`}
`;
}
