// /api/stats — download counts per app/version/file, read from GitHub Releases.
// Fetched server-side (visitors' shared mobile IPs hit GitHub's rate limit fast)
// and cached for 15 minutes; if GitHub refuses, the last good answer is served.
// Optional: set a GITHUB_TOKEN environment variable in Pages for a higher limit.

const FRESH = 900;
const KEEP = 60 * 60 * 24 * 30;

export async function onRequestGet({ request, env, waitUntil }) {
  const cache = caches.default;
  const origin = new URL(request.url).origin;
  const freshKey = new Request(origin + '/api/stats?fresh2');
  const lastKey = new Request(origin + '/api/stats?last2');

  const hit = await cache.match(freshKey);
  if (hit) return hit;

  let rel = { repo: 'mjtechtown/techtownapps', apps: {} };
  try { rel = await env.ASSETS.fetch(new URL('/releases.json', request.url)).then((r) => r.json()); } catch (e) {}
  const mainRepo = rel.repo || 'mjtechtown/techtownapps';
  // repo -> app id ('' = the shared repo, tags look like <app>-v<version>)
  const sources = { [mainRepo]: '' };
  for (const [id, a] of Object.entries(rel.apps || {})) if (a.repo && a.repo !== mainRepo) sources[a.repo] = id;

  const headers = { 'User-Agent': 'techtownapps-stats', Accept: 'application/vnd.github+json' };
  if (env.GITHUB_TOKEN) headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;

  const apps = {};
  try {
    for (const [repo, fixedId] of Object.entries(sources)) {
      const gh = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, { headers });
      if (!gh.ok) throw new Error(`GitHub ${gh.status}`);
      for (const r of await gh.json()) {
        let id = fixedId, ver = r.tag_name.replace(/^v/i, '');
        if (!fixedId) {
          const m = /^(.+)-v(.+)$/.exec(r.tag_name);
          if (!m) continue;
          id = m[1]; ver = m[2];
        }
        (apps[id] = apps[id] || []).push({
          version: ver,
          date: (r.published_at || '').slice(0, 10),
          files: r.assets.map((a) => ({ name: a.name, downloads: a.download_count })),
        });
      }
    }
  } catch (e) {
    const last = await cache.match(lastKey);
    if (last) return last;
    return Response.json({ error: e.message }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }

  const body = JSON.stringify({ updated: new Date().toISOString(), apps });
  const mk = (age) => new Response(body, {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${age}`, 'X-Robots-Tag': 'noindex' },
  });
  waitUntil(Promise.all([cache.put(freshKey, mk(FRESH)), cache.put(lastKey, mk(KEEP))]));
  return mk(0);
}
