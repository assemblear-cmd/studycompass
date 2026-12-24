// Monthly reminder e-mails for tracked programmes. Runs as a Supabase Edge Function:
//   POST with the x-remind-token header   the daily run, started by supabase/schedule.sql
//   POST ?unsubscribe=<token>             one-click unsubscribe from the mail client (RFC 8058)
//
// Secrets (Edge Functions → Secrets): REMIND_TOKEN, RESEND_API_KEY, MAIL_FROM ("StudyCompass <name@domain>").
// Optional: SITE_URL, REMIND_BATCH (people per run). Addresses and keys are never logged.

import { timingSafeEqual } from 'node:crypto';
import { due, message } from './digest.js';

const need = (name: string) => {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`missing secret ${name}`);
  return value;
};

const SITE = Deno.env.get('SITE_URL') ?? 'https://studycompass.cl';
const BATCH = Number(Deno.env.get('REMIND_BATCH')) || 80;

function serverKey() {
  const keys = Deno.env.get('SUPABASE_SECRET_KEYS');
  return (keys && JSON.parse(keys).default) || need('SUPABASE_SERVICE_ROLE_KEY');
}

async function rpc(name: string, body: unknown) {
  const key = serverKey();
  const headers: Record<string, string> = { apikey: key, 'Content-Type': 'application/json' };
  // The older service_role key is a JWT and also goes in Authorization; the newer sb_secret_ key does not.
  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`;
  const response = await fetch(`${need('SUPABASE_URL')}/rest/v1/rpc/${name}`, { method: 'POST', headers, body: JSON.stringify(body) });
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

function authorised(request: Request) {
  const given = new TextEncoder().encode(request.headers.get('x-remind-token') ?? '');
  const expected = new TextEncoder().encode(need('REMIND_TOKEN'));
  return given.length === expected.length && timingSafeEqual(given, expected);
}

async function run() {
  const now = new Date();
  const month = now.getUTCMonth() + 1;
  const forMonth = new Date(Date.UTC(now.getUTCFullYear(), month - 1, 1)).toISOString().slice(0, 10);

  const answer = await fetch(`${SITE}/programs.json`);
  if (!answer.ok) throw new Error(`programs.json: HTTP ${answer.status}`);
  const { programs, accounts } = await answer.json();

  const people = await rpc('reminder_batch', { for_month: forMonth, batch_size: BATCH });
  let sent = 0;
  for (const person of people) {
    const items = due(programs, person, month);
    if (items.length) {
      const mail = message(person, items, month, { accounts });
      const oneClick = `${need('SUPABASE_URL')}/functions/v1/remind?unsubscribe=${encodeURIComponent(person.unsubscribe_token)}`;
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${need('RESEND_API_KEY')}`,
          'Content-Type': 'application/json',
          // If a run dies between sending and marking, the retry does not send a second copy.
          'Idempotency-Key': `remind-${person.user_id}-${forMonth}`,
        },
        body: JSON.stringify({
          from: need('MAIL_FROM'),
          to: [person.email],
          subject: mail.subject,
          text: mail.text,
          html: mail.html,
          headers: { 'List-Unsubscribe': `<${oneClick}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
        }),
      });
      // Over the daily limit or the service is down: stop, tomorrow's run goes on from here.
      if (response.status === 429 || response.status >= 500) return { people: people.length, sent, stopped: response.status };
      if (response.ok) sent += 1;
      else console.error(`mail refused: HTTP ${response.status}`);
      // The free plan of the mail service takes two requests a second.
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
    await rpc('mark_reminded', { person: person.user_id, for_month: forMonth });
  }
  return { people: people.length, sent };
}

Deno.serve(async (request: Request) => {
  if (request.method !== 'POST') return new Response('POST only', { status: 405 });
  try {
    const token = new URL(request.url).searchParams.get('unsubscribe');
    if (token !== null) {
      if (/^[0-9a-f-]{36}$/i.test(token)) await rpc('unsubscribe', { token });
      return new Response('ok');
    }
    if (!authorised(request)) return new Response('unauthorised', { status: 401 });
    return Response.json(await run());
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'failed');
    return new Response('failed', { status: 500 });
  }
});
