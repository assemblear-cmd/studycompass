// "How to strengthen your portfolio": texts, advice by programme and where it shows up.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { programs } from '../src/data/programs.mjs';
import { locales } from '../src/i18n/index.mjs';
import { esc } from '../src/lib/html.mjs';
import { TRACKS, advice, portfolioErrors, tracksOf } from '../src/portfolio/index.mjs';
import { trackPage } from '../src/portfolio/pages.mjs';
import { summaryPath } from '../src/paths.mjs';
import { summaryPage, summaryText } from '../src/summary/pages.mjs';

const data = { programs, openNow: [], year: 2026, today: '2026-12-24', bySoonest: programs };
const assets = { css: '/assets/x.css', js: '/assets/x.js', store: '/assets/x.js', cloud: null, account: '/assets/x.js' };
const linesOf = (lists) => [lists.values, lists.do, ...Object.values(lists.tracks)].flat(2);

test('the texts and the advice are complete in every language', () => {
  assert.deepEqual(portfolioErrors(locales), []);
});

test('a programme goes to the directions of its levels; a short stay is an exchange', () => {
  const of = (id) => tracksOf(programs.find((p) => p.id === id));
  assert.deepEqual(of('chevening'), ['master']);
  assert.deepEqual(of('mext'), ['bachelor', 'master', 'phd']);
  assert.deepEqual(of('humboldt'), ['phd']);
  assert.deepEqual(of('elap'), ['exchange']);
  for (const track of ['bachelor', 'master', 'phd', 'exchange']) {
    assert.ok(programs.some((p) => tracksOf(p).includes(track)), `${track}: no programme`);
  }
});

test('the page of a direction holds the advice of each of its programmes and of no other', () => {
  for (const t of locales) {
    for (const track of TRACKS) {
      const page = String(trackPage(data, assets, t, track));
      for (const p of programs) {
        const inside = tracksOf(p).includes(track);
        const where = `${t.code} ${track} ${p.id}`;
        assert.equal(page.includes(`<details class="plan" id="${p.id}"`), inside, where);
        if (!inside) continue;
        const lists = advice[p.id][t.code];
        for (const text of [...lists.values, ...lists.do, ...(lists.tracks[track] ?? [])].flat()) assert.ok(page.includes(esc(text)), `${where}: ${text}`);
        for (const [, url] of advice[p.id].sources) assert.ok(page.includes(esc(url)), `${where}: ${url}`);
        assert.ok(page.includes(`href="${summaryPath(p.id, t)}"`), `${where}: requirements`);
      }
    }
  }
});

test('the summary of a programme and its text file hold the same advice', () => {
  for (const t of locales) {
    for (const p of programs) {
      const page = String(summaryPage(data, assets, t, p.id));
      const file = summaryText(data, t, p.id);
      for (const text of linesOf(advice[p.id][t.code])) {
        assert.ok(page.includes(esc(text)), `${t.code} ${p.id}: ${text}`);
        assert.ok(file.includes(text), `${t.code} ${p.id}, text file: ${text}`);
      }
    }
  }
});
