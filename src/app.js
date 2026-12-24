// StudyCompass — progressive enhancement. The page is fully readable without this file.
// No dependencies, no network requests, no storage. Text is only ever written with
// textContent, and URL parameters are checked against the values present in the page.

(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));

  const now = new Date();
  const month = now.getMonth() + 1;

  // --- Any page: current month and calls that opened or closed since the page was written ---------

  $$(`.months__cell[data-month="${month}"]`).forEach((cell) => cell.classList.add('is-now'));

  const day = [now.getFullYear(), month, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  $$('[data-call]').forEach((call) => {
    const { opens, closes, state } = call.dataset;
    // Same rule as callState() in src/becas/index.mjs.
    const current = opens && day < opens ? 'soon' : closes && day > closes ? 'closed' : state;
    const label = { open: call.dataset.tOpen, closed: call.dataset.tClosed, soon: call.dataset.tSoon }[current];
    if (label) call.textContent = label;
  });

  // --- Catalogue and "applications open" pages ------------------------------

  const list = $('[data-cards]');
  if (!list) return;

  let cards = $$('[data-card]', list);
  const text = { count: list.dataset.tCount, more: list.dataset.tMore, now: list.dataset.tNow };
  // On the "applications open" page the list only keeps what is open this month.
  const openOnly = 'openOnly' in list.dataset;

  function monthsOf(card) {
    return card.dataset.months ? card.dataset.months.split(',').map(Number) : [];
  }

  /** Months from now until the card's window is next open (0 = open this month). */
  function monthsUntilOpen(card) {
    const months = monthsOf(card);
    if (!months.length) return 12;
    return Math.min(...months.map((m) => (m - month + 12) % 12));
  }

  const isOpen = (card) => monthsOf(card).includes(month);

  // --- Current month --------------------------------------------------------

  const openCount = $('[data-open-count]');
  if (openCount) openCount.textContent = ` · ${cards.filter(isOpen).length}`;

  if (openOnly) {
    cards.filter((card) => !isOpen(card)).forEach((card) => card.remove());
    cards = cards.filter(isOpen);
  }

  if (!openOnly) {
    cards.forEach((card) => {
      if (!isOpen(card) || monthsOf(card).length === 12) return;
      const note = document.createElement('p');
      note.className = 'window__now';
      note.textContent = text.now;
      $('.window', card)?.append(note);
    });
    // Programmes whose window opens soonest come first.
    cards = cards
      .map((card, index) => ({ card, index, wait: monthsUntilOpen(card) }))
      .sort((a, b) => a.wait - b.wait || a.index - b.index)
      .map(({ card }) => card);
    list.append(...cards);
  }

  // --- Filters --------------------------------------------------------------

  const filters = $('[data-filters]');
  const selects = $$('[data-filter]');
  const count = $('[data-count]');
  const empty = $('[data-empty]');
  const more = $('[data-more]');
  const moreButton = $('[data-more-button]');
  const state = Object.fromEntries(selects.map((select) => [select.dataset.filter, '']));
  // The unfiltered home list starts short so the rest of the page stays within reach.
  const limit = openOnly ? Infinity : 9;
  let expanded = false;

  const allowed = Object.fromEntries(
    selects.map((select) => [select.dataset.filter, $$('option', select).map((option) => option.value)]),
  );

  function apply() {
    const active = Object.entries(state).filter(([, value]) => value);
    const showAll = expanded || active.length > 0;
    let matched = 0;
    cards.forEach((card) => {
      const matches = active.every(([name, value]) => (card.dataset[name] ?? '').split(' ').includes(value));
      if (matches) matched += 1;
      card.hidden = !(matches && (showAll || matched <= limit));
    });
    selects.forEach((select) => {
      select.value = state[select.dataset.filter];
    });
    const total = cards.length;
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

  if (filters) {
    filters.hidden = false;
    filters.addEventListener('change', (event) => {
      const select = event.target.closest('[data-filter]');
      if (!select || !allowed[select.dataset.filter].includes(select.value)) return;
      state[select.dataset.filter] = select.value;
      apply();
      writeUrl();
    });
    $('[data-reset]')?.addEventListener('click', () => {
      Object.keys(state).forEach((name) => {
        state[name] = '';
      });
      apply();
      writeUrl();
      selects[0]?.focus();
    });
    moreButton?.addEventListener('click', () => {
      const firstNew = cards.find((card) => card.hidden);
      expanded = true;
      apply();
      firstNew?.querySelector('a')?.focus({ preventScroll: true });
    });
    readUrl();
  }
  apply();
})();
