# Celebration invite skill

An AI agent skill that builds a personalised invitation website for a wedding, engagement, roka, sangeet, reception, anniversary or any other function, with your guest list and RSVPs in a Google Sheet.

Works with any coding agent that can read files and run commands: **Claude Code, OpenAI Codex, Gemini CLI, Cursor, GitHub Copilot, Windsurf, OpenCode** and others. It's a plain [Agent Skill](https://agentskills.io) (a `SKILL.md` playbook + guides + a template), so there's nothing agent-specific to set up.

**What guests get:** their own link (`/wedding?g=Their%20Name`), an envelope that opens with music, your story with photos, every function with venue, dress code, map and add-to-calendar, travel and stay details, and an RSVP form. Names not on the list are politely turned away.

**What you get:** RSVPs landing as rows in your Google Sheet, a guest list you can edit any time without touching code, an optional save-the-date page, WhatsApp link previews, and optional analytics: an Activity tab in your sheet showing who opened, who got stuck and who hasn't opened yet, Telegram pings to your phone, and Mixpanel charts.

## How it works

Ask your agent something like *"make a wedding invite website for us"* or *"I want an e-invite for our engagement, here are some reels I like"*. The skill:

1. **Asks first**: the occasion, names, functions, which sections you want, guest list or open link, RSVP questions, analytics and notifications, look and feel, how you'll share inspiration (your screenshots, its browser, or another assistant), music, where it will live. Nothing gets built until you approve a short plan.
2. **Turns your inspiration into a design brief.** You choose how it sees your references:
   - **Share screenshots** of reels, Pinterest pins or cards in the chat (any agent).
   - **Let it watch the reels in your browser**: if your agent can drive your browser (e.g. Claude in Chrome) and you're signed in to Instagram there, it opens only the links you give, pauses on key frames, screenshots them and notes the song. It never types your Instagram password and doesn't like, follow or comment.
   - **Ask another assistant**: it gives you a ready prompt for Meta AI / Gemini / ChatGPT to find and describe reels.

   Then it proposes palette, fonts, motifs and layout for your OK.
3. **Helps you get music** you're allowed to use, and trims it to a small loop.
4. **Builds the site** from a working template, with your content.
5. **Walks you through connecting a Google Sheet** for the guest list and RSVPs, step by step.
6. **Helps you go live** and drafts the message to send with each link.

## Install (2 minutes)

Works on **Windows, macOS and Linux**. You need a coding agent, [Node.js 22 or newer](https://nodejs.org) (the LTS installer) and [git](https://git-scm.com/downloads). [ffmpeg](https://ffmpeg.org/download.html) is optional, for trimming music.

On Windows, one command in PowerShell installs all three: `winget install OpenJS.NodeJS.LTS Git.Git Gyan.FFmpeg` (then close and reopen PowerShell). On a Mac with Homebrew: `brew install node git ffmpeg`.

### Option A: one command, any agent (recommended)

```bash
npx skills add apo1397/wedding-invite-skill
```

The open [`skills`](https://github.com/vercel-labs/skills) installer asks which agents you use (Claude Code, Codex, Cursor, Copilot, Gemini CLI, OpenCode, Windsurf…) and puts the skill where each one looks. Add `-g` to install it for all your projects instead of just the current folder.

### Option B: clone into your agent's skills folder

Claude Code (macOS/Linux):

```bash
git clone https://github.com/apo1397/wedding-invite-skill.git ~/.claude/skills/wedding-invite
```

Claude Code (Windows PowerShell):

```powershell
git clone https://github.com/apo1397/wedding-invite-skill.git "$env:USERPROFILE\.claude\skills\wedding-invite"
```

OpenAI Codex (macOS/Linux):

```bash
git clone https://github.com/apo1397/wedding-invite-skill.git ~/.codex/skills/wedding-invite
```

OpenAI Codex (Windows PowerShell):

```powershell
git clone https://github.com/apo1397/wedding-invite-skill.git "$env:USERPROFILE\.codex\skills\wedding-invite"
```

Other agents: clone it into the skills folder your agent's docs name (many also read `.agents/skills/` in your project).

### Option C: any agent, no skills support needed

Clone or download it anywhere (green **Code** button → **Download ZIP**, then right-click → **Extract All** on Windows), then start your agent and say:

> Read `/path/to/wedding-invite-skill/SKILL.md` and follow it to build our wedding invite.

(On Windows the path looks like `C:\Users\you\Downloads\wedding-invite-skill\SKILL.md`.)

This works with any agent that can read files, including ones without built-in skills.

### Check it worked

Start a new session and ask *"what skills do you have?"*, or in Claude Code type `/wedding-invite`. Restart the agent if it was already open.

### Update later

Re-run `npx skills add apo1397/wedding-invite-skill` (Option A), or `git pull` inside the cloned folder (Options B and C).

## Use it

1. Make an empty folder for your invite and open your agent in it: in a terminal (Terminal on Mac, PowerShell on Windows) run `mkdir our-invite`, then `cd our-invite`, then `claude`, `codex` or `gemini`; or open the folder in Cursor / VS Code / the Claude desktop app.
2. Say what you want, for example:
   - *"Make a wedding invite website for us. Here are some reels I like."*
   - *"Use the wedding-invite skill: engagement e-invite for Riya and Kabir, Pune, 14 March."*
3. Answer its questions; it builds, shows you previews, and walks you through the Google Sheet and going live.

Tip: use a capable model and attach your inspiration screenshots directly in the chat; the design step depends on the agent being able to see images.

## What's inside

- `SKILL.md`: the step-by-step playbook the agent follows
- `references/`: guides for occasions, inspiration, details, music, Google Sheets, analytics & notifications, customising and deployment
- `evals/`: three test cases (reels → asks first, engagement plan, full engagement build) you can run with `claude plugin eval .`
- `template/`: the complete Next.js 15 app with a fictional couple (Arjun & Meera, Jaipur). Try it on its own:

  ```bash
  cd template
  npm install
  cp .env.example .env.local      # Windows PowerShell: copy .env.example .env.local
  # edit .env.local: WEDDING_COOKIE_SECRET=anything-long
  #                  WEDDING_GUESTS_JSON=[{"name":"Test Guest","phone":"9999999999"}]
  npm run dev                     # then open http://localhost:3000/wedding?g=Test%20Guest
  ```

## Privacy

Guest names and phone numbers live only in your Google Sheet and your host's environment settings, never in the code. Pages are hidden from search engines. Keep your own copy of the project in a private repo.

## Licences

Code: MIT (see `LICENSE`). Fonts in `template/src/app/wedding/fonts/` (Cormorant Garamond, Pinyon Script, Henny Penny, DM Sans) are under the SIL Open Font License 1.1. The placeholder figures in `template/public/wedding/peeps/` are original and MIT. No music is included.
