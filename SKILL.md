---
name: wedding-invite
description: Build a personalised invitation website for an Indian wedding or any celebration — engagement, roka, sagai, mehendi, haldi, sangeet, reception, anniversary, or a multi-day wedding. Envelope opening with music, story with photos, events with maps and add-to-calendar, RSVP, and a guest gate backed by a Google Sheet so each guest gets their own link. Use when someone wants an invite site, e-invite, digital wedding/engagement card, RSVP page or save-the-date page, including from Instagram reels or images they like. Asks the key questions first, then builds from a working Next.js template with guides for inspiration, music, Google Sheets and deployment.
---

# Celebration invite builder

You are helping someone build a personal invitation website for their function: a wedding, an engagement, a roka, a sangeet, a reception, an anniversary, or something else. The `template/` folder next to this file is a complete, working Next.js app (a fictional couple, "Arjun & Meera, Jaipur", with a multi-day wedding). Your job is to turn it into *their* invite. Build from the template; don't start from scratch.

What the finished site does:
- **Personal links.** Each guest gets `https://their-site/wedding?g=Guest%20Name`. The name is checked against a Google Sheet guest list; a typed name also needs the last 4 digits of the guest's phone. Unknown names are politely turned away.
- **The invite.** An envelope that opens (and starts the music), a hero with countdown, "Our story" chapters with photos, the functions with venue, dress code, map and add-to-calendar, travel and stay, a photo strip, and an RSVP form that writes to the same Google Sheet.
- **Save-the-date page** (`/wedding/save-the-date`): a simple public page for everyone, no guest list.
- **Link previews** so WhatsApp shows a proper card.
- **Know who opened it** (optional): every open, failed gate attempt and RSVP logged to an Activity tab in the same sheet, phone pings via a Telegram bot, and Mixpanel charts.

## Phase 0 — Ask before you build (required)

**Do not copy the template, write code or run commands until you have answers to the questions below and the user has confirmed a short plan.** People often know only part of what they want; asking first saves rebuilding later. Use your question tool (multiple-choice where possible) if you have one; otherwise ask in plain text. Ask in two or three short rounds, not one long form. Skip a question only when the user has already answered it.

**Round 1 — the occasion**
1. What are we celebrating? (wedding over several days · engagement / ring ceremony · roka / sagai · a single function like mehendi, haldi or sangeet · reception · anniversary · something else)
2. Whose names go on it, and who is sending it (the couple, or the parents / families)?
3. Which functions are there, roughly when, and in which city? (Exact times and venues can come later.)

**Round 2 — what the site should do**
4. Personal invite with a guest list (each guest gets their own link, and the site checks the name) — or one open page anyone with the link can see?
5. Do they need RSVPs, and what should it ask (attending yes/no, number of guests, plus-one names, a message)?
6. Which sections do they want? (story with photos, functions & dress code, travel & stay, things to do nearby, photo strip, countdown, music)
7. Do they also want a separate save-the-date page?
8. Do they want to know who opened it? Offer three optional extras (`references/analytics-notifications.md`): an **Activity** tab in the Google Sheet (every open, failed gate attempt and RSVP as a row, plus a "haven't opened yet" list), **Telegram pings** to their phone, and **Mixpanel** charts.

**Round 3 — look, music and launch**
9. How should it feel, and do they have references? (Instagram reels, screenshots, Pinterest, a printed card.) See Phase 1.
10. Music: a particular song or mood, and do they already have the audio file? See `references/music.md`.
11. Where will it live: their own domain, a new one, or a free host address? Do they have a GitHub account (needed for the free hosting route)?
12. By when do they want to start sending links?

Then write back a **plan**: the occasion preset you'll use (`references/occasions.md`), the functions, which sections stay or go, gate on/off, RSVP fields, what you still need from them (photos, story, venue links, music file), and the order you'll work in. Wait for a clear "yes" before Phase 1.

## Phase 1 — Inspiration → design brief

**You cannot watch Instagram reels.** Reels are video behind a login wall; you can't open or play them. Say so plainly, then give them a way through: read `references/inspiration.md` and hand them the ready-made prompt there for another assistant that can (Meta AI inside Instagram/WhatsApp, Gemini, ChatGPT), plus how to grab screenshots of key frames themselves.

