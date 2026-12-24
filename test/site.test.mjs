// Run with: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { destinations, fundings, languages, levels, programs } from '../src/data/programs.mjs';
import { locales } from '../src/i18n/index.mjs';
import { esc, html, jsonForScript, raw } from '../src/lib/html.mjs';
import { monthRanges } from '../src/page.mjs';

test('html`` escapes interpolated values and keeps trusted markup', () => {
  const evil = '<img src=x onerror="alert(1)">';
  assert.equal(String(html`<p>${evil}</p>`), '<p>&lt;img src=x onerror=&quot;alert(1)&quot;&gt;</p>');
  assert.equal(String(html`<p>${raw('<b>ok</b>')}</p>`), '<p><b>ok</b></p>');
  assert.equal(String(html`<ul>${['a&b', html`<li>x</li>`]}</ul>`), '<ul>a&amp;b<li>x</li></ul>');
  assert.equal(String(html`<p>${null}${undefined}${false}${0}</p>`), '<p>0</p>');
  assert.equal(esc(`'"`), '&#39;&quot;');
});

test('jsonForScript cannot close its script element', () => {
  const out = String(jsonForScript({ text: '</script><script>alert(1)</script>' }));
  assert.ok(!out.includes('</script>'));
  assert.deepEqual(JSON.parse(out), { text: '</script><script>alert(1)</script>' });
});

