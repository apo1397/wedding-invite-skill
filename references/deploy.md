# Going live

The site is a standard Next.js app with server routes (the gate and RSVP talk to Google), so it needs a host that runs Next.js, not a static-only host. Any of these works; the user does the sign-up and clicks themselves:

- **Vercel** (made by the Next.js team; free hobby plan): import the GitHub repo, it detects Next.js.
- **Netlify**, **Cloudflare Pages/Workers** (with the Next.js adapter), **Render**, or their own server (`npm run build`, then `npm start`).

Steps below use the import-from-GitHub flow that all of them share.

## 1. Put the code in a private GitHub repo

```bash
git init
git add -A
git commit -m "Our invite"
gh repo create our-invite --private --source . --push
```

(Separate lines so it works in Windows PowerShell too; `gh` is GitHub's CLI: `winget install GitHub.cli` or `brew install gh`, then `gh auth login`.)

(or create the repo on github.com and follow its push instructions). Check `.env.local` is **not** in the commit: `git ls-files "*env*"` should show only `.env.example`.

## 2. Import into the host

New project → pick the repo → keep the detected Next.js settings → before the first deploy, open **Environment variables** and add every line from their `.env.local` (except `WEDDING_GUESTS_JSON`):

- `WEDDING_COOKIE_SECRET`, `WEDDING_SHEET_ID`, `GOOGLE_SA_EMAIL`, `GOOGLE_SA_KEY`
- optional: `NEXT_PUBLIC_WEDDING_WHATSAPP`, `MIXPANEL_TOKEN`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`

For `GOOGLE_SA_KEY`, paste the value without the surrounding quotes. Deploy.

## 3. Domain

Use the host's free address, or connect a domain they own (host → Domains → add, then copy the DNS records it shows into their domain registrar). Put the final address in `siteUrl` in `inviteData.ts`, commit and push: link previews need it.

## 4. Verify on the live site

1. `https://their-site/wedding?g=Their%20Name` opens the envelope with their name.
2. Send an RSVP → new row in the sheet's `RSVP` tab.
3. A name not on the list is turned away; typing a name asks for phone digits.
4. Paste the link into a WhatsApp chat with themselves: a card with the image and "Arjun & Meera are getting married" should appear. If it shows an old image, WhatsApp cached it; add `&v=2` to the link to force a fresh preview.
5. Music starts on opening the envelope, on an actual phone.

## 5. Sending links

Build each guest's link with the sheet formula in `google-sheet.md`. Draft a short message in their voice, with the link last so it's easy to swap per guest. For example:

> Hi Priya! We're getting married 💍 and it wouldn't be the same without you. Your personal invite is here, with everything about the days, the venues and the RSVP:
> https://example.com/wedding?g=Priya%20Gupta

## Analytics and notifications

If they chose any (Activity tab, Telegram pings, Mixpanel), make sure the same env vars are set on the host, then open a test link on the live site and confirm a row / ping / event arrives. Setup is in `analytics-notifications.md`.

## Updating after launch

Guest list changes: edit the sheet; live immediately. Text, photos or design changes: edit, `npm run build` locally, commit and push; the host redeploys in a minute or two.
