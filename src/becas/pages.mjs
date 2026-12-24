// Templates of the scholarship section: programme page, hub and full list. Texts are in the language folders.

import { html } from '../lib/html.mjs';
import { inline } from '../lib/rich.mjs';
import { fill, localize } from '../i18n/index.mjs';
import { guideFor, resolveLink } from '../guides/index.mjs';
import {
  breadcrumbList, document_, faqList, faqPage, footer, guideBlock, head, header, itemUrl, longDate, monthStrip, officialLink, ogImage, pageGroups,
  programLink, publisher, trackButton, windowCaption,
} from '../page.mjs';
import { summaryPath } from '../paths.mjs';
import { site } from '../site.mjs';
import { becasFor, callState, hubIds, hubPath, hubSets, programPath } from './index.mjs';

/** Renderer for inline links and bold; a broken link names the page it is on. */
const richFor = (t, where) => (text) => {
  try {
    return inline(text, (target) => resolveLink(target, t), t.newTab);
  } catch (error) {
    throw new Error(`${t.code} ${where}: ${error.message}`);
  }
};

const pathsOf = (key, data) => pageGroups(data).find((group) => group.key === key).paths;

/** `trail` is [[name, path], …] from the home page; the last item is the current page. */
const crumbs = (trail, t) => html`<nav class="crumbs" aria-label="${t.crumbsLabel}">
      <ol>
        ${trail.map(([name, path], i) =>
          i === trail.length - 1 ? html`<li aria-current="page">${name}</li>` : html`<li><a href="${path}">${name}</a></li>`,
        )}
      </ol>
    </nav>`;

/** These pages are written for one country, so they show its own months, caption and official page. */
const forCountry = (program, code) => ({ ...program, ...(program.local?.[code] ?? {}) });

const levelsOf = (p, t) => p.levels.map((id) => t.levels[id]).join(' · ');

// --- Programme ----------------------------------------------------------------

function factTable(p, page, t, ui) {
  const rows = [
    [ui.factDestination, t.countries[p.dest]],
    [ui.factLevel, levelsOf(p, t)],
    [ui.factCoverage, `${t.fundings[p.funding]}. ${p.covers}`],
    [ui.factLanguage, p.lang.map((id) => t.languages[id]).join(', ')],
    [ui.factWindow, windowCaption(p, t).replace(`${t.usuallyOpens}: `, '')],
    [ui.factFunder, p.org],
    [ui.factApply, page.applyAt],
    [ui.factOfficial, officialLink(p, t)],
  ];
  return html`<table class="table table--facts">
      <tbody>
        ${rows.map(([name, value]) => html`<tr><th scope="row">${name}</th><td>${value}</td></tr>`)}
      </tbody>
    </table>`;
}

/** The state is worked out for the day of the last check and updated in the browser, see src/app.js. */
function callTable(page, ui) {
  const [name, state, dates] = ui.callHead;
  return html`<table class="table">
      <thead>
        <tr>${ui.callHead.map((column) => html`<th scope="col">${column}</th>`)}</tr>
      </thead>
      <tbody>
        ${page.calls.map(
          (call) => html`<tr>
            <th scope="row">${call.name}</th>
            <td data-label="${state}"><strong data-call data-opens="${call.opens ?? ''}" data-closes="${call.closes ?? ''}" data-state="${call.state ?? 'open'}" data-t-open="${ui.states.open}" data-t-closed="${ui.states.closed}" data-t-soon="${ui.states.soon}">${ui.states[callState(call, page.checked)]}</strong></td>
            <td data-label="${dates}">${call.dates}</td>
          </tr>`,
        )}
      </tbody>
    </table>`;
}

