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
  for (const target of ['http://example.org/', 'javascript:alert(1)', '//example.org', 'guide:nope', 'catalogue?x=1', 'catalogue?level=A"b', '/abiertas/']) {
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
  assert.equal(groups.length, 2 + guideIds.length);
  assert.equal(new Set(groups.flatMap((g) => g.paths.map((p) => p.path))).size, groups.length * locales.length, 'every address is unique');

  const render = { home: indexPage, open: openPage };
  const titles = new Set();
  for (const group of groups) {
    assert.match(group.lastmod, /^\d{4}-\d{2}-\d{2}$/);
    for (const t of locales) {
      const path = group.paths.find((p) => p.code === t.code).path;
      const page = group.key.startsWith('guide:')
        ? guidePage(data, testAssets, t, group.key.slice(6))
        : render[group.key](data, testAssets, t);
      const where = `${t.code} ${group.key}`;

      assert.ok(!page.includes('undefined'), `${where}: a text is missing`);
      assert.equal(count(page, '<h1'), 1, `${where}: one h1`);
      assert.ok(page.includes(`<html lang="${t.htmlLang}">`), `${where}: lang`);
      assert.ok(page.includes(`<link rel="canonical" href="${site.url}${path}">`), `${where}: canonical`);
      for (const p of group.paths) {
        assert.ok(page.includes(`<link rel="alternate" hreflang="${p.code}" href="${site.url}${p.path}">`), `${where}: hreflang ${p.code}`);
      }
      assert.ok(page.includes(`<link rel="alternate" hreflang="x-default" href="${site.url}${group.paths[0].path}">`), `${where}: x-default`);
      assert.ok(!page.includes('name="robots"'), `${where}: indexable`);

      const title = page.match(/<title>(.*?)<\/title>/)[1];
      assert.ok(!titles.has(title), `${where}: title "${title}" repeats`);
      titles.add(title);
      const description = page.match(/<meta name="description" content="(.*?)">/)[1];
      assert.ok(description.length >= 110 && description.length <= 170, `${where}: description is ${description.length} characters`);

      const blocks = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
      assert.ok(blocks.length, `${where}: structured data`);
      if (group.key.startsWith('guide:')) {
        assert.deepEqual(blocks.map((b) => b['@type']), ['Article', 'BreadcrumbList', 'FAQPage'], where);
        assert.equal(blocks[1].itemListElement.at(-1).item, `${site.url}${path}`);
        assert.ok(blocks[2].mainEntity.every((q) => q.name && q.acceptedAnswer.text && !/\]\(|\*\*/.test(q.acceptedAnswer.text)), `${where}: plain FAQ answers`);
        assert.ok(page.includes('<meta property="og:type" content="article">'));
        // Every internal link of a guide leads to a page that exists.
        const known = new Set(groups.flatMap((g) => g.paths.map((p) => p.path)));
        for (const [, href] of page.matchAll(/<a [^>]*href="(\/[^"#?]*)[^"]*"/g)) assert.ok(known.has(href), `${where}: link to ${href}`);
      }
      // External links never get access to this window.
      for (const [tag] of page.matchAll(/<a [^>]*href="https?:[^>]*>/g)) {
        assert.ok(tag.includes('href="https://') && tag.includes('rel="noopener noreferrer"'), `${where}: ${tag}`);
      }
    }
  }
});

test('the home page links to every guide', async () => {
  const { indexPage } = await import('../src/page.mjs');
  const { guidesFor } = await import('../src/guides/index.mjs');
  const data = await pageData();
  for (const t of locales) {
    const page = String(indexPage(data, testAssets, t));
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
    assert.equal(all.urlList.length, pageGroups(data).length * locales.length);
    assert.ok(all.urlList.every((url) => url.startsWith(`${site.url}/`)));
    assert.deepEqual(indexNowRequest(['/ru/', '/en/open/']).urlList, [`${site.url}/ru/`, `${site.url}/en/open/`]);
    for (const path of ['https://example.org/', '/nope/', '//example.org/', '/ru']) {
      assert.throws(() => indexNowRequest([path]), /Not a page of this site/, path);
    }
  } finally {
    site.indexNowKey = before;
  }
});
