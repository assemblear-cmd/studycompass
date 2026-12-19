// Run with: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { destinations, levels, programs, regions } from '../src/data/programs.mjs';
import { bearing, compassPoint, distanceKm } from '../src/lib/geo.mjs';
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
  assert.deepEqual(monthRanges([3, 7, 11], 2), ['marzo', 'julio', 'noviembre']);
  assert.deepEqual(monthRanges([8]), ['ago']);
  assert.deepEqual(monthRanges([]), []);
  assert.deepEqual(monthRanges([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]), ['todo el año']);
});

test('bearings and distances from Santiago are plausible', () => {
  const london = { lat: 51.5074, lon: -0.1278 };
  assert.ok(Math.abs(bearing(london) - 37.4) < 0.5);
  assert.ok(Math.abs(distanceKm(london) - 11673) < 30);
  assert.equal(compassPoint(37.4), 'NE');
  assert.equal(compassPoint(355), 'N');
  assert.equal(compassPoint(283.7), 'ONO');
  assert.equal(compassPoint(212), 'SSO');
});

test('catalogue entries are complete and consistent', () => {
  const levelIds = new Set(levels.map((l) => l.id));
  const regionIds = new Set(regions.map((r) => r.id));
  const ids = new Set();
  for (const p of programs) {
    assert.ok(!ids.has(p.id), `duplicate id ${p.id}`);
    ids.add(p.id);
    assert.ok(destinations[p.dest], `${p.id}: destination`);
    assert.ok(regionIds.has(destinations[p.dest].region), `${p.id}: region`);
    assert.ok(p.levels.length && p.levels.every((l) => levelIds.has(l)), `${p.id}: levels`);
    assert.ok(['completa', 'parcial', 'variable'].includes(p.funding), `${p.id}: funding`);
    assert.ok(p.months.every((m) => Number.isInteger(m) && m >= 1 && m <= 12), `${p.id}: months`);
    assert.equal(new Set(p.months).size, p.months.length, `${p.id}: repeated month`);
    assert.equal(new URL(p.url).protocol, 'https:', `${p.id}: https url`);
    for (const field of ['name', 'org', 'summary', 'covers']) {
      assert.ok(p[field]?.trim(), `${p.id}: ${field}`);
    }
  }
});
