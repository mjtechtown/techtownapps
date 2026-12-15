// /api/stats — download counts per app/version/file, read from GitHub Releases.
// Fetched server-side (visitors' shared mobile IPs hit GitHub's rate limit fast)
// and cached for 15 minutes; if GitHub refuses, the last good answer is served.
// Optional: set a GITHUB_TOKEN environment variable in Pages for a higher limit.

const FRESH = 900;          // seconds
const KEEP = 60 * 60 * 24 * 30;

export async function onRequestGet({ request, env, waitUntil }) {
  const cache = caches.default;
  const origin = new URL(request.url).origin;
  const freshKey = new Request(origin + '/api/stats?fresh');
  const lastKey = new Request(origin + '/api/stats?last');

  const hit = await cache.match(freshKey);
  if (hit) return hit;

  let repo = 'mjtechtown/techtownapps';
  try {
    const rel = await env.ASSETS.fetch(new URL('/releases.json', request.url)).then((r) => r.json());
    if (rel.repo) repo = rel.repo;
  } catch (e) {}

  const headers = { 'User-Agent': 'techtownapps-stats', Accept: 'application/vnd.github+json' };
  if (env.GITHUB_TOKEN) headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;

  const gh = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, { headers });
  if (!gh.ok) {
    const last = await cache.match(lastKey);
    if (last) return last;
    return Response.json({ error: `GitHub ${gh.status}` }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
  const releases = await gh.json();
  const body = JSON.stringify({
    updated: new Date().toISOString(),
    releases: releases.map((r) => ({
      tag: r.tag_name,
      date: (r.published_at || '').slice(0, 10),
      files: r.assets.map((a) => ({ name: a.name, downloads: a.download_count })),
    })),
  });
  const mk = (age) => new Response(body, {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${age}`, 'X-Robots-Tag': 'noindex' },
  });
  waitUntil(Promise.all([cache.put(freshKey, mk(FRESH)), cache.put(lastKey, mk(KEEP))]));
  return mk(0);
}
