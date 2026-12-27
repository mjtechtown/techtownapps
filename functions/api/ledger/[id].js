// /api/ledger/<id> — "For someone you trust" of Fusonity's Lend & Borrow.
// The list arrives locked by the phone. This site stores it but cannot read it:
//   PUT    (X-Owner)  {auth, data}  save or replace
//   POST              {auth}        the locked list, when the PIN was right (few tries per hour)
//   DELETE (X-Owner)                forget it
const TRIES = 8, HOUR = 3600000, MAX = 200000;
const json = (o, status = 200) => Response.json(o, { status, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
const hash = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const ok = (s, a, b) => typeof s === 'string' && s.length >= a && s.length <= b && /^[A-Za-z0-9_-]+$/.test(s);

async function body(request) {
  if (Number(request.headers.get('content-length') || 0) > MAX + 1000) return { big: true };
  const t = await request.text();
  if (t.length > MAX + 1000) return { big: true };
  try { return JSON.parse(t) || {}; } catch (e) { return {}; }
}

export async function onRequest({ request, params, env }) {
  const db = env.DB, id = params.id, now = Date.now();
  if (!db) return json({ error: 'no database' }, 503);
  if (!ok(id, 16, 40)) return json({ error: 'bad link' }, 404);
  const q = (sql, ...b) => db.prepare(sql).bind(...b);

  if (request.method === 'PUT') {
    const owner = request.headers.get('x-owner'), b = await body(request);
    if (b.big) return json({ error: 'too long' }, 413);
    if (!ok(owner, 30, 60) || !ok(b.auth, 40, 60) || !ok(b.data, 30, MAX)) return json({ error: 'bad request' }, 400);
    await q('CREATE TABLE IF NOT EXISTS ledger (id TEXT PRIMARY KEY, owner TEXT, auth TEXT, data TEXT, at INTEGER, made INTEGER, who TEXT, tries INTEGER DEFAULT 0, since INTEGER DEFAULT 0)').run();
    const me = await hash('owner:' + owner), auth = await hash('auth:' + b.auth);
    const old = await q('SELECT owner FROM ledger WHERE id = ?', id).first();
    if (old && old.owner !== me) return json({ error: 'not yours' }, 403);
    if (old) {
      await q('UPDATE ledger SET auth = ?, data = ?, at = ? WHERE id = ?', auth, b.data, now, id).run();
      return json({ ok: 1 });
    }
    // nobody needs many new links in one day
    const who = (await hash('ledger:' + (request.headers.get('cf-connecting-ip') || ''))).slice(0, 16);
    const n = await q('SELECT COUNT(*) AS n FROM ledger WHERE who = ? AND made > ?', who, now - 24 * HOUR).first();
    if (n && n.n >= 20) return json({ error: 'too many' }, 429);
    await q('INSERT INTO ledger (id, owner, auth, data, at, made, who) VALUES (?,?,?,?,?,?,?)', id, me, auth, b.data, now, now, who).run();
    return json({ ok: 1 });
  }

  let row = null;
  try { row = await q('SELECT * FROM ledger WHERE id = ?', id).first(); } catch (e) { /* no table yet */ }
  if (!row) return json({ error: 'gone' }, 404);

  if (request.method === 'DELETE') {
    if (row.owner !== (await hash('owner:' + request.headers.get('x-owner')))) return json({ error: 'not yours' }, 403);
    await q('DELETE FROM ledger WHERE id = ?', id).run();
    return json({ ok: 1 });
  }
  if (request.method !== 'POST') return json({ error: 'not allowed' }, 405);

  const b = await body(request);
  // one try is counted before the PIN is compared, so many tries at once do not help
  const t = await q(`UPDATE ledger SET tries = CASE WHEN since < ? THEN 1 ELSE tries + 1 END, since = CASE WHEN since < ? THEN ? ELSE since END WHERE id = ? RETURNING tries, since`, now - HOUR, now - HOUR, now, id).first();
  if (t.tries > TRIES) return json({ error: 'wait', minutes: Math.max(1, Math.ceil((t.since + HOUR - now) / 60000)) }, 429);
  if (!ok(b.auth, 40, 60) || (await hash('auth:' + b.auth)) !== row.auth) return json({ error: 'pin', left: TRIES - t.tries }, 403);
  await q('UPDATE ledger SET tries = 0, since = 0 WHERE id = ?', id).run();
  return json({ data: row.data, at: row.at });
}
