// The visitor's answers: which programmes fit, how the browser and the account agree, the reminder
// e-mails, the summaries and the rules that keep keys and personal data where they belong.
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';

import { acceptedCountries, countryCodes, countryNames, countryOptions, fromErrors } from '../src/data/countries.mjs';
import { destinations, fundings, languages, levels, programs, reviewed } from '../src/data/programs.mjs';
import { locales } from '../src/i18n/index.mjs';
import { INTERESTS, STAGES, acceptsFrom, callInMonth, fits, monthsUntilOpen } from '../src/match.js';
import { SHARED, clean, hasProfile, merge } from '../src/store.js';
import { due, message } from '../supabase/functions/remind/digest.js';

const file = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const data = { programs, levels, fundings, languages, destinations, reviewed, year: '2026' };
const assets = { css: '/a.css', js: '/a.js', account: '/account.js', analytics: '/analytics.js' };

/** Runs `check` with accounts switched on (example values) or off. */
async function withAccounts(on, check) {
  const { site } = await import('../src/site.mjs');
  const before = site.accounts;
  try {
    site.accounts = on ? { url: 'https://example.supabase.co', key: 'sb_publishable_EXAMPLE_ONLY' } : { url: '', key: '' };
    await check();
  } finally {
    site.accounts = before;
  }
}

// --- What fits whom ----------------------------------------------------------------

test('country rules: everyone, only some, everyone except some', () => {
  assert.ok(acceptsFrom('*', 'CL'));
  assert.ok(acceptsFrom('+CL PE', 'PE') && !acceptsFrom('+CL PE', 'AR'));
  assert.ok(!acceptsFrom('-GB', 'GB') && acceptsFrom('-GB', 'CL'));
  for (const rule of ['*', '+CL', '-GB']) assert.ok(acceptsFrom(rule, ''), `${rule}: an unknown country hides nothing`);
  assert.deepEqual(acceptedCountries('+CL PE'), ['CL', 'PE']);
  assert.equal(acceptedCountries('*').length, countryCodes.length);
  assert.ok(!acceptedCountries('-GB').includes('GB') && acceptedCountries('-GB').length === countryCodes.length - 1);
  for (const rule of ['', 'CL', '+', '+cl', '+CL,PE', '+CL CL', '+ZZ', undefined]) assert.ok(fromErrors(rule).length, `"${rule}" must be refused`);
});

test('a programme fits when country, education and interests do; an empty answer matches everything', () => {
  const program = { from: '-GB', stages: ['bachelor'], types: ['scholarship', 'research'] };
  const nobody = { country: '', stage: '', interests: [] };
  assert.ok(fits(program, nobody));
  assert.ok(fits(program, { country: 'CL', stage: 'bachelor', interests: ['research', 'grant'] }));
  assert.ok(!fits(program, { ...nobody, country: 'GB' }));
  assert.ok(!fits(program, { ...nobody, stage: 'phd' }));
  assert.ok(!fits(program, { ...nobody, interests: ['exchange'] }));
});

