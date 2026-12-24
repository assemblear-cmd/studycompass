// The account: sign-in and one row of data per person, stored in Supabase. Loaded only on the account
// page and, for people who are signed in, when something has to be copied to their account.
// Sign-in uses the official library (src/vendor/auth.js); the data goes through the project's REST API,
// where row-level security lets each person reach their own row and nothing else (supabase/migrations/).

import { AuthClient } from './vendor/auth.js';
import { SESSION_KEY, SHARED, merge, read, write } from './store.js';

// Filled in by scripts/build.mjs from `accounts` in src/site.mjs. Both values are public by design.
const URL_BASE = '__ACCOUNTS_URL__';
const PUBLIC_KEY = '__ACCOUNTS_KEY__';

const auth = new AuthClient({
  url: `${URL_BASE}/auth/v1`,
  headers: { apikey: PUBLIC_KEY },
  storageKey: SESSION_KEY,
  flowType: 'pkce',
  detectSessionInUrl: true,
  autoRefreshToken: true,
  persistSession: true,
});

const unwrap = ({ data, error }) => {
  if (error) throw error;
  return data;
};

/** The signed-in person ({ id, email }) or null. Also finishes a return from Google (?code=…). */
export async function currentUser() {
  const { session } = unwrap(await auth.getSession());
  return session ? { id: session.user.id, email: session.user.email ?? '' } : null;
}

export async function signInWithGoogle(returnTo) {
  unwrap(await auth.signInWithOAuth({ provider: 'google', options: { redirectTo: returnTo, scopes: 'openid email' } }));
}

/** Sends a one-time code. The language goes with the request so that the message can use it. */
export async function sendCode(email, lang) {
  unwrap(await auth.signInWithOtp({ email, options: { shouldCreateUser: true, data: { lang } } }));
}

export async function verifyCode(email, token) {
  unwrap(await auth.verifyOtp({ email, token, type: 'email' }));
}

export async function signOut() {
  await auth.signOut({ scope: 'local' });
}

// --- Data -------------------------------------------------------------------

async function request(path, { method = 'GET', body, prefer, signedIn = true } = {}) {
  const headers = { apikey: PUBLIC_KEY };
  if (signedIn) {
    const { session } = unwrap(await auth.getSession());
    if (!session) throw new Error('signed out');
    headers.Authorization = `Bearer ${session.access_token}`;
  }
  if (body) headers['Content-Type'] = 'application/json';
  if (prefer) headers.Prefer = prefer;
  const response = await fetch(`${URL_BASE}/rest/v1/${path}`, { method, headers, body: body && JSON.stringify(body) });
  if (!response.ok) throw new Error(`account data: HTTP ${response.status}`);
  return response.status === 204 || method !== 'GET' ? null : response.json();
}

/** Bring the browser and the account together: see merge() in src/store.js. */
async function syncNow(lang) {
  const user = await currentUser();
  if (!user) return;
  const [row] = await request(`profiles?select=${SHARED.join(',')}&limit=1`);
  // Read only now: the visitor may have changed something while the answer was on its way.
  const state = write(merge(read(), row, user.id));
  const answers = Object.fromEntries(SHARED.map((name) => [name, state[name]]));
  if (!row || SHARED.some((name) => String(row[name]) !== String(answers[name]))) {
    await request('profiles?on_conflict=user_id', {
      method: 'POST', body: { user_id: user.id, lang, ...answers }, prefer: 'resolution=merge-duplicates,return=minimal',
    });
  }
  write({ base: { ...answers, user: user.id } });
}

// One at a time, so that quick clicks do not overwrite each other.
let queue = Promise.resolve();
export function sync(lang) {
  queue = queue.catch(() => {}).then(() => syncNow(lang));
  return queue;
}

/** Erases the account with everything in it. The database function only ever deletes the caller. */
export async function deleteAccount() {
  await request('rpc/delete_account', { method: 'POST', body: {} });
  await signOut();
}

/** From the link in a reminder: works without signing in, the token belongs to one account. */
export async function unsubscribe(token) {
  await request('rpc/unsubscribe', { method: 'POST', body: { token }, signedIn: false });
}
