import { cookies } from 'next/headers';
import { COOKIE, verify } from '@/lib/wedding/session';
import { findRow } from '@/lib/wedding/guests';
import { loadGuests } from '@/lib/wedding/sheet';
import Gate from '@/components/wedding/Gate';
import Invite from '@/components/wedding/Invite';
import { logEvent } from '@/lib/wedding/events';

// /wedding?g=<name or phone> pre-fills and auto-submits the gate (links shared on WhatsApp).
// A ?g= for someone other than the guest already on this device re-gates, so forwarded links work.
export default async function WeddingPage({ searchParams }: { searchParams: Promise<{ g?: string }> }) {
  const guest = verify((await cookies()).get(COOKIE)?.value);
  const { g } = await searchParams;
  const query = typeof g === 'string' ? g.slice(0, 100) : '';
  const showInvite = guest && (!query || findRow(query, await loadGuests())?.name.trim() === guest.name);
  // Every page view: the name from ?g= (or the saved guest), and what they were shown.
  const who = query || guest?.name;
  if (who) logEvent('Landed', who, `${showInvite ? 'invite' : 'gate'} · ${query ? 'link' : 'saved device'}`, '');
  if (showInvite) return <Invite guest={guest} />;
  return <Gate initialQuery={query} />;
}
