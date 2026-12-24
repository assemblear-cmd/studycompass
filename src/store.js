// The visitor's answers and tracked programmes, kept in this browser (localStorage). Works without an
// account; src/cloud.js copies the same data to the account when there is one.
// Nothing read back is trusted: every value is checked against what the site knows.

import { INTERESTS, STAGES } from './match.js';

const KEY = 'studycompass';
/** Where src/cloud.js keeps the session. Its presence tells the other pages that someone is signed in. */
export const SESSION_KEY = 'studycompass-session';

/** What an account keeps. The rest of the state belongs to this browser. */
export const SHARED = ['country', 'stage', 'interests', 'tracked', 'remind'];
const shared = (state) => Object.fromEntries(SHARED.map((name) => [name, state[name]]));

// `base` is what the browser and the account last agreed on: { …SHARED, user }.
const EMPTY = { country: '', stage: '', interests: [], tracked: [], remind: true, onlyMine: true, base: null };

export function clean(value) {
  const v = value && typeof value === 'object' ? value : {};
  const list = (items) => (Array.isArray(items) ? items.filter((item) => typeof item === 'string') : []);
  return {
    country: /^[A-Z]{2}$/.test(v.country) ? v.country : '',
    stage: STAGES.includes(v.stage) ? v.stage : '',
    interests: INTERESTS.filter((id) => list(v.interests).includes(id)),
    tracked: [...new Set(list(v.tracked).filter((id) => /^[a-z0-9-]{1,60}$/.test(id)))].slice(0, 100),
    remind: v.remind !== false,
    onlyMine: v.onlyMine !== false,
    base: typeof v.base?.user === 'string' ? { ...shared(clean({ ...v.base, base: null })), user: v.base.user } : null,
  };
}

/**
 * What the browser and the account (`row`, if there is one) come to together, for `user`.
 * Whatever changed here since the last copy is kept and everything else is taken from the account, so
 * changes made on several devices, or not copied because the page was closed, are never lost. The first
 * time on a device the lists add up, and answers missing in the account are taken from the browser.
 */
export function merge(state, row, user) {
  // Answers left in this browser by the owner of another account do not travel to this one.
  const { base, ...local } = state.base && state.base.user !== user ? EMPTY : state;
  if (!row) return shared(local);
  const theirs = clean(row);
  const pick = (name, first) => {
    if (!base) return first;
    return String(local[name]) === String(base[name]) ? theirs[name] : local[name];
  };
  const added = base ? local.tracked.filter((id) => !base.tracked.includes(id)) : local.tracked;
  const removed = base ? base.tracked.filter((id) => !local.tracked.includes(id)) : [];
  return {
    country: pick('country', theirs.country || local.country),
    stage: pick('stage', theirs.stage || local.stage),
    interests: pick('interests', theirs.interests.length ? theirs.interests : local.interests),
    tracked: [...new Set([...theirs.tracked.filter((id) => !removed.includes(id)), ...added])],
    remind: pick('remind', theirs.remind),
  };
}

export function read() {
  try {
    return clean(JSON.parse(localStorage.getItem(KEY)));
  } catch {
    return { ...EMPTY };
  }
}

/** Save some of the values and return the new state. Without storage (private mode) the page still works. */
export function write(changes) {
  const state = clean({ ...read(), ...changes });
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage is full or blocked: keep the answer for this page only */
  }
  return state;
}

export function forget() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing was stored */
  }
}

export const hasProfile = (state) => Boolean(state.country || state.stage || state.interests.length);

export function signedIn() {
  try {
    return Boolean(localStorage.getItem(SESSION_KEY));
  } catch {
    return false;
  }
}
