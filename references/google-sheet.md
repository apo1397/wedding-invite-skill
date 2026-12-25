# Google Sheet: guest list + RSVP storage

One Google Sheet does three jobs:
1. **Guest list** (first tab): who may open the invite. The site reads it on every check, so adding a row lets a new guest in right away, with no redeploy.
2. **RSVP** tab: every reply from the RSVP form is added as a new row.
3. **Activity** tab (optional analytics): a row each time a guest lands, opens, gets blocked, taps directions or calendar, or RSVPs. See `analytics-notifications.md`.

The site talks to the sheet through a Google Cloud **service account**, a robot user with its own email. You share the sheet with that email, like sharing with a person. No Google sign-in is shown to guests.

Teach this one step at a time and wait for "done" after each. You can't click through Google's pages for them. **Never ask them to paste the private key into the chat**; they put it into `.env.local` themselves.

## Step 1: make the sheet

1. Go to sheets.new and name it, e.g. "Wedding guests".
2. **First tab** (any name, e.g. "Guests"), row 1 headers. Only `Name` is required; the order doesn't matter, the site finds columns by header text:

   | Team | Name | Plus One Name | Phone | Aliases |
   |---|---|---|---|---|
   | Team Bride | Priya Gupta | Rohan | 9876543210 | Priya, Priya Di |

   - **Name**: what goes in their link and the "Welcome …" line.
   - **Phone**: digits only, with or without country code. If a guest types their name instead of using their link, the site asks for the last 4 digits. Leave blank to skip that check for them.
   - **Aliases**: other names they might type, separated by commas (nicknames, "Chachu").
   - **Plus One Name**: shows "Welcome Priya & Rohan".
   - **Team**: a small label under the welcome ("Team Bride", "Family", "College friends"). Optional.
3. Add a second tab named exactly **`RSVP`**, with these headers in row 1:

   | When | Name | Attending | Guests | Plus-ones | Events | Message |
   |---|---|---|---|---|---|---|

   The site appends a row per reply: time (in the invite's time zone), guest name, Yes/No, number of people, plus-one names, (blank), their note. If a guest RSVPs twice, both rows are kept; the newest is the current answer.
4. If they want analytics, add a third tab named exactly **`Activity`** with headers `When | Event | Guest | Detail`.
5. Copy the **sheet ID**: the long part of the URL between `/d/` and `/edit`.

## Step 2: create the service account (about 5 minutes, free)

1. Open console.cloud.google.com and sign in with any Google account.
2. Top bar → project picker → **New project** → name it "wedding-invite" → Create, then select it.
3. Search bar: **Google Sheets API** → **Enable**.
4. Menu → **IAM & Admin → Service Accounts** → **Create service account** → name "invite-bot" → Create and continue → skip the optional roles → Done.
5. Click the new account → **Keys** tab → **Add key → Create new key → JSON** → Create. A `.json` file downloads. Keep it private; anyone with it can edit the sheet.

   If Google says key creation is disabled by an organisation policy, they're using a work/school account. Use a personal Gmail account for the project instead.

## Step 3: share the sheet with the robot

Open the downloaded JSON, copy `client_email` (looks like `invite-bot@wedding-invite-123.iam.gserviceaccount.com`). In the sheet: **Share** → paste that email → role **Editor** → untick "Notify people" → Share.

## Step 4: put the details in `.env.local`

From the JSON file:

```bash
WEDDING_SHEET_ID=the-id-from-step-1
GOOGLE_SA_EMAIL=the client_email value
GOOGLE_SA_KEY="the private_key value, in quotes, keeping the \n characters as they are"
```

The key is one long line starting `-----BEGIN PRIVATE KEY-----\n` and ending `\n-----END PRIVATE KEY-----\n`. Paste it exactly as it appears in the JSON. Then remove `WEDDING_GUESTS_JSON` (it's only used when there's no sheet) and restart `npm run dev`.

After that, they can delete the JSON file or keep it somewhere safe outside the project. Never commit it.

## Step 5: test

1. Add themselves as a guest row with their phone.
2. Open `http://localhost:3000/wedding?g=Their%20Name` → the envelope should show "For Their Name".
3. Send an RSVP → a new row appears in the `RSVP` tab within a few seconds (and `Landed` / `Opened` / `RSVP yes` rows in `Activity`, if they made it).
4. Open `/api/wedding/reset` to clear the saved guest on this browser, then type the name on the gate → it should ask for the last 4 phone digits.

## Guest links

`https://their-site/wedding?g=` + the name exactly as in the sheet, with spaces as `%20`:
`https://example.com/wedding?g=Priya%20Gupta`. A formula in a spare column builds them all:

```
="https://example.com/wedding?g="&ENCODEURL(B2)
```

(where `B` is the Name column). Opening a link admits that guest on that device for 90 days.

## Troubleshooting

| Symptom | Cause |
|---|---|
| Everyone gets "We couldn't find you" | Sheet not shared with the service-account email, or wrong `WEDDING_SHEET_ID` |
| Server log shows `google token 400` | `GOOGLE_SA_KEY` pasted wrongly (missing quotes, `\n` turned into real line breaks in the host's settings is fine, missing BEGIN/END lines is not) |
| `sheets 403` | Sheets API not enabled in the project, or sheet shared as Viewer instead of Editor |
| `sheets append RSVP 400` | The `RSVP` tab is missing or named differently |
| `guest sheet has no "Name" column` | Header typo in row 1 of the first tab |
