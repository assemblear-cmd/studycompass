// StudyCompass — progressive enhancement of the catalogue and the programme pages. The pages are fully
// readable without this file. No dependencies and no network requests, except for people who are signed in:
// their answers are copied to their account (src/cloud.js). URL parameters are checked against the values
// present in the page.

import { $, $$, copyToAccount, fill, guessCountry, monthsOf, programOf, setUpTracking, showLocal, thisMonth } from './cards.js';
import { acceptsFrom, fits, monthsUntilOpen } from './match.js';
import { hasProfile, read, write } from './store.js';

// --- Any page: current month and calls that opened or closed since the page was written ---------

$$(`.months__cell[data-month="${thisMonth}"]`).forEach((cell) => cell.classList.add('is-now'));

const now = new Date();
const day = [now.getFullYear(), thisMonth, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
$$('[data-call]').forEach((call) => {
  const { opens, closes, state } = call.dataset;
  // Same rule as callState() in src/becas/index.mjs.
  const current = opens && day < opens ? 'soon' : closes && day > closes ? 'closed' : state;
  const label = { open: call.dataset.tOpen, closed: call.dataset.tClosed, soon: call.dataset.tSoon }[current];
  if (label) call.textContent = label;
});

setUpTracking();

const print = $('[data-print]');
if (print) {
  print.hidden = false;
  print.addEventListener('click', () => window.print());
}

const plans = $('[data-plans]');
if (plans) setUpPlans();

const finder = $('[data-finder]');
const list = $('[data-cards]');
let profile = read();
let guess = '';

if (!list) showSummaryNotes();
else setUpCatalogue();

/** Advice by programme: hide the ones closed to the visitor's country and open the one in the address. */
function setUpPlans() {
  const all = $$('[data-plan]', plans);
  const { country, onlyMine } = read();
  const closed = onlyMine ? all.filter((plan) => !acceptsFrom(plan.dataset.from, country)) : [];
  const note = $('[data-plans-note]', plans);
  const show = (visible) => {
    closed.forEach((plan) => { plan.hidden = !visible; });
    note.hidden = visible || !closed.length;
  };
  if (closed.length) {
    const name = new Intl.DisplayNames(document.documentElement.lang, { type: 'region' }).of(country);
    $('span', note).textContent = fill(note.dataset.t, { n: closed.length, country: name });
  }
  $('[data-plans-all]', plans).addEventListener('click', () => {
    show(true);
    $('summary', closed[0]).focus();
  });
  show(false);
  const openFromAddress = () => {
    const plan = all.find((item) => item.id === location.hash.slice(1));
    if (!plan) return;
    if (closed.includes(plan)) show(true);
    plan.open = true;
    plan.scrollIntoView();
  };
  window.addEventListener('hashchange', openFromAddress);
  openFromAddress();
}

/** On the summary of a programme the notes for one country are hidden only from people known to be from another. */
function showSummaryNotes() {
  if (profile.country) showLocal(profile.country);
}

function setUpCatalogue() {
  const cards = $$('[data-card]', list);
  const text = { count: list.dataset.tCount, more: list.dataset.tMore, now: list.dataset.tNow };
  // On the "applications open" page the list only keeps what is open this month.
  const openOnly = 'openOnly' in list.dataset;

  const isOpen = (card, country) => monthsOf(card, country).includes(thisMonth);
  /** The country whose calendar and notes are shown: the visitor's answer or, until there is one, the guess. */
  const country = () => profile.country || guess;
  const suits = (card) => !(profile.onlyMine && hasProfile(profile)) || fits(programOf(card), profile);

  // --- Finder: country and education --------------------------------------------

  if (finder) {
    const { country: countryField, stage: stageField } = finder.elements;
    if (!profile.country) guess = guessCountry([...countryField.options].map((option) => option.value).filter(Boolean));
    countryField.value = profile.country || guess;
    stageField.value = profile.stage;
    $('[data-finder-guess]', finder).hidden = !guess;
    finder.hidden = false;

    const showResult = () => {
      const answers = { country: countryField.value, stage: stageField.value, interests: profile.interests };
      const mine = cards.filter((card) => fits(programOf(card), answers));
      $('[data-finder-result]', finder).textContent = answers.country
        ? fill(finder.dataset.tResult, {
          country: countryField.selectedOptions[0].textContent,
          n: mine.length,
          open: mine.filter((card) => isOpen(card, answers.country)).length,
        })
        : '';
    };
    finder.addEventListener('change', () => {
      $('[data-finder-guess]', finder).hidden = true;
      showResult();
    });
    finder.addEventListener('submit', (event) => {
      event.preventDefault();
      profile = write({ country: countryField.value, stage: stageField.value, onlyMine: true });
      guess = '';
      refresh();
      copyToAccount();
      $('#becas').scrollIntoView();
      $('[data-only-mine]')?.focus({ preventScroll: true });
    });
    showResult();
  }

  // --- Filters --------------------------------------------------------------------

  const filters = $('[data-filters]');
  const selects = $$('[data-filter]');
  const count = $('[data-count]');
  const empty = $('[data-empty]');
  const more = $('[data-more]');
  const moreButton = $('[data-more-button]');
  const onlyMine = $('[data-only-mine]');
  const state = Object.fromEntries(selects.map((select) => [select.dataset.filter, '']));
  // The unfiltered home list starts short so the rest of the page stays within reach.
  const limit = openOnly ? Infinity : 9;
  let expanded = false;
  let shown = cards;

  const allowed = Object.fromEntries(
    selects.map((select) => [select.dataset.filter, $$('option', select).map((option) => option.value)]),
  );

  /** What depends on the visitor: notes and calendar of their country, order of the cards, the "only mine" switch. */
  function refresh() {
    const from = country();
    showLocal(from, list);
    cards.forEach((card) => {
      const months = monthsOf(card, from);
      let note = $('.window__now', card);
      if (openOnly || !months.includes(thisMonth) || months.length === 12) {
        note?.remove();
      } else if (!note) {
        note = document.createElement('p');
        note.className = 'window__now';
        note.textContent = text.now;
        $('.card__end', card).prepend(note);
      }
    });
    shown = openOnly ? cards.filter((card) => isOpen(card, from)) : cards;
    cards.filter((card) => !shown.includes(card)).forEach((card) => { card.hidden = true; });
    if (!openOnly) {
      // First what the visitor's country may apply for, and there the calls that open soonest.
      shown = cards
        .map((card, index) => ({ card, index, out: !acceptsFrom(card.dataset.from, from), wait: monthsUntilOpen(monthsOf(card, from), thisMonth) }))
        .sort((a, b) => a.out - b.out || a.wait - b.wait || a.index - b.index)
        .map(({ card }) => card);
      list.append(...shown);
    }

    const box = $('[data-mine]');
    const known = hasProfile(profile);
    $('[data-mine-toggle]', box).hidden = !known;
    onlyMine.checked = profile.onlyMine;
    $('[data-mine-answers]', box).textContent = known ? `: ${answersOf(profile).join(' · ')}` : '';
    const link = $('a', box);
    if (known) link.textContent = link.dataset.tChange;
    box.hidden = false;

    const openCount = $('[data-open-count]');
    if (openCount) openCount.textContent = ` · ${cards.filter((card) => isOpen(card, from) && suits(card)).length}`;
    apply();
  }

  /** The visitor's answers in words, e.g. ["Chile", "Bachelor", "Research"]. */
  function answersOf({ country: code, stage, interests }) {
    const names = new Intl.DisplayNames(document.documentElement.lang, { type: 'region' });
    const stages = JSON.parse(list.dataset.tStages);
    const kinds = JSON.parse(list.dataset.tInterests);
    const option = finder && $(`option[value="${CSS.escape(code)}"]`, finder);
    return [code && (option?.textContent ?? names.of(code)), stages[stage], ...interests.map((id) => kinds[id])].filter(Boolean);
  }

  function apply() {
    const active = Object.entries(state).filter(([, value]) => value);
    const mine = profile.onlyMine && hasProfile(profile);
    const showAll = expanded || active.length > 0 || mine;
    let matched = 0;
    shown.forEach((card) => {
      const matches = suits(card) && active.every(([name, value]) => (card.dataset[name] ?? '').split(' ').includes(value));
      if (matches) matched += 1;
      card.hidden = !(matches && (showAll || matched <= limit));
    });
    selects.forEach((select) => {
      select.value = state[select.dataset.filter];
    });
    const total = shown.length;
    if (count) count.textContent = fill(text.count, { n: matched, total });
    if (more) {
      more.hidden = showAll || matched <= limit;
      moreButton.textContent = fill(text.more, { total });
    }
    if (empty) empty.hidden = matched !== 0;
  }

  function writeUrl() {
    const params = new URLSearchParams();
    Object.entries(state).forEach(([name, value]) => value && params.set(name, value));
    const query = params.toString();
    history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    Object.keys(state).forEach((name) => {
      const value = params.get(name) ?? '';
      if (allowed[name].includes(value)) state[name] = value;
    });
  }

  onlyMine.addEventListener('change', () => {
    profile = write({ onlyMine: onlyMine.checked });
    refresh();
  });

  filters.hidden = false;
  filters.addEventListener('change', (event) => {
    const select = event.target.closest('[data-filter]');
    if (!select || !allowed[select.dataset.filter].includes(select.value)) return;
    state[select.dataset.filter] = select.value;
    apply();
    writeUrl();
  });
  $('[data-reset]')?.addEventListener('click', () => {
    const filtered = Object.values(state).some(Boolean);
    Object.keys(state).forEach((name) => {
      state[name] = '';
    });
    // Nothing to clear in the filters: what empties the list is the visitor's own profile.
    if (!filtered) profile = write({ onlyMine: false });
    refresh();
    writeUrl();
    selects[0]?.focus();
  });
  moreButton?.addEventListener('click', () => {
    const firstNew = shown.find((card) => card.hidden);
    expanded = true;
    apply();
    firstNew?.querySelector('a')?.focus({ preventScroll: true });
  });
  readUrl();
  refresh();
}