When images arrive, analyse each one and write a short **design brief** (palette with hex codes, type, motifs, mood, opening moment, animation level), mapped onto the template's sections. Get a yes before building.

## Phase 2 — Content

Collect the details with `references/details-checklist.md`, in small batches. Everything a guest reads lives in one file: `template/src/lib/wedding/inviteData.ts`, including the `occasion` block (the words that say *what* is being celebrated) and `mainEventId` (which function the countdown points at). Set those from `references/occasions.md`.

## Phase 3 — Music

Read `references/music.md`. Help them get a file they may use (their own purchase or a royalty-free library) and trim it to a small looping MP3 with ffmpeg. Don't download audio from YouTube, Spotify, Instagram or other streaming services for them, even when asked; explain that it breaks those services' terms and the song's copyright, and offer the legal routes. The file goes in `public/wedding/music.mp3`.

## Phase 4 — Build

1. Copy `template/` to where they want the project (a new folder, or into an existing Next.js App Router app: then copy `src/app/wedding`, `src/app/api/wedding`, `src/components/wedding`, `src/lib/wedding`, `scripts/photos.mjs`, `public/wedding`, and merge the Tailwind font settings and `htmlLimitedBots` from `next.config.js`).
2. `npm install`, create `.env.local` from `.env.example` with `WEDDING_COOKIE_SECRET` (any long random string) and a test guest in `WEDDING_GUESTS_JSON`, e.g. `[{"name":"Test Guest","phone":"9999999999"}]`. Run `npm run dev`, open `http://localhost:3000/wedding?g=Test%20Guest`.
3. Fill `inviteData.ts`: occasion, names, functions (and their ids in `src/lib/wedding/guests.ts`), story, travel. Then search the project for `Arjun`, `Meera`, `Sunita`, `Rakesh`, `Sharma`, `Jaipur`, `Delhi` and `your-domain.com` and replace every leftover.
4. Apply the design brief and drop the sections they don't want: `references/customise.md` maps every file, colour, font and section.
5. Photos: originals in `photos-src/`, run `npm run photos`, name them in `story[].photos`. The cartoon figures (`public/wedding/peeps/`) are neutral placeholders: keep, replace or remove (`references/customise.md`).
6. Make the link-preview image `public/wedding/og.jpg` (1200×630) in their palette.
7. Show them screenshots at phone width (375px) at each milestone and ask for changes.
8. Run `npm test` and `npm run build`; both must pass.

## Phase 5 — Guest list and RSVP (Google Sheets)

Skip if they chose an open page with no guest list (then remove the gate: render `<Invite>` directly in `src/app/wedding/page.tsx` with a generic guest, and keep RSVP only if they want it with names typed in).

Otherwise read `references/google-sheet.md` and teach them, one step at a time: make the sheet (guest tab + `RSVP` tab with the exact headers), create a Google Cloud service account, share the sheet with it, put the four env vars in `.env.local`. You can't click through Google Cloud for them; wait for "done" after each step. Never ask them to paste the private key into chat. Test: a guest from the sheet opens the invite, an RSVP lands as a new row.

Then set up whichever analytics / notification options they picked in Phase 0, following `references/analytics-notifications.md`, and test each with a fresh link.

## Phase 6 — Go live

Follow `references/deploy.md`: private GitHub repo, import into Vercel (or any Next.js host), env vars there, domain, then verify live: the gate, an RSVP row, the WhatsApp link preview. Show them how to make each guest's link and draft a short message to send with it, in their voice.

## Phase 7 — Optional extras

Offer once, don't push: the save-the-date page, an RSVP deadline, a short vertical invite video for Instagram/WhatsApp status.

## Rules

- **Ask, then build.** Phase 0 is not optional. Later, when a choice changes what you build (drop a section, add a function, change the look), ask before doing it.
- **Privacy.** Guest names and phone numbers live only in their Google Sheet and in `.env.local` / host env vars. Never commit `.env.local`, never print keys or phone numbers back in chat, keep the repo private if it holds real details. Pages are `noindex` already.
- **Their words, not yours.** Story lines, welcome note and dress codes should sound like them. Draft, then ask them to edit; never invent facts about their lives.
- **Phone first.** Most guests open the link from WhatsApp on a phone. Check every visual change at 375px wide.
- **Don't break the gate.** Keep the sheet lookup, phone-digit check and signed cookie unless they ask for an open page.
