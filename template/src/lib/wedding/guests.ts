// Event ids live here (not inviteData) so this file stays import-free for node --test.
export type EventId = 'tilak' | 'sangeet' | 'haldi' | 'wedding';
export const ALL_EVENTS: EventId[] = ['tilak', 'sangeet', 'haldi', 'wedding'];

// One guest-list row, keyed by sheet header (Team | Name | Plus One Name | … | Phone | Aliases | Events)
export type GuestRow = { name: string; phone?: string; aliases?: string; events?: string; team?: string; plusOne?: string };

export type Guest = { name: string; events: EventId[]; team?: string; plusOne?: string };

const normName = (s: string) => s.toLowerCase().trim().replace(/\s+/g, ' ');
const digits = (s: string) => s.replace(/\D/g, '');
export const last10 = (s: string) => digits(s).slice(-10);
export const last4 = (s: string) => last10(s).slice(-4);
// "98765 4••••" — everything but the last 4 digits, for the name→phone challenge.
// Built from the visible prefix only, so a short number can never expose the digits being asked for.
export const maskPhone = (s: string) => {
  const vis = last10(s).slice(0, -4);
  return `${vis.slice(0, 5)} ${vis.slice(5)}••••`.replace(/\s+•/, ' •');
};

export const looksLikePhone = (q: string) => digits(q).length >= 7;

export function toGuest(row: GuestRow): Guest {
  const listed = (row.events ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter((e): e is EventId => (ALL_EVENTS as string[]).includes(e));
  const guest: Guest = { name: row.name.trim(), events: listed.length ? listed : ALL_EVENTS };
  if (row.team?.trim()) guest.team = row.team.trim();
  if (row.plusOne?.trim()) guest.plusOne = row.plusOne.trim();
  return guest;
}

// Every row the query could mean — duplicate names are resolved later by phone
export function findRows(query: string, rows: GuestRow[]): GuestRow[] {
  const q = query.trim();
  if (!q) return [];
  return looksLikePhone(q)
    ? rows.filter((r) => r.phone && last10(r.phone) === last10(q))
    : rows.filter((r) => [r.name, ...(r.aliases ?? '').split(',')].some((n) => n && normName(n) === normName(q)));
}

export const findRow = (query: string, rows: GuestRow[]): GuestRow | null => findRows(query, rows)[0] ?? null;

// Among candidate rows, the one whose phone ends in these four digits
export const pickByLast4 = (candidates: GuestRow[], digits: string) =>
  candidates.find((r) => r.phone && last4(r.phone) === digits) ?? null;

export function matchGuest(query: string, rows: GuestRow[]): Guest | null {
  const row = findRow(query, rows);
  return row ? toGuest(row) : null;
}

// Rows that still carry this exact name (the name travels inside a signed challenge token, not user input)
export const rowsNamed = (name: string, rows: GuestRow[]) => rows.filter((r) => r.name.trim() === name);

// "Riya & Rohan" when a plus-one is on file, else just the name
export const displayNames = (g: Pick<Guest, 'name' | 'plusOne'>) => (g.plusOne ? `${g.name} & ${g.plusOne}` : g.name);
