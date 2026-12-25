// Everything a guest reads lives here. The sample couple (Arjun & Meera, Jaipur) is fictional:
// replace every value, then search the project for "Arjun", "Meera" and "Jaipur" to catch strays.
import type { EventId } from './guests';
export type { EventId };

export type WeddingEvent = {
  id: EventId;
  name: string;
  start: string; // ISO with the venue's UTC offset, e.g. +05:30 for India
  end: string;
  venue: string;
  mapUrl: string;
  attire?: string;
  note?: string;
};

export const inviteData = {
  // What is being celebrated. Change these for an engagement, roka, reception, anniversary… (see references/occasions.md)
  occasion: {
    name: 'wedding', // "A wedding in Jaipur", "the wedding invite"
    headline: 'are getting married 💍', // link-preview title: "Arjun & Meera are getting married 💍"
    inviteLine: 'invite you to celebrate their wedding', // under the names on the hero
    countdown: 'Until our happily ever after begins', // above the countdown
  },
  mainEventId: 'wedding', // the event the countdown, hero date and "save the date" card point at
  couple: { first: 'Arjun', second: 'Meera' }, // first = the side sending the invite
  contact: 'Arjun', // who guests message when something goes wrong ("ping Arjun")
  city: 'Jaipur',
  timeZone: 'Asia/Kolkata',
  whatsapp: process.env.NEXT_PUBLIC_WEDDING_WHATSAPP ?? '',
  siteUrl: 'https://your-domain.com', // where the invite is hosted; makes the link-preview image URL absolute
  // "Our story" chapters. `photos` are file names (without extension) from photos-src/ — run `npm run photos` first.
  // Every photo NOT used in a chapter goes on the "Little moments" photo toran automatically.
  story: [
    {
      year: '2021',
      title: 'Chapter 1 — How We Met',
      photos: [],
      lines: ['Where and how you met, in one or two warm sentences.', 'A small detail only the two of you would remember.'],
      tint: 'from-[#C88D94] to-[#572D3D]',
    },
    {
      year: '2023',
      title: 'Chapter 2 — The Yes',
      photos: [],
      lines: ['The proposal, or the moment the families said yes.'],
      tint: 'from-[#B99A60] to-[#C88D94]',
    },
    {
      year: '2027 & Beyond',
      title: 'And Now, Forever ♥',
      photos: [],
      lines: ['A closing line about the life you are starting together.'],
      tint: 'from-[#5A6B50] to-[#572D3D]',
    },
  ],
  welcome:
    'With the blessings of our elders and the love of our families, we invite you to celebrate the beginning of our new journey together in Jaipur. Your presence and good wishes would mean the world to us.',
  events: [
    {
      id: 'tilak',
      name: 'Tilak',
      start: '2027-02-15T16:00:00+05:30',
      end: '2027-02-15T18:00:00+05:30',
      venue: 'Venue to be announced',
      mapUrl: 'https://maps.google.com/?q=Jaipur',
      attire: 'Traditional',
    },
    {
      id: 'sangeet',
      name: 'Sangeet',
      start: '2027-02-15T19:30:00+05:30',
      end: '2027-02-15T23:30:00+05:30',
      venue: 'Sample Banquet Hall',
      mapUrl: 'https://maps.google.com/?q=Jaipur',
      attire: 'Festive, shimmery ethnic wear',
      note: 'An evening of music, dance and endless joy. Bring your dancing shoes.',
    },
    {
      id: 'haldi',
      name: 'Haldi',
      start: '2027-02-16T10:00:00+05:30',
      end: '2027-02-16T12:00:00+05:30',
      venue: 'Venue to be announced',
      mapUrl: 'https://maps.google.com/?q=Jaipur',
      attire: 'Yellow, and something you don’t mind turmeric on',
      note: 'An intimate family ceremony.',
    },
    {
      id: 'wedding',
      name: 'Wedding',
      start: '2027-02-16T19:00:00+05:30',
      end: '2027-02-17T01:00:00+05:30',
      venue: 'Sample Garden',
      mapUrl: 'https://maps.google.com/?q=Jaipur',
      attire: 'Traditional / Festive',
      note: 'The moment we’ve been waiting for. Join us as we begin our forever.',
    },
  ] satisfies WeddingEvent[],
  travel: {
    stay: { name: 'Sample Hotel', mapUrl: 'https://maps.google.com/?q=Jaipur' },
    accommodation: 'Rooms are allotted on RSVP, so please let us know soon.',
    transport: 'The nearest airport is about 30 minutes from the venue.',
    // Google Maps embed needs no API key: https://www.google.com/maps?q=<place>&output=embed
    mapEmbed: 'https://www.google.com/maps?q=Jaipur&z=12&output=embed',
    // "Make a trip of it" — day-trip ideas near the venue (delete the items you don't want)
    itinerary: [
      {
        name: 'A landmark near the venue',
        when: 'Half a day · ~1 h by road',
        note: 'One line on why guests would enjoy it.',
        mapUrl: 'https://maps.google.com/?q=Jaipur',
      },
    ],
  },
} as const;

// the headline event (countdown target); falls back to the last event if mainEventId doesn't match one
export const mainEvent = inviteData.events.find((e) => e.id === inviteData.mainEventId) ?? inviteData.events[inviteData.events.length - 1];

// Alt text for photos, keyed by file name in photos-src/ (unknown names fall back to a generic line)
export const photoAlts: Record<string, string> = {
  // 'beach-sunset': 'Laughing together on a beach at sunset',
};
