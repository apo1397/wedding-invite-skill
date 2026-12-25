import { NextResponse } from 'next/server';
import { COOKIE } from '@/lib/wedding/session';

// Forget the current guest and go back to the gate (shared family phone, wrong person, testing).
export async function GET(req: Request) {
  const res = NextResponse.redirect(new URL('/wedding', req.url));
  res.cookies.delete(COOKIE);
  return res;
}
