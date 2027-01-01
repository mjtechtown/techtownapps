/* TechTown Apps — theme, language, app list and app pages (data: apps.json + releases.json) */
var TT = (function () {
  /* ---------------- words ---------------- */
  var T = {
    en: {
      'nav.apps': 'All apps', 'nav.safe': 'Is it safe?', 'nav.about': 'About',
      'nav.features': 'Features', 'nav.install': 'How to install', 'nav.more': 'More apps', 'nav.download': 'Download',
      'hero.pill': 'The official app store of MJ Tech Town',
      'hero.h1': 'Free apps for Windows and Android, made by Juwel',
      'hero.lead': 'Every app here is built by me, free to use, and shared with my YouTube and Facebook community. Pick an app, download it, and start using it in minutes.',
      'hero.browse': 'Browse apps', 'hero.watch': 'Watch the tutorials',
      'tick.free': 'Always free', 'tick.mine': 'Made by me, not copied', 'tick.direct': 'Downloads straight from this site',
      'apps.h': 'All apps', 'apps.sub': 'Click an app to see what it does and download it.',
      'f.all': 'All', 'p.windows': 'Windows', 'p.android': 'Android', 'f.label': 'Filter by platform',
      'apps.loading': 'Loading apps…', 'apps.error': 'Could not load the app list. Please refresh the page.',
      'apps.none': 'No {p} apps yet.',
      'card.view': 'View app →', 'card.soon': 'Coming soon',
      'more.h': 'More apps on the way', 'more.p': 'Follow on YouTube or Telegram to hear when a new app is out.', 'more.link': 'Join the Telegram channel',
      'safe.h': 'Is it safe to install?',
      'safe.p': 'These apps are not on the Play Store or Microsoft Store, so your phone or PC may show a warning the first time. That is normal for apps downloaded from a website.',
      'safe.1k': 'Only from here', 'safe.1h': 'Download from this site only', 'safe.1p': 'techtownapps.pages.dev is the only official place. Copies on other sites may be changed.',
      'safe.2k': 'Android', 'safe.2h': '"Install unknown apps"', 'safe.2p': 'When asked, allow your browser or file manager to install apps, then tap Install.',
      'safe.3k': 'Windows', 'safe.3h': '"Windows protected your PC"', 'safe.3p': 'If this blue box appears, click More info, then Run anyway.',
      'about.k': 'About', 'about.h': 'TechTown Apps is the official app store of MJ Tech Town',
      'about.p': 'Created and run by Juwel. Every app here is free, made by me, and shared with my YouTube and Facebook community.',
      'about.fb': 'Facebook page', 'about.tg': 'Telegram channel',
      'foot.priv': 'Privacy', 'title.priv': 'Fusonity privacy policy — TechTown Apps', 'title.privkb': 'KhamarBoi privacy policy — TechTown Apps', 'app.priv': 'Privacy policy',
      'foot.by': 'by MJ Tech Town · Made by Juwel',
      'theme.label': 'Dark theme', 'lang.label': 'বাংলা',
      'app.back': '← All apps', 'app.free': 'Free', 'app.soonBadge': 'Coming soon',
      'app.version': 'Version {v}', 'app.updated': 'Updated {d}', 'app.also': 'Also:',
      'app.btnSoon': 'Coming soon', 'app.features': 'Features', 'app.steps': 'Install in {n} steps', 'app.three': 'three',
      'app.more': 'More apps', 'app.loading': 'Loading…',
      'nf.app': 'App not found', 'nf.appP': 'This app does not exist or was moved.', 'nf.see': 'See all apps',
      'nf.page': 'Page not found', 'nf.pageP': 'This page does not exist. The apps are on the home page.',
      'err.page': 'Could not load this page. Please refresh.',
      'title.home': 'TechTown Apps — free apps by MJ Tech Town', 'title.nf': 'Page not found — TechTown Apps',
      'title.appNf': 'App not found — TechTown Apps'
    },
    bn: {
      'nav.apps': 'সব অ্যাপ', 'nav.safe': 'নিরাপদ কি?', 'nav.about': 'পরিচিতি',
      'nav.features': 'ফিচার', 'nav.install': 'যেভাবে ইনস্টল করবেন', 'nav.more': 'আরও অ্যাপ', 'nav.download': 'ডাউনলোড',
      'hero.pill': 'MJ Tech Town-এর অফিশিয়াল অ্যাপ স্টোর',
      'hero.h1': 'জুয়েলের বানানো উইন্ডোজ ও অ্যান্ড্রয়েডের ফ্রি অ্যাপ',
      'hero.lead': 'এখানের প্রতিটি অ্যাপ আমার নিজের বানানো, ব্যবহার সম্পূর্ণ ফ্রি, আর আমার YouTube ও Facebook কমিউনিটির জন্য শেয়ার করা। একটা অ্যাপ বেছে নিন, ডাউনলোড করুন, আর কয়েক মিনিটেই ব্যবহার শুরু করুন।',
      'hero.browse': 'অ্যাপগুলো দেখুন', 'hero.watch': 'টিউটোরিয়াল দেখুন',
      'tick.free': 'সবসময় ফ্রি', 'tick.mine': 'নিজের বানানো, কপি করা নয়', 'tick.direct': 'সরাসরি এই সাইট থেকে ডাউনলোড',
      'apps.h': 'সব অ্যাপ', 'apps.sub': 'কোনো অ্যাপে ক্লিক করে দেখুন সেটা কী করে, তারপর ডাউনলোড করুন।',
      'f.all': 'সব', 'p.windows': 'উইন্ডোজ', 'p.android': 'অ্যান্ড্রয়েড', 'f.label': 'প্ল্যাটফর্ম অনুযায়ী দেখুন',
      'apps.loading': 'অ্যাপ লোড হচ্ছে…', 'apps.error': 'অ্যাপের তালিকা লোড হয়নি। পেজটা রিফ্রেশ করুন।',
      'apps.none': 'এখনো কোনো {p} অ্যাপ নেই।',
      'card.view': 'অ্যাপ দেখুন →', 'card.soon': 'শীঘ্রই আসছে',
      'more.h': 'আরও অ্যাপ আসছে', 'more.p': 'নতুন অ্যাপ এলে জানতে YouTube বা Telegram-এ যুক্ত থাকুন।', 'more.link': 'টেলিগ্রাম চ্যানেলে যোগ দিন',
      'safe.h': 'ইনস্টল করা কি নিরাপদ?',
      'safe.p': 'এই অ্যাপগুলো Play Store বা Microsoft Store-এ নেই, তাই প্রথমবার আপনার ফোন বা পিসি একটা সতর্কবার্তা দেখাতে পারে। ওয়েবসাইট থেকে নামানো অ্যাপে এটা স্বাভাবিক।',
      'safe.1k': 'শুধু এখান থেকে', 'safe.1h': 'শুধু এই সাইট থেকেই ডাউনলোড করুন', 'safe.1p': 'techtownapps.pages.dev-ই একমাত্র অফিশিয়াল জায়গা। অন্য সাইটের কপি বদলানো থাকতে পারে।',
      'safe.2k': 'অ্যান্ড্রয়েড', 'safe.2h': '"Install unknown apps"', 'safe.2p': 'জিজ্ঞেস করলে আপনার ব্রাউজার বা ফাইল ম্যানেজারকে অ্যাপ ইনস্টলের অনুমতি দিন, তারপর Install চাপুন।',
      'safe.3k': 'উইন্ডোজ', 'safe.3h': '"Windows protected your PC"', 'safe.3p': 'এই নীল বক্সটা এলে More info, তারপর Run anyway চাপুন।',
      'about.k': 'পরিচিতি', 'about.h': 'TechTown Apps হলো MJ Tech Town-এর অফিশিয়াল অ্যাপ স্টোর',
      'about.p': 'তৈরি ও পরিচালনা করেন জুয়েল। এখানের সব অ্যাপ ফ্রি, আমার নিজের বানানো, আর আমার YouTube ও Facebook কমিউনিটির সাথে শেয়ার করা।',
      'about.fb': 'ফেসবুক পেজ', 'about.tg': 'টেলিগ্রাম চ্যানেল',
      'foot.priv': 'প্রাইভেসি', 'title.priv': 'Fusonity প্রাইভেসি পলিসি — TechTown Apps', 'title.privkb': 'KhamarBoi প্রাইভেসি পলিসি — TechTown Apps', 'app.priv': 'প্রাইভেসি পলিসি',
      'foot.by': 'MJ Tech Town · বানিয়েছেন জুয়েল',
      'theme.label': 'ডার্ক থিম', 'lang.label': 'বাংলা',
      'app.back': '← সব অ্যাপ', 'app.free': 'ফ্রি', 'app.soonBadge': 'শীঘ্রই আসছে',
      'app.version': 'ভার্সন {v}', 'app.updated': 'আপডেট {d}', 'app.also': 'আরও:',
      'app.btnSoon': 'শীঘ্রই আসছে', 'app.features': 'ফিচার', 'app.steps': '{n} ধাপে ইনস্টল', 'app.three': 'তিন',
      'app.more': 'আরও অ্যাপ', 'app.loading': 'লোড হচ্ছে…',
      'nf.app': 'অ্যাপ পাওয়া যায়নি', 'nf.appP': 'এই অ্যাপটি নেই বা সরানো হয়েছে।', 'nf.see': 'সব অ্যাপ দেখুন',
      'nf.page': 'পেজ পাওয়া যায়নি', 'nf.pageP': 'এই পেজটি নেই। অ্যাপগুলো হোম পেজে আছে।',
      'err.page': 'পেজটা লোড হয়নি। রিফ্রেশ করুন।',
      'title.home': 'TechTown Apps — MJ Tech Town-এর ফ্রি অ্যাপ', 'title.nf': 'পেজ পাওয়া যায়নি — TechTown Apps',
      'title.appNf': 'অ্যাপ পাওয়া যায়নি — TechTown Apps'
    }
  };
  var root = document.documentElement;
  function lang() { return root.lang === 'bn' ? 'bn' : 'en'; }
  function t(k, vars) {
    var s = (T[lang()][k] != null ? T[lang()][k] : T.en[k]) || k;
    if (vars) for (var v in vars) s = s.replace('{' + v + '}', vars[v]);
    return s;
  }
  var BN_DIGITS = '০১২৩৪৫৬৭৮৯';
  function num(n) { var s = String(n); return lang() === 'bn' ? s.replace(/[0-9]/g, function (d) { return BN_DIGITS[d]; }) : s; }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* ---------------- theme + language switches ---------------- */
  var rerender = function () {};
  function applyStatic() {
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute('data-i18n'));
    var lab = document.querySelectorAll('[data-i18n-label]');
    for (var j = 0; j < lab.length; j++) lab[j].setAttribute('aria-label', t(lab[j].getAttribute('data-i18n-label')));
    var tk = document.body.getAttribute('data-title');
    if (tk) document.title = t(tk);
  }
  function syncSwitches() {
    var th = document.querySelector('.theme-sw'), ln = document.querySelector('.lang-sw');
    if (th) th.setAttribute('aria-checked', root.getAttribute('data-theme') === 'dark' ? 'true' : 'false');
    if (ln) ln.setAttribute('aria-checked', lang() === 'bn' ? 'true' : 'false');
  }
  function setTheme(x, save) { root.setAttribute('data-theme', x); if (save) store('tt-theme', x); syncSwitches(); }
  function setLang(x) { root.lang = x; store('tt-lang', x); applyStatic(); syncSwitches(); rerender(); }
  function initChrome() {
    var th = document.querySelector('.theme-sw'), ln = document.querySelector('.lang-sw');
    if (th) th.addEventListener('click', function () { setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true); });
    if (ln) ln.addEventListener('click', function () { setLang(lang() === 'bn' ? 'en' : 'bn'); });
    if (window.matchMedia) {
      var mq = matchMedia('(prefers-color-scheme: dark)');
      var follow = function (e) { if (!read('tt-theme')) setTheme(e.matches ? 'dark' : 'light', false); };
      if (mq.addEventListener) mq.addEventListener('change', follow); else if (mq.addListener) mq.addListener(follow);
    }
    applyStatic(); syncSwitches();
  }

  /* ---------------- data ---------------- */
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
  function L(a, f) { return lang() === 'bn' && a.bn && a.bn[f] != null ? a.bn[f] : a[f]; }
  function plat(p) { return t('p.' + p); }
  function getJSON(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }
  var loaded = null;
  function load() {
    if (loaded) return loaded;
    loaded = Promise.all([
      getJSON('/apps.json'),
      getJSON('/releases.json').catch(function () { return { apps: {} }; })
    ]).then(function (res) {
      var rel = (res[1] && res[1].apps) || {};
      return (res[0].apps || []).filter(function (a) { return a.status !== 'hidden'; }).map(function (a) {
        a.release = rel[a.id] || null;
        return a;
      });
    });
    return loaded;
  }
  function iconHTML(a, cls) {
    return a.icon
      ? '<img class="' + (cls || 'icon') + '" src="' + esc(a.icon) + '" alt="">'
      : '<div class="icon-ph" aria-hidden="true">' + esc(a.name.charAt(0)) + '</div>';
  }
  function cardHTML(a) {
    var live = a.status === 'live';
    var meta = a.platforms.map(plat).join(' + ');
    if (live && a.release && a.release.version) meta += ' · v' + esc(a.release.version);
    var tags = a.platforms.map(function (p) { return '<span class="tag">' + esc(plat(p)) + '</span>'; }).join('');
    var right = live ? '<span class="more">' + esc(t('card.view')) + '</span>' : '<span class="soon">' + esc(t('card.soon')) + '</span>';
    var inner =
      '<div class="card-top">' + iconHTML(a) +
      '<div><h3>' + esc(a.name) + '</h3><div class="meta">' + esc(meta) + '</div></div></div>' +
      '<p>' + esc(L(a, 'summary')) + '</p>' +
      '<div class="card-foot"><div class="tags">' + tags + '</div>' + right + '</div>';
    return live
      ? '<a class="card" href="/apps/' + esc(a.slug || a.id) + '">' + inner + '</a>'
      : '<div class="card">' + inner + '</div>';
  }
  function moreCard() {
    return '<div class="card card-dashed">' +
      '<div class="plus" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></div>' +
      '<h3 style="font-size:19px;margin:0 0 6px">' + esc(t('more.h')) + '</h3>' +
      '<p>' + esc(t('more.p')) + '</p>' +
      '<a href="https://t.me/+D6ckBja6FNA4MDg9" style="font-weight:600;font-size:15px">' + esc(t('more.link')) + '</a></div>';
  }

  /* ---------------- home ---------------- */
  function home() {
    initChrome();
    var grid = document.getElementById('grid');
    var buttons = document.querySelectorAll('.filter');
    var apps = null;
    var filter = 'all';
    function draw() {
      if (!apps) { grid.innerHTML = '<p class="empty">' + esc(t('apps.loading')) + '</p>'; return; }
      var list = apps.filter(function (a) { return filter === 'all' || a.platforms.indexOf(filter) !== -1; });
      grid.innerHTML = (list.length ? list.map(cardHTML).join('') : '<p class="empty">' + esc(t('apps.none', { p: plat(filter) })) + '</p>') + moreCard();
    }
    rerender = draw;
    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener('click', function () {
        filter = b.getAttribute('data-f');
        Array.prototype.forEach.call(buttons, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        draw();
      });
    });
    draw();
    load().then(function (a) { apps = a; draw(); }).catch(function () {
      grid.innerHTML = '<p class="empty">' + esc(t('apps.error')) + '</p>';
    });
  }

  /* ---------------- app page ---------------- */
  function mdArt(icon) {
    return '<div class="md-art" aria-hidden="true">' +
      '<div class="md-pc"><div class="md-bar"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><span style="margin-left:8px">Fusonity</span></div>' +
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
  function arArt(icon) {
    return '<div class="ar-art" aria-hidden="true"><div class="ar-phone"><div class="ar-screen">' +
      '<div class="hd"><img src="' + esc(icon) + '" alt="">Auto Reloader</div>' +
      '<div class="ar-ring"><b>00:25</b><span>next reload</span></div>' +
      '<div class="ar-row"><i></i><s></s></div><div class="ar-row"><i style="background:#7A6A6E"></i><s></s></div>' +
      '<div class="ar-btn"></div></div></div></div>';
  }
  function kbArt() {
    return '<div class="ar-art" aria-hidden="true"><div class="ar-phone kb-phone"><img src="/assets/apps/khamarboi-' + lang() + '.webp" alt=""></div></div>';
  }
  var ART = { khamarboi: kbArt, multidesk: function (a) { return mdArt(a.icon); }, autoreloader: function (a) { return arArt(a.icon); } };

  function downloadButton(a, d, i) {
    var f = a.release && a.release.files && a.release.files[d.key];
    var cls = i === 0 ? 'btn btn-blue' : 'btn btn-light';
    var icon = d.key.indexOf('android') === 0
      ? '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>'
      : '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>';
    var sub = f ? esc(d.kind) + (f.size ? ' · ' + size(f.size) : '') : esc(t('app.btnSoon'));
    var label = '<span class="two"><span class="t">' + esc(d.label) + '</span><span class="s">' + sub + '</span></span>';
    return f
      ? '<a class="' + cls + '" href="/download/' + esc(a.slug || a.id) + '/' + esc(d.key) + '" download>' + icon + label + '</a>'
      : '<span class="' + cls + '" aria-disabled="true">' + icon + label + '</span>';
  }

  function appPage() {
    initChrome();
    var main = document.getElementById('page');
    var path = location.pathname.replace(/\/+$/, '');
    var id = decodeURIComponent(path.split('/').pop() || '');
    if (id === 'app.html' || id === 'app') id = new URLSearchParams(location.search).get('id') || '';
    var firstDraw = true;
    function draw(apps) {
      var a = apps.filter(function (x) { return x.id === id || x.slug === id; })[0];
      if (!a) {
        document.title = t('title.appNf');
        main.innerHTML = '<div class="wrap notfound"><h1 class="h2">' + esc(t('nf.app')) + '</h1><p class="sub" style="margin:0 auto 24px">' + esc(t('nf.appP')) + '</p><a class="btn btn-blue" href="/#apps">' + esc(t('nf.see')) + '</a></div>';
        return;
      }
      var tagline = L(a, 'tagline');
      document.title = a.name + ' — ' + (tagline || 'TechTown Apps') + ' | TechTown Apps';
      var md = document.querySelector('meta[name=description]');
      if (md) md.setAttribute('content', L(a, 'description') || L(a, 'summary') || '');

      var r = a.release;
      var platText = a.platforms.map(plat).join(' + ');
      var badge = (a.status === 'soon' ? t('app.soonBadge') : t('app.free')) + ' · ' + platText;
      var verBits = [];
      if (r && r.version) verBits.push(esc(t('app.version', { v: r.version })));
      if (r && r.date) verBits.push(esc(t('app.updated', { d: r.date })));
      if (L(a, 'requirements')) verBits.push(esc(L(a, 'requirements')));
      var others = (L(a, 'otherDownloads') || []).filter(function (d) { return r && r.files && r.files[d.key]; }).map(function (d) {
        var f = r.files[d.key];
        return '<a href="/download/' + esc(a.slug || a.id) + '/' + esc(d.key) + '" download>' + esc(d.label) + '</a>' + (f.size ? ' (' + size(f.size) + ')' : '');
      });
      var art = ART[a.id] ? ART[a.id](a) : '<div class="big-icon" aria-hidden="true">' + iconHTML(a, '') + '</div>';

      var html =
        '<section id="download" class="hero"><div class="wrap">' +
        '<div style="padding-top:28px"><a class="back" href="/#apps">' + esc(t('app.back')) + '</a></div>' +
        '<div class="app-hero" style="padding-top:36px"><div class="text">' +
        '<div class="pill-label">' + esc(badge) + '</div>' +
        '<h1 class="app-name">' + esc(a.name) + '</h1>' +
        (tagline ? '<p class="app-tag">' + esc(tagline) + '</p>' : '') +
        '<p class="app-desc">' + esc(L(a, 'description') || L(a, 'summary')) + '</p>' +
        '<div class="row">' + (L(a, 'downloads') || []).map(function (d, i) { return downloadButton(a, d, i); }).join('') + '</div>' +
        (verBits.length ? '<p class="ver">' + verBits.join(' · ') + '</p>' : '') +
        (others.length ? '<p class="others">' + esc(t('app.also')) + ' ' + others.join(' · ') + '</p>' : '') +
        (a.privacy ? '<p class="others"><a href="' + esc(a.privacy) + '">' + esc(t('app.priv')) + '</a></p>' : '') +
        '</div><div class="art">' + art + '</div></div></div></section>';

      var feats = L(a, 'features') || [];
      if (feats.length) {
        var intro = L(a, 'featuresIntro');
        html += '<section id="features" class="wrap sec"><h2 class="h2">' + esc(L(a, 'featuresTitle') || t('app.features')) + '</h2>' +
          (intro ? '<p class="sub" style="margin-bottom:40px">' + esc(intro) + '</p>' : '<div style="height:28px"></div>') +
          '<div class="grid3">' + feats.map(function (f, i) {
            // "group" is optional: a small heading before the first card of each group
            var head = f.group && (!i || feats[i - 1].group !== f.group) ? '<h3 class="feat-group">' + esc(f.group) + '</h3>' : '';
            return head + '<div class="card feat"><div class="n">' + num((i < 9 ? '0' : '') + (i + 1)) + '</div><h3>' + esc(f.title) + '</h3><p>' + esc(f.text) + '</p></div>';
          }).join('') + '</div></section>';
      }
      var steps = L(a, 'install') || [];
      if (steps.length) {
        html += '<section id="install" class="dark"><div class="wrap sec"><h2 class="h2" style="margin-bottom:40px;color:#fff">' +
          esc(t('app.steps', { n: steps.length === 3 ? t('app.three') : num(steps.length) })) + '</h2><div class="grid3 steps">' +
          steps.map(function (s, i) {
            return '<div><div class="num">' + num(i + 1) + '</div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div>';
          }).join('') + '</div></div></section>';
      }
      var rest = apps.filter(function (x) { return x.id !== a.id; });
      html += '<section id="more" class="wrap sec"><h2 class="h2" style="margin-bottom:32px">' + esc(t('app.more')) + '</h2><div class="grid3">' +
        rest.map(cardHTML).join('') + moreCard() + '</div></section>';

      main.innerHTML = html;
      if (firstDraw && location.hash) { var tg = document.getElementById(location.hash.slice(1)); if (tg) tg.scrollIntoView(); }
      firstDraw = false;
    }
    main.innerHTML = '<div class="wrap notfound"><p class="sub" style="margin:0 auto">' + esc(t('app.loading')) + '</p></div>';
    load().then(function (apps) {
      rerender = function () { draw(apps); };
      draw(apps);
    }).catch(function () {
      main.innerHTML = '<div class="wrap notfound"><p class="sub" style="margin:0 auto">' + esc(t('err.page')) + '</p></div>';
    });
  }

  return { home: home, appPage: appPage, plain: initChrome };
})();
