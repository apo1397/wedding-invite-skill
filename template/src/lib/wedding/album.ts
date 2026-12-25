import { PHOTOS } from './photos.generated';
import { inviteData, photoAlts } from './inviteData';

export type AlbumPhoto = { id: string; w: number; h: number; alt: string };

const dims = new Map<string, { w: number; h: number }>(PHOTOS.map((p) => [p.id, { w: p.w, h: p.h }]));

// File names (from photos-src/) → sized photos with alt text. Unknown names are skipped.
export const resolvePhotos = (ids: readonly string[] = []): AlbumPhoto[] =>
  ids.flatMap((id) => {
    const d = dims.get(id);
    return d ? [{ id, ...d, alt: photoAlts[id] ?? 'A moment from our story' }] : [];
  });

// Small seeded PRNG so the "random" order is identical on the server and in every browser
function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The toran is every photo that is NOT in a chapter card, in a fixed random order — so no photo can repeat.
const inCards = new Set<string>(inviteData.story.flatMap((m) => ('photos' in m ? m.photos : [])));
const rest = PHOTOS.filter((p) => !inCards.has(p.id)).map((p) => p.id);
const rand = mulberry32(2027);
for (let i = rest.length - 1; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  [rest[i], rest[j]] = [rest[j], rest[i]];
}
export const toranPhotos: AlbumPhoto[] = resolvePhotos(rest);
