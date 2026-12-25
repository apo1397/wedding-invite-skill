import { NextResponse } from 'next/server';
import { loadGuests } from '@/lib/wedding/sheet';
import { findRows, last4, looksLikePhone, maskPhone, pickByLast4, rowsNamed, toGuest, type GuestRow } from '@/lib/wedding/guests';
import { COOKIE, COOKIE_MAX_AGE, sign, verify } from '@/lib/wedding/session';
import { logEvent } from '@/lib/wedding/events';

type Challenge = { name: string; attempts: number; exp: number };
const MAX_ATTEMPTS = 3;
const CHALLENGE_TTL = 10 * 60_000;

function admit(row: GuestRow) {
  const guest = toGuest(row);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, sign(guest), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: COOKIE_MAX_AGE,
    path: '/',
  });
  return res;
}

const challengeFor = (name: string, attempts: number) => ({
  ok: false,
  challenge: { token: sign({ name, attempts, exp: Date.now() + CHALLENGE_TTL } satisfies Challenge) },
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));

  // Step 2: answer to a name→phone challenge
  if (typeof body.token === 'string') {
    const c = verify<Challenge>(body.token);
    if (!c) return NextResponse.json({ ok: false }, { status: 400 });
    if (c.exp < Date.now()) return NextResponse.json({ ok: false, expired: true });
    const candidates = rowsNamed(c.name, await loadGuests()).filter((r) => r.phone);
    if (!candidates.length) return NextResponse.json({ ok: false });
    const digits = typeof body.last4 === 'string' && /^\d{4}$/.test(body.last4) ? body.last4 : '';
    const row = digits ? pickByLast4(candidates, digits) : null; // with duplicate names, the phone decides which row
    if (row) {
      await logEvent('Opened', row.name, 'via name + phone check', `✅ ${row.name} opened their invite`);
      return admit(row);
    }
    // ponytail: attempts ride in the signed token; a determined client could replay an old one,
    // every miss is logged to the sheet, and each guess costs a full sheet fetch (~400ms).
    const attempts = c.attempts + 1;
    if (attempts >= MAX_ATTEMPTS) {
      await logEvent('Blocked', c.name, 'wrong phone digits ×' + attempts, `🚫 Gate: ${c.name} failed the phone check`);
      return NextResponse.json({ ok: false, blocked: true });
    }
    return NextResponse.json({ ...challengeFor(c.name, attempts), wrong: true });
  }

  // Step 1: name or phone
  const { query } = body;
  if (typeof query !== 'string' || !query.trim() || query.length > 100) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const matches = findRows(query, await loadGuests());
  if (!matches.length) {
    await logEvent('Blocked', query.trim(), '', `🚫 Gate: "${query.trim()}" not found`);
    return NextResponse.json({ ok: false });
  }
  const withPhone = matches.filter((r) => r.phone);
  // Arriving through the shared ?g= link counts as proof — the link itself was sent to them.
  // Only an ambiguous name (several rows) still needs the phone to pick the right row.
  const viaLink = body.via === 'link' && matches.length === 1;
  if (looksLikePhone(query) || !withPhone.length || viaLink) {
    const row = matches[0];
    const how = looksLikePhone(query) ? 'via phone' : viaLink ? 'via link' : 'via name (no phone on file)';
    await logEvent('Opened', row.name, how, `✅ ${row.name} opened their invite`);
    return admit(row);
  }
  // Typed name and we have a number: make them prove it's theirs.
  // One row → show the masked prefix. Several rows with the same name → no prefix (it would reveal which one).
  const name = withPhone[0].name.trim();
  return NextResponse.json({ ...challengeFor(name, 0), hint: withPhone.length === 1 ? maskPhone(withPhone[0].phone!) : '' });
}
