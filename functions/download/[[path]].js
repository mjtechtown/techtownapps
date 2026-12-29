// /download/<app-id>/<file-key>  e.g. /download/multidesk/android
// Looks up the file in /releases.json and streams it from GitHub Releases,
// so the visitor only ever sees techtownapps.pages.dev — never a GitHub link.
// Not cached on purpose: every download reaches GitHub, so GitHub's
// download_count is the real number (see /stats). Each download is also logged (see below).

// New address -> the id in releases.json (older app versions still ask for the id).
const NEW_NAMES = { fusonity: 'multidesk' };

const TYPES = {
  apk: 'application/vnd.android.package-archive',
  exe: 'application/vnd.microsoft.portable-executable',
  zip: 'application/zip',
  msi: 'application/x-msi',
};

// ---- download log (D1 table "dl") ----
// src:   app  = update downloaded from inside an app (Dart HTTP client)
//        site = Download button on this website
//        link = a direct link opened from somewhere else (YouTube, Facebook, chat…)
// owner: 1 when the browser was marked as Juwel's own at /me
// test:  1 for Claude's checks (X-TT-Test header or ?test)
// who:   short one-way hash of the IP address, only to count different people
function deviceOf(ua) {
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ios/i.test(ua)) return 'iPhone';
  if (/windows/i.test(ua)) return 'Windows';
  if (/mac os/i.test(ua)) return 'Mac';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Other';
}

async function logDownload(request, env, id, key, ver) {
  if (!env.DB) return;
  const ua = request.headers.get('user-agent') || '';
  const refUrl = request.headers.get('referer') || '';
  let ref = '';
  try { ref = refUrl ? new URL(refUrl).hostname.replace(/^www\./, '') : ''; } catch (e) {}
  const url = new URL(request.url);
  const src = /^Dart\//.test(ua) ? 'app' : (ref.endsWith('techtownapps.pages.dev') ? 'site' : 'link');
  const cookie = request.headers.get('cookie') || '';
  const owner = /(?:^|;\s*)tt_owner=1/.test(cookie) ? 1 : 0;
  const test = request.headers.get('x-tt-test') || url.searchParams.has('test') ? 1 : 0;
  const ip = request.headers.get('cf-connecting-ip') || '';
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('techtownapps:' + ip));
  const who = [...new Uint8Array(digest)].slice(0, 6).map((b) => b.toString(16).padStart(2, '0')).join('');
  const device = src === 'app' ? (key.startsWith('android') ? 'Android' : 'Windows') : deviceOf(ua);
  const country = (request.cf && request.cf.country) || '';
  await env.DB.prepare('INSERT INTO dl (ts, app, k, ver, src, owner, test, country, device, ref, who) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
    .bind(Date.now(), id, key, ver || '', src, owner, test, country, device, src === 'link' ? ref : '', who)
    .run();
}

function notFound(request, id) {
  // Send people back to the app page instead of a bare error.
  const back = new URL(id ? `/apps/${encodeURIComponent(id)}` : '/', request.url);
  return Response.redirect(back.toString(), 302);
}

export async function onRequest({ request, params, env, waitUntil }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const parts = Array.isArray(params.path) ? params.path : [params.path];
  const id = NEW_NAMES[parts[0]] || parts[0], key = parts[1];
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
    'Content-Disposition': `attachment; filename="${(file.as || file.name).replace(/"/g, '')}"`,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  const len = upstream.headers.get('content-length');
  if (len) headers.set('Content-Length', len);

  if (request.method === 'GET') waitUntil(logDownload(request, env, id, key, app.version).catch(() => {}));
  return new Response(request.method === 'HEAD' ? null : upstream.body, { status: 200, headers });
}
