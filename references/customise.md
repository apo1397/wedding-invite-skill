# Customising the template

## Where things live

| What | File |
|---|---|
| All guest-facing text, events, story, travel | `src/lib/wedding/inviteData.ts` |
| Event ids (add one here when you add a function) | `src/lib/wedding/guests.ts` |
| Page order and sections | `src/components/wedding/Invite.tsx` |
| Envelope + wax seal (the opening) | `Envelope.tsx` |
| Hero: names, toran of marigolds, countdown target | `Hero.tsx`, `Countdown.tsx` |
| "Save the date" scratch card | `ScratchCard.tsx` |
| Story chapters with photos | `Story.tsx`, `Lightbox.tsx` |
| Hanging photo strip | `PhotoToran.tsx` |
| Function cards (map, calendar) | `Program.tsx` |
| RSVP form | `Rsvp.tsx`; server: `src/app/api/wedding/rsvp/route.ts` |
| Gate (name / phone check) | `Gate.tsx`; server: `src/app/api/wedding/verify/route.ts` |
| Background, falling petals, diya dividers | `Backdrop.tsx`, `Diya.tsx`, `src/app/wedding/wedding.css` |
| Cartoon figures that pop in | `Peeps.tsx`, `Peep.tsx`, `src/lib/wedding/peeps.ts`, `public/wedding/peeps/` |
| Music button | `MusicToggle.tsx`; file `public/wedding/music.mp3` |
| Fonts, link preview title/description | `src/app/wedding/layout.tsx`, fonts in `src/app/wedding/fonts/` |
| Save-the-date page | `src/app/wedding/save-the-date/page.tsx` |

## Palette

Colours are Tailwind arbitrary values (`text-[#572D3D]`). To re-theme, replace each hex across `src/` with the brief's colour:

| Role | Default | Used for |
|---|---|---|
| Primary (plum) | `#572D3D` | headings, buttons, envelope text |
| Gold | `#B99A60` | rules, borders, accents |
| Page background | `#F8F2EF` / `#FBF7F4` | page and cards |
| Ink | `#29242A` | body text |
| Rose | `#C88D94`, `#F3C6C9` | soft accents, hero text |
| Deep gold | `#7A6236` | captions, script lines |
| Hero green | `#4F5E46`, `#5A6B50` | hero arch |
| Marigold | `#F7B733`, `#FFD26A`, `#E6D3A0` | toran flowers, diyas |

Use your own file-editing tools, or this one-liner, which works the same in PowerShell, Terminal and bash (old colour first, new second):

```bash
node -e "const fs=require('fs'),p=require('path');const[a,b]=process.argv.slice(1);(function w(d){for(const f of fs.readdirSync(d)){const q=p.join(d,f);if(fs.statSync(q).isDirectory())w(q);else if(/\.(tsx?|css)$/.test(f)){const s=fs.readFileSync(q,'utf8'),t=s.replace(new RegExp(a,'gi'),b);if(s!==t)fs.writeFileSync(q,t)}}})('src')" "#572D3D" "#1F3A5F"
```

Then check contrast (text on background ≥ 4.5:1) and look at it at 375px wide.

## Fonts

Four roles, loaded in `src/app/wedding/layout.tsx` and mapped in `tailwind.config.ts`:
- `font-display` (Cormorant Garamond): headings and most text
- `font-script` (Pinyon Script): the couple's names, flourishes
- `font-names` (Henny Penny): the playful "Welcome …" greeting
- `font-body` (DM Sans): small UI text

To swap: download the `.woff2` from Google Fonts (or fontsource), put it in `src/app/wedding/fonts/`, change the path in `layout.tsx`. Keep fonts with the SIL Open Font License (OFL).

## Removing or reordering sections

Each section in `Invite.tsx` is a `<section>` block wrapped in `<Reveal>`. Delete the block to remove it, move it to reorder. Common removals:
- **Story** (`id="story"`) and the photo strip (`id="moments"`), if there are no photos
- **Getting there** and **Make a trip of it**, for local guests
- **Countdown** (`id="countdown"`)
- **Peeps**: delete `<Peeps />` in `Invite.tsx`, the `PeekHead` lines in `Gate.tsx`, and the heads block in `Rsvp.tsx`

Run `npm run build` after; it catches leftover imports.

## Photos

1. Put originals (jpg, png, heic converted to jpg) in `photos-src/`, simple names: `first-trip.jpg`.
2. `npm run photos` → resized WebP files in `public/wedding/photos/` and a list in `src/lib/wedding/photos.generated.ts`.
3. Reference by name without extension in `story[].photos`, add alt text in `photoAlts`.
Photos not used in a story chapter show up in the photo strip.

## The cartoon figures

`public/wedding/peeps/` holds plain placeholder figures (a groom and bride with no real likeness). Options:
1. **Keep** them: they work as-is.
2. **Replace** with illustrations of the couple: an illustrator, or the Open Peeps library (openpeeps.com, CC0) to build figures that resemble them. Each body is one SVG; set its size and `neck` line (where the head joins) in `src/lib/wedding/peeps.ts`. Head-only SVGs (`*-head-1.svg`, `*-head-2.svg`) peek on the gate and RSVP.
3. **Remove** them (see above).

## Link preview image

`public/wedding/og.jpg`, 1200×630, under 300 KB: the names, date and a motif in the palette. The save-the-date page uses `public/wedding/og-save-the-date.jpg`. Make it in Canva/Figma, or render a simple HTML page and screenshot it.
