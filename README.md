<div align="center">

# 💌 Celebration Invite Skill

**Your agent builds a personalised wedding invitation website, with your guest list and RSVPs in a Google Sheet.**

For weddings, engagements, roka, mehendi, haldi, sangeet, receptions, anniversaries and any other function.

[![License: MIT](https://img.shields.io/badge/license-MIT-b99a60)](LICENSE)
[![Agent Skill](https://img.shields.io/badge/Agent%20Skill-SKILL.md-572d3d)](https://agentskills.io)
![Windows · macOS · Linux](https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-supported-5a6b50)
![Next.js 15](https://img.shields.io/badge/Next.js-15-29242a)

### [👉 See a real one live: apo1397.in/wedding?g=Test](https://www.apo1397.in/wedding?g=Test)

<sub>A real wedding invite built with this skill, opened as the guest "Test". Have a look around, but please don't RSVP 🙂</sub>

<br>

<table>
  <tr>
    <td align="center"><img src="docs/1-gate.jpg" width="160" alt="Guest gate"><br><sub><b>Guest gate</b></sub></td>
    <td align="center"><img src="docs/2-envelope.jpg" width="160" alt="Envelope with wax seal"><br><sub><b>Envelope + music</b></sub></td>
    <td align="center"><img src="docs/3-hero.jpg" width="160" alt="Personal welcome"><br><sub><b>Personal welcome</b></sub></td>
    <td align="center"><img src="docs/4-events.jpg" width="160" alt="Functions with maps and calendar"><br><sub><b>Functions</b></sub></td>
    <td align="center"><img src="docs/5-rsvp.jpg" width="160" alt="RSVP form"><br><sub><b>RSVP → Google Sheet</b></sub></td>
  </tr>
</table>

<sub>Screenshots: the included template with a fictional couple, on a phone.</sub>

</div>

---

## ✨ What you get

| For your guests | For you |
|---|---|
| 🔗 Their own link: `/wedding?g=Their%20Name` | 📋 Guest list in a Google Sheet you edit any time, no code |
| ✉️ An envelope that opens with your music | ✅ RSVPs land as new rows in the same sheet |
| 💕 Your story in chapters, with photos | 📊 Optional analytics: who opened, who got stuck, who hasn't opened yet |
| 🪔 Every function with venue, dress code, map and add-to-calendar | 🔔 Optional Telegram pings to your phone, or Mixpanel charts |
| 🏨 Travel and stay details, things to do nearby | 📅 Optional public save-the-date page |
| 📝 A simple RSVP form | 💬 Proper WhatsApp link previews |

Names not on the guest list are politely turned away. A typed name also needs the last 4 digits of that guest's phone.

## 🤖 Works with your agent

It's a plain [Agent Skill](https://agentskills.io): a `SKILL.md` playbook, guides and a working template. Use it with **Claude Code, OpenAI Codex, Gemini CLI, Cursor, GitHub Copilot, Windsurf, OpenCode** or any agent that can read files and run commands, on **Windows, macOS or Linux**.

## 🪄 How it works

Ask something like *"make a wedding invite website for us"* or *"I want an e-invite for our engagement, here are some reels I like"*.

1. **🗣️ Asks first.** The occasion, names and functions; which sections you want; a guest list or an open link; RSVP questions; analytics; look and feel; how you'll share inspiration; music; where it will live. Nothing gets built until you approve a short plan.
2. **🎨 Turns your inspiration into a design brief.** You choose how it sees your references:
   - **Share screenshots** of reels, Pinterest pins or cards in the chat (any agent).
   - **Let it watch the reels in your browser.** If your agent can drive your browser (e.g. Claude in Chrome) and you're signed in to Instagram there, it opens only the links you give, pauses on key frames, screenshots them and notes the song. It never types your Instagram password and doesn't like, follow or comment.
   - **Ask another assistant.** It gives you a ready prompt for Meta AI, Gemini or ChatGPT to find and describe reels.

   Then it proposes palette, fonts, motifs and layout for your OK.
3. **🎵 Helps you get music** you're allowed to use, and trims it to a small loop.
4. **🛠️ Builds the site** from the template, with your words and photos.
5. **📗 Connects your Google Sheet** for the guest list and RSVPs, one step at a time.
6. **🚀 Helps you go live** and drafts the message to send with each link.

## 📦 Install (2 minutes)

**You need:** a coding agent, [Node.js 22+](https://nodejs.org) and [git](https://git-scm.com/downloads). [ffmpeg](https://ffmpeg.org/download.html) is optional, for trimming music.

| Windows (PowerShell) | macOS (Homebrew) |
|---|---|
| `winget install OpenJS.NodeJS.LTS Git.Git Gyan.FFmpeg` <br><sub>then close and reopen PowerShell</sub> | `brew install node git ffmpeg` |

### Option A: one command, any agent ⭐ recommended

```bash
npx skills add apo1397/wedding-invite-skill
```

The open [`skills`](https://github.com/vercel-labs/skills) installer asks which agents you use and puts the skill where each one looks. Add `-g` to install it for all your projects.

### Option B: clone into your agent's skills folder

<details>
<summary><b>Claude Code</b></summary>

macOS / Linux:

```bash
git clone https://github.com/apo1397/wedding-invite-skill.git ~/.claude/skills/wedding-invite
```

Windows PowerShell:

```powershell
git clone https://github.com/apo1397/wedding-invite-skill.git "$env:USERPROFILE\.claude\skills\wedding-invite"
```

</details>

<details>
<summary><b>OpenAI Codex</b></summary>

macOS / Linux:

```bash
git clone https://github.com/apo1397/wedding-invite-skill.git ~/.codex/skills/wedding-invite
```

Windows PowerShell:

```powershell
git clone https://github.com/apo1397/wedding-invite-skill.git "$env:USERPROFILE\.codex\skills\wedding-invite"
```

</details>

<details>
<summary><b>Other agents</b></summary>

Clone it into the skills folder your agent's docs name. Many also read `.agents/skills/` inside your project.

</details>

### Option C: any agent, no skills support needed

Download it (green **Code** button → **Download ZIP**, then right-click → **Extract All** on Windows) or clone it anywhere. Then start your agent and say:

> Read `/path/to/wedding-invite-skill/SKILL.md` and follow it to build our wedding invite.

<sub>On Windows the path looks like `C:\Users\you\Downloads\wedding-invite-skill\SKILL.md`.</sub>

### ✅ Check it worked

Start a new session and ask *"what skills do you have?"*, or type `/wedding-invite` in Claude Code. Restart the agent if it was already open.

### 🔄 Update later

Re-run `npx skills add apo1397/wedding-invite-skill`, or `git pull` inside the cloned folder.

## 🚀 Use it

1. Make an empty folder for your invite and open your agent in it. In Terminal (Mac) or PowerShell (Windows): `mkdir our-invite`, then `cd our-invite`, then `claude`, `codex` or `gemini`. Or open the folder in Cursor, VS Code or the Claude desktop app.
2. Say what you want:
   > *"Make a wedding invite website for us. Here are some reels I like."*

   > *"Use the wedding-invite skill: engagement e-invite for Riya and Kabir, Pune, 14 March."*
3. Answer its questions. It builds, shows you previews, and walks you through the Google Sheet and going live.

> [!TIP]
> Use a capable model and attach your inspiration screenshots directly in the chat. The design step depends on the agent being able to see images.

## 🗂️ What's inside

```
wedding-invite-skill/
├── SKILL.md          the playbook the agent follows
├── references/       guides: occasions, inspiration, details, music, Google Sheets,
│                     analytics & notifications, customising, deploying
├── template/         the complete Next.js 15 app (fictional couple: Arjun & Meera, Jaipur)
├── evals/            3 test cases, runnable with `claude plugin eval .`
└── docs/             README screenshots
```

<details>
<summary><b>Try the template on its own</b></summary>

```bash
cd template
npm install
cp .env.example .env.local      # Windows PowerShell: copy .env.example .env.local
# edit .env.local: WEDDING_COOKIE_SECRET=anything-long
#                  WEDDING_GUESTS_JSON=[{"name":"Test Guest","phone":"9999999999"}]
npm run dev                     # then open http://localhost:3000/wedding?g=Test%20Guest
```

</details>

## 🔒 Privacy

Guest names and phone numbers live only in your Google Sheet and your host's environment settings, never in the code. Pages are hidden from search engines. Keep your own copy of the project in a private repo.

## 📄 Licences

Code: MIT (see [LICENSE](LICENSE)). Fonts in `template/src/app/wedding/fonts/` (Cormorant Garamond, Pinyon Script, Henny Penny, DM Sans) are under the SIL Open Font License 1.1. The placeholder figures in `template/public/wedding/peeps/` are original and MIT. No music is included.

<div align="center">
<br>
Made with ❤️ for a wedding in February 2027.
</div>
