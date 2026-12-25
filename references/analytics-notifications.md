# Analytics and notifications

Know who opened their invite, who's stuck at the gate, and who RSVP'd, without asking anyone. Three options, all optional and independent; ask which they want in Phase 0.

| | Setup | What they get |
|---|---|---|
| **Activity tab** (Google Sheet) | 1 minute, needs the guest sheet | A row per guest action, in their own sheet |
| **Telegram pings** | 3 minutes, free | A phone notification the moment someone opens, gets blocked or RSVPs |
| **Mixpanel** | 5 minutes, free plan | Charts and funnels: opened → RSVP, by day |

All three are sent from the server after the page has loaded for the guest, so a slow service never holds anyone up, and failures are only logged. Phone numbers typed at the gate are never recorded, only "(phone number)".

## Events tracked

| Event | When | Detail |
|---|---|---|
| Landed | the invite or gate page loads | `invite · link`, `gate · saved device`… |
| Opened | a guest gets in | via link, or via name + phone check |
| Blocked | a name isn't on the list, or wrong phone digits | what they typed |
| Calendar | "Add to calendar" on a function | function name |
| Directions | "Directions" on a function | function name |
| RSVP yes / RSVP no | RSVP sent | number of guests, plus-ones |

Events come from `logEvent(...)` calls in `src/app/wedding/page.tsx`, `src/app/api/wedding/verify/route.ts`, `rsvp/route.ts` and `track/route.ts`. To track something new from the browser (e.g. music played), add a kind to the `kinds` map in `src/app/api/wedding/track/route.ts` and `fetch('/api/wedding/track', { method: 'POST', body: JSON.stringify({ event, label }) })` from the component, the way `Program.tsx` does for directions.

## 1. Activity tab (on by default once the sheet is connected)

Add a third tab named exactly **`Activity`** with headers in row 1:

| When | Event | Guest | Detail |
|---|---|---|---|

That's it. Every event above becomes a row. If the tab is missing, the site still works; the server log shows `activity log failed … 400`.

Handy summary formulas for a fourth tab, "Summary" (they update live):

```
Guests who opened:     =COUNTUNIQUE(FILTER(Activity!C2:C, Activity!B2:B="Opened"))
RSVP yes (people):     =SUM(FILTER(RSVP!D2:D, RSVP!C2:C="Yes"))
Haven't opened yet:    =FILTER(Guests!B2:B, ISNA(MATCH(Guests!B2:B, FILTER(Activity!C2:C, Activity!B2:B="Opened"), 0)))
Blocked attempts:      =FILTER(Activity!A2:D, Activity!B2:B="Blocked")
```

(Adjust `Guests!B` to the guest tab's name and its Name column.) "Haven't opened yet" is the list to nudge on WhatsApp.

A busy day of opens can add a few thousand rows; that's fine for Google Sheets. If they'd rather not log page loads, delete the `Landed` call in `src/app/wedding/page.tsx`.

## 2. Telegram pings

Messages like "✅ Priya Gupta opened their invite", "🚫 Gate: "Pinky" not found", "💌 Priya Gupta accepts · 2 guests" with the time, to their phone.

1. In Telegram, message **@BotFather** → `/newbot` → pick a name → copy the **token** it gives.
2. Open the new bot and send it any message ("hi").
3. In a browser, open `https://api.telegram.org/bot<token>/getUpdates` (paste the token in place of `<token>`). Find `"chat":{"id":123456789` and copy that number.
4. Add to `.env.local` and the host's environment variables:
   ```bash
   TELEGRAM_BOT_TOKEN=the token
   TELEGRAM_CHAT_ID=the number
   ```
5. Restart, open the invite with a test link → a ping arrives.

For a shared family group: add the bot to the group, send a message there, and use the group's chat id (a negative number) from `getUpdates`.

Page loads (`Landed`) don't ping, to avoid noise. To change what pings, edit the last argument of each `logEvent(...)` call: a message string pings, `''` stays silent.

## 3. Mixpanel

1. Sign up at mixpanel.com (free plan) → create a project (data residency: their choice).
2. Project settings → copy the **Project Token** (not a secret API key).
3. `MIXPANEL_TOKEN=the token` in `.env.local` and the host.
4. Open the invite; within a minute the events show in Mixpanel → Events. Each guest is a user, named by their guest-list name.

Useful reports: a **Funnel** Landed → Opened → RSVP yes; an **Insights** chart of Opened by day after the links go out.

## Privacy note for the user

These tools record guests' names and actions. Keep the sheet and dashboards private to the hosts, and don't add more personal data than the name.
