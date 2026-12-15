/* TechTown Apps — renders the app list and app pages from apps.json + releases.json */
var TT = (function () {
  var PLATFORM = { windows: 'Windows', android: 'Android' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function size(bytes) {
    if (!bytes) return '';
    var mb = bytes / 1048576;
    return (mb >= 10 ? Math.round(mb) : mb.toFixed(1)) + ' MB';
  }
  function getJSON(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }
  function load() {
    return Promise.all([
      getJSON('/apps.json'),
      getJSON('/releases.json').catch(function () { return { apps: {} }; })
    ]).then(function (res) {
      var rel = (res[1] && res[1].apps) || {};
      return (res[0].apps || []).filter(function (a) { return a.status !== 'hidden'; }).map(function (a) {
        a.release = rel[a.id] || null;
        return a;
      });
    });
  }
  function iconHTML(a, cls) {
    return a.icon
      ? '<img class="' + (cls || 'icon') + '" src="' + esc(a.icon) + '" alt="">'
      : '<div class="icon-ph" aria-hidden="true">' + esc(a.name.charAt(0)) + '</div>';
  }
  function cardHTML(a) {
    var live = a.status === 'live';
    var meta = a.platforms.map(function (p) { return PLATFORM[p] || p; }).join(' + ');
    if (live && a.release && a.release.version) meta += ' · v' + esc(a.release.version);
    var tags = a.platforms.map(function (p) { return '<span class="tag">' + esc(PLATFORM[p] || p) + '</span>'; }).join('');
    var right = live ? '<span class="more">View app →</span>' : '<span class="soon">Coming soon</span>';
    var inner =
      '<div class="card-top">' + iconHTML(a) +
      '<div><h3>' + esc(a.name) + '</h3><div class="meta">' + meta + '</div></div></div>' +
      '<p>' + esc(a.summary) + '</p>' +
      '<div class="card-foot"><div class="tags">' + tags + '</div>' + right + '</div>';
    return live
      ? '<a class="card" href="/apps/' + esc(a.id) + '">' + inner + '</a>'
      : '<div class="card">' + inner + '</div>';
  }
  var MORE_CARD =
    '<div class="card card-dashed">' +
    '<div class="plus" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></div>' +
    '<h3 style="font-size:19px;margin:0 0 6px">More apps on the way</h3>' +
    '<p>Follow on YouTube or Telegram to hear when a new app is out.</p>' +
    '<a href="https://t.me/+D6ckBja6FNA4MDg9" style="font-weight:600;font-size:15px">Join the Telegram channel</a></div>';

  /* ---------- home ---------- */
  function home() {
    var grid = document.getElementById('grid');
    var buttons = document.querySelectorAll('.filter');
    var apps = [];
    var filter = 'all';
    function draw() {
      var list = apps.filter(function (a) { return filter === 'all' || a.platforms.indexOf(filter) !== -1; });
      grid.innerHTML = (list.length ? list.map(cardHTML).join('') : '<p class="empty">No ' + esc(PLATFORM[filter]) + ' apps yet.</p>') + MORE_CARD;
    }
    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener('click', function () {
        filter = b.getAttribute('data-f');
        Array.prototype.forEach.call(buttons, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        draw();
      });
    });
    load().then(function (a) { apps = a; draw(); }).catch(function () {
      grid.innerHTML = '<p class="empty">Could not load the app list. Please refresh the page.</p>';
    });
  }

  /* ---------- app page ---------- */
  function mdArt(icon) {
    return '<div class="md-art" aria-hidden="true">' +
      '<div class="md-pc"><div class="md-bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><span style="margin-left:8px">MultiDesk</span></div>' +
      '<div class="md-body"><div class="md-side"><i></i><i></i><i></i><i></i></div><div class="md-radar">' +
      '<div class="r" style="width:230px;height:230px"></div><div class="r" style="width:150px;height:150px"></div>' +
      '<div class="c"><img src="' + esc(icon) + '" alt=""></div>' +
      '<div class="dot" style="left:50%;top:22px;width:44px;height:44px;margin-left:-22px;background:#4FC3F7;box-shadow:0 0 0 6px rgba(79,195,247,.25)"></div>' +
      '<div class="dot" style="left:22%;bottom:30px;width:36px;height:36px;background:#3A404B"></div>' +
      '<div class="dot" style="right:22%;bottom:44px;width:36px;height:36px;background:#3A404B"></div>' +
      '</div></div></div>' +
      '<div class="md-phone"><div class="md-screen"><div class="hd"><img src="' + esc(icon) + '" alt="" style="width:18px">Nearby</div>' +
      '<div class="md-mini"><div class="r" style="position:absolute;left:50%;top:50%;width:124px;height:124px;border-radius:50%;border:1px solid #33455F;transform:translate(-50%,-50%)"></div>' +
      '<div class="dot" style="left:50%;top:8px;width:28px;height:28px;margin-left:-14px;background:#4FC3F7"></div>' +
      '<div class="dot" style="left:50%;top:50%;width:32px;height:32px;margin:-16px 0 0 -16px;background:#2A2E37"></div></div>' +
      '<div class="md-tiles"><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div></div>';
  }
  var ART = { multidesk: function (a) { return mdArt(a.icon); } };

  function downloadButton(a, d, i) {
    var f = a.release && a.release.files && a.release.files[d.key];
    var cls = i === 0 ? 'btn btn-blue' : 'btn btn-light';
    var icon = d.key.indexOf('android') === 0
      ? '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>'
      : '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>';
    var sub = f ? esc(d.kind) + (f.size ? ' · ' + size(f.size) : '') : 'Coming soon';
    var label = '<span class="two"><span class="t">' + esc(d.label) + '</span><span class="s">' + sub + '</span></span>';
    return f
      ? '<a class="' + cls + '" href="/download/' + esc(a.id) + '/' + esc(d.key) + '" download>' + icon + label + '</a>'
      : '<span class="' + cls + '" aria-disabled="true">' + icon + label + '</span>';
  }

  function appPage() {
    var main = document.getElementById('page');
    var path = location.pathname.replace(/\/+$/, '');
    var id = decodeURIComponent(path.split('/').pop() || '');
    if (id === 'app.html' || id === 'app') id = new URLSearchParams(location.search).get('id') || '';
    load().then(function (apps) {
      var a = apps.filter(function (x) { return x.id === id; })[0];
      if (!a) {
        document.title = 'App not found — TechTown Apps';
        main.innerHTML = '<div class="wrap notfound"><h1 class="h2">App not found</h1><p class="sub" style="margin:0 auto 24px">This app does not exist or was moved.</p><a class="btn btn-blue" href="/#apps">See all apps</a></div>';
        return;
      }
      document.title = a.name + ' — ' + (a.tagline || 'TechTown Apps') + ' | TechTown Apps';
      var md = document.querySelector('meta[name=description]');
      if (md) md.setAttribute('content', a.description || a.summary || '');

      var r = a.release;
      var plat = a.platforms.map(function (p) { return PLATFORM[p] || p; }).join(' + ');
      var badge = a.status === 'soon' ? 'Coming soon · ' + plat : 'Free · ' + plat;
      var verBits = [];
      if (r && r.version) verBits.push('Version ' + esc(r.version));
      if (r && r.date) verBits.push('Updated ' + esc(r.date));
      if (a.requirements) verBits.push(esc(a.requirements));
      var others = (a.otherDownloads || []).filter(function (d) { return r && r.files && r.files[d.key]; }).map(function (d) {
        var f = r.files[d.key];
        return '<a href="/download/' + esc(a.id) + '/' + esc(d.key) + '" download>' + esc(d.label) + '</a>' + (f.size ? ' (' + size(f.size) + ')' : '');
      });
      var art = ART[a.id] ? ART[a.id](a) : '<div class="big-icon" aria-hidden="true">' + iconHTML(a, '') + '</div>';

      var html =
        '<section id="download" class="hero"><div class="wrap">' +
        '<div style="padding-top:28px"><a class="back" href="/#apps">← All apps</a></div>' +
        '<div class="app-hero" style="padding-top:36px"><div class="text">' +
        '<div class="pill-label">' + esc(badge) + '</div>' +
        '<h1 class="app-name">' + esc(a.name) + '</h1>' +
        (a.tagline ? '<p class="app-tag">' + esc(a.tagline) + '</p>' : '') +
        '<p class="app-desc">' + esc(a.description || a.summary) + '</p>' +
        '<div class="row">' + (a.downloads || []).map(function (d, i) { return downloadButton(a, d, i); }).join('') + '</div>' +
        (verBits.length ? '<p class="ver">' + verBits.join(' · ') + '</p>' : '') +
        (others.length ? '<p class="others">Also: ' + others.join(' · ') + '</p>' : '') +
        '</div><div class="art">' + art + '</div></div></div></section>';

      if (a.features && a.features.length) {
        html += '<section id="features" class="wrap sec"><h2 class="h2">' + esc(a.featuresTitle || 'Features') + '</h2>' +
          (a.featuresIntro ? '<p class="sub" style="margin-bottom:40px">' + esc(a.featuresIntro) + '</p>' : '<div style="height:28px"></div>') +
          '<div class="grid3">' + a.features.map(function (f, i) {
            return '<div class="card feat"><div class="n">' + (i < 9 ? '0' : '') + (i + 1) + '</div><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p></div>';
          }).join('') + '</div></section>';
      }
      if (a.install && a.install.length) {
        html += '<section id="install" class="dark"><div class="wrap sec"><h2 class="h2" style="margin-bottom:40px">Install in ' +
          (a.install.length === 3 ? 'three' : a.install.length) + ' steps</h2><div class="grid3 steps">' +
          a.install.map(function (s, i) {
            return '<div><div class="num">' + (i + 1) + '</div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div>';
          }).join('') + '</div></div></section>';
      }
      var rest = apps.filter(function (x) { return x.id !== a.id; });
      html += '<section id="more" class="wrap sec"><h2 class="h2" style="margin-bottom:32px">More apps</h2><div class="grid3">' +
        rest.map(cardHTML).join('') + MORE_CARD + '</div></section>';

      main.innerHTML = html;
      if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
    }).catch(function () {
      main.innerHTML = '<div class="wrap notfound"><p class="sub" style="margin:0 auto">Could not load this page. Please refresh.</p></div>';
    });
  }

  return { home: home, appPage: appPage };
})();
