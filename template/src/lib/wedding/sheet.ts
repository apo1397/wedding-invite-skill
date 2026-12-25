import { createSign } from 'node:crypto';
import type { GuestRow } from './guests';
import { inviteData } from './inviteData';

// Timestamps written to the sheet, in the invite's time zone
export const sheetTime = () => new Date().toLocaleString('en-IN', { timeZone: inviteData.timeZone });

// Service-account JWT -> OAuth token -> Sheets API. ponytail: hand-rolled to avoid googleapis (~100 deps).
let cachedToken: { value: string; exp: number } | null = null;
const GOOGLE_TIMEOUT_MS = 4_500; // under the gate's 5s client timeout, so the server answers before the browser gives up

async function accessToken(): Promise<string> {
  if (cachedToken && cachedToken.exp > Date.now()) return cachedToken.value;
  const email = process.env.GOOGLE_SA_EMAIL!;
  const key = process.env.GOOGLE_SA_KEY!.replace(/\\n/g, '\n');
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: email,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`;
  const sig = createSign('RSA-SHA256').update(unsigned).sign(key, 'base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    signal: AbortSignal.timeout(GOOGLE_TIMEOUT_MS),
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${sig}`,
    }),
  });
  if (!res.ok) throw new Error(`google token ${res.status}`);
  const { access_token } = await res.json();
  cachedToken = { value: access_token, exp: Date.now() + 50 * 60_000 }; // tokens last an hour
  return access_token;
}

const api = (path: string) => `https://sheets.googleapis.com/v4/spreadsheets/${process.env.WEDDING_SHEET_ID}/values/${path}`;

// Columns are found by header text, so the sheet can be reordered or gain columns without breaking the gate.
// ponytail: the Events column is deliberately not read — every guest sees every function
const COLUMNS: Record<Exclude<keyof GuestRow, 'events'>, string> = {
  name: 'name',
  phone: 'phone',
  aliases: 'aliases',
  team: 'team',
  plusOne: 'plus one name',
};

export async function loadGuests(): Promise<GuestRow[]> {
  if (!process.env.WEDDING_SHEET_ID) {
    // ponytail: dev / break-glass fallback
    return JSON.parse(process.env.WEDDING_GUESTS_JSON ?? '[]');
  }
  const res = await fetch(api('A1:Z'), {
    headers: { authorization: `Bearer ${await accessToken()}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(GOOGLE_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`sheets ${res.status}`);
  const [header = [], ...rows]: string[][] = (await res.json()).values ?? [];
  const idx = Object.fromEntries(
    Object.entries(COLUMNS).map(([key, title]) => [key, header.findIndex((h) => h?.trim().toLowerCase() === title)]),
  ) as Record<keyof typeof COLUMNS, number>;
  if (idx.name < 0) throw new Error('guest sheet has no "Name" column');
  const cell = (r: string[], key: keyof typeof COLUMNS) => (idx[key] >= 0 ? r[idx[key]] : undefined);
  return rows
    .filter((r) => cell(r, 'name')?.trim())
    .map((r) => ({
      name: cell(r, 'name')!,
      phone: cell(r, 'phone'),
      aliases: cell(r, 'aliases'),
      team: cell(r, 'team'),
      plusOne: cell(r, 'plusOne'),
    }));
}

// Appends one row to a named tab (must exist).
//   RSVP: When | Name | Attending | Guests | Plus-ones | Events | Message
//   Activity: When | Event | Guest | Detail
export async function appendRow(tab: 'RSVP' | 'Activity', row: string[]) {
  if (!process.env.WEDDING_SHEET_ID) return console.log(`[${tab}:dry-run]`, row);
  const res = await fetch(api(`${tab}!A:G:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`), {
    method: 'POST',
    signal: AbortSignal.timeout(GOOGLE_TIMEOUT_MS),
    headers: { authorization: `Bearer ${await accessToken()}`, 'content-type': 'application/json' },
    body: JSON.stringify({ values: [row] }),
  });
  if (!res.ok) throw new Error(`sheets append ${tab} ${res.status}`);
}
