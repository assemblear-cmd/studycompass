// StudyCompass — progressive enhancement. The page is fully readable without this file.
// No dependencies, no network requests, no storage. Text is only ever written with
// textContent, and URL parameters are checked against the values present in the page.

(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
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
  const limit = window.matchMedia('(min-width: 69rem)').matches ? 9 : 6;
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

  // --- Compass --------------------------------------------------------------

  const compass = $('[data-compass]');
  const stopsData = $('[data-compass-stops]');

  if (compass && stopsData) {
    let stops = [];
    try {
      stops = JSON.parse(stopsData.textContent);
    } catch {
      stops = [];
    }

    const needle = $('[data-needle]', compass);
    const markers = $$('[data-stop]', compass);
    const out = {
      bearing: $('[data-readout="bearing"]', compass),
      place: $('[data-readout="place"]', compass),
      meta: $('[data-readout="meta"]', compass),
      link: $('[data-readout="link"]', compass),
      linkText: $('[data-readout="link-text"]', compass),
    };
    const controls = $('[data-compass-controls]', compass);
    const toggle = $('[data-compass-toggle]', compass);
    const readout = $('.readout', compass);
    const INTERVAL = 4200;

    let index = 0;
    let angle = stops[0]?.b ?? 0;
    let timer = null;
    let userPaused = false;
    let hovering = false;
    let onScreen = true;

    function show(next, announce) {
      index = (next + stops.length) % stops.length;
      const stop = stops[index];
      // Always turn the short way round, so the needle never spins a full circle.
      const delta = ((stop.b - angle + 540) % 360) - 180;
      angle += delta;
      needle.style.transform = `rotate(${angle}deg)`;
      markers.forEach((marker, i) => marker.classList.toggle('is-active', i === index));
      readout.setAttribute('aria-live', announce ? 'polite' : 'off');
      out.bearing.textContent = stop.bearing;
      out.place.textContent = stop.place;
      out.meta.textContent = stop.meta;
      out.linkText.textContent = stop.link;
      out.link.dataset.region = stop.region;
    }

    function stop() {
      window.clearInterval(timer);
      timer = null;
    }

    function sync() {
      const shouldRun = !userPaused && !hovering && onScreen && !document.hidden && !reducedMotion.matches;
      if (shouldRun && !timer) timer = window.setInterval(() => show(index + 1, false), INTERVAL);
      if (!shouldRun && timer) stop();
    }

    function setPaused(paused) {
      userPaused = paused;
      toggle.setAttribute('aria-pressed', String(paused));
      toggle.setAttribute('aria-label', paused ? 'Reanudar la brújula' : 'Pausar la brújula');
      sync();
    }

    if (stops.length > 1 && needle) {
      // The needle's start angle is rendered as an SVG attribute; hand it over to CSS
      // before enabling the transition so the first move starts from the right place.
      needle.style.transform = `rotate(${angle}deg)`;
      needle.removeAttribute('transform');
      requestAnimationFrame(() => compass.classList.add('is-live'));

      controls.hidden = false;
      if (reducedMotion.matches) {
        userPaused = true;
        toggle.hidden = true;
      }

      $('[data-compass-prev]', compass).addEventListener('click', () => {
        setPaused(true);
        show(index - 1, true);
      });
      $('[data-compass-next]', compass).addEventListener('click', () => {
        setPaused(true);
        show(index + 1, true);
      });
      toggle.addEventListener('click', () => setPaused(!userPaused));

      compass.addEventListener('pointerenter', () => {
        hovering = true;
        sync();
      });
      compass.addEventListener('pointerleave', () => {
        hovering = false;
        sync();
      });
      compass.addEventListener('focusin', () => {
        hovering = true;
        sync();
      });
      compass.addEventListener('focusout', () => {
        hovering = compass.matches(':hover');
        sync();
      });
      document.addEventListener('visibilitychange', sync);
      reducedMotion.addEventListener('change', sync);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
          sync();
        }).observe(compass);
      }
      sync();
    }

    // "Ver becas en …" applies the matching destination filter before jumping to the list.
    out.link?.addEventListener('click', () => {
      state.level = '';
      setFilter('region', out.link.dataset.region ?? '');
    });
  }
})();
