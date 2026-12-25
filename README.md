# Celebration invite skill

A Claude Code skill that builds a personalised invitation website for a wedding, engagement, roka, sangeet, reception, anniversary or any other function, with your guest list and RSVPs in a Google Sheet.

**What guests get:** their own link (`/wedding?g=Their%20Name`), an envelope that opens with music, your story with photos, every function with venue, dress code, map and add-to-calendar, travel and stay details, and an RSVP form. Names not on the list are politely turned away.

**What you get:** RSVPs landing as rows in your Google Sheet, a guest list you can edit any time without touching code, an optional save-the-date page, WhatsApp link previews, and optional analytics: an Activity tab in your sheet showing who opened, who got stuck and who hasn't opened yet, Telegram pings to your phone, and Mixpanel charts.

## How it works

Ask Claude Code something like *"make a wedding invite website for us"* or *"I want an e-invite for our engagement, here are some reels I like"*. The skill:

1. **Asks first**: the occasion, names, functions, which sections you want, guest list or open link, RSVP questions, analytics and notifications, look and feel, music, where it will live.
2. **Turns your inspiration into a design brief.** Claude can't watch Instagram reels, so it gives you a prompt for Meta AI / Gemini / ChatGPT to find and describe reels, and shows you how to screenshot the frames you like. It reads the screenshots and proposes palette, fonts, motifs and layout.
3. **Helps you get music** you're allowed to use, and trims it to a small loop.
4. **Builds the site** from a working template, with your content.
5. **Walks you through connecting a Google Sheet** for the guest list and RSVPs, step by step.
6. **Helps you go live** and drafts the message to send with each link.

## Install (2 minutes)

You need [Claude Code](https://claude.com/claude-code) (terminal, desktop app or VS Code), [Node.js 20+](https://nodejs.org) and [git](https://git-scm.com/downloads). [ffmpeg](https://ffmpeg.org/download.html) is optional, for trimming music.

### Mac / Linux

Open Terminal and paste:

```bash
git clone https://github.com/apo1397/wedding-invite-skill.git ~/.claude/skills/wedding-invite
```

### Windows

Open PowerShell and paste:

```powershell
git clone https://github.com/apo1397/wedding-invite-skill.git "$env:USERPROFILE\.claude\skills\wedding-invite"
```

### Without git

1. Click the green **Code** button at the top of this page → **Download ZIP**, and unzip it.
2. Rename the folder to `wedding-invite`.
3. Move it into your skills folder: `~/.claude/skills/` on Mac/Linux, `C:\Users\<you>\.claude\skills\` on Windows (create the folders if they don't exist; `.claude` is hidden — on Mac press `Cmd+Shift+.` in Finder to see it).

### Check it worked

Start a new Claude Code session and type `/wedding-invite`. If it appears in the list, you're set. (Restart Claude Code if it was already open.)

### Update later

```bash
git -C ~/.claude/skills/wedding-invite pull
```

## Use it

1. Make an empty folder for your invite and open Claude Code in it (`mkdir our-invite && cd our-invite && claude`, or File → Open Folder in the desktop app).
2. Say what you want, for example:
   - *"Make a wedding invite website for us. Here are some reels I like."*
   - *"/wedding-invite — engagement e-invite for Riya and Kabir, Pune, 14 March"*
3. Answer its questions; it builds, shows you previews, and walks you through the Google Sheet and going live.

## What's inside

- `SKILL.md`: the step-by-step playbook Claude follows
- `references/`: guides for occasions, inspiration, details, music, Google Sheets, analytics & notifications, customising and deployment
- `template/`: the complete Next.js 15 app with a fictional couple (Arjun & Meera, Jaipur). Try it on its own:

  ```bash
  cd template && npm install && cp .env.example .env.local
  # in .env.local: WEDDING_COOKIE_SECRET=anything-long
  #                WEDDING_GUESTS_JSON=[{"name":"Test Guest","phone":"9999999999"}]
  npm run dev   # open http://localhost:3000/wedding?g=Test%20Guest
  ```

## Privacy

Guest names and phone numbers live only in your Google Sheet and your host's environment settings, never in the code. Pages are hidden from search engines. Keep your own copy of the project in a private repo.

## Licences

Code: MIT (see `LICENSE`). Fonts in `template/src/app/wedding/fonts/` (Cormorant Garamond, Pinyon Script, Henny Penny, DM Sans) are under the SIL Open Font License 1.1. The placeholder figures in `template/public/wedding/peeps/` are original and MIT. No music is included.
