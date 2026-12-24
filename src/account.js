// "My account": the visitor's answers, the programmes they track and, when accounts are on, signing in.
// Everything works on the copy in this browser first (src/store.js); the account is a second copy.

import { $, $$, copyToAccount, fill, guessCountry, lang, monthsOf, programOf, setUpTracking, showTracked, thisMonth } from './cards.js';
import { callInMonth, fits, monthsUntilOpen } from './match.js';
import { forget, hasProfile, read, signedIn, write } from './store.js';

const page = $('[data-account]');
const form = $('[data-profile]');
const items = $$('[data-item]', page);
const auth = $('[data-auth]');

// --- Lists ------------------------------------------------------------------------

const monthName = (month) =>
  new Intl.DateTimeFormat(document.documentElement.lang, { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, month - 1, 1)));

function showState(item, country) {
  const months = monthsOf(item, country);
  const state = callInMonth(months, thisMonth);
  const wait = monthsUntilOpen(months, thisMonth);
  const text = { open: page.dataset.tOpen, last: page.dataset.tLast, closed: page.dataset.tClosed, varies: page.dataset.tVaries }[state];
  $('[data-state]', item).textContent = fill(text, { month: monthName(((thisMonth - 1 + wait) % 12) + 1) });
  return wait;
}

function showLists() {
  const profile = read();
  const byWait = items
    .map((item, index) => ({ item, index, wait: showState(item, profile.country) }))
    .sort((a, b) => a.wait - b.wait || a.index - b.index)
    .map(({ item }) => item);

  $('[data-mine-list]').append(...byWait);
  const mine = byWait.filter((item) => fits(programOf(item), profile));
  byWait.forEach((item) => { item.hidden = !mine.includes(item); });
  const count = $('[data-mine-count]');
  count.textContent = mine.length ? fill(count.dataset.t, { n: mine.length, total: items.length }) : count.dataset.tEmpty;

  const tracked = byWait.filter((item) => profile.tracked.includes(item.dataset.item)).map((item) => {
    const copy = item.cloneNode(true);
    copy.hidden = false;
    delete copy.dataset.item;
    return copy;
  });
  $('[data-tracked]').replaceChildren(...tracked);
  $('[data-tracked-empty]').hidden = tracked.length > 0;
  showTracked();
}

// --- Answers ------------------------------------------------------------------------

function showAnswers() {
  const profile = read();
  // Only a suggestion: it is saved together with the first answer the visitor gives.
  const guess = hasProfile(profile) ? '' : guessCountry([...form.elements.country.options].map((option) => option.value).filter(Boolean));
  $('[data-guess]', form).hidden = !guess;
  form.elements.country.value = profile.country || guess;
  form.elements.stage.value = profile.stage;
  $$('[name="interests"]', form).forEach((box) => { box.checked = profile.interests.includes(box.value); });
  if (form.elements.remind) form.elements.remind.checked = profile.remind;
}

let copying;
form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('change', () => {
  write({
    onlyMine: true,
    country: form.elements.country.value,
    stage: form.elements.stage.value,
    interests: $$('[name="interests"]:checked', form).map((box) => box.value),
    ...(form.elements.remind && { remind: form.elements.remind.checked }),
  });
  $('[data-guess]', form).hidden = true;
  showLists();
  // Several quick changes travel together.
  clearTimeout(copying);
  copying = setTimeout(async () => {
    const saved = $('[data-saved]');
    saved.textContent = '';
    if (await copyToAccount()) saved.textContent = saved.dataset.t;
    else say(auth?.dataset.tNetwork);
  }, 500);
});

function showAll() {
  showAnswers();
  showLists();
}

// --- Signing in -----------------------------------------------------------------------

const say = (text = '') => {
  const message = $('[data-auth-message]');
  if (message) message.textContent = text;
};

const reason = (error, fallback) => (error?.status === 429 ? auth.dataset.tWait : fallback);

function view(name) {
  $$('[data-view]', auth).forEach((part) => { part.hidden = part.dataset.view !== name; });
  const title = $('#auth-title');
  title.textContent = name === 'in' ? title.dataset.tIn : title.dataset.tOut;
  const remind = $('[data-remind]');
  if (remind) remind.hidden = name !== 'in';
}

