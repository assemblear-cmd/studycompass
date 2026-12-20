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
