import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { COOKIE, verify } from '@/lib/wedding/session';
import { logEvent } from '@/lib/wedding/events';

export async function POST(req: Request) {
  const guest = verify((await cookies()).get(COOKIE)?.value);
  if (!guest) return NextResponse.json({ ok: false }, { status: 401 });
  const { event, label } = await req.json().catch(() => ({}));
  if (typeof label !== 'string' || label.length > 40) return NextResponse.json({ ok: false }, { status: 400 });
  const kinds = { calendar: ['Calendar', `📅 ${guest.name} added ${label} to calendar`], directions: ['Directions', `📍 ${guest.name} tapped directions for ${label}`] } as const;
  const k = kinds[event as keyof typeof kinds];
  if (!k) return NextResponse.json({ ok: false }, { status: 400 });
  await logEvent(k[0], guest.name, label, k[1]);
  return NextResponse.json({ ok: true });
}
