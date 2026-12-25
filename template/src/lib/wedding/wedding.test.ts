import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchGuest, looksLikePhone } from './guests.ts';
import { sign, verify } from './session.ts';

const rows = [
  { name: 'Riya Sharma', phone: '+91 98765 43210', aliases: 'Riya, Ri', events: 'tilak, sangeet, wedding', team: 'Team Bride', plusOne: 'Rohan' },
  { name: 'Uncle Ji', phone: '', aliases: '', events: '' },
];

test('phone matches on last 10 digits regardless of formatting', () => {
  assert.equal(matchGuest('9876543210', rows)?.name, 'Riya Sharma');
  assert.equal(matchGuest('098765-43210', rows)?.name, 'Riya Sharma');
  assert.equal(matchGuest('9876543211', rows), null);
});

test('name matches case/space-insensitively, including aliases', () => {
  assert.equal(matchGuest('  riya   SHARMA ', rows)?.name, 'Riya Sharma');
  assert.equal(matchGuest('ri', rows)?.name, 'Riya Sharma');
  assert.equal(matchGuest('Riy', rows), null);
});

test('events: listed subset vs blank = all', () => {
  assert.deepEqual(matchGuest('Riya', rows)?.events, ['tilak', 'sangeet', 'wedding']);
  assert.deepEqual(matchGuest('uncle ji', rows)?.events, ['tilak', 'sangeet', 'haldi', 'wedding']);
});

test('query classification', () => {
  assert.equal(looksLikePhone('98765 43210'), true);
  assert.equal(looksLikePhone('Riya 2'), false);
});

test('cookie round-trips and rejects tampering', () => {
  const g = { name: 'Riya Sharma', events: ['wedding' as const] };
  const c = sign(g, 'k');
  assert.deepEqual(verify(c, 'k'), g);
  assert.equal(verify(c, 'other'), null);
  assert.equal(verify(c.slice(0, -1), 'k'), null);
  assert.equal(verify('garbage', 'k'), null);
});

test('phone helpers for the name→phone challenge', async () => {
  const { maskPhone, last4, rowsNamed } = await import('./guests.ts');
  assert.equal(maskPhone('+91 98765 43210'), '98765 4••••');
  assert.equal(maskPhone('43210'), '4 ••••'); // short number: never reveals the last four
  assert.equal(last4('98765-43210'), '3210');
  assert.equal(rowsNamed('Riya Sharma', rows)[0]?.phone, '+91 98765 43210');
  assert.equal(rowsNamed('riya sharma', rows).length, 0); // exact: the name comes from a signed token, not user input
});

test('generic sign/verify carries arbitrary payloads and expiry data', () => {
  const t = sign({ name: 'Riya Sharma', attempts: 1, exp: 123 }, 'k');
  assert.deepEqual(verify<{ name: string; attempts: number; exp: number }>(t, 'k'), { name: 'Riya Sharma', attempts: 1, exp: 123 });
});

test('team and plus-one ride along; display name joins them', async () => {
  const { displayNames } = await import('./guests.ts');
  const g = matchGuest('Riya', rows)!;
  assert.equal(g.team, 'Team Bride');
  assert.equal(g.plusOne, 'Rohan');
  assert.equal(displayNames(g), 'Riya Sharma & Rohan');
  const solo = matchGuest('uncle ji', rows)!;
  assert.equal(solo.team, undefined);
  assert.equal(displayNames(solo), 'Uncle Ji');
});

test('duplicate names: the phone decides which row', async () => {
  const { findRows, pickByLast4 } = await import('./guests.ts');
  const dupes = [
    { name: 'Amit Kumar', phone: '9000011111', team: 'Team Bride' },
    { name: 'Amit Kumar', phone: '9000022222', team: 'Team Groom' },
  ];
  assert.equal(findRows('amit kumar', dupes).length, 2);
  assert.equal(pickByLast4(dupes, '2222')?.team, 'Team Groom');
  assert.equal(pickByLast4(dupes, '1111')?.team, 'Team Bride');
  assert.equal(pickByLast4(dupes, '9999'), null);
});

test('photos: every chapter photo exists and none is used twice (the toran is everything else)', async () => {
  const { inviteData } = await import('./inviteData.ts');
  const { PHOTOS } = await import('./photos.generated.ts');
  const ids = inviteData.story.flatMap((m) => ('photos' in m ? m.photos : []));
  assert.equal(new Set(ids).size, ids.length, 'a photo is listed in two chapters');
  const known = new Set(PHOTOS.map((p) => p.id));
  for (const id of ids) assert.ok(known.has(id), `chapter photo "${id}" is not in photos-src/`);
  assert.equal(new Set(PHOTOS.map((p) => p.id)).size, PHOTOS.length, 'duplicate file names in photos-src/');
});
