import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Guest } from './guests';

export const COOKIE = 'wedding_guest';
export const COOKIE_MAX_AGE = 60 * 60 * 24 * 90;

const secret = () => {
  const s = process.env.WEDDING_COOKIE_SECRET;
  if (!s) throw new Error('WEDDING_COOKIE_SECRET is not set');
  return s;
};
const mac = (body: string, key = secret()) => createHmac('sha256', key).update(body).digest('base64url');

export function sign(payload: object, key?: string): string {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  return `${body}.${mac(body, key)}`;
}

export function verify<T = Guest>(value: string | undefined, key?: string): T | null {
  if (!value) return null;
  const i = value.lastIndexOf('.');
  if (i < 0) return null;
  const body = value.slice(0, i);
  const a = Buffer.from(value.slice(i + 1));
  const b = Buffer.from(mac(body, key));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(body, 'base64url').toString()) as T;
  } catch {
    return null;
  }
}
