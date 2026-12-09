(function () {
  'use strict';

  /* ---------- Cloth covers stamped in gold foil, drawn from each title ----------
     One deep cloth colour per rubric (data-c = order of first use), one fine-line motif per title.
     Foil is a metallic gradient; the stamped double frame is drawn in CSS so it fits every crop. */
  var PAL = [
    ['#1f3b33', '#d4b26a'], // hijau hutan
    ['#5a1f24', '#d9b779'], // merah anggur
    ['#1b2741', '#cfae6c'], // biru malam
    ['#3a2337', '#d6b47a'], // plum
    ['#2a2621', '#cdaa66'], // arang
    ['#20393f', '#d2b06d']  // hijau laut
  ];
  var W = 600, H = 400, uid = 0;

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
  function mix(hex, to, t) {
    var a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16), o = '#';
    for (var k = 16; k >= 0; k -= 8) {
      var x = Math.round(((a >> k) & 255) * (1 - t) + ((b >> k) & 255) * t);
      o += ('0' + x.toString(16)).slice(-2);
    }
    return o;
  }
  function line(x0, y0, x1, y1, w) { return '<path d="M' + f(x0) + ' ' + f(y0) + 'L' + f(x1) + ' ' + f(y1) + '" stroke-width="' + w + '"/>'; }
  function moon(cx, cy, R, rx, right, gibbous) {
    var s1 = right ? 1 : 0, s2 = right ? (gibbous ? 1 : 0) : (gibbous ? 0 : 1);
    return 'M' + f(cx) + ' ' + f(cy - R) + 'A' + R + ' ' + R + ' 0 0 ' + s1 + ' ' + f(cx) + ' ' + f(cy + R) + 'A' + f(rx) + ' ' + R + ' 0 0 ' + s2 + ' ' + f(cx) + ' ' + f(cy - R) + 'Z';
  }

  /* each motif returns strokes in foil (the group sets stroke); F = foil fill, G = cloth fill */
  var MOTIFS = [
    function sunrise(r, F) {
      var hz = 232 + r() * 34, R = 70 + r() * 30, s = '';
      s += '<path d="M' + f(300 - R) + ' ' + f(hz) + 'A' + f(R) + ' ' + f(R) + ' 0 0 1 ' + f(300 + R) + ' ' + f(hz) + '" stroke-width="1.6"/>';
      s += '<path d="M' + f(300 - R + 9) + ' ' + f(hz) + 'A' + f(R - 9) + ' ' + f(R - 9) + ' 0 0 1 ' + f(300 + R - 9) + ' ' + f(hz) + '" stroke-width=".8"/>';
      for (var a = 1; a < 24; a++) {
        var t = Math.PI + a * Math.PI / 24, r0 = R + 12, l = (a % 2 ? 20 : 40) + r() * 6;
        s += line(300 + Math.cos(t) * r0, hz + Math.sin(t) * r0, 300 + Math.cos(t) * (r0 + l), hz + Math.sin(t) * (r0 + l), a % 2 ? .8 : 1.3);
      }
      s += line(40, hz, 560, hz, 1.2);
      for (var k = 1; k <= 4; k++) { var w = R * (1.7 - k * .32); s += line(300 - w, hz + k * 12, 300 + w, hz + k * 12, f(1.2 - k * .2)); }
      return s;
    },
    function rings(r, F) {
      var cx = 300 + (r() - .5) * 90, cy = 200, st = 12 + r() * 5, n = 7 + Math.floor(r() * 4), s = '';
      for (var i = 1; i <= n; i++) s += '<circle cx="' + f(cx) + '" cy="' + cy + '" r="' + f(i * st) + '" stroke-width="' + (i === n ? 1.6 : (i % 2 ? .7 : 1.1)) + '"/>';
      if (r() < .5) { var ox = cx + n * st * .9; for (var j = 1; j <= n; j += 2) s += '<circle cx="' + f(ox) + '" cy="' + cy + '" r="' + f(j * st) + '" stroke-width=".6" stroke-dasharray="2 5"/>'; }
      s += '<circle cx="' + f(cx) + '" cy="' + cy + '" r="4" fill="' + F + '" stroke="none"/>';
      return s;
    },
    function moons(r, F) {
      var PH = [[0, 0, 0], [.62, 1, 0], [0, 1, 1], [.62, 1, 1], [1, 1, 2], [.62, 0, 1], [0, 0, 1], [.62, 0, 0]];
      var n = r() < .5 ? 5 : 7, R = n === 5 ? 27 : 22, gap = n === 5 ? 86 : 68, st = Math.floor(r() * 8), cy = 200, s = '';
      var x0 = 300 - gap * (n - 1) / 2;
      s += line(x0 - 40, cy - R - 26, 300 + gap * (n - 1) / 2 + 40, cy - R - 26, .7) + line(x0 - 40, cy + R + 26, 300 + gap * (n - 1) / 2 + 40, cy + R + 26, .7);
      for (var i = 0; i < n; i++) {
        var p = PH[(st + i) % 8], cx = x0 + i * gap;
        s += '<circle cx="' + f(cx) + '" cy="' + cy + '" r="' + R + '" stroke-width=".9"/>';
        if (p[2] === 2) s += '<circle cx="' + f(cx) + '" cy="' + cy + '" r="' + (R - 3) + '" fill="' + F + '" stroke="none"/>';
        else if (p[0] || p[1] || p[2]) s += '<path d="' + moon(cx, cy, R - 3, (R - 3) * p[0], !!p[1], !!p[2]) + '" fill="' + F + '" stroke="none"/>';
      }
      return s;
    },
    function waves(r, F) {
      var s = '', a = 7 + r() * 6, fr = (1.2 + r() * 1.4) * Math.PI * 2 / W, ph = r() * 6, top = 192 + r() * 26;
      for (var k = 0; k < 11; k++) {
        var y = top + k * 14, d = 'M-10 ' + f(y);
        for (var x = 0; x <= W + 20; x += 12) d += 'L' + x + ' ' + f(y + Math.sin(x * fr + ph + k * .45) * a * (1 - k * .04));
        s += '<path d="' + d + '" stroke-width="' + (k % 4 === 0 ? 1.4 : .7) + '"/>';
      }
      var mx = 170 + r() * 260, my = top - 70;
      s += '<circle cx="' + f(mx) + '" cy="' + f(my) + '" r="30" stroke-width="1.2"/><circle cx="' + f(mx) + '" cy="' + f(my) + '" r="22" fill="' + F + '" stroke="none"/>';
      return s;
    },
    function deco(r, F) {
      var cx = 300, cy = 296 + r() * 22, n = 18 + Math.floor(r() * 8), RR = [58, 118, 178, 228], a0 = Math.PI * 1.07, a1 = Math.PI * 1.93, s = '';
      for (var i = 0; i <= n; i++) { var t = a0 + (a1 - a0) * i / n; s += line(cx + Math.cos(t) * RR[0], cy + Math.sin(t) * RR[0], cx + Math.cos(t) * RR[3], cy + Math.sin(t) * RR[3], .7); }
      for (var j = 0; j < RR.length; j++) {
        var q = RR[j];
        s += '<path d="M' + f(cx + Math.cos(a0) * q) + ' ' + f(cy + Math.sin(a0) * q) + 'A' + q + ' ' + q + ' 0 0 1 ' + f(cx + Math.cos(a1) * q) + ' ' + f(cy + Math.sin(a1) * q) + '" stroke-width="' + (j === 3 ? 1.6 : 1) + '"/>';
      }
      s += '<path d="M' + (cx - 30) + ' ' + f(cy) + 'A30 30 0 0 1 ' + (cx + 30) + ' ' + f(cy) + 'Z" fill="' + F + '" stroke="none"/>';
      s += line(56, cy, 544, cy, 1.2);
      return s;
    },
    function lattice(r, F, G) {
      var g = 34 + Math.floor(r() * 12), s = '<g stroke-width=".55" opacity=".55">';
      for (var i = -H; i < W + H; i += g) s += '<path d="M' + i + ' 0L' + (i + H) + ' ' + H + '"/><path d="M' + i + ' ' + H + 'L' + (i + H) + ' 0"/>';
      s += '</g>';
      var cx = 300, cy = 200, m = 64 + r() * 10, q = m * .62, pts = [];
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(m + 10) + '" fill="' + G + '" stroke="none"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f(m) + '" stroke-width="1.4"/><circle cx="' + cx + '" cy="' + cy + '" r="' + f(m - 7) + '" stroke-width=".6"/>';
      for (var k = 0; k < 16; k++) { var t = -Math.PI / 2 + k * Math.PI / 8, rr = k % 2 ? q * .42 : q; pts.push(f(cx + Math.cos(t) * rr) + ',' + f(cy + Math.sin(t) * rr)); }
      s += '<polygon points="' + pts.join(' ') + '" stroke-width="1"/><circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + F + '" stroke="none"/>';
      return s;
    }
  ];

  function paint(el) {
    if (el.firstChild) return;
    var seed = el.getAttribute('data-seed') || '', kat = el.getAttribute('data-k') || '', c = el.getAttribute('data-c');
    var idx = c !== null && c !== '' && !isNaN(+c) ? +c : hash(kat ? kat.toLowerCase() : seed);
    var p = PAL[idx % PAL.length], id = 'foil' + (++uid), F = 'url(#' + id + ')';
    el.style.setProperty('--pp', p[0]);
    el.style.setProperty('--i', p[1]);
    var r = rng(hash(seed) || 7), m = MOTIFS[Math.floor(r() * MOTIFS.length)];
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + W + '" y2="' + H + '">' +
      '<stop offset="0" stop-color="' + mix(p[1], '#000000', .28) + '"/><stop offset=".42" stop-color="' + mix(p[1], '#ffffff', .42) + '"/>' +
      '<stop offset=".58" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + mix(p[1], '#000000', .32) + '"/></linearGradient></defs>' +
      '<g fill="none" stroke="' + F + '" stroke-linecap="round">' + m(r, F, p[0]) + '</g></svg>';
  }
  var arts = document.querySelectorAll('.art[data-seed]');
  for (var ai = 0; ai < arts.length; ai++) paint(arts[ai]);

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
