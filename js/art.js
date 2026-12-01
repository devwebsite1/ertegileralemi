/* «Ертегілер әлемі» — SVG иллюстрациялар: логотип, Сүйкімді Пингвин, сахналар, арнайы белгішелер */
(function () {
  'use strict';
  var A = (window.EA = window.EA || {}).art = {};
  var uid = 0;
  function nid(p) { uid += 1; return p + uid; }
  function rnd(seed) { var s = seed || 1; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  /* ───────── Арнайы белгішелер (viewBox 0 0 100 100) ───────── */
  A.icons = {
    bauyrsaq:
      '<defs><radialGradient id="g-bq" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffe2a0"/><stop offset=".5" stop-color="#eba64a"/><stop offset="1" stop-color="#b8681c"/></radialGradient></defs>' +
      '<path d="M14 54C12 33 28 16 50 16s39 15 37 38c-2 22-17 32-37 32S16 76 14 54z" fill="url(#g-bq)"/>' +
      '<path d="M27 38c6-9 15-13 25-13" stroke="#fff4cf" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>' +
      '<circle cx="38" cy="52" r="5.5" fill="#3a2211"/><circle cx="62" cy="52" r="5.5" fill="#3a2211"/>' +
      '<circle cx="39.8" cy="50.2" r="1.9" fill="#fff"/><circle cx="63.8" cy="50.2" r="1.9" fill="#fff"/>' +
      '<path d="M41 64q9 8 18 0" stroke="#3a2211" stroke-width="3.6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="29" cy="63" rx="5.5" ry="4" fill="#ff7f6e" opacity=".55"/><ellipse cx="71" cy="63" rx="5.5" ry="4" fill="#ff7f6e" opacity=".55"/>',
    turnip:
      '<path d="M48 30C40 16 28 10 20 12c4 9 13 16 26 21z" fill="#4cb050"/><path d="M52 30c4-15 14-22 24-22-2 10-10 18-22 24z" fill="#3e9e44"/><path d="M50 32c-1-13 2-22 8-27 3 9 0 18-6 28z" fill="#5cc45f"/>' +
      '<defs><radialGradient id="g-tn" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff7b0"/><stop offset=".6" stop-color="#ffd23f"/><stop offset="1" stop-color="#e8a316"/></radialGradient></defs>' +
      '<path d="M50 30c22 0 34 15 32 33-2 15-15 25-32 33C33 88 20 78 18 63c-2-18 10-33 32-33z" fill="url(#g-tn)"/>' +
      '<path d="M50 96l-3 4h6z" fill="#c98b12"/><path d="M33 50c3-6 8-9 14-10" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6" fill="none"/>',
    saqa:
      '<defs><linearGradient id="g-sq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a6"/><stop offset=".45" stop-color="#ffc928"/><stop offset="1" stop-color="#c88a06"/></linearGradient></defs>' +
      '<path d="M22 34c0-10 8-16 16-14 5 1 8 5 12 5s7-4 12-5c8-2 16 4 16 14 0 7-5 11-5 16s5 9 5 16c0 10-8 16-16 14-5-1-8-5-12-5s-7 4-12 5c-8 2-16-4-16-14 0-7 5-11 5-16s-5-9-5-16z" fill="url(#g-sq)" stroke="#b07a05" stroke-width="2"/>' +
      '<ellipse cx="50" cy="50" rx="9" ry="13" fill="#ffe680" stroke="#c99a10" stroke-width="2"/><path d="M33 30c4-3 8-3 11 0" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8"/>' +
      '<path d="M72 18l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff" opacity=".9"/>',
    yurt:
      '<path d="M10 62c4-24 22-40 40-40s36 16 40 40z" fill="#fbf6ea" stroke="#d9cdb3" stroke-width="2"/>' +
      '<path d="M44 22c2-5 10-5 12 0z" fill="#c0392b"/><rect x="10" y="60" width="80" height="30" rx="3" fill="#f7efdc" stroke="#d9cdb3" stroke-width="2"/>' +
      '<path d="M10 60h80v8H10z" fill="#d6334a"/><path d="M14 64l4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3" stroke="#ffc93c" stroke-width="1.8" fill="none"/>' +
      '<path d="M40 90V72c0-6 20-6 20 0v18z" fill="#c0392b"/><path d="M44 74h12M44 80h12M44 86h12" stroke="#ffc93c" stroke-width="1.6"/>' +
      '<path d="M22 46c8-10 18-16 28-17" stroke="#e4d6b8" stroke-width="3" fill="none"/>'
  };
  var SW = {
    'c-red': '#ef4444', 'c-yellow': '#facc15', 'c-green': '#22c55e', 'c-blue': '#2563eb', 'c-white': '#ffffff',
    'c-black': '#1f2937', 'c-orange': '#fb923c', 'c-purple': '#a855f7'
  };
  var SHAPES = {
    'c-circle': '<circle cx="50" cy="50" r="38" fill="#ffc93c" stroke="#e0a100" stroke-width="4"/>',
    'c-triangle': '<path d="M50 12l40 74H10z" fill="#ff8a65" stroke="#e5603a" stroke-width="4" stroke-linejoin="round"/>',
    'c-square': '<rect x="14" y="14" width="72" height="72" rx="6" fill="#64b5f6" stroke="#2d8bdb" stroke-width="4"/>'
  };
  var FILTERED = { crow: '🐦', crane: '🦩' };

  /* HTML белгіше: эмодзи немесе арнайы сурет */
  A.ico = function (tok, cls) {
    cls = cls ? ' ' + cls : '';
    var name = (EA.D && EA.D.names && EA.D.names[tok]) || '';
    var lab = name ? ' role="img" aria-label="' + name + '"' : ' aria-hidden="true"';
    if (tok && tok.charAt(0) === '#') {
      var k = tok.slice(1);
      if (A.icons[k]) return '<span class="ico ico-svg' + cls + '"' + lab + '><svg viewBox="0 0 100 100">' + A.icons[k] + '</svg></span>';
      if (SHAPES[k]) return '<span class="ico ico-svg' + cls + '"' + lab + '><svg viewBox="0 0 100 100">' + SHAPES[k] + '</svg></span>';
      if (SW[k]) return '<span class="ico ico-sw' + cls + '"' + lab + '><i style="background:' + SW[k] + '"></i></span>';
      if (FILTERED[k]) return '<span class="ico f-' + k + cls + '"' + lab + '>' + FILTERED[k] + '</span>';
    }
    return '<span class="ico' + cls + '"' + lab + '>' + tok + '</span>';
  };

  /* SVG ішіндегі белгіше */
  function svgItem(tok, x, y, size, cls) {
    var c = cls ? ' class="' + cls + '"' : '';
    if (tok && tok.charAt(0) === '#') {
      var k = tok.slice(1);
      var inner = A.icons[k] || SHAPES[k];
      if (inner) return '<g' + c + '><svg x="' + (x - size / 2) + '" y="' + (y - size / 2) + '" width="' + size + '" height="' + size + '" viewBox="0 0 100 100">' + inner + '</svg></g>';
      if (FILTERED[k]) return '<g' + c + '><text x="' + x + '" y="' + y + '" font-size="' + size * 0.86 + '" text-anchor="middle" dominant-baseline="central" filter="url(#fl-' + k + ')" class="emj" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">' + FILTERED[k] + '</text></g>';
      if (SW[k]) return '<g' + c + '><circle cx="' + x + '" cy="' + y + '" r="' + size * 0.38 + '" fill="' + SW[k] + '" stroke="#0002" stroke-width="3"/></g>';
    }
    return '<g' + c + '><text x="' + x + '" y="' + y + '" font-size="' + size * 0.86 + '" text-anchor="middle" dominant-baseline="central" class="emj" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">' + tok + '</text></g>';
  }
  A.svgItem = svgItem;

  /* ───────── Логотип ───────── */
  A.logo = function () {
    return '<svg viewBox="0 0 64 64" class="logo-svg" aria-hidden="true">' +
      '<defs><linearGradient id="lg-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#46a6ff"/><stop offset="1" stop-color="#1f6fd6"/></linearGradient></defs>' +
      '<circle cx="32" cy="34" r="29" fill="url(#lg-b)"/>' +
      '<path d="M12 42c7-3 13-3 20 1 7-4 13-4 20-1V22c-7-3-13-3-20 1-7-4-13-4-20-1z" fill="#fff"/>' +
      '<path d="M32 23v20" stroke="#cfe3ff" stroke-width="2"/><path d="M16 27c4-1 8-1 12 1M16 32c4-1 8-1 12 1M36 28c4-2 8-2 12-1M36 33c4-2 8-2 12-1" stroke="#9cc6f5" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M32 2l3.6 7.6 8.2 1.1-6 5.7 1.5 8.1L32 20.6l-7.3 3.9 1.5-8.1-6-5.7 8.2-1.1z" fill="#ffc93c" stroke="#f0a500" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<circle cx="51" cy="14" r="2.4" fill="#ffe58a"/><circle cx="12" cy="16" r="1.8" fill="#ffe58a"/><circle cx="56" cy="44" r="1.6" fill="#fff"/></svg>';
  };

  /* ───────── Сүйкімді Пингвин (сайттың көмекшісі) ───────── */
  A.mascot = function (opt) {
    opt = opt || {};
    var g = nid('pg');
    return '<svg viewBox="0 0 200 230" class="msc-svg' + (opt.wave ? ' msc-wave' : '') + '" aria-hidden="true">' +
      '<defs><linearGradient id="' + g + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b4f86"/><stop offset="1" stop-color="#1c2650"/></linearGradient>' +
      '<radialGradient id="' + g + 'w" cx=".5" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3ecff"/></radialGradient>' +
      '<linearGradient id="' + g + 's" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#19b5e8"/><stop offset="1" stop-color="#0d8fd0"/></linearGradient></defs>' +
      /* табан */
      '<ellipse cx="74" cy="220" rx="21" ry="9" fill="#ff9f1c"/><ellipse cx="126" cy="220" rx="21" ry="9" fill="#ff9f1c"/>' +
      /* қанаттар */
      '<g class="msc-wing-l"><path d="M34 112C12 128 6 162 18 186c14-6 24-34 22-66z" fill="#22305f"/></g>' +
      '<g class="msc-wing-r"><path d="M166 112c22 16 28 50 16 74-14-6-24-34-22-66z" fill="#22305f"/></g>' +
      /* дене */
      '<path d="M100 22c50 0 74 46 74 104 0 62-30 96-74 96s-74-34-74-96c0-58 24-104 74-104z" fill="url(#' + g + 'b)"/>' +
      '<ellipse cx="100" cy="160" rx="50" ry="58" fill="url(#' + g + 'w)"/>' +
      '<path d="M100 62c-14-14-56-14-60 22-3 32 22 50 60 54 38-4 63-22 60-54-4-36-46-36-60-22z" fill="url(#' + g + 'w)"/>' +
      '<ellipse cx="72" cy="44" rx="16" ry="8" fill="#fff" opacity=".16" transform="rotate(-25 72 44)"/>' +
      /* көздер */
      '<g class="msc-eyes"><ellipse cx="78" cy="92" rx="13" ry="15" fill="#151b33"/><ellipse cx="122" cy="92" rx="13" ry="15" fill="#151b33"/>' +
      '<circle cx="83" cy="86" r="5" fill="#fff"/><circle cx="127" cy="86" r="5" fill="#fff"/><circle cx="75" cy="98" r="2.2" fill="#fff" opacity=".85"/><circle cx="119" cy="98" r="2.2" fill="#fff" opacity=".85"/></g>' +
      '<ellipse cx="60" cy="114" rx="10" ry="6.5" fill="#ff8fab" opacity=".55"/><ellipse cx="140" cy="114" rx="10" ry="6.5" fill="#ff8fab" opacity=".55"/>' +
      /* тұмсық */
      '<path d="M86 110q14-8 28 0-8 16-14 16t-14-16z" fill="#ffa630" stroke="#e8830c" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M92 112q8 3 16 0" stroke="#e8830c" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      /* қазақ оюлы көгілдір шарф */
      '<path d="M42 136q58 26 116 0l3 17q-61 28-122 0z" fill="url(#' + g + 's)"/>' +
      '<path d="M124 156l14 46-15-2-11-40z" fill="url(#' + g + 's)"/><path d="M123 200l2 8M129 201l2 8M135 202l2 8" stroke="#ffc93c" stroke-width="3" stroke-linecap="round"/>' +
      '<g fill="none" stroke="#ffc93c" stroke-width="2.6" stroke-linecap="round"><path d="M58 146c4-6 10-6 10 0s-6 6-6 2M80 152c4-6 10-6 10 0s-6 6-6 2M102 153c4-6 10-6 10 0s-6 6-6 2M124 149c4-6 10-6 10 0s-6 6-6 2"/><path d="M126 172l6 10M120 166l12 2"/></g>' +
      '</svg>';
  };

  /* ───────── Сахна бөлшектері ───────── */
  function cloud(x, y, s, op) {
    return '<g class="drift" opacity="' + (op || 0.95) + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="10" rx="46" ry="18" fill="#fff"/><ellipse cx="-18" cy="0" rx="22" ry="20" fill="#fff"/><ellipse cx="12" cy="-6" rx="28" ry="26" fill="#fff"/></g>';
  }
  function pine(x, y, s, col, snow) {
    col = col || '#2e8b57';
    var t = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-5" y="-6" width="10" height="20" fill="#8b5a2b"/>' +
      '<path d="M0-90L-30-34h12L-38 0h76L18-34h12z" fill="' + col + '"/>';
    if (snow) t += '<path d="M0-90L-14-64c6 4 10 0 14 4 4-4 8 0 14-4zM-26-34c10 6 18-2 26 4 8-6 16 2 26-4l-6-8c-8 4-14-2-20 2-6-4-12 2-20-2z" fill="#fff"/>';
    return t + '</g>';
  }
  function tree(x, y, s, col, fruit) {
    col = col || '#43a047';
    var t = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-7 0l3-50h8l3 50z" fill="#8d5a2b"/>' +
      '<circle cx="0" cy="-70" r="40" fill="' + col + '"/><circle cx="-28" cy="-52" r="26" fill="' + col + '"/><circle cx="28" cy="-52" r="26" fill="' + col + '"/>' +
      '<circle cx="-12" cy="-82" r="14" fill="#fff" opacity=".18"/>';
    if (fruit) t += '<circle cx="-20" cy="-60" r="6" fill="' + fruit + '"/><circle cx="14" cy="-80" r="6" fill="' + fruit + '"/><circle cx="26" cy="-50" r="6" fill="' + fruit + '"/><circle cx="-4" cy="-44" r="6" fill="' + fruit + '"/>';
    return t + '</g>';
  }
  function yurt(x, y, s) {
    return '<svg x="' + (x - 50 * s) + '" y="' + (y - 90 * s) + '" width="' + 100 * s + '" height="' + 100 * s + '" viewBox="0 0 100 100">' + A.icons.yurt + '</svg>';
  }
  function flowers(r, n, y0, y1, cols) {
    cols = cols || ['#ff5e9c', '#ffc93c', '#ffffff', '#ff7043', '#ab47bc'];
    var t = '';
    for (var i = 0; i < n; i++) {
      var x = r() * 800, y = y0 + r() * (y1 - y0), c = cols[i % cols.length], sz = 3 + r() * 3;
      t += '<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"><path d="M0 0v' + (sz * 2.5).toFixed(0) + '" stroke="#3c8d3c" stroke-width="1.5"/><circle r="' + sz.toFixed(1) + '" fill="' + c + '"/><circle r="' + (sz / 2.6).toFixed(1) + '" fill="#ffeb3b"/></g>';
    }
    return t;
  }
  function stars(r, n, ymax) {
    var t = '';
    for (var i = 0; i < n; i++) {
      t += '<circle class="twinkle" style="animation-delay:' + (r() * 3).toFixed(2) + 's" cx="' + (r() * 800).toFixed(0) + '" cy="' + (r() * ymax).toFixed(0) + '" r="' + (0.8 + r() * 1.8).toFixed(1) + '" fill="#fff"/>';
    }
    return t;
  }
  function mountains(col, snow, base) {
    base = base || 300;
    return '<path d="M-20 ' + base + 'L120 120l70 70 90-130 120 140 80-80 120 90 90-110 150 ' + (base - 120) + 'V' + base + 'z" fill="' + col + '"/>' +
      (snow ? '<path d="M120 120l-28 36 18-6 12 12 14-16 18 10zM280 60l-34 40 20-6 14 12 16-18 22 12zM480 130l-26 26 16-4 10 10 14-14 14 6zM690 100l-30 36 20-6 10 10 16-16 16 8z" fill="#fff"/>' : '');
  }

  var SKY = {
    day: ['#7ccbff', '#d8f1ff'], night: ['#141a4a', '#3b3f8f'], dusk: ['#ffb37a', '#ffe1c2'], grey: ['#8ea0b8', '#cfd8e3'],
    hot: ['#ffc46b', '#fff0d0'], winter: ['#a9d4f5', '#eef8ff'], cave: ['#1e1035', '#3a1f5c']
  };

  /* ───────── Сахна ───────── */
  A.scene = function (bg, opt) {
    opt = opt || {};
    var night = !!opt.night;
    var g = nid('sc');
    var r = rnd(opt.seed || 7);
    var skyKey = night ? 'night' : ({ desert: 'hot', rain: 'grey', winter: 'winter', underground: 'cave', autumn: 'dusk' }[bg] || 'day');
    if (bg === 'underground') skyKey = 'cave';
    var sk = SKY[skyKey];
    var s = '<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" class="scene-svg' + (opt.cls ? ' ' + opt.cls : '') + '" role="img" aria-label="' + (opt.label || 'Ертегі суреті') + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + g + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sk[0] + '"/><stop offset="1" stop-color="' + sk[1] + '"/></linearGradient>' +
      '<linearGradient id="' + g + 'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb3f6"/><stop offset="1" stop-color="#1e7fd0"/></linearGradient>' +
      '<filter id="fl-crow"><feColorMatrix type="matrix" values="0.15 0.15 0.15 0 0.05  0.15 0.15 0.15 0 0.05  0.17 0.17 0.17 0 0.08  0 0 0 1 0"/></filter>' +
      '<filter id="fl-crane"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.1"/><feFuncG type="linear" slope="1.1"/><feFuncB type="linear" slope="1.15"/></feComponentTransfer></filter>' +
      '</defs><rect width="800" height="450" fill="url(#' + g + 's)"/>';

    if (bg === 'underground') {
      s += stars(r, 26, 300).replace(/#fff/g, '#c9a7ff');
      s += '<path d="M0 0h800v40c-30 0-30 50-60 50s-20-40-60-40-30 70-60 70-30-60-70-60-20 40-60 40-40-50-80-50-30 60-70 60-30-40-60-40-40 60-80 60-30-50-60-50-30 30-60 30-20-30-40-30z" fill="#140a26"/>';
      s += '<path d="M0 330c120-30 220 10 340-10s240-40 460 0v130H0z" fill="#2a1747"/>';
      ['#7cf7ff', '#ff7cf2', '#b6ff7c'].forEach(function (c, i) {
        var x = 120 + i * 260;
        s += '<g class="glow" style="animation-delay:' + i * 0.7 + 's"><path d="M' + x + ' 360l14-50 14 50z" fill="' + c + '" opacity=".85"/><path d="M' + (x + 22) + ' 360l10-34 10 34z" fill="' + c + '" opacity=".6"/></g>';
      });
    } else {
      // күн / ай
      if (night) {
        var m = nid('mn');
        s += stars(r, 60, 260) + '<defs><mask id="' + m + '"><rect width="800" height="450" fill="#fff"/><circle cx="702" cy="72" r="34" fill="#000"/></mask></defs>' +
          '<circle cx="690" cy="82" r="36" fill="#fff3bf" mask="url(#' + m + ')"/>';
      } else if (bg === 'rain') {
        s += '<g fill="#6f7f95">' + '<ellipse cx="180" cy="70" rx="140" ry="50"/><ellipse cx="420" cy="50" rx="170" ry="60"/><ellipse cx="650" cy="80" rx="160" ry="55"/></g>';
        s += '<g class="rainfall" stroke="#dff1ff" stroke-width="3" stroke-linecap="round" opacity=".8">';
        for (var i = 0; i < 46; i++) { var rx = r() * 800, ry = 100 + r() * 300; s += '<path d="M' + rx.toFixed(0) + ' ' + ry.toFixed(0) + 'l-8 22"/>'; }
        s += '</g>';
      } else {
        var sy = bg === 'desert' ? 90 : 78;
        s += '<g class="sun"><circle cx="680" cy="' + sy + '" r="70" fill="#fff6b0" opacity=".45"/><circle cx="680" cy="' + sy + '" r="44" fill="' + (bg === 'desert' ? '#ffb300' : '#ffd84d') + '"/></g>';
      }
      if (bg !== 'rain' && bg !== 'desert') {
        s += cloud(150, 70, 1, night ? 0.25 : 0.95) + cloud(420, 46, 0.8, night ? 0.2 : 0.9);
        if (bg === 'sky') s += cloud(560, 150, 1.2, 0.95) + cloud(240, 220, 1.1, 0.9) + cloud(700, 260, 0.9, 0.9);
      }

      switch (bg) {
        case 'forest':
          s += '<path d="M0 250c100-40 200-30 300-10s220 10 300-20 160 0 200 10v230H0z" fill="#8fd18a"/>';
          for (var k = 0; k < 9; k++) s += pine(40 + k * 92 + r() * 20, 268 + r() * 10, 0.7 + r() * 0.25, k % 2 ? '#2e8b57' : '#3aa564');
          s += '<path d="M0 300c150-20 300 10 450 0s250-30 350-10v160H0z" fill="#6cc05f"/>';
          s += '<path d="M330 450c30-60 80-100 150-150 20-14 50-14 70 0-60 40-110 90-130 150z" fill="#f3dca5"/>';
          s += pine(60, 420, 1.25, '#2e7d4f') + tree(740, 420, 1.15, '#3f9b45') + flowers(r, 26, 330, 440);
          break;
        case 'steppe': case 'meadow':
          s += '<path d="M0 240c120-40 260-20 400-5s260-20 400 5v210H0z" fill="' + (bg === 'steppe' ? '#c9e58c' : '#a6dc8a') + '"/>';
          if (bg === 'steppe') s += yurt(560, 262, 0.75) + yurt(640, 262, 0.55);
          s += '<path d="M0 290c200-30 400 0 600-10s150-10 200 0v170H0z" fill="' + (bg === 'steppe' ? '#a8d46a' : '#7fcc6a') + '"/>';
          s += '<path d="M300 450c40-50 70-90 120-130 16-12 36-12 50 0-40 34-80 80-100 130z" fill="#f3dca5"/>';
          s += flowers(r, bg === 'steppe' ? 34 : 40, 300, 440, bg === 'steppe' ? ['#e53935', '#ff7043', '#e53935', '#ffd54f'] : null);
          if (bg === 'meadow') s += tree(90, 400, 1.05, '#4caf50') + tree(720, 400, 0.9, '#66bb6a');
          break;
        case 'mountain':
          s += mountains('#8aa6d6', true, 300);
          s += '<path d="M0 290c140-40 260-20 400-5s260-25 400 0v165H0z" fill="#86cf73"/>';
          s += pine(80, 330, 0.8) + pine(140, 340, 0.65, '#3aa564') + pine(690, 330, 0.8) + pine(740, 345, 0.6, '#3aa564');
          s += '<path d="M0 340c200-20 400 10 600 0s150-10 200 0v110H0z" fill="#6cc05f"/>' + flowers(r, 22, 350, 440);
          break;
        case 'lake':
          s += '<path d="M0 230c140-40 260-30 400-10s260-25 400 0v220H0z" fill="#9edb8c"/>';
          s += '<path d="M60 300c100-34 580-34 680 0 30 40-20 70-340 76S30 340 60 300z" fill="url(#' + g + 'w)"/>';
          s += '<g stroke="#e8f6ff" stroke-width="3" stroke-linecap="round" opacity=".7" class="shimmer"><path d="M180 320h60M300 340h80M470 318h70M560 345h50"/></g>';
          s += '<path d="M0 380c180-10 360 20 520 6s210-10 280 0v64H0z" fill="#79c76a"/>';
          for (var q = 0; q < 7; q++) { var qx = 30 + q * 18; s += '<path d="M' + qx + ' 400c2-30 4-50 0-80" stroke="#5d8f3a" stroke-width="4" fill="none"/><ellipse cx="' + qx + '" cy="322" rx="4" ry="12" fill="#8d5a2b"/>'; }
          s += tree(740, 400, 0.95, '#4caf50') + flowers(r, 14, 395, 445);
          break;
        case 'village':
          s += '<path d="M0 240c140-30 260-20 400-5s260-20 400 5v210H0z" fill="#b5e08a"/>';
          s += yurt(170, 300, 1.25) + yurt(380, 290, 1) + yurt(560, 300, 1.2);
          s += '<g stroke="#b07a45" stroke-width="5" stroke-linecap="round"><path d="M640 330h160M650 312v34M690 312v34M730 312v34M770 312v34"/></g>';
          s += '<path d="M0 320c200-14 400 10 600 0s150-10 200 0v130H0z" fill="#8fd17a"/>';
          s += '<path d="M330 450c40-40 60-70 70-110h40c10 40 30 70 70 110z" fill="#f3dca5"/>' + flowers(r, 22, 340, 440);
          break;
        case 'garden':
          s += '<path d="M0 250c140-30 260-20 400-5s260-20 400 5v200H0z" fill="#a7df86"/>';
          s += tree(110, 330, 1.1, '#4caf50', '#ef5350') + tree(300, 320, 0.95, '#66bb6a', '#ef5350') + tree(520, 325, 1, '#4caf50', '#ffca28') + tree(710, 330, 1.1, '#66bb6a', '#ef5350');
          s += '<path d="M0 340c200-14 400 10 600 0s150-10 200 0v110H0z" fill="#7cc96a"/>';
          s += '<g fill="#8d5a2b" opacity=".35"><rect x="40" y="380" width="300" height="20" rx="10"/><rect x="460" y="390" width="300" height="20" rx="10"/></g>' + flowers(r, 46, 360, 445);
          break;
        case 'home':
          s = s.replace('url(#' + g + 's)', '#ffe9c4');
          s += '<path d="M400 -10L-40 230h880z" fill="#f6d8a4"/>';
          for (var u = -8; u <= 8; u++) s += '<path d="M400 20L' + (400 + u * 70) + ' 230" stroke="#c98d4c" stroke-width="5"/>';
          s += '<circle cx="400" cy="20" r="46" fill="#ffe9c4" stroke="#b97832" stroke-width="8"/><path d="M370 20h60M400-10v60M378-2l44 44M422-2l-44 44" stroke="#b97832" stroke-width="5"/>';
          s += '<rect x="0" y="226" width="800" height="120" fill="#f9e4c0"/>';
          var lat = '';
          for (var L = -6; L < 24; L++) lat += '<path d="M' + (L * 40) + ' 226l120 120M' + (L * 40 + 120) + ' 226l-120 120" stroke="#d29a5c" stroke-width="5"/>';
          s += '<g opacity=".9">' + lat + '</g><rect x="0" y="222" width="800" height="12" fill="#d6334a"/><rect x="0" y="338" width="800" height="10" fill="#b97832"/>';
          s += '<rect x="0" y="346" width="800" height="104" fill="#c0392b"/><path d="M60 370h680v60H60z" fill="none" stroke="#ffc93c" stroke-width="6"/>';
          s += '<path d="M120 400l20-16 20 16-20 16zM240 400l20-16 20 16-20 16zM360 400l20-16 20 16-20 16zM480 400l20-16 20 16-20 16zM600 400l20-16 20 16-20 16z" fill="#ffc93c"/>';
          break;
        case 'winter':
          s += pine(60, 300, 0.9, '#2e7d4f', true) + pine(140, 310, 0.7, '#2e8b57', true) + pine(700, 300, 0.95, '#2e7d4f', true);
          s += '<path d="M0 260c150-40 260-20 400-5s260-25 400 0v195H0z" fill="#e9f4ff"/><path d="M0 330c200-20 400 10 600 0s150-10 200 0v120H0z" fill="#ffffff"/>';
          s += '<path d="M0 260c150-40 260-20 400-5s260-25 400 0" stroke="#c9e2f7" stroke-width="4" fill="none"/>';
          s += '<g class="snowfall" fill="#fff">';
          for (var w = 0; w < 50; w++) s += '<circle cx="' + (r() * 800).toFixed(0) + '" cy="' + (r() * 420).toFixed(0) + '" r="' + (1.5 + r() * 3).toFixed(1) + '"/>';
          s += '</g>';
          break;
        case 'autumn':
          s += '<path d="M0 250c140-30 260-20 400-5s260-20 400 5v200H0z" fill="#e7c06a"/>';
          s += tree(100, 330, 1.1, '#f57c00') + tree(300, 320, 0.9, '#fbc02d') + tree(560, 325, 1, '#e65100') + tree(720, 335, 1.1, '#ffa000');
          s += '<path d="M0 340c200-14 400 10 600 0s150-10 200 0v110H0z" fill="#d9a94a"/>';
          s += '<g class="leaves">';
          for (var lf = 0; lf < 18; lf++) s += '<ellipse cx="' + (r() * 800).toFixed(0) + '" cy="' + (120 + r() * 300).toFixed(0) + '" rx="6" ry="3.5" fill="' + ['#f57c00', '#fbc02d', '#e64a19'][lf % 3] + '" transform="rotate(' + (r() * 180).toFixed(0) + ')"/>';
          s += '</g>';
          break;
        case 'desert':
          s += '<path d="M0 250c140-30 260-20 400-5s260-20 400 5v200H0z" fill="#eccb8b"/><path d="M0 320c200-14 400 10 600 0s150-10 200 0v130H0z" fill="#e2b66a"/>';
          s += '<g stroke="#c08f44" stroke-width="3" fill="none" opacity=".7"><path d="M100 380l30 10 20-14 30 8M420 360l26 14 30-6 18 12M620 400l24-10 26 12"/></g>';
          s += '<g fill="#a1887f"><path d="M150 330c-6-20 4-30 10-30s16 10 10 30z"/><path d="M640 350c-6-16 4-26 10-26s16 10 10 26z"/></g>';
          break;
        case 'rain':
          s += '<path d="M0 260c140-30 260-20 400-5s260-20 400 5v190H0z" fill="#86c96f"/><path d="M0 340c200-14 400 10 600 0s150-10 200 0v110H0z" fill="#67b35a"/>' + flowers(r, 18, 350, 440);
          break;
        case 'sky':
          s += '<g fill="none" stroke="#3b4b7a" stroke-width="3" stroke-linecap="round"><path d="M200 120q8-8 16 0q8-8 16 0M560 200q6-6 12 0q6-6 12 0M300 300q7-7 14 0q7-7 14 0"/></g>';
          break;
        default:
          s += '<path d="M0 260c140-30 260-20 400-5s260-20 400 5v190H0z" fill="#9ed88a"/>' + flowers(r, 20, 330, 440);
      }
    }
    if (night && bg !== 'underground') s += '<rect width="800" height="450" fill="#0b1240" opacity=".35"/>';

    // кейіпкерлер
    var items = opt.items || [];
    if (items.length) {
      var n = Math.min(items.length, 6);
      var big = n <= 2 ? 170 : n <= 3 ? 150 : n <= 4 ? 128 : 108;
      var baseY = bg === 'sky' ? 250 : (bg === 'home' ? 330 : 345);
      for (var j = 0; j < n; j++) {
        var x = n === 1 ? 400 : 150 + (500 / (n - 1)) * j;
        if (n === 2) x = j ? 520 : 290;
        var sz = j === 0 ? big : big * 0.84;
        var y = baseY - sz * 0.38 + (j % 2 ? 10 : 0);
        s += svgItem(items[j], x, y, sz, opt.anim ? 'bob b' + (j % 4) : '');
      }
    }
    return s + '</svg>';
  };

  /* ───────── Басты беттегі үлкен сурет ───────── */
  A.heroArt = function (night) {
    var g = nid('ha');
    var r = rnd(3);
    var skyA = night ? '#1b2366' : '#86d2ff', skyB = night ? '#4b4fa6' : '#e6f7ff';
    var s = '<svg viewBox="0 0 640 500" class="hero-svg" role="img" aria-label="Сиқырлы ертегі әлемі: киіз үй, таулар, Сүйкімді Пингвин және ертегі кейіпкерлері">' +
      '<defs><clipPath id="' + g + 'c"><path d="M40 70C80 10 190 0 300 18s240-6 300 60 40 160 20 250-60 150-180 160-220-10-320-30S0 380 8 260 0 130 40 70z"/></clipPath>' +
      '<linearGradient id="' + g + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + skyA + '"/><stop offset="1" stop-color="' + skyB + '"/></linearGradient>' +
      '<linearGradient id="' + g + 'r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5252"/><stop offset=".2" stop-color="#ffa726"/><stop offset=".4" stop-color="#ffee58"/><stop offset=".6" stop-color="#66bb6a"/><stop offset=".8" stop-color="#42a5f5"/><stop offset="1" stop-color="#ab47bc"/></linearGradient></defs>' +
      '<g clip-path="url(#' + g + 'c)"><rect width="640" height="500" fill="url(#' + g + 's)"/>';
    if (night) {
      s += stars(r, 70, 300) + '<circle cx="520" cy="90" r="38" fill="#fff3bf"/><circle cx="534" cy="80" r="34" fill="' + skyA + '"/>';
    } else {
      s += '<g class="sun"><circle cx="520" cy="92" r="64" fill="#fff6b0" opacity=".5"/><circle cx="520" cy="92" r="40" fill="#ffd84d"/></g>';
      s += '<path d="M120 300a190 190 0 0 1 380 0" fill="none" stroke="url(#' + g + 'r)" stroke-width="26" opacity=".55"/>';
    }
    s += cloud(150, 90, 0.9, night ? 0.25 : 0.95) + cloud(360, 60, 0.7, night ? 0.2 : 0.9);
    s += mountains(night ? '#4a5a9a' : '#8eaee0', true, 300).replace(/M-20 300/, 'M-20 290');
    s += '<path d="M0 270c100-40 220-30 330-6s220-10 310-30v266H0z" fill="' + (night ? '#2f6b4a' : '#9ad97f') + '"/>';
    s += '<path d="M0 330c140-30 300 0 420-10s160-20 220-10v190H0z" fill="' + (night ? '#2a5e40' : '#79c96a') + '"/>';
    s += '<path d="M260 500c30-60 70-110 140-150 20-12 40-12 60 0-60 34-110 90-130 150z" fill="' + (night ? '#a88f62' : '#f5dfaa') + '"/>';
    s += yurt(420, 330, 1.7);
    // үлкен ағаш
    s += '<g transform="translate(130 380)"><path d="M-14 0l6-120h16l6 120z" fill="#8d5a2b"/><path d="M-4-80c-30-10-50-30-60-50M6-100c30-10 50-30 56-54" stroke="#8d5a2b" stroke-width="10" stroke-linecap="round" fill="none"/>' +
      '<circle cx="0" cy="-170" r="78" fill="' + (night ? '#2e7d4f' : '#4caf50') + '"/><circle cx="-60" cy="-130" r="50" fill="' + (night ? '#2a7448' : '#43a047') + '"/><circle cx="62" cy="-134" r="52" fill="' + (night ? '#2a7448' : '#43a047') + '"/>' +
      '<circle cx="-24" cy="-196" r="22" fill="#fff" opacity=".15"/></g>';
    s += flowers(r, 34, 360, 490);
    s += '<g transform="translate(188 282) scale(.62)" class="hero-masc">' + A.mascot({ wave: true }).replace('<svg viewBox="0 0 200 230" class="msc-svg msc-wave" aria-hidden="true">', '<svg viewBox="0 0 200 230" width="200" height="230" class="msc-svg msc-wave">') + '</g>';
    s += svgItem('🦊', 372, 440, 70, 'bob b1') + svgItem('🐰', 540, 420, 66, 'bob b2') + svgItem('🐪', 600, 330, 60, 'bob b3') + svgItem('🦅', 330, 140, 50, 'fly');
    s += '<g class="sparkle"><path d="M250 210l5 11 11 5-11 5-5 11-5-11-11-5 11-5z" fill="#fff"/><path d="M590 230l4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="#fff59d"/></g>';
    s += '</g></svg>';
    return s;
  };

  /* Мәтіннен сахна құру (сурет бөлімі) */
  var BG_RULES = [
    ['underground', ['жер асты', 'үңгір']], ['winter', ['қыс', 'қар', 'аяз', 'боран']], ['autumn', ['күз', 'жапырақ']],
    ['desert', ['шөл', 'құрғақ', 'құм']], ['rain', ['жаңбыр', 'нөсер', 'найзағай']], ['lake', ['көл', 'теңіз', 'өзен', 'бұлақ', 'су ']],
    ['mountain', ['тау', 'шың', 'жартас']], ['forest', ['орман', 'қарағай', 'терек', 'ағаш']], ['garden', ['бақ', 'гүл', 'алма']],
    ['home', ['үйде', 'үйінде', 'төсек', 'дастарқан']], ['village', ['ауыл', 'киіз үй']], ['sky', ['аспан', 'ұшып', 'бұлт']],
    ['steppe', ['дала', 'жайлау', 'жусан']]
  ];
  var CHAR_RULES = [
    ['🐰', ['қоян']], ['🦊', ['түлкі']], ['🐻', ['аю']], ['🐺', ['қасқыр']], ['🐪', ['бота']], ['🐫', ['түйе']], ['🐴', ['құлын', 'жылқы', 'тай ']],
    ['🐎', ['ат ', 'атқа', 'атын', 'тұлпар', 'сәйгүлік']], ['🐥', ['балапан']], ['🐔', ['тауық']], ['🐓', ['әтеш']], ['🦆', ['үйрек']], ['🦢', ['аққу']],
    ['🦉', ['үкі']], ['🦅', ['самұрық', 'бүркіт', 'қыран']], ['#crow', ['қарға']], ['#crane', ['тырна']], ['🐦', ['торғай', 'қарлығаш', 'құс']],
    ['🐱', ['мысық']], ['🐶', ['күшік', 'ит ', 'иті']], ['🐭', ['тышқан']], ['🐸', ['бақа']], ['🐢', ['тасбақа']], ['🐷', ['торай']],
    ['🐐', ['ешкі', 'лақ']], ['🐑', ['қой', 'қозы']], ['🐄', ['сиыр']], ['🐘', ['піл']], ['🦁', ['арыстан']], ['🐜', ['құмырсқа']],
    ['🦗', ['шегіртке']], ['🦋', ['көбелек']], ['🐝', ['ара ']], ['🐉', ['айдаһар']], ['🧙‍♀️', ['жалмауыз', 'кемпір', 'мыстан']],
    ['👧', ['қыз']], ['🧒', ['бала', 'батыр', 'төстік', 'толағай', 'арман']], ['👴', ['шал', 'ата ', 'қарт']], ['👵', ['әже']],
    ['🧑', ['алдар']], ['🧔', ['бай ']], ['#bauyrsaq', ['бауырсақ']], ['#turnip', ['шалқан']], ['#saqa', ['сақа']], ['#yurt', ['киіз үй']],
    ['🍎', ['алма']], ['🌸', ['гүл']], ['⭐', ['жұлдыз']], ['🌈', ['кемпірқосақ']], ['🧀', ['ірімшік']], ['🍞', ['нан ']], ['🎈', ['шар ']]
  ];
  A.analyze = function (text) {
    var t = ' ' + String(text || '').toLowerCase().replace(/[«»"!?.,:;—–()-]/g, ' ').replace(/\s+/g, ' ') + ' ';
    var bg = 'meadow', best = -1;
    BG_RULES.forEach(function (rule) {
      var c = 0; rule[1].forEach(function (k) { var i = t.indexOf(k); while (i >= 0) { c++; i = t.indexOf(k, i + 1); } });
      if (c > best && c > 0) { best = c; bg = rule[0]; }
    });
    var found = [];
    CHAR_RULES.forEach(function (rule) {
      var first = 1e9, cnt = 0;
      rule[1].forEach(function (k) { var i = t.indexOf(k); if (i >= 0) { first = Math.min(first, i); var j = i; while (j >= 0) { cnt++; j = t.indexOf(k, j + 1); } } });
      if (cnt) found.push({ e: rule[0], cnt: cnt, first: first });
    });
    found.sort(function (a, b) { return b.cnt - a.cnt || a.first - b.first; });
    var night = /түн|ай жарығы|жұлдыз|кеш түсті|қараңғы/.test(t);
    return { bg: bg, night: night && bg !== 'underground', items: found.slice(0, 5).map(function (f) { return f.e; }), words: found.map(function (f) { return f.e; }) };
  };
})();
