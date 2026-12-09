(function () {
  'use strict';

  /* ---------- One-ink covers, drawn from each title ---------- */
  var PAL = [
    { l: ['#d93a22', '#fbe9e4'], d: ['#ff6b52', '#2b1713'] },
    { l: ['#2a45d8', '#e7ebfb'], d: ['#8197ff', '#161b33'] },
    { l: ['#8a2f6e', '#f5e8f1'], d: ['#e07ac4', '#2a1525'] },
    { l: ['#a86c00', '#f9efd9'], d: ['#f0b33a', '#2a2111'] },
    { l: ['#0f6f78', '#e2f1f2'], d: ['#4cc3cd', '#10262a'] }
  ];
  var W = 600, H = 400;
  var darkQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function hash(s) {
    var h = 2166136261; s = String(s || '');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
  }
  function f(n) { return Math.round(n * 10) / 10; }

  var MOTIFS = [
    function sun(r) {
      var cx = 170 + r() * 260, cy = 150 + r() * 40, R = 100 + r() * 40, hz = f(cy + R * 0.38);
      var s = '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R) + '" fill="currentColor"/>';
      s += '<rect x="0" y="' + hz + '" width="' + W + '" height="' + f(H - hz) + '" fill="var(--pp)"/>';
      for (var y = hz + 8, k = 0; y < H; k++) { var t = 2 + k * 0.9; s += '<rect x="0" y="' + f(y) + '" width="' + W + '" height="' + f(t) + '" fill="currentColor"/>'; y += t + 7 + k * 0.6; }
      return s;
    },
    function rings(r) {
      var c = [[0, H], [W, H], [0, 0], [W, 0]][Math.floor(r() * 4)], step = 46 + r() * 18, s = '';
      for (var i = 14; i > 0; i--) s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + f(i * step) + '" fill="' + (i % 2 ? 'currentColor' : 'var(--pp)') + '"/>';
      return s;
    },
    function halftone(r) {
      var fx = r() * W, fy = r() * H, g = 22, s = '';
      for (var y = g / 2; y < H; y += g) for (var x = g / 2; x < W; x += g) {
        var rad = (1 - Math.hypot(x - fx, y - fy) / 540) * g * 0.56;
        if (rad > 0.9) s += '<circle cx="' + x + '" cy="' + y + '" r="' + f(rad) + '" fill="currentColor"/>';
      }
      return s;
    },
    function shapes(r) {
      var s = '', cols = [0, 200, 400], rows = [0, 200];
      for (var a = 0; a < 3; a++) for (var b = 0; b < 2; b++) {
        var x = cols[a], y = rows[b], k = Math.floor(r() * 5);
        if (k === 0) s += '<rect x="' + x + '" y="' + y + '" width="200" height="200" fill="currentColor"/>';
        else if (k === 1) s += '<circle cx="' + (x + 100) + '" cy="' + (y + 100) + '" r="88" fill="currentColor"/>';
        else if (k === 2) s += '<path d="M' + x + ' ' + (y + 200) + 'a100 100 0 0 1 200 0z" fill="currentColor"/>';
        else if (k === 3) s += '<path d="M' + x + ' ' + y + 'h200L' + x + ' ' + (y + 200) + 'z" fill="currentColor"/>';
        else s += '<path d="M' + x + ' ' + y + 'a200 200 0 0 1 200 200H' + x + 'z" fill="currentColor" opacity=".55"/>';
      }
      return s;
    },
    function waves(r) {
      var s = '', a = 10 + r() * 16, fr = (1 + r() * 1.6) * Math.PI * 2 / W, ph = r() * 6;
      for (var y = -10, k = 0; y < H + 30; y += 22, k++) {
        var d = 'M-10 ' + y;
        for (var x = 0; x <= W + 20; x += 20) d += 'L' + x + ' ' + f(y + Math.sin(x * fr + ph + k * 0.32) * a);
        s += '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="' + (k % 3 === 0 ? 8 : 3) + '"/>';
      }
      return s;
    },
    function hatch(r) {
      var s = '', cx = 140 + r() * 320, cy = 120 + r() * 160;
      for (var i = -H; i < W + H; i += 15) s += '<path d="M' + i + ' 0L' + (i - H) + ' ' + H + '" stroke="currentColor" stroke-width="3"/>';
      s += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="128" fill="var(--pp)"/>';
      s += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="104" fill="currentColor"/>';
      return s;
    }
  ];

  function paint(el) {
    var seed = el.getAttribute('data-seed') || '', kat = el.getAttribute('data-k') || '', c = el.getAttribute('data-c');
    var idx = c !== null && c !== '' && !isNaN(+c) ? +c : hash(kat ? kat.toLowerCase() : seed);
    var p = PAL[idx % PAL.length][darkQ && darkQ.matches ? 'd' : 'l'];
    el.style.setProperty('--i', p[0]);
    el.style.setProperty('--pp', p[1]);
    if (!el.firstChild) {
      var r = rng(hash(seed) || 7);
      var m = MOTIFS[Math.floor(r() * MOTIFS.length)];
      el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + m(r) + '</svg>';
    }
  }
  var arts = document.querySelectorAll('.art[data-seed]');
  function paintAll() { for (var i = 0; i < arts.length; i++) paint(arts[i]); }
  paintAll();
  if (darkQ) { if (darkQ.addEventListener) darkQ.addEventListener('change', paintAll); else if (darkQ.addListener) darkQ.addListener(paintAll); }

  /* ---------- Reading progress on articles ---------- */
  var bar = document.querySelector('.progress span'), prose = document.querySelector('.post .prose');
  if (bar && prose) {
    var tick = false;
    var upd = function () {
      tick = false;
      var b = prose.getBoundingClientRect(), total = b.height - innerHeight * 0.5;
      var p = total > 0 ? (innerHeight * 0.5 - b.top) / total : 1;
      bar.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(3));
    };
    var req = function () { if (!tick) { tick = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    upd();
  }

  /* ---------- Copy link ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-copy]') : null;
    if (!b) return;
    var label = b.textContent;
    var done = function (msg) { b.textContent = msg; setTimeout(function () { b.textContent = label; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(location.href.split('#')[0]).then(function () { done('Tautan tersalin'); }, function () { done('Salin dari kolom alamat'); });
    } else done('Salin dari kolom alamat');
  });

  /* ---------- Archive filter by rubric (#esai) ---------- */
  var rows = document.querySelectorAll('[data-row]');
  if (rows.length) {
    var chips = document.querySelectorAll('[data-chip]'), groups = document.querySelectorAll('.yr-group'), count = document.getElementById('arsip-n');
    var filter = function () {
      var k = decodeURIComponent(location.hash.slice(1));
      if (k === 'semua') k = '';
      var known = false, n = 0, name = '';
      for (var c = 0; c < chips.length; c++) if (chips[c].getAttribute('data-chip') === k && k) { known = true; name = chips[c].getAttribute('data-name'); }
      if (!known) k = '';
      for (var i = 0; i < rows.length; i++) { var hide = !!k && rows[i].getAttribute('data-row') !== k; rows[i].hidden = hide; if (!hide) n++; }
      for (var g = 0; g < groups.length; g++) groups[g].hidden = !groups[g].querySelector('li:not([hidden])');
      for (var j = 0; j < chips.length; j++) { if (chips[j].getAttribute('data-chip') === k) chips[j].setAttribute('aria-current', 'true'); else chips[j].removeAttribute('aria-current'); }
      if (count) count.textContent = k ? n + ' tulisan di rubrik ' + name + '.' : count.getAttribute('data-total');
    };
    addEventListener('hashchange', filter);
    filter();
  }

  /* ---------- Writing helper (/tulis/) ---------- */
  var form = document.getElementById('tulis');
  if (form) {
    var $ = function (id) { return document.getElementById(id); };
    var d = new Date(), pad = function (x) { return ('0' + x).slice(-2); };
    $('t-tgl').value = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    var slug = function (s) {
      return (s.normalize ? s.normalize('NFD') : s).replace(/[̀-ͯ]/g, '').toLowerCase()
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '') || 'tulisan';
    };
    var q = function (s) { return '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; };
    var name = function () { return ($('t-tgl').value || '') + '-' + slug($('t-judul').value.trim()) + '.md'; };
    var show = function () { $('t-file').textContent = $('t-judul').value.trim() ? 'File baru: _posts/' + name() : ''; };
    form.addEventListener('input', show);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = $('t-judul').value.trim(), kat = $('t-kat').value.trim(), ring = $('t-ring').value.trim().replace(/\s+/g, ' ');
      if (!t) { $('t-file').textContent = 'Judulnya belum diisi.'; $('t-judul').focus(); return; }
      if (!$('t-tgl').value) { $('t-file').textContent = 'Tanggalnya belum diisi.'; $('t-tgl').focus(); return; }
      var repo = form.getAttribute('data-repo'), br = form.getAttribute('data-branch') || 'main';
      if (!repo) { $('t-file').textContent = 'Alamat repository belum terbaca. Halaman ini berfungsi setelah web online di GitHub Pages.'; return; }
      var body = '---\ntitle: ' + q(t) + '\n' + (kat ? 'kategori: ' + q(kat) + '\n' : '') + (ring ? 'ringkasan: ' + q(ring) + '\n' : '') +
        '---\n\nTulis isi tulisanmu di sini. Baris kosong memisahkan paragraf.\n';
      location.href = 'https://github.com/' + repo + '/new/' + encodeURIComponent(br) + '/_posts?filename=' + encodeURIComponent(name()) + '&value=' + encodeURIComponent(body);
    });
  }
})();
