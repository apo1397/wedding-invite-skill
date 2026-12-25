# Inspiration: from reels and images to a design brief

## Reels: what works

Instagram reels are videos behind a login. Fetching a reel link gives you nothing useful, and you can't watch video directly. What you *can* do is look at still frames. **Ask the user which route they want** (Phase 0, question 10); offer Route 0 only if you have browser tools:

- **Route 0 — you watch it in their browser** (best): you have browser tools that drive a browser the user is signed in to Instagram in (e.g. Claude in Chrome, a browser extension, or a desktop agent's browser).
- **Route A — another assistant finds and describes reels** for them.
- **Route B — they send screenshots** of frames or images they already have.

All three end with still images you can analyse.

## Route 0: watch the reels in the user's browser

Needs: browser tools, and the user signed in to Instagram **in that browser** (reels behind a login show a sign-in wall otherwise).

1. Ask for the reel links (or the account names they came from). Say you'll open only those links, just to look: no likes, follows, comments, DMs or scrolling their feed.
2. Open the first link. If you see a login page or "Log in to see more", stop and ask them to sign in to Instagram in that browser themselves, then say "done". **Never type their Instagram password or one-time codes**, and don't use a different account.
3. Dismiss pop-ups (cookie banner: choose the most privacy-preserving option; "Turn on notifications": "Not now").
4. Capture frames. Reels are short, so 6–10 frames spread across the video cover the design. Pause the video and seek it with a small script in the page, then screenshot after each seek:
   ```js
   const v = document.querySelector('video'); v.muted = true; v.pause();
   v.duration   // length in seconds; pick ~8 evenly spaced times
   v.currentTime = 2.5   // seek, wait ~1 s, screenshot; repeat for each time
   ```
   `v.getBoundingClientRect()` gives the video's position: zoom/crop the screenshot to that box for a clean frame. A play icon over a paused frame is normal.
   If the page blocks scripts, play it and take a screenshot every 2–3 seconds instead. Zoom in on frames with small text (names, dates, RSVP buttons).
5. Read the page text too: the caption, the creator's handle (often a studio that makes these invites), and the **audio name** shown on the reel ("Original audio" means no named song). Note the song for the music step.
6. Close the tab when done. Don't download the video file.

Then analyse the frames as below. Credit the creator's handle in the brief so the user knows where each idea came from; take the style, not their artwork or text.

## Route A: let another assistant find and describe reels

Use when you have no browser tools, the user isn't signed in to Instagram there, or they'd rather not. Assistants that live inside Instagram or can browse video are good at this step. Suggest one the user already has:

- **Meta AI** — built into Instagram and WhatsApp (search bar or chat). Best for finding reels.
- **Gemini** or **ChatGPT** (with search) — good at describing what a reel shows.

Give them this prompt to paste there:

> Find me 5–8 Instagram reels of Indian wedding **website / digital e-invite** designs (not paper cards) that feel [elegant and minimal / royal and gold / floral pastel / fun and colourful — pick yours]. For each one, give me the link and describe: the colour palette (with hex codes if you can), the fonts (script / serif / sans), the opening animation, the sections in order, any motifs (marigold, mandala, florals, paisley, illustrations of the couple), and the music style.

Then ask them to:
1. Open the 2–3 reels they like most.
2. Pause on the frames that matter (the opening, the names, an events card, the RSVP) and **take screenshots**. On a phone: pause, then screenshot. On a laptop: pause, `Cmd+Shift+4` (Mac) or `Win+Shift+S` (Windows).
3. Upload the screenshots here, plus the other assistant's descriptions as text.

## Route B: images they already have

Pinterest boards, a printed card photo, a friend's invite screenshot, a colour swatch they like. Any of it works; ask for 3–10 images.

## Analysing the images

For each image, note what it shows. Then merge everything into one brief and show it to the user:

```
Design brief
- Mood: (2–3 words, e.g. "warm, royal, playful")
- Palette: background #…, primary text #…, accent #…, highlight #… (aim for 4–5 colours; check text contrast)
- Type: headings (serif? script?), names (script / display), body (clean sans) — suggest Google Fonts with an OFL licence
- Motifs: (marigold toran, mandala, florals, diyas, paisley, line illustrations, none)
- Opening: (envelope with wax seal — template default / curtain / door / scroll / straight in)
- Sections, in order: (from the template: hero + countdown, welcome, story, events, travel & stay, photo strip, RSVP; drop any they don't want)
- Animation: (subtle / medium / lots)
- Music: (song or style, from the music step)
```

Map each choice onto the template (see `customise.md`). Point out anything the references show that the template doesn't have, and say how much work it is. Get a clear yes before building.

## Tips

- Images of finished invite **websites** are more useful than paper-card photos; paper cards translate to palette and motifs only.
- Wide desktop screenshots are misleading — most guests open the link on a phone. Ask which phone screenshots they liked.
- If they like several clashing styles, offer two directions and let them choose.
