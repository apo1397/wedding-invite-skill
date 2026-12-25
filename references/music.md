# Music

The site plays `public/wedding/music.mp3` on a loop. It starts when the guest opens the envelope (browsers block sound until the visitor taps something), and a small button lets them pause it. If the file is missing, the button simply doesn't appear.

## 1. Pick the song

Ask what they want: a specific song, or a mood (shehnai, soft instrumental, a Bollywood favourite, a song that means something to them). Instrumentals work best behind reading; a 30–90 second section that loops cleanly is enough.

## 2. Get a file they're allowed to use

Don't download from YouTube, Spotify, JioSaavn, Instagram or other streaming apps for them. Ripping audio breaks those services' terms, and putting a commercial song on a public site needs a licence. Explain this kindly and offer these routes:

- **Royalty-free libraries** (free, safe to put online — check each track's licence line):
  - Pixabay Music — pixabay.com/music (search "wedding", "shehnai", "indian instrumental")
  - YouTube Audio Library — studio.youtube.com → Audio library (needs a YouTube account; check "attribution required")
  - Free Music Archive — freemusicarchive.org (filter by Creative Commons licence)
- **A track they bought** (iTunes, Amazon Music, Bandcamp) — they own a copy. A private, invite-only site is a grey area for commercial songs; say so and let them decide.
- **Commissioned or original** — a friend's recording, a musician on Fiverr, or a family recording of a shehnai/sitar piece. Fully theirs.

Ask them to put the file in the project (any of mp3, m4a, wav).

## 3. Trim it to a small loop

Use ffmpeg (`brew install ffmpeg` on Mac, `winget install Gyan.FFmpeg` on Windows, then close and reopen PowerShell so it's found). Ask which part they want (start and end time), then:

```bash
ffmpeg -i song.m4a -ss 0:45 -to 2:00 -af "afade=t=in:d=1,afade=t=out:st=74:d=1" -ac 2 -b:a 128k public/wedding/music.mp3
```

- `-ss` / `-to`: the section to keep (here 0:45 to 2:00, 75 seconds)
- the fade-out start `st=` = length − 1 second, so the loop doesn't click
- 128 kbps keeps a 75-second clip around 1.2 MB, which loads fast on mobile data

The command is the same in PowerShell, Terminal and bash. Play it on loop to check the seam. If it jumps, move the cut to the end of a musical phrase.

## 4. Check it on the site

Run the dev server, open the invite on a phone-sized window, tap the envelope: music should start, and the button bottom-right should pause and resume it.
