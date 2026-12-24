// Pages of the portfolio section: the overview and one page per direction. Texts and format: index.mjs.
// The advice for one programme is also part of its summary (src/summary/pages.mjs).

import { resolveLink } from '../guides/index.mjs';
import { fill, localize } from '../i18n/index.mjs';
import { html } from '../lib/html.mjs';
import { inline } from '../lib/rich.mjs';
import {
  breadcrumbList, document_, faqList, faqPage, footer, guideBlock, head, header, monthYear, ogImage, pathsOf, publisher, trackButton, trackCards, windowCaption,
} from '../page.mjs';
import { accountPath, summaryPath } from '../paths.mjs';
import { site } from '../site.mjs';
import { advice, portfolioFor, portfolioPath, portfolioUpdated, trackPath, trackUpdated, tracksOf } from './index.mjs';

const items = (list) => html`<ul>${list.map(([term, text]) => html`<li><strong>${/[.!?:…]$/.test(term) ? term : `${term}.`}</strong> ${text}</li>`)}</ul>`;

/** What one programme rewards and what to do about it, for one direction. */
function plan(source, track, t) {
  const p = localize(source, t);
  const { ui } = portfolioFor(t);
  const lists = advice[p.id][t.code];
  return html`<details class="plan" id="${p.id}" data-plan data-from="${p.from}">
        <summary><h3>${p.name}</h3> <span>${t.countries[p.dest]} · ${t.coverage.toLowerCase()}: ${t.fundings[p.funding].toLowerCase()}</span></summary>
        <div class="prose">
          <h4>${ui.values}</h4>
          ${items(lists.values)}
          <h4>${ui.do}</h4>
          ${items([...(lists.tracks[track] ?? []), ...lists.do])}
          <p>${windowCaption(p, t)}.</p>
          <p class="actions">${trackButton(p, t)} <a href="${summaryPath(p.id, t)}">${t.summary.link}</a></p>
          <p class="small">${ui.basis} ${advice[p.id].sources.map(([label, url], i) => html`${i ? ' · ' : ''}<a href="${url}" target="_blank" rel="noopener noreferrer">${label}<span class="visually-hidden">${t.newTab}</span></a>`)}</p>
        </div>
      </details>`;
}

function article({ data, assets, t, page, paths, trail, modified, programs, more, sources }) {
  const path = trail.at(-1)[1];
  const { ui } = portfolioFor(t);
  const rich = (text) => {
    try {
      return inline(text, (target) => resolveLink(target, t), t.newTab);
    } catch (error) {
      throw new Error(`${t.code} ${path}: ${error.message}`);
    }
  };
  const toc = [...(programs ? [['programs', ui.programsTitle]] : []), ...page.sections.map((s) => [s.id, s.title]), ...(page.faq ? [['faq', t.guideFaqTitle]] : [])];
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: page.h1,
      description: page.description,
      inLanguage: t.htmlLang,
      mainEntityOfPage: `${site.url}${path}`,
      image: `${site.url}${ogImage(t)}`,
      datePublished: '2026-12-24',
      dateModified: modified,
      author: publisher(),
      publisher: publisher(),
    },
    breadcrumbList(trail),
    ...(page.faq ? [faqPage(page.faq)] : []),
  ];
  return document_(
    t,
    head({ t, paths, title: `${page.title} — ${site.name}`, description: page.description, assets, jsonLd, type: 'article', modified }),
    html`${header(t, paths)}
  <main id="contenido">
    <nav class="crumbs" aria-label="${t.crumbsLabel}">
      <ol>
        ${trail.map(([name, to], i) => (i === trail.length - 1 ? html`<li aria-current="page">${name}</li>` : html`<li><a href="${to}">${name}</a></li>`))}
      </ol>
    </nav>
    <article>
      <div class="intro intro--guide">
        <h1>${page.h1}</h1>
        ${page.lead.map((text) => html`<p class="lead">${rich(text)}</p>`)}
        <p class="small">${t.updated} <time datetime="${modified}">${monthYear(modified, t)}</time></p>
      </div>
      ${page.faq ? html`<nav class="toc" aria-labelledby="toc-title">
        <h2 id="toc-title">${t.tocTitle}</h2>
        <ol>
          ${toc.map(([id, name]) => html`<li><a href="#${id}">${name}</a></li>`)}
        </ol>
      </nav>` : more}
      ${programs}
      ${page.sections.map(
        (section) => html`<section class="section prose" id="${section.id}" aria-labelledby="${section.id}-title">
        <h2 id="${section.id}-title">${section.title}</h2>
        ${section.body.map((block) => guideBlock(block, data, t, rich))}
      </section>`,
      )}
      ${page.faq ? html`<section class="section" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">${t.guideFaqTitle}</h2>
        ${faqList(page.faq, rich)}
      </section>` : ''}
      ${sources?.length ? html`<section class="section prose" id="fuentes" aria-labelledby="sources-title">
        <h2 id="sources-title">${t.sourcesTitle}</h2>
        <ul>
          ${sources.map(([label, url]) => html`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}<span class="visually-hidden">${t.newTab}</span></a></li>`)}
        </ul>
      </section>` : ''}
    </article>
    ${page.faq ? more : ''}
  </main>
  ${footer(data.year, t)}`,
  );
}

/** The overview: the six directions and what holds for all of them. */
export function portfolioPage(data, assets, t) {
  const page = portfolioFor(t);
  return article({
    data, assets, t, page,
    paths: pathsOf(portfolioPath),
    trail: [[t.crumbHome, t.home], [page.label, page.root]],
    modified: portfolioUpdated,
    programs: '',
    more: html`<section class="section" aria-labelledby="tracks-title">
      <h2 id="tracks-title">${page.ui.tracksTitle}</h2>
      ${trackCards(t)}
    </section>`,
  });
}

/** One direction: first the programmes to choose from, then what holds for any of them. */
export function trackPage(data, assets, t, track) {
  const section = portfolioFor(t);
  const page = section.tracks[track];
  const programs = data.programs.filter((p) => tracksOf(p).includes(track));
  return article({
    data, assets, t, page,
    paths: pathsOf((l) => trackPath(track, l)),
    trail: [[t.crumbHome, t.home], [section.label, section.root], [page.label, trackPath(track, t)]],
    modified: trackUpdated(track),
    sources: page.sources,
    programs: programs.length
      ? html`<section class="section" id="programs" aria-labelledby="programs-title" data-plans>
        <h2 id="programs-title">${section.ui.programsTitle}</h2>
        <p class="section__intro">${section.ui.programsIntro}</p>
        <p class="notice" data-plans-note data-t="${section.ui.hidden}" hidden><span></span> <a href="${accountPath(t)}">${t.mine.change}</a> <button class="link" type="button" data-plans-all>${section.ui.showAll}</button></p>
        <div class="plans">
        ${programs.map((p) => plan(p, track, t))}
        </div>
      </section>`
      : '',
    more: html`<section class="section" aria-labelledby="tracks-title">
      <h2 id="tracks-title">${section.ui.otherTracks}</h2>
      ${trackCards(t, track)}
    </section>`,
  });
}

/** The same advice inside the summary of a programme: [{ title, items }]. */
export function adviceFor(id, t) {
  const { ui, tracks } = portfolioFor(t);
  const lists = advice[id][t.code];
  return [
    { title: ui.values, items: lists.values },
    { title: ui.do, items: lists.do },
    ...Object.entries(lists.tracks).map(([track, list]) => ({ title: fill(ui.only, { track: tracks[track].label }), items: list })),
  ];
}
