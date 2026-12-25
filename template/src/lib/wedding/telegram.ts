import { inviteData } from './inviteData';

const stamp = () =>
  new Date().toLocaleString('en-IN', { timeZone: inviteData.timeZone, dateStyle: 'medium', timeStyle: 'short' });

// Never throws: a failed ping must not block a guest.
export async function notify(text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return console.log('[telegram:dry-run]', text);
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text: `${text}\n${stamp()} IST` }),
    });
  } catch (e) {
    console.error('telegram failed', e);
  }
}
