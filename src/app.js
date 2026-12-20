// StudyCompass — progressive enhancement. The page is fully readable without this file.
// No dependencies, no network requests, no storage. Text is only ever written with
// textContent, and URL parameters are checked against the values present in the page.

(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const MONTH_NAMES = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
  ];

  // --- Catalogue: current month, ordering and filters ----------------------

  const list = $('[data-cards]');
  let cards = $$('[data-card]');
  const month = new Date().getMonth() + 1;

  function monthsOf(card) {
    return card.dataset.months ? card.dataset.months.split(',').map(Number) : [];
  }

  /** Months from now until the card's window is next open (0 = open this month). */
  function monthsUntilOpen(card) {
    const months = monthsOf(card);
    if (!months.length) return 12;
    return Math.min(...months.map((m) => (m - month + 12) % 12));
  }

  function markCurrentMonth() {
    $$(`.months__cell[data-month="${month}"]`).forEach((cell) => cell.classList.add('is-now'));
    cards.forEach((card) => {
      const months = monthsOf(card);
      if (months.length === 12 || !months.includes(month)) return;
      const note = document.createElement('p');
      note.className = 'window__now';
      note.textContent = `Suele estar abierta en ${MONTH_NAMES[month - 1]}`;
      $('.window', card)?.append(note);
    });
  }

  function sortByNextWindow() {
    if (!list) return;
    cards = cards
      .map((card, index) => ({ card, index, wait: monthsUntilOpen(card) }))
      .sort((a, b) => a.wait - b.wait || a.index - b.index)
      .map(({ card }) => card);
    list.append(...cards);
  }

  const filters = $('[data-filters]');
  const groups = $$('[data-filter]');
  const count = $('[data-count]');
  const empty = $('[data-empty]');
  const more = $('[data-more]');
  const moreButton = $('[data-more-button]');
  const state = { level: '', region: '' };
  // The unfiltered list starts short so the rest of the page stays within reach.
  const limit = 9;
  let expanded = false;

  const allowed = Object.fromEntries(
    groups.map((group) => [group.dataset.filter, $$('.chip', group).map((chip) => chip.dataset.value)]),
  );

  function applyFilters() {
    const filtered = Boolean(state.level || state.region);
    const showAll = expanded || filtered;
    let matched = 0;
    cards.forEach((card) => {
      const matchesLevel = !state.level || card.dataset.levels.split(' ').includes(state.level);
      const matchesRegion = !state.region || card.dataset.region === state.region;
      const matches = matchesLevel && matchesRegion;
      if (matches) matched += 1;
      card.hidden = !(matches && (showAll || matched <= limit));
    });

    groups.forEach((group) => {
      const value = state[group.dataset.filter];
      $$('.chip', group).forEach((chip) => {
        const active = chip.dataset.value === value;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
    });

    const total = cards.length;
    if (count) {
      count.textContent = filtered
        ? `${matched} de ${total} programas`
        : `${total} ${total === 1 ? 'programa' : 'programas'}`;
    }
    if (more) {
      more.hidden = showAll || matched <= limit;
      moreButton.textContent = `Ver los ${total} programas`;
    }
    if (empty) empty.hidden = matched !== 0;
  }

  function writeUrl() {
    const params = new URLSearchParams();
    if (state.level) params.set('nivel', state.level);
    if (state.region) params.set('destino', state.region);
    const query = params.toString();
    history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    const level = params.get('nivel') ?? '';
    const region = params.get('destino') ?? '';
    if (allowed.level?.includes(level)) state.level = level;
    if (allowed.region?.includes(region)) state.region = region;
  }

  function setFilter(name, value) {
    if (!(name in state) || !allowed[name]?.includes(value)) return;
    state[name] = value;
    applyFilters();
    writeUrl();
  }

  if (filters && cards.length) {
    filters.hidden = false;
    filters.addEventListener('click', (event) => {
      const chip = event.target.closest('.chip');
      if (!chip) return;
      setFilter(chip.closest('[data-filter]').dataset.filter, chip.dataset.value);
    });
    $('[data-reset]')?.addEventListener('click', () => {
      state.level = '';
      state.region = '';
      applyFilters();
      writeUrl();
      $('.chip', filters)?.focus();
    });
    moreButton?.addEventListener('click', () => {
      const firstNew = cards.find((card) => card.hidden);
      expanded = true;
      applyFilters();
      firstNew?.querySelector('a')?.focus({ preventScroll: true });
    });
    markCurrentMonth();
    sortByNextWindow();
    readUrl();
    applyFilters();
  }
})();