export function programPage(data, assets, t, id) {
  const section = becasFor(t);
  const { ui } = section;
  const page = section.programs[id];
  const program = forCountry(localize(data.programs.find((p) => p.id === id), t), section.country);
  const paths = pathsOf(`beca:${id}`, data);
  const path = programPath(id, t);
  const title = page.title ?? fill(ui.title, page);
  const h1 = page.h1 ?? fill(ui.h1, page);
  const rich = richFor(t, `scholarship page "${id}"`);
  const blocks = (list) => list.map((block) => guideBlock(block, data, t, rich));
  const trail = [[t.crumbHome, t.home], [ui.crumb, section.root], [page.short, path]];
  const guide = guideFor(t, page.guide);
  const checked = html`<time datetime="${page.checked}">${longDate(page.checked, t)}</time>`;

  const sections = [
    ['ficha', ui.facts, factTable(program, page, t, ui)],
    ['convocatoria', ui.status, html`${callTable(page, ui)}${blocks(page.status)}<p class="small">${ui.checked} ${checked}.</p>`],
    ['requisitos', ui.who, blocks(page.who)],
    ['cobertura', ui.covers, blocks(page.covers)],
    ['como-postular', ui.steps, html`${blocks(page.steps)}<p>${ui.stepsOfficial} ${officialLink(program, t)}</p>`],
    ['documentos', ui.documents, blocks(page.documents)],
    ['calendario', ui.calendar, html`${monthStrip(program, t)}${blocks(page.calendar)}`],
    ['compatibilidad', ui.compatibility, blocks(page.compatibility)],
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: h1,
      description: page.description,
      inLanguage: t.htmlLang,
      mainEntityOfPage: `${site.url}${path}`,
      image: `${site.url}${ogImage(t)}`,
      datePublished: page.published,
      dateModified: page.checked,
      author: publisher(),
      publisher: publisher(),
    },
    breadcrumbList(trail),
    faqPage(page.faq),
  ];

  return document_(
    t,
    head({ t, paths, title, description: page.description, assets, jsonLd, type: 'article', modified: page.checked }),
    html`${header(t, paths)}
  <main id="contenido">
    ${crumbs(trail, t)}
    <article data-card data-id="${id}" data-country="${program.dest}">
      <div class="intro intro--guide">
        <h1>${h1}</h1>
        ${page.lead.map((text) => html`<p class="lead">${rich(text)}</p>`)}
        <p class="actions">${trackButton(program, t)} <a href="${summaryPath(id, t)}">${t.summary.link}</a></p>
      </div>
      <nav class="toc" aria-labelledby="toc-title">
        <h2 id="toc-title">${ui.toc}</h2>
        <ol>
          ${sections.map(([anchor, name]) => html`<li><a href="#${anchor}">${name}</a></li>`)}
          <li><a href="#faq">${ui.faq}</a></li>
        </ol>
      </nav>
      ${sections.map(
        ([anchor, name, body]) => html`<section class="section prose" id="${anchor}" aria-labelledby="${anchor}-title">
        <h2 id="${anchor}-title">${name}</h2>
        ${body}
      </section>`,
      )}
      <section class="section" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">${ui.faq}</h2>
        ${faqList(page.faq, rich)}
      </section>
    </article>
    <section class="section prose" id="parecidas" aria-labelledby="related-title">
      <h2 id="related-title">${ui.related}</h2>
      ${compactList(page.related.map((other) => forCountry(localize(data.programs.find((p) => p.id === other), t), section.country)), t)}
      <p>${ui.relatedHubs} ${listLinks(hubIds.filter((hub) => hubSets[hub].filter(program)).map((hub) => [section.hubs[hub].label, hubPath(hub, t)]))}.</p>
      <p>${ui.relatedGuide} <a href="${guide.path}">${guide.h1}</a>.</p>
    </section>
    <section class="section prose" id="fuentes" aria-labelledby="sources-title">
      <h2 id="sources-title">${ui.sources}</h2>
      <p>${fill(ui.sourcesIntro, { date: longDate(page.checked, t) })}</p>
      <ul>
        ${page.sources.map(
          ([label, url]) => html`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}<span class="visually-hidden">${t.newTab}</span></a></li>`,
        )}
      </ul>
    </section>
  </main>
  ${footer(data.year, t)}`,
  );
}

const listLinks = (links) => links.map(([label, path], i) => html`${i ? ' · ' : ''}<a href="${path}">${label}</a>`);

/** Name, level, coverage and months of each programme. */
const compactList = (programs, t, withCountry = true) => html`<ul class="plist">
      ${programs.map(
        (p) => html`<li data-card data-id="${p.id}" data-country="${p.dest}">
        ${programLink(p, t)}
        <span>${withCountry ? `${t.countries[p.dest]} · ` : ''}${levelsOf(p, t)} · ${t.coverage.toLowerCase()}: ${t.fundings[p.funding].toLowerCase()}</span>
        <span>${windowCaption(p, t)}</span>
      </li>`,
      )}
    </ul>`;

// --- Hub ------------------------------------------------------------------------

const itemList = (name, programs, t) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: programs.length,
  itemListElement: programs.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: itemUrl(p, t) })),
});