async function showUser(cloud) {
  const user = await cloud.currentUser();
  if (!user) return view('out');
  const line = $('[data-signed-in]', auth);
  line.textContent = fill(line.dataset.t, { email: user.email });
  view('in');
  try {
    await cloud.sync(lang);
  } catch {
    say(auth.dataset.tNetwork);
  }
  return showAll();
}

/** Run an action with its button switched off, so that it cannot be sent twice. */
async function once(button, action, failure) {
  button.disabled = true;
  say();
  try {
    await action();
  } catch (error) {
    say(reason(error, failure));
  } finally {
    button.disabled = false;
  }
}

async function setUpSignIn() {
  const params = new URLSearchParams(location.search);
  const here = `${location.origin}${location.pathname}`;
  const cloud = await import('./cloud.js');
  const { tCode, tGoogle, tNetwork, tDeleted, tUnsubscribed } = auth.dataset;
  let email = '';

  $('[data-google]', auth).addEventListener('click', (event) => once(event.currentTarget, () => cloud.signInWithGoogle(here), tGoogle));

  const emailForm = $('[data-email-form]', auth);
  const codeForm = $('[data-code-form]', auth);
  emailForm.addEventListener('submit', (event) => {
    event.preventDefault();
    once(event.submitter ?? $('button', emailForm), async () => {
      email = emailForm.elements.email.value.trim();
      await cloud.sendCode(email, lang);
      const sent = $('[data-code-sent]', auth);
      sent.textContent = fill(sent.dataset.t, { email });
      view('code');
      codeForm.elements.code.focus();
    }, tNetwork);
  });
  codeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    once(event.submitter ?? $('button', codeForm), async () => {
      await cloud.verifyCode(email, codeForm.elements.code.value.trim());
      codeForm.reset();
      await showUser(cloud);
    }, tCode);
  });
  $('[data-other-email]', auth).addEventListener('click', () => {
    say();
    view('out');
    emailForm.elements.email.focus();
  });

  // The account keeps the data; leaving this browser also clears the copy in it.
  const leave = () => {
    forget();
    showAll();
    view('out');
  };
  $('[data-sign-out]', auth).addEventListener('click', (event) => once(event.currentTarget, async () => {
    await cloud.signOut();
    leave();
  }, tNetwork));

  const confirm = $('[data-delete-confirm]', auth);
  $('[data-delete]', auth).addEventListener('click', () => {
    confirm.hidden = false;
    $('[data-delete-no]', confirm).focus();
  });
  $('[data-delete-no]', confirm).addEventListener('click', () => { confirm.hidden = true; });
  $('[data-delete-yes]', confirm).addEventListener('click', (event) => once(event.currentTarget, async () => {
    await cloud.deleteAccount();
    confirm.hidden = true;
    leave();
    say(tDeleted);
  }, tNetwork));

  const token = params.get('unsubscribe');
  if (/^[0-9a-f-]{36}$/i.test(token ?? '')) {
    const box = $('[data-unsubscribe]', auth);
    box.hidden = false;
    $('[data-unsubscribe-yes]', box).addEventListener('click', (event) => once(event.currentTarget, async () => {
      await cloud.unsubscribe(token);
      write({ remind: false });
      showAnswers();
      box.hidden = true;
      say(tUnsubscribed);
    }, tNetwork));
  }

  const failed = params.has('error');
  try {
    await showUser(cloud);
  } catch {
    // The return from Google could not be completed, or the session could not be renewed.
    view('out');
    say(params.has('code') ? tGoogle : tNetwork);
  }
  if (failed) say(tGoogle);
  // Neither the sign-in code nor the token should stay in the address bar and the history.
  if (location.search) history.replaceState(null, '', location.pathname);
}

setUpTracking(showLists);
showAll();
page.hidden = false;
if (auth) {
  if (!signedIn()) view('out');
  setUpSignIn().catch(() => say(auth.dataset.tNetwork));
}
