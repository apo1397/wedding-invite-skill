import { after } from 'next/server';
import { looksLikePhone } from './guests';
import { notify } from './telegram';
import { appendRow, sheetTime } from './sheet';

// Guest events go to the sheet's "Activity" tab (When | Event | Guest | Detail) and, if MIXPANEL_TOKEN is set, Mixpanel (server-side, so the token never reaches the browser);
// Telegram is an optional extra ping (pass '' to skip it, e.g. for page views). Sent after the response so a slow API never holds a guest up.
export function logEvent(kind: string, guest: string, detail = '', telegram?: string) {
  // Links/typed queries can be a phone number — never ship one to analytics.
  const name = looksLikePhone(guest) ? '(phone number)' : guest;
  after(async () => {
    await Promise.all([
      track(kind, name, detail),
      appendRow('Activity', [sheetTime(), kind, name, detail]).catch((e) => console.error('activity log failed', e)),
      telegram === '' ? undefined : notify(telegram ?? `${kind}: ${guest}${detail ? ` · ${detail}` : ''}`),
    ]);
  });
}

async function track(event: string, name: string, detail: string) {
  const token = process.env.MIXPANEL_TOKEN;
  const properties = { guest: name, detail, env: process.env.NODE_ENV };
  if (!token) return console.log('[mixpanel:dry-run]', event, properties);
  try {
    const res = await fetch('https://api.mixpanel.com/track?verbose=1', {
      method: 'POST',
      signal: AbortSignal.timeout(4_000),
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify([
        { event, properties: { ...properties, token, distinct_id: name, time: Date.now(), $insert_id: crypto.randomUUID() } },
      ]),
    });
    // Mixpanel answers 200 even for rejected events; verbose mode puts the verdict in the body.
    const out = await res.json().catch(() => ({}));
    if (out.status !== 1) console.error('mixpanel track rejected', res.status, out.error);
  } catch (e) {
    console.error('mixpanel track failed', e);
  }
}