export function hubPage(data, assets, t, id) {
  const section = becasFor(t);
  const { ui } = section;
  const hub = section.hubs[id];
  const set = hubSets[id];
  // Programmes with a page of their own come first: the table is their main entrance.
  const programs = data.programs
    .filter(set.filter)
    .sort((a, b) => Boolean(programPath(b.id, t)) - Boolean(programPath(a.id, t)))
    .map((p) => forCountry(localize(p, t), section.country));
  const paths = pathsOf(`hub:${id}`, data);
  const count = (text) => fill(text, { n: programs.length });
  const link = richFor(t, `hub "${id}"`);
  const rich = (text) => link(count(text));
  const trail = [[t.crumbHome, t.home], [ui.crumb, section.root], [hub.label, hubPath(id, t)]];
  const [, ...columns] = ui.hubHead;
  const table = html`<table class="table">
        <thead>
          <tr>${ui.hubHead.map((column) => html`<th scope="col">${column}</th>`)}</tr>
        </thead>
        <tbody>
          ${programs.map((p) => {
            const cells = [t.countries[p.dest], levelsOf(p, t), t.fundings[p.funding], windowCaption(p, t).replace(`${t.usuallyOpens}: `, '')];
            return html`<tr data-card data-id="${p.id}" data-country="${p.dest}">
            <th scope="row">${programLink(p, t)}</th>
            ${cells.map((cell, i) => html`<td data-label="${columns[i]}">${cell}</td>`)}
          </tr>`;
          })}
        </tbody>
      </table>`;

  return document_(
    t,
    head({ t, paths, title: hub.title, description: count(hub.description), assets, jsonLd: [itemList(hub.h1, programs, t), breadcrumbList(trail)], script: false }),
    html`${header(t, paths)}
  <main id="contenido">
    ${crumbs(trail, t)}
    <div class="intro intro--guide">
      <h1>${hub.h1}</h1>
      ${hub.intro.map((text) => html`<p>${rich(text)}</p>`)}
    </div>
    <section class="section prose" id="becas" aria-labelledby="becas-title">
      <h2 id="becas-title">${count(ui.hubTable)}</h2>
      <div class="table-wrap">${table}</div>
      ${set.query ? html`<p><a href="${t.home}?${set.query}#becas">${ui.hubFilter}</a></p>` : ''}
    </section>
    <section class="section prose" id="elegir" aria-labelledby="choose-title">
      <h2 id="choose-title">${ui.hubChoose}</h2>
      ${hub.choose.map((block) => guideBlock(block, data, t, rich))}
    </section>
    <section class="section" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">${ui.faq}</h2>
      ${faqList(hub.faq, rich)}
    </section>
    <section class="section prose" aria-labelledby="hubs-title">
      <h2 id="hubs-title">${ui.hubNeighbours}</h2>
      <p>${listLinks([...hub.neighbours.map((other) => [section.hubs[other].label, hubPath(other, t)]), [ui.indexLabel, section.root]])}</p>
      <p class="small">${t.reviewed} <time datetime="${data.reviewed.iso}">${t.reviewedLabel}</time>.</p>
    </section>
  </main>
  ${footer(data.year, t)}`,
  );
}

// --- Full list --------------------------------------------------------------------

/** Every programme by destination, plus the hubs. Filters stay on the home page. */
export function becasIndexPage(data, assets, t) {
  const section = becasFor(t);
  const { ui } = section;
  const programs = data.programs.map((p) => forCountry(localize(p, t), section.country));
  const groups = data.destinations
    .map((dest) => [dest, programs.filter((p) => p.dest === dest)])
    .filter(([, list]) => list.length);
  const paths = pathsOf('becas', data);
  const rich = richFor(t, 'full list');
  const trail = [[t.crumbHome, t.home], [ui.crumb, section.root]];
  return document_(
    t,
    head({ t, paths, title: ui.indexTitle, description: ui.indexDescription, assets, jsonLd: [itemList(ui.indexH1, groups.flatMap(([, list]) => list), t), breadcrumbList(trail)], script: false }),
    html`${header(t, paths)}
  <main id="contenido">
    ${crumbs(trail, t)}
    <div class="intro intro--guide">
      <h1>${ui.indexH1}</h1>
      <p>${rich(fill(ui.indexIntro, { n: programs.length }))}</p>
    </div>
    <section class="section prose" aria-labelledby="hubs-title">
      <h2 id="hubs-title">${ui.indexHubs}</h2>
      <p>${listLinks(hubIds.map((id) => [section.hubs[id].label, hubPath(id, t)]))}</p>
    </section>
    <section class="section prose" aria-labelledby="list-title">
      <h2 id="list-title">${ui.indexByDestination}</h2>
      ${groups.map(([dest, list]) => html`<h3>${t.countries[dest]}</h3>${compactList(list, t, false)}`)}
      <p class="small">${t.reviewed} <time datetime="${data.reviewed.iso}">${t.reviewedLabel}</time>.</p>
    </section>
  </main>
  ${footer(data.year, t)}`,
  );
}
