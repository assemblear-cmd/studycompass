// Page templates. All dynamic values go through the auto-escaping html`` tag.

import { html, raw, jsonForScript } from './lib/html.mjs';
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

const NAV = [
  ['#becas', 'Becas'],
  ['#como-funciona', 'Cómo funciona'],
  ['#preparacion', 'Antes de postular'],
  ['#preguntas', 'Preguntas'],
];

// --- Catalogue ------------------------------------------------------------

const FUNDING = { completa: 'Completa', parcial: 'Parcial', variable: 'Variable' };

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
  const tags = [...program.levels.map(levelLabel), ...(program.extraTags ?? [])];
  return html`<li class="card" data-card data-levels="${program.levels.join(' ')}" data-region="${dest.region}" data-months="${program.months.join(',')}">
    <article>
      <p class="card__meta">${dest.country} · ${tags.join(' · ')}</p>
      <h3>${program.name}</h3>
      <p class="card__org">${program.org}</p>
      <p>${program.summary}</p>
      <p><strong>Cobertura: ${FUNDING[program.funding].toLowerCase()}.</strong> ${program.covers}</p>
      ${program.note ? html`<p><strong>Ten en cuenta:</strong> ${program.note}</p>` : ''}
      ${monthStrip(program)}
      <a class="card__link" href="${program.url}" target="_blank" rel="noopener noreferrer">Sitio oficial<span class="visually-hidden"> de ${program.name} (se abre en una pestaña nueva)</span>: ${new URL(program.url).hostname.replace(/^www\./, '')}</a>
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
  return html`<section class="section" id="becas" aria-labelledby="becas-title">
    <h2 id="becas-title">Becas</h2>
    <p class="section__intro">
      La franja de meses muestra cuándo suele recibir postulaciones cada programa. Las fechas exactas cambian
      cada año: confírmalas siempre en el sitio oficial antes de postular.
    </p>

    <div class="filters" data-filters hidden>
      ${filterGroup('level', 'Nivel', levels)}
      ${filterGroup('region', 'Destino', usedRegions)}
    </div>

    <div class="catalogue__bar">
      <p data-count role="status">${plural(programs.length, 'programa', 'programas')}</p>
      <ul class="legend" aria-hidden="true">
        <li><span class="months__cell is-on legend__swatch"></span>Suele abrir</li>
        <li><span class="months__cell is-now legend__swatch"></span>Mes actual</li>
      </ul>
    </div>

    <ul class="cards" data-cards>
      ${programs.map((p) => card(p, data))}
    </ul>

    <p class="more" data-more hidden>
      <button class="btn" type="button" data-more-button>Ver todos los programas</button>
    </p>

    <div class="empty" data-empty hidden>
      <p>Ningún programa coincide con esos filtros.</p>
      <button class="btn" type="button" data-reset>Quitar filtros</button>
    </div>

    <p class="small">
      Última revisión de las fichas: <time datetime="${reviewed.iso}">${reviewed.label}</time>.
    </p>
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

const how = () => html`<section class="section" id="como-funciona" aria-labelledby="how-title">
  <h2 id="how-title">Cómo funciona</h2>
  <ol class="grid grid--3 steps">
    ${STEPS.map(([title, text]) => html`<li><h3>${title}</h3><p>${text}</p></li>`)}
  </ol>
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

const prep = () => html`<section class="section" id="preparacion" aria-labelledby="prep-title">
  <h2 id="prep-title">Antes de postular</h2>
  <p class="section__intro">
    Casi todas las becas piden estos documentos, y reunirlos toma más tiempo que llenar el formulario.
    Empieza entre 12 y 18 meses antes de la fecha en que quieres partir.
  </p>
  <ul class="grid grid--2">
    ${CHECKLIST.map(([title, text]) => html`<li><h3>${title}</h3><p>${text}</p></li>`)}
  </ul>
</section>`;

const faqSection = (faq) => html`<section class="section" id="preguntas" aria-labelledby="faq-title">
  <h2 id="faq-title">Preguntas</h2>
  <div class="faq">
    ${faq.map(
      ({ q, a }) => html`<details>
        <summary>${q}</summary>
        ${a.map((p) => html`<p>${p}</p>`)}
      </details>`,
    )}
  </div>
  <p class="section__intro">
    ¿Falta una beca o encontraste un dato desactualizado? Escríbenos a
    <a href="mailto:${site.email}">${site.email}</a>.
  </p>
</section>`;

const footer = (year) => html`<footer class="site-footer small">
  <p>
    ${site.name} no otorga becas ni gestiona postulaciones, y no está afiliada a los gobiernos, universidades ni
    fundaciones mencionadas. Los nombres de los programas pertenecen a sus respectivos titulares. La información
    es referencial: verifica requisitos y plazos en la fuente oficial.
  </p>
  <p>© ${year} ${site.name} · <a href="mailto:${site.email}">${site.email}</a></p>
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
  <a class="brand" href="/">${site.name}</a>
  <nav aria-label="Principal">
    <ul>
      ${NAV.map(([href, label]) => html`<li><a href="${base}${href}">${label}</a></li>`)}
    </ul>
  </nav>
</header>`;

export function indexPage(data, assets) {
  const { programs, faq, year } = data;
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
  <a class="skip" href="#contenido">Saltar al contenido</a>
  ${header()}
  <main id="contenido">
    <div class="intro">
      <h1>Becas y grants internacionales para postular desde Chile</h1>
      <p>
        Quién financia, qué cubre, en qué meses suele abrir la convocatoria y dónde postular oficialmente.
      </p>
    </div>
    ${catalogue(data)}
    ${how()}
    ${prep()}
    ${faqSection(faq)}
  </main>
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
<body>
  ${header('/')}
  <main class="intro">
    <h1>Página no encontrada</h1>
    <p>Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.</p>
    <p><a href="/">Volver al inicio</a></p>
  </main>
</body>
</html>`}
`;
}
