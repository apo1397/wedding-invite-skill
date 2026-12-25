# Details checklist

Ask in small batches (3–5 questions at a time), in this order. Everything ends up in `src/lib/wedding/inviteData.ts` unless noted.

## Batch 1: the basics
- The couple's first names, and which one goes first (usually the side sending the invite) → `couple.first`, `couple.second`
- Who guests should message with questions, and their WhatsApp number with country code → `contact`, env `NEXT_PUBLIC_WEDDING_WHATSAPP`
- City → `city`; time zone → `timeZone` (e.g. `Asia/Kolkata`, `Europe/London`)
- Where it will live: an existing domain, a new one, or a free host address → `siteUrl`

## Batch 2: events
For each function (the template has Tilak, Sangeet, Haldi, Wedding; rename, add or drop to match theirs):
- Name, date, start and end time
- Venue name and its Google Maps link (open the place in Google Maps → Share → Copy link)
- Dress code or colour theme (optional), a one-line note (optional)

Event ids live in `src/lib/wedding/guests.ts` (`EventId`, `ALL_EVENTS`). If they add a function, add its id there too.

## Batch 3: welcome, stay and travel
- A welcome paragraph (draft one from what they've said; they edit) → `welcome`
- Hotel for guests and its Maps link, room arrangements → `travel.stay`, `travel.accommodation`
- Getting there (airport, station, distances) → `travel.transport`
- Day trips nearby, if they want a "make a trip of it" section → `travel.itinerary` (or delete that section)

## Batch 4: the story
- 3–5 chapters: a year or date, a title, 1–3 short lines each. Ask for the real anecdotes (how they met, the proposal, the families meeting); draft from what they say and let them edit → `story`
- Photos for each chapter, and any extras for the photo strip. Originals go in `photos-src/`, then `npm run photos`. Name files simply (`first-trip.jpg`) and use the name without extension in `story[].photos`. Add alt text in `photoAlts`.

## Batch 5: guests and RSVP
- Do they already have a guest list (spreadsheet, notes)? It moves into the Google Sheet (see `google-sheet.md`).
- Team names for the two sides (e.g. "Team Bride" / "Team Groom") → sheet `Team` column
- What the RSVP should ask: attending yes/no and number of guests are built in; plus-one names and a message are optional fields.

## Batch 6: save-the-date (optional)
- Who it's from (often the parents) and the short list of dates and cities → `src/app/wedding/save-the-date/page.tsx` (edit the text there directly)
