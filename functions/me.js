// /me — marks this browser as Juwel's own, so his downloads are not counted as other people's.
// /me?off=1 removes the mark.
export async function onRequestGet({ request }) {
  const off = new URL(request.url).searchParams.has('off');
  const cookie = off
    ? 'tt_owner=; Max-Age=0; Path=/; SameSite=Lax; Secure'
    : 'tt_owner=1; Max-Age=63072000; Path=/; SameSite=Lax; Secure';
  const title = off ? 'This device is no longer marked as yours' : 'This device is marked as yours ✔';
  const text = off
    ? 'Downloads from this browser count as other people\'s again.'
    : 'Downloads from this browser are now counted as yours, not as other people\'s. Open this page once on every phone and PC (and in every browser) you use.';
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${title}</title><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/styles.css"></head>
<body><main class="wrap notfound"><h1 class="h2">${title}</h1><p class="sub" style="margin:0 auto 24px">${text}</p>
<p><a class="btn btn-blue" href="/stats">Open download stats</a></p>
<p style="margin-top:18px"><a href="/me${off ? '' : '?off=1'}">${off ? 'Mark it as mine again' : 'Undo: this is not my device'}</a></p></main></body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Set-Cookie': cookie, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}