test('the state of a call by month, over the end of the year', () => {
  assert.deepEqual([monthsUntilOpen([1, 2], 12), monthsUntilOpen([12], 12), monthsUntilOpen([], 5)], [1, 0, 12]);
  assert.equal(callInMonth([], 5), 'varies');
  assert.equal(callInMonth([11, 12, 1], 12), 'open');
  assert.equal(callInMonth([11, 12], 12), 'last');
  assert.equal(callInMonth([11, 12], 1), 'closed');
  assert.equal(callInMonth([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 12), 'open');
});

test('the catalogue has something for people from every country and at every level', () => {
  for (const country of countryCodes) {
    const n = programs.filter((p) => fits(p, { country, stage: '', interests: [] })).length;
    assert.ok(n >= 5, `${country}: only ${n} programmes`);
  }
  for (const stage of STAGES) assert.ok(programs.some((p) => p.stages.includes(stage)), stage);
  for (const type of INTERESTS) assert.ok(programs.some((p) => p.types.includes(type)), type);
});

test('every country has a name in every language, and no two share one', () => {
  for (const t of locales) {
    const names = Object.values(countryNames(t));
    assert.equal(new Set(names).size, countryCodes.length, t.code);
    assert.ok(names.every((name) => name && !/^[A-Z]{2}$/.test(name)), t.code);
    assert.equal(countryOptions(t).length, countryCodes.length);
  }
});

test('the home page speaks to visitors from any country', async () => {
  const { indexPage } = await import('../src/page.mjs');
  for (const t of locales) {
    const page = String(indexPage(data, assets, t));
    const intro = page.slice(page.indexOf('<title>'), page.indexOf('data-finder'));
    assert.ok(!/Chile|Чили/.test(intro.replace(/<script.*?<\/script>/gs, '')), `${t.code}: the introduction names one country`);
    for (const p of programs) assert.ok(page.includes(`data-from="${p.from}"`), `${t.code}: ${p.id}`);
  }
});

// --- The copy in the browser and the one in the account -------------------------------

test('nothing read back from the browser is trusted', () => {
  for (const bad of [null, 'x', 5, [], { country: 'chile', stage: 'x', interests: 'grant', tracked: { 0: 'a' }, base: 'x' }]) {
    const state = clean(bad);
    assert.ok(!hasProfile(state), JSON.stringify(bad));
    assert.deepEqual([state.tracked, state.remind, state.base], [[], true, null]);
  }
  assert.deepEqual(clean({ tracked: ['daad', 'daad', '<img>', 'A', 7, '../x'] }).tracked, ['daad']);
  assert.equal(clean({ tracked: Array.from({ length: 300 }, (_, i) => `p${i}`) }).tracked.length, 100);
  assert.deepEqual(clean({ interests: ['research', 'nope', 'scholarship'] }).interests, ['scholarship', 'research']);
});

test('the first sign-in on a device adds both sides up', () => {
  const local = clean({ country: 'KZ', stage: 'bachelor', tracked: ['daad'] });
  assert.deepEqual(merge(local, undefined, 'a'), { country: 'KZ', stage: 'bachelor', interests: [], tracked: ['daad'], remind: true });
  const row = { country: '', stage: 'master', interests: ['grant'], tracked: ['gks'], remind: false };
  assert.deepEqual(merge(local, row, 'a'), { country: 'KZ', stage: 'master', interests: ['grant'], tracked: ['gks', 'daad'], remind: false });
});

test('later, changes from both sides are kept, even when an earlier copy did not get through', () => {
  const base = { country: 'KZ', stage: 'bachelor', interests: [], tracked: ['daad', 'gks'], remind: true, user: 'a' };
  // Here: untracked gks, tracked oea, chose an interest. There: tracked mext, untracked daad, moved to master.
  const local = clean({ ...base, tracked: ['daad', 'oea'], interests: ['grant'], base });
  const row = { country: 'KZ', stage: 'master', interests: [], tracked: ['gks', 'mext'], remind: true };
  assert.deepEqual(merge(local, row, 'a'), { country: 'KZ', stage: 'master', interests: ['grant'], tracked: ['mext', 'oea'], remind: true });
  // An answer that was removed stays removed.
  assert.equal(merge(clean({ ...base, country: '', base }), { ...row }, 'a').country, '');
  // Nothing changed: the account is the reference.
  assert.deepEqual(merge(clean({ ...base, base }), row, 'a'), row);
});

test('answers left by the owner of another account do not reach this one', () => {
  const base = { country: 'KZ', stage: 'phd', interests: ['grant'], tracked: ['daad'], remind: false, user: 'a' };
  const left = clean({ ...base, base });
  assert.deepEqual(merge(left, undefined, 'b'), { country: '', stage: '', interests: [], tracked: [], remind: true });
  assert.deepEqual(merge(left, { country: 'CL', stage: '', interests: [], tracked: ['gks'], remind: true }, 'b').tracked, ['gks']);
});

// --- Requirements and summaries -------------------------------------------------------

test('every programme has checked requirements in every language', async () => {
  const { requirementErrors, requirements } = await import('../src/requirements/index.mjs');
  assert.deepEqual(requirementErrors(locales), []);
  assert.deepEqual(Object.keys(requirements).sort(), programs.map((p) => p.id).sort());
});

test('the text file of a summary holds everything the page does', async () => {
  const { requirements } = await import('../src/requirements/index.mjs');
  const { summaryText } = await import('../src/summary/pages.mjs');
  const { summaryPath } = await import('../src/paths.mjs');
  for (const t of locales) {
    for (const p of programs) {
      const text = summaryText(data, t, p.id);
      const where = `${t.code} ${p.id}`;
      assert.ok(!/undefined|<\/|\[object/.test(text), where);
      const lists = requirements[p.id][t.code];
      const items = ['who', 'admission', 'documents', 'steps', 'after'].flatMap((name) => lists[name]).flat();
      for (const item of items) assert.ok(text.includes(item), `${where}: ${item}`);
      for (const [, url] of requirements[p.id].sources) assert.ok(text.includes(url), `${where}: ${url}`);
      assert.ok(text.includes(`studycompass.cl${summaryPath(p.id, t)}`), where);
    }
  }
});

test('local notes exist in every language and only for countries that can apply', () => {
  for (const p of programs) {
    for (const [code, local] of Object.entries(p.local ?? {})) {
      assert.ok(acceptsFrom(p.from, code), `${p.id}: ${code}`);
      for (const t of locales.slice(1)) assert.equal(Boolean(t.programs[p.id].local[code].window), Boolean(local.window), `${t.code} ${p.id}`);
    }
  }
});

// --- Reminder e-mails -----------------------------------------------------------------

test('a reminder is due when a tracked call opens or has its last month', () => {
  const list = [
    { id: 'opens', months: [3, 4, 5] }, { id: 'last', months: [1, 2, 3] }, { id: 'only', months: [3] },
    { id: 'middle', months: [2, 3, 4] }, { id: 'always', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }, { id: 'none', months: [] },
    { id: 'local', months: [9], local: { CL: [3, 4] } }, { id: 'untracked', months: [3] },
  ];
  const person = { country: 'CL', tracked: list.map((p) => p.id).filter((id) => id !== 'untracked') };
  const events = (who, month) => Object.fromEntries(due(list, who, month).map(({ program, event }) => [program.id, event]));
  assert.deepEqual(events(person, 3), { opens: 'opens', last: 'last', only: 'only', local: 'opens' });
  assert.deepEqual(events({ ...person, country: 'PE' }, 3), { opens: 'opens', last: 'last', only: 'only' });
  // December follows on to January.
  assert.deepEqual(due([{ id: 'x', months: [12, 1] }], { country: '', tracked: ['x'] }, 1)[0].event, 'last');
  assert.deepEqual(due([{ id: 'x', months: [12, 1] }], { country: '', tracked: ['x'] }, 12)[0].event, 'opens');
});

test('the reminder is written in the language of the person and escapes everything', () => {
  const program = {
    names: { es: 'Beca <b>', en: 'Grant & co', ru: 'Стипендия' },
    pages: { es: 'https://studycompass.cl/resumen/x/', en: 'https://studycompass.cl/en/summary/x/', ru: 'https://studycompass.cl/ru/summary/x/' },
  };
  const site = { accounts: { es: 'https://studycompass.cl/cuenta/', en: 'https://studycompass.cl/en/account/', ru: 'https://studycompass.cl/ru/account/' } };
  const token = '00000000-0000-4000-8000-000000000000';
  const write = (lang) => message({ lang, unsubscribe_token: token }, [{ program, event: 'opens' }], 3, site);
  assert.match(write('es').subject, /marzo/);
  assert.match(write('en').subject, /March/);
  assert.match(write('ru').subject, /март/);
  assert.match(write('xx').subject, /marzo/);
  assert.ok(write('es').html.includes('Beca &lt;b&gt;') && !write('es').html.includes('Beca <b>'));
  for (const lang of ['es', 'en', 'ru']) {
    const mail = write(lang);
    for (const part of [mail.text, mail.html]) {
      assert.ok(part.includes(`${site.accounts[lang]}?unsubscribe=${token}`), lang);
      assert.ok(part.includes(program.pages[lang]) && !part.includes('undefined') && !part.includes('{month}'), lang);
    }
  }
});

test('the sign-in e-mail holds the code in all three languages and no link', async () => {
  const template = await file('supabase/templates/code.html');
  assert.equal(template.split('>{{ .Token }}</p>').length - 1, 3);
  assert.ok(!/ConfirmationURL|href=/.test(template));
});

// --- Keys and personal data -----------------------------------------------------------

test('only a publishable key and a bare https address are accepted', async () => {
  const { accountsErrors } = await import('../src/site.mjs');
  const url = 'https://example.supabase.co';
  const key = 'sb_publishable_EXAMPLE_ONLY';
  assert.deepEqual(accountsErrors({ url: '', key: '' }), []);
  assert.deepEqual(accountsErrors({ url, key }), []);
  for (const bad of ['', 'sb_secret_EXAMPLE_ONLY_1234', 'eyJhbGciOiJIUzI1NiJ9.e30.EXAMPLE', "sb_publishable_EXAMPLE'+x+'"]) assert.equal(accountsErrors({ url, key: bad }).length, 1, bad);
  for (const bad of ['', 'http://example.supabase.co', `${url}/`, `${url}/auth`, `${url}; script-src *`, "https://x'.co"]) assert.equal(accountsErrors({ url: bad, key }).length, 1, bad);
});

test('sign-in and what the privacy policy says about it appear only when accounts are on', async () => {
  const { accountPage, privacyPage } = await import('../src/account/pages.mjs');
  for (const t of locales) {
    const extra = t.privacy.sections.flatMap(([, paragraphs]) => paragraphs).filter((text) => text.accounts).length;
    assert.ok(extra, t.code);
    const counts = [];
    for (const on of [false, true]) {
      await withAccounts(on, () => {
        const page = String(accountPage(data, assets, t));
        assert.equal(page.includes('data-google>'), on, `${t.code}: sign-in`);
        assert.ok(page.includes('name="robots" content="noindex'), `${t.code}: not for search engines`);
        // The address of this page can carry a one-time code.
        assert.ok(!page.includes('data-google-tag') && !page.includes(assets.analytics), `${t.code}: no analytics`);
        assert.equal(page.split('data-item="').length - 1, programs.length);
        const policy = String(privacyPage(data, assets, t));
        assert.ok(!/undefined|\[object/.test(policy + page), t.code);
        counts.push(policy.split('<p>').length);
      });
    }
    assert.equal(counts[1] - counts[0], extra, `${t.code}: paragraphs about accounts`);
  }
});

test('the browser scripts never build markup or code from text', async () => {
  const names = (await readdir(new URL('../src/', import.meta.url))).filter((name) => name.endsWith('.js'));
  assert.ok(names.includes('account.js') && names.includes('cloud.js'));
  for (const name of names) {
    assert.ok(!/\b(innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval|new Function)\b/.test(await file(`src/${name}`)), name);
  }
  // Only the account modules know the service; the catalogue loads them on demand.
  assert.ok(!/from '\.\/(cloud|vendor\/auth)\.js'/.test(await file('src/app.js') + await file('src/cards.js') + await file('src/account.js')));
});

test('the sign-in library is the version the update script asks for', async () => {
  const version = (await file('scripts/vendor.mjs')).match(/AUTH = '([\d.]+)'/)[1];
  assert.ok((await file('src/vendor/auth.js')).startsWith(`// @supabase/auth-js ${version},`));
});

test('the database keeps every person to their own row', async () => {
  const [name] = await readdir(new URL('../supabase/migrations/', import.meta.url));
  const sql = await file(`supabase/migrations/${name}`);
  assert.match(sql, /alter table public\.profiles enable row level security/);
  // Columns the browser copies are exactly the ones an account may write.
  const granted = sql.match(/grant select \(([^)]*)\)/)[1].split(', ');
  assert.deepEqual(granted.filter((column) => !['user_id', 'lang'].includes(column)), SHARED);
  for (const [, columns] of sql.matchAll(/(?:select|insert|update) \(([^)]*)\)/g)) assert.ok(!/unsubscribe_token|reminded_month/.test(columns));
  for (const id of STAGES) assert.ok(sql.includes(`'${id}'`), id);
  for (const id of INTERESTS) assert.ok(sql.includes(`'${id}'`), id);
  // Functions that run with the rights of their owner fix their search path and are closed to the public first.
  for (const [, fn] of sql.matchAll(/create function public\.(\w+)/g)) {
    assert.ok(new RegExp(`revoke all on function public\\.${fn}\\(`).test(sql), `${fn}: revoke`);
  }
  assert.equal((sql.match(/security definer set search_path = ''/g) ?? []).length, (sql.match(/security definer/g) ?? []).length);
});
