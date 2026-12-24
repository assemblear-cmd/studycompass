// Summary of a programme: everything it takes to apply, to print, save as PDF or download as text.
// Facts come from the catalogue (src/data/programs.mjs) and from src/requirements/.

import { localGuide } from '../becas/index.mjs';
import { fill, localize } from '../i18n/index.mjs';
import { acceptedCountries, countryNames, parseFrom } from '../data/countries.mjs';
import { html } from '../lib/html.mjs';
import {
  breadcrumbList, document_, footer, fromLabel, head, header, languageList, longDate, matchData, monthStrip, officialLink, pathsOf,
  summaryGroup, trackButton, windowCaption,
} from '../page.mjs';
import { summaryIndexed, summaryPath, summaryTextPath } from '../paths.mjs';
import { portfolioFor, trackPath, tracksOf } from '../portfolio/index.mjs';
import { adviceFor } from '../portfolio/pages.mjs';
import { requirements } from '../requirements/index.mjs';
import { site } from '../site.mjs';

const SECTIONS = ['who', 'admission', 'documents', 'steps', 'after'];

const sentence = (text) => text[0].toUpperCase() + text.slice(1);

/** The rows of "the essentials", shared by the page and the text file. */
function facts(program, t) {
  return [
    [t.from.title, sentence(fromLabel(program, t))],
    [t.summary.destination, t.countries[program.dest]],
    [t.summary.level, program.levels.map((id) => t.levels[id]).join(', ')],
    [t.coverage, `${t.fundings[program.funding]}. ${program.covers}`],
    [t.teaching, sentence(languageList(program, t))],
    [t.summary.window, windowCaption(program, t).replace(`${t.usuallyOpens}: `, '')],
    [t.summary.funder, program.org],
  ];
}

/** Notes for one country: the short one of the catalogue and the detailed ones, with its own months. */
function localFor(program, t) {
  const detailed = requirements[program.id][t.code].local ?? {};
  const codes = new Set([...Object.keys(detailed), ...Object.keys(program.local ?? {})]);
  return [...codes].map((code) => {
    const local = program.local?.[code] ?? {};
    const when = local.months ? `${t.summary.window}: ${windowCaption(local, t).replace(`${t.usuallyOpens}: `, '')}` : '';
    // The detailed list says more than the note of the card, so the note is only used without it.
    return { code, title: fill(t.from.local, { country: countryNames(t)[code] }), items: [...(when ? [when] : []), ...(detailed[code] ?? (local.note ? [local.note] : []))], url: local.url };
  });
}

/** Programmes that take many countries, but not all, show the ones they do in full. */
function countryList(program, t) {
  if (parseFrom(program.from).codes.length <= 5) return '';
  const names = acceptedCountries(program.from).map((code) => countryNames(t)[code]).sort((a, b) => a.localeCompare(b, t.code));
  return names.join(', ');
}

const term = (text) => (/[.!?:…]$/.test(text) ? text : `${text}.`);
const item = (value) => (Array.isArray(value) ? html`<strong>${term(value[0])}</strong> ${value[1]}` : value);
const checkedLine = (entry, t) => fill(t.summary.checked, { date: longDate(entry.checked, t) });

/** A long name goes into the title without its original in brackets. */
function title(program, t) {
  const text = fill(t.summary.title, program);
  return text.length <= 75 ? text : fill(t.summary.title, { name: program.name.replace(/ \([^)]*\)$/, '') });
}

/** Search results cut long descriptions, so a programme with a long name goes without the last sentences. */
function description(program, t) {
  let text = fill(t.summary.description, program);
  while (text.length > 165 && text.includes('. ')) text = `${text.slice(0, text.lastIndexOf('. '))}.`;
  return text;
}

