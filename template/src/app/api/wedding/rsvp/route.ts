import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { COOKIE, verify } from '@/lib/wedding/session';
import { appendRow } from '@/lib/wedding/sheet';
import { logEvent } from '@/lib/wedding/events';
import { inviteData } from '@/lib/wedding/inviteData';

export async function POST(req: Request) {
  const guest = verify((await cookies()).get(COOKIE)?.value);
  if (!guest) return NextResponse.json({ ok: false }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const attending = body.attending === true;
  const count = Math.min(10, Math.max(1, Number(body.guests) || 1));
  const plusOnes = typeof body.plusOnes === 'string' ? body.plusOnes.trim().slice(0, 200) : '';
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 500) : '';

  const when = new Date().toLocaleString('en-IN', { timeZone: inviteData.timeZone });
  await appendRow('RSVP', [when, guest.name, attending ? 'Yes' : 'No', attending ? String(count) : '0', plusOnes, '', message]); // Events column kept blank
  await logEvent(
    attending ? 'RSVP yes' : 'RSVP no',
    guest.name,
    attending ? `${count} guest${count > 1 ? 's' : ''}${plusOnes ? ` (${plusOnes})` : ''}` : '',
    attending
      ? `💌 ${guest.name} accepts · ${count} guest${count > 1 ? 's' : ''}${plusOnes ? ` (${plusOnes})` : ''}${message ? `\n"${message}"` : ''}`
      : `💔 ${guest.name} can't make it${message ? `\n"${message}"` : ''}`,
  );
  return NextResponse.json({ ok: true });
}
