# Occasions: wedding, engagement, roka, sangeet, reception, anniversary and more

The template is built around one or more **events** (functions) that a guest list is invited to. Everything occasion-specific lives in `src/lib/wedding/inviteData.ts`:

- `occasion.name` — the noun used in small copy: "A **wedding** in Jaipur", "the **wedding** invite"
- `occasion.headline` — the link-preview title after the names: "Arjun & Meera **are getting married 💍**"
- `occasion.inviteLine` — under the names on the hero: "**invite you to celebrate their wedding**"
- `occasion.countdown` — the caption above the countdown
- `events[]` — the functions, each with date, time, venue, map link, dress code; `mainEventId` is the one the countdown and hero date point at
- event ids are also listed in `src/lib/wedding/guests.ts` (`EventId` and `ALL_EVENTS`); keep the two in step

The URL path stays `/wedding` unless the user wants another (rename the folders `src/app/wedding`, `src/app/api/wedding` and every `'/wedding…'` string; it's a find-and-replace).

## Presets

Use these as starting points, then adjust to what the user tells you.

### Wedding (multi-day) — the template default
- Events: e.g. Tilak / Roka, Mehendi, Haldi, Sangeet, Wedding, Reception. `mainEventId: 'wedding'`.
- Keep everything: story, events, travel & stay, day trips, photo strip, RSVP.

### Engagement / ring ceremony / sagai / roka
- `occasion`: name `engagement` (or `roka`, `sagai`), headline `are getting engaged 💍`, inviteLine `invite you to celebrate their engagement`, countdown `Until the rings are exchanged`.
- Events: usually one or two (ceremony, then dinner). `mainEventId` = the ceremony.
- Often local guests: offer to drop "Getting there" and "Make a trip of it" (in `Invite.tsx`).
- Story: shorter, 2–3 chapters ending with the proposal.

### A single function (Mehendi, Haldi, Sangeet, cocktail night)
- `occasion`: name `sangeet` (etc.), headline `invite you to their Sangeet 💃`, inviteLine `invite you to an evening of music and dance`, countdown `Until the dance floor opens`.
- One event; dress code matters most here, so make it prominent.
- Story is optional; offer to drop it.

### Reception only
- `occasion`: name `reception`, headline `invite you to their wedding reception`, inviteLine `request the pleasure of your company at their reception`, countdown `Until we celebrate together`.
- One event, often hosted by parents: consider the save-the-date style "from the families" wording on the envelope.

### Anniversary (e.g. parents' 25th)
- `couple`: the parents' names. `occasion`: name `anniversary`, headline `are celebrating 25 years together`, inviteLine `invite you to celebrate their silver jubilee`, countdown `Until we raise a toast`.
- Story chapters span decades; photos matter most.
- Usually sent by the children: set `contact` to them, and change "A note for the couple" in `Rsvp.tsx` if needed.

### One person or a family (birthday, baby shower, naming ceremony, griha pravesh)
The template is couple-shaped. Set `couple.second` to `''` and adjust the places that join two names:
- `src/components/wedding/Hero.tsx` (the `first` / `second` names and the "&")
- `src/app/wedding/layout.tsx` (`pair`, the link-preview title)
- the envelope monogram in `Invite.tsx` and the footer monogram (`footerMonogram`)
- `src/app/wedding/save-the-date/page.tsx` if they use it
- "A note for the couple" in `Rsvp.tsx`; the cartoon figures (`Peeps`) — remove them or redraw
Tell the user this takes a little more work than the couple occasions.

## Things that change with the occasion

- **Cartoon figures** (`public/wedding/peeps/`, `src/lib/wedding/peeps.ts`): a bride and groom by default. For an engagement they still fit; for anything else, redraw or remove `<Peeps />` in `Invite.tsx` and the peeking heads in `Gate.tsx` and `Rsvp.tsx`.
- **"Team Bride / Team Groom"** comes from the sheet's `Team` column. Rename the teams there (e.g. "Family", "Friends", "Colleagues") or leave the column empty.
- **Motifs and palette**: marigold toran and diyas suit Indian functions; swap for florals, balloons or minimal lines to match the brief.
- **RSVP wording** (`Rsvp.tsx`) and the welcome note (`welcome` in `inviteData.ts`).