test('monthRanges describes windows, including ones that wrap the year', () => {
  assert.deepEqual(monthRanges([8, 9, 10]), ['ago – oct']);
  assert.deepEqual(monthRanges([10, 11, 12, 1]), ['oct – ene']);
  assert.deepEqual(monthRanges([12, 1]), ['dic – ene']);
  assert.deepEqual(monthRanges([2, 9]), ['feb', 'sep']);
  assert.deepEqual(monthRanges([1, 2, 3, 7, 8, 9]), ['ene – mar', 'jul – sep']);
  assert.deepEqual(monthRanges([3, 7, 11], locales[0], 2), ['marzo', 'julio', 'noviembre']);
  assert.deepEqual(monthRanges([8]), ['ago']);
  assert.deepEqual(monthRanges([12, 1], locales[1]), ['Dec – Jan']);
  assert.deepEqual(monthRanges([12, 1], locales[2]), ['дек – янв']);
  assert.deepEqual(monthRanges([]), []);
  assert.deepEqual(monthRanges([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), ['todo el año']);
});

test('catalogue entries are complete and consistent', () => {
  const ids = new Set();
  for (const p of programs) {
    assert.ok(!ids.has(p.id), `duplicate id ${p.id}`);
    ids.add(p.id);
    assert.ok(destinations.includes(p.dest), `${p.id}: destination`);
    assert.ok(p.levels.length && p.levels.every((l) => levels.includes(l)), `${p.id}: levels`);
    assert.ok(p.lang.length && p.lang.every((l) => languages.includes(l)), `${p.id}: lang`);
    assert.ok(fundings.includes(p.funding), `${p.id}: funding`);
    assert.ok(p.months.every((m) => Number.isInteger(m) && m >= 1 && m <= 12), `${p.id}: months`);
    assert.equal(new Set(p.months).size, p.months.length, `${p.id}: repeated month`);
    assert.equal(new URL(p.url).protocol, 'https:', `${p.id}: https url`);
    for (const field of ['name', 'org', 'summary', 'covers']) {
      assert.ok(p[field]?.trim(), `${p.id}: ${field}`);
    }
  }
});

test('every language translates every programme and label', () => {
  const [es, ...others] = locales;
  for (const t of others) {
    assert.deepEqual(Object.keys(t.programs).sort(), programs.map((p) => p.id).sort(), `${t.code}: programme ids`);
    for (const p of programs) {
      for (const field of ['name', 'org', 'summary', 'covers', 'note', 'window']) {
        assert.equal(Boolean(t.programs[p.id][field]), Boolean(p[field]), `${t.code}: ${p.id}.${field}`);
      }
    }
    // Same UI strings and the same amount of content as the Spanish original.
    const keys = (o) => Object.keys(o).filter((k) => k !== 'programs').sort();
    assert.deepEqual(keys(t), keys(es), `${t.code}: UI strings`);
    assert.equal(t.faq.length, es.faq.length);
    assert.equal(t.steps.length, es.steps.length);
    assert.equal(t.checklist.length, es.checklist.length);
  }
  for (const t of locales) {
    assert.equal(t.months.length, 12);
    for (const [group, ids] of [['levels', levels], ['fundings', fundings], ['languages', languages], ['countries', destinations]]) {
      for (const id of ids) assert.ok(t[group][id], `${t.code}: ${group}.${id}`);
    }
  }
});

test('the analytics tag appears only when a Google tag ID is configured', async () => {
  const { indexPage } = await import('../src/page.mjs');
  const { site } = await import('../src/site.mjs');
  const { reviewed } = await import('../src/data/programs.mjs');
  const data = { programs, levels, fundings, languages, destinations, reviewed, year: '2026' };
  const assets = { css: '/a.css', js: '/a.js', analytics: '/assets/analytics.js' };
  const before = site.googleTag;
  try {
    site.googleTag = '';
    assert.ok(!String(indexPage(data, assets, locales[0])).includes('data-google-tag'));
    site.googleTag = 'G-TEST123456';
    const page = String(indexPage(data, assets, locales[0]));
    assert.ok(page.includes('<script src="/assets/analytics.js" data-google-tag="G-TEST123456" defer></script>'));
    assert.ok(page.includes(locales[0].analyticsNote));
  } finally {
    site.googleTag = before;
  }
});

// --- Guides and search-engine markup ----------------------------------------

const pageData = async () => {
  const { reviewed } = await import('../src/data/programs.mjs');
  return { programs, levels, fundings, languages, destinations, reviewed, year: '2026' };
};
const testAssets = { css: '/a.css', js: '/a.js', analytics: '/assets/analytics.js' };
const count = (text, part) => text.split(part).length - 1;

test('guide texts allow links and bold, and nothing else', async () => {
  const { inline, plain } = await import('../src/lib/rich.mjs');
  const link = (target) => ({ href: `/${target}/` });
  const render = (text) => String(html`${inline(text, link, ' (new tab)')}`);

  assert.equal(render('a [b](c) **d** e'), 'a <a href="/c/">b</a> <strong>d</strong> e');
  assert.equal(render('<script>alert(1)</script> [<b>x</b>](c)'), '&lt;script&gt;alert(1)&lt;/script&gt; <a href="/c/">&lt;b&gt;x&lt;/b&gt;</a>');
  assert.equal(
    String(html`${inline('[site](x)', () => ({ href: 'https://example.org/?a="b"', external: true }), ' (new tab)')}`),
    '<a href="https://example.org/?a=&quot;b&quot;" target="_blank" rel="noopener noreferrer">site<span class="visually-hidden"> (new tab)</span></a>',
  );
  assert.equal(plain('a [b](c) **d** e'), 'a b d e');
});

test('guide links resolve only to known pages, catalogue filters and https addresses', async () => {
  const { resolveLink, guideFor } = await import('../src/guides/index.mjs');
  const [es, en] = locales;
  assert.deepEqual(resolveLink('home', en), { href: '/en/' });
  assert.deepEqual(resolveLink('guide:free', es), { href: guideFor(es, 'free').path });
  assert.deepEqual(resolveLink('catalogue?funding=completa&level=magister', en), { href: '/en/?funding=completa&level=magister#becas' });
  assert.deepEqual(resolveLink('https://example.org/a?b=1', es), { href: 'https://example.org/a?b=1', external: true });
  assert.deepEqual(resolveLink('beca:chevening', es), { href: '/becas/chevening/' });
  assert.deepEqual(resolveLink('hub:completa', es), { href: '/becas/cobertura/completa/' });
  assert.deepEqual(resolveLink('becas', es), { href: '/becas/' });
  assert.deepEqual(resolveLink('portfolio', en), { href: '/en/portfolio/' });
  assert.deepEqual(resolveLink('portfolio:phd', es), { href: '/portafolio/doctorado/' });
  assert.throws(() => resolveLink('beca:chevening', en), 'a page without an English version must be refused');
  for (const target of ['http://example.org/', 'javascript:alert(1)', '//example.org', 'guide:nope', 'portfolio:nope', 'portfolio:', 'beca:nope', 'hub:nope', 'beca:__proto__', 'catalogue?x=1', 'catalogue?level=A"b', '/abiertas/']) {
    assert.throws(() => resolveLink(target, es), `${target} must be refused`);
  }
});

test('guides are complete in every language and fit search-result limits', async () => {
  const { guideErrors, guideIds, guidesFor } = await import('../src/guides/index.mjs');
  assert.deepEqual(guideErrors(locales, ['abiertas', 'open', 'en', 'ru', 'assets']), []);
  for (const t of locales) assert.deepEqual(guidesFor(t).map((g) => g.id), guideIds, `${t.code}: guide ids`);
  // A guide must not take the address of another page.
  assert.ok(guideErrors(locales, [guidesFor(locales[0])[0].slug]).some((e) => e.includes('already taken')));
});

test('every page has one h1, a canonical address, hreflang links and valid structured data', async () => {
  const { guidePage, indexPage, openPage, pageGroups } = await import('../src/page.mjs');
  const { guideIds } = await import('../src/guides/index.mjs');
  const { site } = await import('../src/site.mjs');
  const data = await pageData();
  const groups = pageGroups(data);
  // Home, open calls and guides exist in every language; scholarship pages and hubs, in the languages that have them.
  const { becasFor } = await import('../src/becas/index.mjs');
  const { becasIndexPage, hubPage, programPage } = await import('../src/becas/pages.mjs');
  const es = becasFor(locales[0]);
  // A summary is listed in the languages without a full scholarship page of the same programme.
  const { accountPath, privacyPath, summaryIndexed, summaryPath } = await import('../src/paths.mjs');
  const { summaryPage } = await import('../src/summary/pages.mjs');
  const { TRACKS } = await import('../src/portfolio/index.mjs');
  const { portfolioPage, trackPage } = await import('../src/portfolio/pages.mjs');
  const full = Object.keys(es.programs);
  assert.equal(groups.filter((g) => g.paths.length === locales.length).length, 3 + guideIds.length + TRACKS.length + programs.length - full.length);
  assert.equal(groups.length, 3 + guideIds.length + TRACKS.length + 1 + full.length + Object.keys(es.hubs).length + programs.length);
  const addresses = groups.flatMap((g) => g.paths.map((p) => p.path));
  assert.equal(new Set(addresses).size, addresses.length, 'every address is unique');
  for (const t of locales) {
    for (const path of [accountPath(t), privacyPath(t)]) assert.ok(!addresses.includes(path), `${path} is not for search engines`);
    for (const { id } of programs) assert.equal(addresses.includes(summaryPath(id, t)), summaryIndexed(id, t), summaryPath(id, t));
  }
  const known = new Set([...addresses, ...locales.flatMap((t) => [accountPath(t), privacyPath(t), ...programs.map((p) => summaryPath(p.id, t))])]);

  const render = { home: indexPage, open: openPage, becas: becasIndexPage, portfolio: portfolioPage };
  const byPrefix = { guide: guidePage, beca: programPage, hub: hubPage, summary: summaryPage, track: trackPage };
  const titles = new Set();
  for (const group of groups) {
    assert.match(group.lastmod, /^\d{4}-\d{2}-\d{2}$/);
    for (const { code, path } of group.paths) {
      const t = locales.find((l) => l.code === code);
      const [prefix, id] = group.key.split(':');
      const page = String(id ? byPrefix[prefix](data, testAssets, t, id) : render[prefix](data, testAssets, t));
      const where = `${t.code} ${group.key}`;

      assert.ok(!page.includes('undefined'), `${where}: a text is missing`);
      assert.equal(count(page, '<h1'), 1, `${where}: one h1`);
      assert.ok(page.includes(`<html lang="${t.htmlLang}">`), `${where}: lang`);
      assert.ok(page.includes(`<link rel="canonical" href="${site.url}${path}">`), `${where}: canonical`);
      if (group.paths.length > 1) {
        for (const p of group.paths) {
          assert.ok(page.includes(`<link rel="alternate" hreflang="${p.code}" href="${site.url}${p.path}">`), `${where}: hreflang ${p.code}`);
        }
        assert.ok(page.includes(`<link rel="alternate" hreflang="x-default" href="${site.url}${group.paths[0].path}">`), `${where}: x-default`);
      } else {
        assert.ok(!page.includes('<link rel="alternate" hreflang='), `${where}: no hreflang without a translation`);
      }
      assert.ok(!page.includes('name="robots"'), `${where}: indexable`);

      const title = page.match(/<title>(.*?)<\/title>/)[1];
      assert.ok(!titles.has(title), `${where}: title "${title}" repeats`);
      titles.add(title);
      const description = page.match(/<meta name="description" content="(.*?)">/)[1];
      assert.ok(description.length >= 110 && description.length <= 170, `${where}: description is ${description.length} characters`);

      const blocks = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
      assert.ok(blocks.length, `${where}: structured data`);
      if (prefix === 'guide' || prefix === 'track') {
        assert.deepEqual(blocks.map((b) => b['@type']), ['Article', 'BreadcrumbList', 'FAQPage'], where);
        assert.equal(blocks[1].itemListElement.at(-1).item, `${site.url}${path}`);
        assert.ok(blocks[2].mainEntity.every((q) => q.name && q.acceptedAnswer.text && !/\]\(|\*\*/.test(q.acceptedAnswer.text)), `${where}: plain FAQ answers`);
        assert.ok(page.includes('<meta property="og:type" content="article">'));
      }
      if (prefix === 'beca') {
        assert.deepEqual(blocks.map((b) => b['@type']), ['Article', 'BreadcrumbList', 'FAQPage'], where);
        assert.equal(blocks[1].itemListElement.at(-1).item, `${site.url}${path}`);
      }
      if (prefix === 'hub') {
        const types = blocks.map((b) => b['@type']);
        assert.ok(types.includes('ItemList') && types.includes('BreadcrumbList'), `${where}: ${types}`);
      }
      // Every internal link leads to a page that exists.
      for (const [, href] of page.matchAll(/<a (?![^>]*download)[^>]*href="(\/[^"#?]*)[^"]*"/g)) assert.ok(known.has(href), `${where}: link to ${href}`);
      // External links never get access to this window.
      for (const [tag] of page.matchAll(/<a [^>]*href="https?:[^>]*>/g)) {
        assert.ok(tag.includes('href="https://') && tag.includes('rel="noopener noreferrer"'), `${where}: ${tag}`);
      }
    }
  }
});

test('the home page links to every guide and every direction of the portfolio', async () => {
  const { indexPage } = await import('../src/page.mjs');
  const { guidesFor } = await import('../src/guides/index.mjs');
  const { TRACKS, portfolioFor, portfolioPath, trackPath } = await import('../src/portfolio/index.mjs');
  const data = await pageData();
  for (const t of locales) {
    const page = String(indexPage(data, testAssets, t));
    assert.ok(page.includes(`href="${portfolioPath(t)}"`), `${t.code}: portfolio`);
    for (const track of TRACKS) assert.ok(page.includes(`<a href="${trackPath(track, t)}">${portfolioFor(t).tracks[track].label}</a>`), `${t.code}: ${track}`);
    for (const guide of guidesFor(t)) assert.ok(page.includes(`<a href="${guide.path}">${guide.label}</a>`), `${t.code}: ${guide.id}`);
  }
});

test('search-engine verification tags appear only when a code is configured', async () => {
  const { indexPage } = await import('../src/page.mjs');
  const { site } = await import('../src/site.mjs');
  const data = await pageData();
  const before = site.verification;
  try {
    site.verification = { google: '', yandex: '', bing: '' };
    const bare = String(indexPage(data, testAssets, locales[0]));
    for (const name of ['google-site-verification', 'yandex-verification', 'msvalidate.01']) assert.ok(!bare.includes(name));
    site.verification = { google: 'abc_DEF-123', yandex: '', bing: '0123456789ABCDEF' };
    const page = String(indexPage(data, testAssets, locales[0]));
    assert.ok(page.includes('<meta name="google-site-verification" content="abc_DEF-123">'));
    assert.ok(page.includes('<meta name="msvalidate.01" content="0123456789ABCDEF">'));
    assert.ok(!page.includes('yandex-verification'));
  } finally {
    site.verification = before;
  }
});

test('the IndexNow request lists the pages of this site and nothing else', async () => {
  const { indexNowRequest } = await import('../scripts/indexnow.mjs');
  const { pageGroups } = await import('../src/page.mjs');
  const { site } = await import('../src/site.mjs');
  const data = await pageData();
  const before = site.indexNowKey;
  try {
    site.indexNowKey = 'test-key-0123456789';
    const all = indexNowRequest();
    assert.equal(all.host, 'studycompass.cl');
    assert.equal(all.keyLocation, 'https://studycompass.cl/test-key-0123456789.txt');
    assert.equal(all.urlList.length, pageGroups(data).flatMap((g) => g.paths).length);
    assert.ok(all.urlList.every((url) => url.startsWith(`${site.url}/`)));
    assert.deepEqual(indexNowRequest(['/ru/', '/en/open/']).urlList, [`${site.url}/ru/`, `${site.url}/en/open/`]);
    for (const path of ['https://example.org/', '/nope/', '//example.org/', '/ru']) {
      assert.throws(() => indexNowRequest([path]), /Not a page of this site/, path);
    }
  } finally {
    site.indexNowKey = before;
  }
});

// --- Scholarship pages and hubs ----------------------------------------------

test('scholarship pages and hubs are complete, and no id clashes with a hub address', async () => {
  const { becasErrors, becasFor, reservedIds } = await import('../src/becas/index.mjs');
  const { guideIds } = await import('../src/guides/index.mjs');
  assert.deepEqual(becasErrors(locales, programs, guideIds), []);
  assert.equal(Object.keys(becasFor(locales[0]).programs).length, 15);
  for (const id of reservedIds) {
    const clash = becasErrors(locales, [...programs, { ...programs[0], id }], guideIds);
    assert.ok(clash.some((e) => e.includes(`programme "${id}"`)), id);
  }
});

test('the state of a call follows its dates, both ends included', async () => {
  const { callState } = await import('../src/becas/index.mjs');
  const call = { opens: '2026-12-15', closes: '2027-02-01' };
  assert.equal(callState(call, '2026-12-14'), 'soon');
  assert.equal(callState(call, '2026-12-15'), 'open');
  assert.equal(callState(call, '2027-02-01'), 'open');
  assert.equal(callState(call, '2027-02-02'), 'closed');
  assert.equal(callState({ state: 'soon' }, '2027-01-01'), 'soon');
  assert.equal(callState({ state: 'closed' }, '2027-01-01'), 'closed');
});

test('scholarship pages show every section and an official link that analytics can count', async () => {
  const { becasFor } = await import('../src/becas/index.mjs');
  const { programPage } = await import('../src/becas/pages.mjs');
  const data = await pageData();
  const [es] = locales;
  for (const [id, texts] of Object.entries(becasFor(es).programs)) {
    const page = String(programPage(data, testAssets, es, id));
    const p = programs.find((x) => x.id === id);
    const sections = [...page.matchAll(/<section [^>]*id="([^"]*)"/g)].map((m) => m[1]);
    assert.deepEqual(sections.slice(0, 11), ['ficha', 'convocatoria', 'requisitos', 'cobertura', 'como-postular', 'documentos', 'calendario', 'compatibilidad', 'faq', 'parecidas', 'fuentes'], id);
    // src/analytics.js counts clicks on .card__link inside [data-card]: here the whole article is the card.
    const article = page.slice(page.indexOf(`<article data-card data-id="${id}" data-country="${p.dest}">`), page.indexOf('</article>'));
    assert.ok(article.startsWith('<article'), `${id}: data-card`);
    assert.equal([...article.matchAll(/<a class="card__link"[^>]*href="([^"]*)"/g)].filter(([, href]) => href === esc(p.local?.CL?.url ?? p.url)).length, 2, `${id}: official link in the facts and in the steps`);
    for (const other of texts.related) assert.ok(page.includes(`href="/becas/${other}/"`), `${id}: related ${other}`);
  }
});

test('hubs and the full list link to every programme they name', async () => {
  const { hubIds, hubSets, programPath } = await import('../src/becas/index.mjs');
  const { becasIndexPage, hubPage } = await import('../src/becas/pages.mjs');
  const data = await pageData();
  const [es] = locales;
  const { summaryPath } = await import('../src/paths.mjs');
  const linked = (page, p) => page.includes(`href="${programPath(p.id, es) || summaryPath(p.id, es)}"`);
  for (const id of hubIds) {
    const page = String(hubPage(data, testAssets, es, id));
    const members = programs.filter(hubSets[id].filter);
    for (const p of members) assert.ok(linked(page, p), `${id}: ${p.id}`);
    const list = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1])).find((b) => b['@type'] === 'ItemList');
    assert.equal(list.itemListElement.length, members.length, `${id}: ItemList`);
  }
  const all = String(becasIndexPage(data, testAssets, es));
  for (const p of programs) assert.ok(linked(all, p), `full list: ${p.id}`);
});

test('only languages with a scholarship section link to it', async () => {
  const { indexPage, openPage } = await import('../src/page.mjs');
  const { hubIds, hubPath } = await import('../src/becas/index.mjs');
  const data = await pageData();
  for (const page of [indexPage, openPage].map((render) => String(render(data, testAssets, locales[0])))) {
    for (const path of ['/becas/', '/becas/chevening/', ...hubIds.map((id) => hubPath(id, locales[0]))]) assert.ok(page.includes(`href="${path}"`), path);
  }
  for (const t of locales.slice(1)) assert.ok(!String(indexPage(data, testAssets, t)).includes('href="/becas/'), t.code);
});
