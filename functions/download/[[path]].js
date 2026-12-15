// /download/<app-id>/<file-key>  e.g. /download/multidesk/android
// Looks up the file in /releases.json and streams it from GitHub Releases,
// so the visitor only ever sees techtownapps.pages.dev — never a GitHub link.
// Not cached on purpose: every download reaches GitHub, so GitHub's
// download_count is the real number (see /stats).

const TYPES = {
  apk: 'application/vnd.android.package-archive',
  exe: 'application/vnd.microsoft.portable-executable',
  zip: 'application/zip',
  msi: 'application/x-msi',
};

function notFound(request, id) {
  // Send people back to the app page instead of a bare error.
  const back = new URL(id ? `/apps/${encodeURIComponent(id)}` : '/', request.url);
  return Response.redirect(back.toString(), 302);
}

export async function onRequest({ request, params, env }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const parts = Array.isArray(params.path) ? params.path : [params.path];
  const [id, key] = parts;
  if (!id || !key) return notFound(request, id);

  let releases;
  try {
    const r = await env.ASSETS.fetch(new URL('/releases.json', request.url));
    releases = await r.json();
  } catch (e) {
    return new Response('Download list unavailable, please try again.', { status: 503 });
  }

  const app = releases.apps && releases.apps[id];
  const file = app && app.files && app.files[key];
  if (!app || !app.tag || !file || !file.name) return notFound(request, id);

  const repo = app.repo || releases.repo || 'mjtechtown/techtownapps';
  const src = `https://github.com/${repo}/releases/download/${encodeURIComponent(app.tag)}/${encodeURIComponent(file.name)}`;

  // GitHub now and then answers a single request with an error: try up to 3 times,
  // and as a last resort use a copy Cloudflare kept from an earlier download.
  let upstream;
  for (let i = 0; i < 3; i++) {
    upstream = await fetch(src, { method: request.method, redirect: 'follow' });
    if (upstream.ok) break;
    await new Promise((r) => setTimeout(r, 400 * (i + 1)));
  }
  if (!upstream.ok) {
    const cached = await fetch(src, { method: request.method, redirect: 'follow', cf: { cacheEverything: true, cacheTtl: 86400 } });
    if (cached.ok) upstream = cached;
  }
  if (!upstream.ok) {
    if (new URL(request.url).searchParams.has('why')) {
      return Response.json({ status: upstream.status, url: upstream.url, src, body: (await upstream.text()).slice(0, 300) });
    }
    return new Response('This file is not available right now. Please try again in a few minutes.', { status: 502 });
  }

  const ext = file.name.split('.').pop().toLowerCase();
  const headers = new Headers({
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Content-Disposition': `attachment; filename="${file.name.replace(/"/g, '')}"`,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  const len = upstream.headers.get('content-length');
  if (len) headers.set('Content-Length', len);

  return new Response(request.method === 'HEAD' ? null : upstream.body, { status: 200, headers });
}
