// Vercel cron (vercel.json → crons) har kuni chaqiradi: bazaga bitta yengil so'rov.
// Supabase bepul tarifi 7 kun faoliyatsiz loyihani pauza qiladi — bot jim yurgan kunlarda ham baza uyg'oq qolsin.
import { db } from '../src/db.js';
import { json } from '../src/http.js';
import { describeError } from '../src/util.js';

async function handle(): Promise<Response> {
  try {
    await db()`select 1`;
    return json({ ok: true, at: new Date().toISOString() });
  } catch (e) {
    console.error('ping xatosi:', describeError(e));
    return json({ ok: false, error: 'db_unreachable' }, 500);
  }
}

export default { fetch: handle };