export function summaryPage(data, assets, t, id) {
  const program = localize(data.programs.find((p) => p.id === id), t);
  const entry = requirements[id];
  const lists = entry[t.code];
  const paths = pathsOf((l) => summaryPath(id, l));
  const indexed = summaryIndexed(id, t);
  const countries = countryList(program, t);
  const h1 = fill(t.summary.h1, program);
  const trail = [[t.crumbHome, t.home], [t.catalogueTitle, `${t.home}#becas`], [program.name, summaryPath(id, t)]];
  const list = (name) => {
    const items = lists[name].map((value) => html`<li>${item(value)}</li>`);
    if (name === 'steps') return html`<ol class="numbered">${items}</ol>`;
    return html`<ul${name === 'documents' ? html` class="checklist"` : ''}>${items}</ul>`;
  };

  return document_(
    t,
    head({
      t, paths: indexed ? summaryGroup(id).paths : paths, assets, noindex: !indexed, type: 'article', modified: entry.checked,
      title: title(program, t), description: description(program, t),
      jsonLd: indexed ? [breadcrumbList(trail)] : [],
    }),
    html`${header(t, paths)}
  <main id="contenido">
    <nav class="crumbs" aria-label="${t.crumbsLabel}">
      <ol>
        ${trail.map(([name, path], i) => (i === trail.length - 1 ? html`<li aria-current="page">${name}</li>` : html`<li><a href="${path}">${name}</a></li>`))}
      </ol>
    </nav>
    <article class="summary" data-card data-id="${id}" data-country="${program.dest}" ${matchData(program)}>
      <div class="intro intro--guide">
        <h1>${h1}</h1>
        <p class="lead">${program.summary}</p>
        <p class="actions">
          <button class="btn btn--main" type="button" data-print hidden>${t.summary.print}</button>
          <a class="btn" href="${summaryTextPath(id, t)}" download="StudyCompass-${id}-${t.code}.txt">${t.summary.download}</a>
          ${trackButton(program, t)}
        </p>
      </div>
      <section class="section prose" aria-labelledby="facts-title">
        <h2 id="facts-title">${t.summary.facts}</h2>
        <table class="table table--facts">
          <tbody>
            ${facts(program, t).map(([name, value]) => html`<tr><th scope="row">${name}</th><td>${value}</td></tr>`)}
            <tr><th scope="row">${t.official}</th><td>${officialLink(program, t)}</td></tr>
          </tbody>
        </table>
        ${monthStrip(program, t)}
        ${program.note ? html`<p><strong>${t.note}:</strong> ${program.note}</p>` : ''}
      </section>
      ${SECTIONS.filter((name) => lists[name].length).map(
        (name) => html`<section class="section prose" id="${name}" aria-labelledby="${name}-title">
        <h2 id="${name}-title">${t.summary[name]}</h2>
        ${list(name)}
      </section>`,
      )}
      <section class="section prose" id="portfolio" aria-labelledby="portfolio-title">
        <h2 id="portfolio-title">${portfolioFor(t).ui.summaryTitle}</h2>
        ${adviceFor(id, t).map(({ title: name, items }) => html`<h3>${name}</h3>
        <ul>${items.map((value) => html`<li>${item(value)}</li>`)}</ul>`)}
        <p class="no-print">${portfolioFor(t).ui.general} ${tracksOf(program).map((track, i) => html`${i ? ' · ' : ''}<a href="${trackPath(track, t)}">${portfolioFor(t).tracks[track].label}</a>`)}</p>
      </section>
      ${localFor(program, t).map(
        ({ code, title, items, url }) => html`<section class="section prose" data-local="${code}" aria-labelledby="local-${code}">
        <h2 id="local-${code}">${title}</h2>
        ${items.length ? html`<ul>${items.map((value) => html`<li>${item(value)}</li>`)}</ul>` : ''}
        ${localLinks(id, code, url, t)}
      </section>`,
      )}
      ${countries ? html`<section class="section prose" aria-labelledby="countries-title">
        <h2 id="countries-title">${t.from.listTitle}</h2>
        <p>${countries}.</p>
      </section>` : ''}
      <section class="section prose" aria-labelledby="sources-title">
        <h2 id="sources-title">${t.summary.sources}</h2>
        <p>${checkedLine(entry, t)}</p>
        <ul>
          ${entry.sources.map(([label, url]) => html`<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}<span class="visually-hidden">${t.newTab}</span></a></li>`)}
        </ul>
      </section>
    </article>
  </main>
  ${footer(data.year, t)}`,
  );
}

function localLinks(id, code, url, t) {
  const guide = localGuide(id, code, t);
  return html`${guide ? html`<p><a href="${guide.path}">${guide.label}</a></p>` : ''}
        ${url ? html`<p>${t.official}: <a href="${url}" target="_blank" rel="noopener noreferrer">${new URL(url).hostname.replace(/^www\./, '')}<span class="visually-hidden">${t.newTab}</span></a></p>` : ''}`;
}

/** The same summary as a plain text file. */
export function summaryText(data, t, id) {
  const program = localize(data.programs.find((p) => p.id === id), t);
  const entry = requirements[id];
  const lists = entry[t.code];
  const line = (value) => (Array.isArray(value) ? `${term(value[0])} ${value[1]}` : value);
  const mark = { documents: () => '[ ] ', steps: (i) => `${i + 1}. ` };
  const section = (title, lines) => `${title.toUpperCase()}\n\n${lines.join('\n')}`;
  const countries = countryList(program, t);
  return `${[
    `${program.name}\n${program.summary}`,
    section(t.summary.facts, [...facts(program, t), [t.official, program.url]].map(([name, value]) => `${name}: ${value}`)),
    ...(program.note ? [`${t.note}: ${program.note}`] : []),
    ...SECTIONS.filter((name) => lists[name].length).map((name) =>
      section(t.summary[name], lists[name].map((value, i) => `${(mark[name] ?? (() => '- '))(i)}${line(value)}`)),
    ),
    section(portfolioFor(t).ui.summaryTitle, [
      adviceFor(id, t).map(({ title: name, items }) => [`${name}:`, ...items.map((value) => `- ${line(value)}`)].join('\n')).join('\n\n'),
    ]),
    ...localFor(program, t).map(({ title, items, url }) => section(title, [...items.map((value) => `- ${line(value)}`), ...(url ? [`${t.official}: ${url}`] : [])])),
    ...(countries ? [section(t.from.listTitle, [countries])] : []),
    section(t.summary.sources, entry.sources.map(([label, url]) => `- ${label}: ${url}`)),
    checkedLine(entry, t),
    `${site.name} · ${site.url}${summaryPath(id, t)}`,
  ].join('\n\n')}\n`;
}
