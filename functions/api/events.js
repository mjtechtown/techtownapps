// /api/events — download log summary for /stats (no IP addresses, only counts).
const DAY = 86400000;
const BD = 6 * 3600000; // Bangladesh time, for "today"

export async function onRequestGet({ request, env }) {
  if (!env.DB) return Response.json({ error: 'no database' }, { status: 503 });
  const now = Date.now();
  const today = Math.floor((now + BD) / DAY) * DAY - BD;
  const week = now - 7 * DAY;
  const others = "owner = 0 AND test = 0 AND src != 'app'";
  const q = (sql, ...b) => env.DB.prepare(sql).bind(...b);
  const [tot, by, recent, kinds] = await env.DB.batch([
    q(`SELECT
         SUM(CASE WHEN ${others} THEN 1 ELSE 0 END) AS all_new,
         SUM(CASE WHEN ${others} AND ts >= ? THEN 1 ELSE 0 END) AS week_new,
         SUM(CASE WHEN ${others} AND ts >= ? THEN 1 ELSE 0 END) AS today_new,
         COUNT(DISTINCT CASE WHEN ${others} THEN who END) AS people,
         SUM(CASE WHEN owner = 1 AND test = 0 THEN 1 ELSE 0 END) AS mine,
         SUM(CASE WHEN src = 'app' AND owner = 0 AND test = 0 THEN 1 ELSE 0 END) AS updates,
         SUM(CASE WHEN test = 1 THEN 1 ELSE 0 END) AS tests,
         MIN(ts) AS since
       FROM dl`, week, today),
    q(`SELECT 'country' AS g, country AS v, COUNT(*) AS n FROM dl WHERE ${others} GROUP BY country
       UNION ALL SELECT 'device', device, COUNT(*) FROM dl WHERE ${others} GROUP BY device
       UNION ALL SELECT 'source', CASE WHEN src = 'link' AND ref != '' THEN 'link:' || ref ELSE src END, COUNT(*) FROM dl WHERE ${others} GROUP BY 2
       UNION ALL SELECT 'app', app, COUNT(*) FROM dl WHERE ${others} GROUP BY app`),
    q(`SELECT ts, app, k, ver, src, ref, country, device FROM dl WHERE ${others} ORDER BY ts DESC LIMIT 30`),
    q(`SELECT app, src, owner, test, COUNT(*) AS n FROM dl GROUP BY app, src, owner, test`),
  ]);
  const groups = {};
  for (const r of by.results) (groups[r.g] = groups[r.g] || []).push({ v: r.v || '?', n: r.n });
  for (const g of Object.values(groups)) g.sort((a, b) => b.n - a.n);
  return Response.json(
    { now, totals: tot.results[0], groups, recent: recent.results, raw: kinds.results },
    { headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } },
  );
}
