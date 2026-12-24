// What the catalogue (src/app.js) and the account page (src/account.js) share: reading a programme from its
// data attributes, the "track" buttons, notes for one country and the guess of where the visitor is.
// Text is only ever written with textContent, from templates that the build put into the page.

import { read, signedIn, write } from './store.js';

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
export const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));

export const lang = document.documentElement.lang.slice(0, 2);
export const thisMonth = new Date().getMonth() + 1;

const words = (text) => (text ? text.split(' ') : []);
const numbers = (text) => (text ? text.split(',').map(Number) : []);

/** The programme an element stands for, as src/match.js wants it. */
export const programOf = (element) => ({
  from: element.dataset.from,
  stages: words(element.dataset.stages),
  types: words(element.dataset.types),
});

/** The usual months of the call; some countries have their own. */
export function monthsOf(element, country) {
  const local = country && $(`[data-local="${CSS.escape(country)}"][data-months]`, element);
  return numbers((local || element).dataset.months);
}

/** Leave only the notes for the visitor's country; its own calendar replaces the general one. */
export function showLocal(country, root = document) {
  $$('[data-local]', root).forEach((note) => {
    note.hidden = note.dataset.local !== country;
    if (!('months' in note.dataset)) return;
    const general = $('[data-general]', note.parentElement);
    if (general) general.hidden = !note.hidden;
  });
}

/**
 * The visitor's country, worked out inside the browser from the time zone of the device ('' when unsure).
 * It is only a suggestion: it fills in the form and never hides anything by itself.
 */
export function guessCountry(codes) {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const found = codes.filter((code) => {
      const place = new Intl.Locale('und', { region: code });
      return (place.getTimeZones?.() ?? place.timeZones ?? []).includes(zone);
    });
    const region = new Intl.Locale(navigator.language).region ?? '';
    return found.includes(region) ? region : (found[0] ?? '');
  } catch {
    return '';
  }
}

/** Copy the changes to the account, if someone is signed in. After a failure they stay here and go next time. */
export async function copyToAccount() {
  if (!signedIn()) return true;
  try {
    const { sync } = await import('./cloud.js');
    await sync(lang);
    return true;
  } catch {
    return false;
  }
}

/** Show the state of every "track" button and of the counter in the header. */
export function showTracked() {
  const { tracked } = read();
  $$('[data-track]').forEach((button) => {
    const on = tracked.includes(button.dataset.track);
    const label = $('[data-t-on]', button);
    button.hidden = false;
    button.setAttribute('aria-pressed', String(on));
    label.textContent = on ? label.dataset.tOn : label.dataset.tOff;
  });
  const counter = $('[data-tracked-count]');
  if (counter) counter.textContent = tracked.length ? ` · ${tracked.length}` : '';
}

/** One listener for all the buttons, including the ones added later. `onChange` runs after each click. */
export function setUpTracking(onChange = () => {}) {
  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('[data-track]') : null;
    if (!button) return;
    const id = button.dataset.track;
    const { tracked } = read();
    const on = !tracked.includes(id);
    write({ tracked: on ? [...tracked, id] : tracked.filter((other) => other !== id) });
    showTracked();
    onChange(id, on);
    copyToAccount();
  });
  // Another tab changed the list.
  window.addEventListener('storage', () => {
    showTracked();
    onChange();
  });
  showTracked();
}
