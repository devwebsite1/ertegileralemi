/* «Ертегілер әлемі» — ядро: сақтау, баптаулар, дауыс, маршрутизатор, марапаттар */
(function () {
  'use strict';
  var EA = window.EA = window.EA || {};
  var D = EA.D = window.EA_DATA;

  /* ───────── Көмекші функциялар ───────── */
  EA.$ = function (s, r) { return (r || document).querySelector(s); };
  EA.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  EA.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  EA.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  EA.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  EA.norm = function (t) { return String(t).normalize('NFC').replace(/\s+/g, ' ').trim(); };
  var enc = new TextEncoder();
  EA.hash = function (t) {
    var b = enc.encode(EA.norm(t)), h1 = 0x811c9dc5, h2 = 5381;
    for (var i = 0; i < b.length; i++) { h1 ^= b[i]; h1 = Math.imul(h1, 0x01000193) >>> 0; h2 = (Math.imul(h2, 33) + b[i]) >>> 0; }
    return ('0000000' + h1.toString(16)).slice(-8) + ('0000000' + h2.toString(16)).slice(-8);
  };
  EA.story = function (id) { for (var i = 0; i < D.stories.length; i++) if (D.stories[i].id === id) return D.stories[i]; return null; };
  EA.ageName = function (a) { return (D.ages[a - 1] || D.ages[0]).n; };
  EA.conj = function (w) { // мен / бен / пен
    var c = String(w).trim().slice(-1).toLowerCase();
    if ('аәеёиоөұүуыіэюялрйу'.indexOf(c) >= 0) return 'мен';
    if ('мнңжз'.indexOf(c) >= 0) return 'бен';
    return 'пен';
  };
  EA.today = function () { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  EA.fmtDate = function (ts) { var d = new Date(ts); return ('0' + d.getDate()).slice(-2) + '.' + ('0' + (d.getMonth() + 1)).slice(-2) + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };

  /* ───────── Сақтау (localStorage) ───────── */
  var KEY = 'ertegiler-alemi-v1';
  var SKILLS = ['тіл', 'есте сақтау', 'логика', 'қиял', 'шығармашылық'];
  EA.SKILLS = SKILLS;
  var DEF_SET = { theme: 'light', font: 1, contrast: false, calm: false, subs: true, sign: false, volume: 0.9, voice: 'f', slow: false, simple: false, readAloud: false, preset: '' };
  EA.DEF_SET = DEF_SET;
  function newProfile(name, avatar, age) {
    var sk = {}; SKILLS.forEach(function (k) { sk[k] = 0; });
    return { id: 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), name: name || 'Балақай', avatar: avatar || '🐣', age: age || 2,
      settings: JSON.parse(JSON.stringify(DEF_SET)), stars: 0, listened: {}, tasks: {}, badges: {}, created: [], pictures: [],
      speech: 0, asked: 0, skills: sk, interests: {}, log: [], minutes: {}, since: Date.now() };
  }
  var store = EA.store = {
    data: null,
    load: function () {
      try { this.data = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { this.data = null; }
      if (!this.data || !this.data.profiles || !this.data.profiles.length) {
        this.data = { profiles: [newProfile()], current: null, feedback: [], parent: { provider: 'gemini', key: '', model: 'gemini-flash-latest', url: '', sign: {} }, offline: {}, onboarded: false };
        this.data.current = this.data.profiles[0].id;
      }
      var d = this.data;
      d.parent = d.parent || { sign: {} }; d.parent.sign = d.parent.sign || {}; d.offline = d.offline || {}; d.feedback = d.feedback || [];
      d.profiles.forEach(function (p) { for (var k in DEF_SET) if (!(k in p.settings)) p.settings[k] = DEF_SET[k]; });
    },
    save: function () { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { EA.toast && EA.toast('Жадта орын аз қалды', '⚠️'); } },
    p: function () { var d = this.data; for (var i = 0; i < d.profiles.length; i++) if (d.profiles[i].id === d.current) return d.profiles[i]; d.current = d.profiles[0].id; return d.profiles[0]; },
    set: function () { return this.p().settings; },
    add: function (name, avatar, age) { var p = newProfile(name, avatar, age); this.data.profiles.push(p); this.data.current = p.id; this.save(); return p; },
    use: function (id) { this.data.current = id; this.save(); EA.applySettings(); }
  };
  store.load();

  /* ───────── Баптауларды қолдану ───────── */
  EA.applySettings = function () {
    var s = store.set(), h = document.documentElement;
    h.setAttribute('data-theme', s.theme === 'dark' ? 'dark' : 'light');
    h.style.setProperty('--fs', String(s.font || 1));
    h.classList.toggle('fs-big', (s.font || 1) > 1);
    h.classList.toggle('contrast', !!s.contrast);
    h.classList.toggle('calm', !!s.calm);
    h.classList.toggle('simple', !!s.simple);
    h.classList.toggle('subs-off', !s.subs);
    h.classList.toggle('read-aloud', !!s.readAloud);
    var tb = EA.$('#themeBtn');
    if (tb) { tb.innerHTML = s.theme === 'dark' ? '☀️' : '🌙'; tb.setAttribute('aria-label', s.theme === 'dark' ? 'Күндізгі режим' : 'Түнгі режим'); }
    EA.Voice && EA.Voice.setVolume(s.volume);
    var av = EA.$('#hdrAvatar'); if (av) av.textContent = store.p().avatar;
    EA.Sign && EA.Sign.update();
  };
  EA.setSetting = function (k, v) { store.set()[k] = v; store.save(); EA.applySettings(); };

  /* ───────── Дауыс қозғалтқышы ───────── */
  var Voice = EA.Voice = (function () {
    var man = window.EA_AUDIO || { f: '', m: '' };
    var sets = { f: new Set((man.f || '').split(',').filter(Boolean)), m: new Set((man.m || '').split(',').filter(Boolean)) };
    var audio = new Audio(); audio.preload = 'auto';
    var queue = [], idx = 0, token = 0, state = 'idle', opts = {}, gapTimer = null, simTimer = null, utter = null;
    var kkVoices = [];
    function loadVoices() {
      if (!window.speechSynthesis) return;
      kkVoices = speechSynthesis.getVoices().filter(function (v) { return /^kk/i.test(v.lang) || /kazakh|қазақ/i.test(v.name); });
    }
    if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
    function browserVoice(v) {
      if (!kkVoices.length) return null;
      var want = v === 'm' ? /daulet|дәулет|male/i : /aigul|айгүл|female/i;
      for (var i = 0; i < kkVoices.length; i++) if (want.test(kkVoices[i].name)) return kkVoices[i];
      return kkVoices[0];
    }
    function src(text, v) { var h = EA.hash(text); return sets[v] && sets[v].has(h) ? 'audio/' + v + '/' + h + '.mp3' : null; }
    function rate() { return store.set().slow ? 0.85 : 1; }
    function emit(name, i) { if (opts[name]) try { opts[name](i, queue[i]); } catch (e) { console.error(e); } }
    function setState(s) { state = s; document.documentElement.classList.toggle('speaking', s === 'playing'); EA.Caption && EA.Caption.state(s); if (opts.onState) opts.onState(s); }
    function clearTimers() { clearTimeout(gapTimer); clearTimeout(simTimer); }

    function playUnit(t) {
      if (t !== token) return;
      if (idx >= queue.length) { setState('idle'); EA.Caption && EA.Caption.hide(); var cb = opts.onEnd; opts = {}; if (cb) cb(); return; }
      var u = queue[idx];
      emit('onUnit', idx);
      EA.Caption && EA.Caption.show(u.text, u.v);
      var s = src(u.text, u.v);
      var next = function () { if (t !== token || state !== 'playing') return; idx++; gapTimer = setTimeout(function () { playUnit(t); }, opts.gap == null ? 280 : opts.gap); };
      if (s) {
        audio.onended = next;
        audio.onerror = function () { fallback(u, t, next); };
        audio.src = s; audio.playbackRate = rate(); audio.volume = store.set().volume;
        var pr = audio.play(); if (pr && pr.catch) pr.catch(function (e) { if (e && e.name === 'NotAllowedError') { setState('paused'); } else fallback(u, t, next); });
        // келесіні алдын ала жүктеу
        var nx = queue[idx + 1]; if (nx) { var ns = src(nx.text, nx.v); if (ns) { var pre = new Audio(); pre.preload = 'auto'; pre.src = ns; } }
      } else fallback(u, t, next);
    }
    function fallback(u, t, next) {
      var bv = browserVoice(u.v);
      if (bv && window.speechSynthesis) {
        try { speechSynthesis.cancel(); } catch (e) { /* */ }
        utter = new SpeechSynthesisUtterance(u.text);
        utter.voice = bv; utter.lang = bv.lang; utter.rate = 0.92 * rate(); utter.volume = store.set().volume;
        utter.onend = next; utter.onerror = next;
        speechSynthesis.speak(utter);
      } else {
        if (!Voice.warned && !Voice.ready()) { Voice.warned = true; EA.toast('Дыбыс файлдары әлі жасалмаған — мәтін экранда көрсетіледі', '🔇', 4500); }
        simTimer = setTimeout(next, Math.max(1400, u.text.length * 62) / rate());
      }
    }
    return {
      warned: false,
      ready: function () { return sets.f.size > 0; },
      count: function () { return { f: sets.f.size, m: sets.m.size }; },
      has: function (text, v) { return !!src(text, v || 'f'); },
      url: src,
      browser: function () { return kkVoices.map(function (v) { return v.name; }); },
      state: function () { return state; },
      setVolume: function (v) { audio.volume = v; },
      /* units: [{text, v}] немесе мәтін */
      play: function (units, o) {
        this.stop(true);
        if (typeof units === 'string') units = [{ text: units, v: 'f' }];
        queue = units.filter(function (u) { return u && u.text; }); idx = (o && o.start) || 0; opts = o || {};
        token++; setState('playing'); playUnit(token);
      },
      say: function (text, o) { if (!text) return; this.play([{ text: text, v: 'f' }], o || {}); },
      pause: function () {
        if (state !== 'playing') return;
        clearTimers(); audio.pause();
        if (window.speechSynthesis && speechSynthesis.speaking) speechSynthesis.cancel();
        setState('paused');
      },
      resume: function () {
        if (state !== 'paused') return;
        setState('playing');
        var u = queue[idx];
        if (u && audio.src && audio.currentTime > 0 && !audio.ended && src(u.text, u.v) && audio.src.indexOf(src(u.text, u.v)) >= 0) {
          var pr = audio.play(); if (pr && pr.catch) pr.catch(function () { playUnit(token); });
        } else playUnit(token);
      },
      stop: function (silent) {
        token++; clearTimers();
        try { audio.pause(); audio.removeAttribute('src'); audio.load(); } catch (e) { /* */ }
        if (window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) { /* */ }
        queue = []; idx = 0;
        if (!silent) { var o = opts; opts = {}; setState('idle'); EA.Caption && EA.Caption.hide(); if (o.onStop) o.onStop(); }
        else { opts = {}; state = 'idle'; document.documentElement.classList.remove('speaking'); }
      },
      unitsFor: function (s) { // ертегінің барлық дыбыстары (офлайн сақтау үшін)
        var v = store.set().voice, list = [];
        var arr = [s.t + '. ' + s.src + '.'].concat(s.pages.map(function (p) { return p.t; }), [s.moral]);
        arr.forEach(function (t) { var a = src(t, v); if (a) list.push(a); if (v !== 'f') { var b = src(t, 'f'); if (b) list.push(b); } });
        var owl = []; s.qs.forEach(function (q) { owl.push(q.q); q.o.forEach(function (o) { owl.push(o[1]); }); });
        s.tf.forEach(function (t) { owl.push(t[0]); }); s.order.forEach(function (o) { owl.push(o[1]); }); s.match.forEach(function (m) { owl.push(m[1]); });
        owl.forEach(function (t) { var a = src(t, 'f'); if (a) list.push(a); });
        return list;
      },
      allUrls: function () { var l = []; sets.f.forEach(function (h) { l.push('audio/f/' + h + '.mp3'); }); sets.m.forEach(function (h) { l.push('audio/m/' + h + '.mp3'); }); return l; }
    };
  })();

  /* Пингвиннің дауысы (интерфейс) */
  EA.say = function (key) { var t = D.say[key] || key; Voice.say(t); };

  /* ───────── Субтитр жолағы ───────── */
  EA.Caption = {
    el: null,
    init: function () { this.el = EA.$('#captionBar'); },
    show: function (text, v) {
      if (!this.el) return;
      this.el.querySelector('.cap-text').textContent = text;
      this.el.querySelector('.cap-who').textContent = v === 'm' ? 'Дәулет' : 'Айгүл';
      this.el.classList.add('show');
    },
    hide: function () { if (this.el) this.el.classList.remove('show'); },
    state: function (s) { if (this.el) this.el.classList.toggle('playing', s === 'playing'); }
  };

  /* ───────── Ым-ишара терезесі ───────── */
  EA.Sign = {
    storyId: null,
    set: function (id) { this.storyId = id; this.update(); },
    update: function () {
      var w = EA.$('#signWin'); if (!w) return;
      var on = store.set().sign && !!this.storyId;
      w.hidden = !on;
      if (!on) { w.querySelector('.sign-body').innerHTML = ''; return; }
      var url = (store.data.parent.sign || {})[this.storyId] || '';
      var body = w.querySelector('.sign-body');
      if (body.getAttribute('data-for') === this.storyId + '|' + url) return;
      body.setAttribute('data-for', this.storyId + '|' + url);
      var yt = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
      if (yt) body.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + yt[1] + '?rel=0&modestbranding=1&cc_load_policy=1&cc_lang_pref=kk" title="Ым-ишара тіліндегі аударма" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      else if (/\.(mp4|webm)(\?|$)/i.test(url)) body.innerHTML = '<video src="' + EA.esc(url) + '" controls playsinline></video>';
      else body.innerHTML = '<div class="sign-empty"><span class="sign-hand">🤟</span><p>Бұл ертегінің ым-ишара бейнесі әлі қосылмаған.</p><small>Тәрбиеші немесе ата-ана оны «Ата-анаға» бөлімінде қоса алады.</small></div>';
    }
  };

  /* ───────── Хабарламалар, терезелер, конфетти ───────── */
  EA.toast = function (msg, icon, ms) {
    var box = EA.$('#toasts'); if (!box) return;
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
    t.innerHTML = '<span class="t-ico">' + (icon || '✨') + '</span><span>' + EA.esc(msg) + '</span>';
    box.appendChild(t);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 400); }, ms || 2600);
  };
  EA.modal = function (html, o) {
    o = o || {};
    var wrap = document.createElement('div'); wrap.className = 'modal-wrap';
    wrap.innerHTML = '<div class="modal ' + (o.cls || '') + '" role="dialog" aria-modal="true" aria-label="' + EA.esc(o.label || 'Терезе') + '">' +
      (o.noClose ? '' : '<button class="modal-x" aria-label="Жабу">✕</button>') + html + '</div>';
    document.body.appendChild(wrap);
    var prev = document.activeElement;
    function close() { wrap.classList.add('out'); setTimeout(function () { wrap.remove(); }, 200); document.removeEventListener('keydown', esc); if (prev && prev.focus) prev.focus(); if (o.onClose) o.onClose(); }
    function esc(e) { if (e.key === 'Escape' && !o.noClose) close(); }
    document.addEventListener('keydown', esc);
    wrap.addEventListener('click', function (e) { if ((e.target === wrap && !o.noClose) || e.target.closest('.modal-x')) close(); });
    setTimeout(function () { var f = wrap.querySelector('[autofocus], button, input, a'); if (f) f.focus(); }, 50);
    return { el: wrap, close: close };
  };
  EA.confetti = function () {
    if (store.set().calm || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = EA.$('#confetti'); if (!c) return;
    var ctx = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    var cols = ['#ffc93c', '#ff5e9c', '#2e8ff0', '#3cc46a', '#8b5cf6', '#ff8a3d'];
    var ps = []; for (var i = 0; i < 140; i++) ps.push({ x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight * 0.35, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 15 - 4, r: 4 + Math.random() * 6, c: cols[i % cols.length], a: Math.random() * 6, s: Math.random() < 0.3 });
    var t0 = performance.now();
    (function frame(t) {
      ctx.clearRect(0, 0, c.width, c.height);
      ps.forEach(function (p) {
        p.vy += 0.42; p.x += p.vx; p.y += p.vy; p.a += 0.15; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
        if (p.s) { ctx.beginPath(); for (var k = 0; k < 5; k++) { ctx.lineTo(Math.cos((18 + k * 72) * Math.PI / 180) * p.r * 1.4, -Math.sin((18 + k * 72) * Math.PI / 180) * p.r * 1.4); ctx.lineTo(Math.cos((54 + k * 72) * Math.PI / 180) * p.r * 0.6, -Math.sin((54 + k * 72) * Math.PI / 180) * p.r * 0.6); } ctx.fill(); }
        else ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6);
        ctx.restore();
      });
      if (t - t0 < 2600) requestAnimationFrame(frame); else ctx.clearRect(0, 0, c.width, c.height);
    })(t0);
  };
  EA.flash = function (ok) { // есту қабілеті бұзылған балаларға визуалды белгі
    var f = EA.$('#flash'); if (!f) return;
    f.className = 'flash ' + (ok ? 'ok' : 'bad'); f.innerHTML = ok ? '✔' : '✖';
    void f.offsetWidth; f.classList.add('go');
  };

  /* ───────── Жұлдызшалар, дағдылар, марапаттар ───────── */
  EA.reward = {
    log: function (type, ref, extra) {
      var p = store.p(); p.log.unshift({ t: Date.now(), type: type, ref: ref || '', x: extra || '' }); if (p.log.length > 120) p.log.length = 120;
    },
    skill: function (map) { var p = store.p(); for (var k in map) p.skills[k] = (p.skills[k] || 0) + map[k]; },
    interest: function (key) { var p = store.p(); p.interests[key] = (p.interests[key] || 0) + 1; },
    stars: function (n, why) {
      if (!n) return; var p = store.p(); p.stars += n; store.save();
      EA.toast('+' + n + ' жұлдызша' + (why ? ' — ' + why : ''), '⭐');
      var hs = EA.$('#hdrStars'); if (hs) { hs.textContent = p.stars; hs.parentNode.classList.remove('pop'); void hs.offsetWidth; hs.parentNode.classList.add('pop'); }
      this.check();
    },
    check: function () {
      var p = store.p(), got = [];
      var listened = Object.keys(p.listened), tasks = Object.keys(p.tasks);
      var ages = {}; listened.forEach(function (id) { var s = EA.story(id); if (s) ages[s.age] = 1; });
      var cond = {
        first_story: listened.length >= 1, stories5: listened.length >= 5, stories15: listened.length >= 15,
        travel: ages[1] && ages[2] && ages[3], task1: tasks.length >= 1, task10: tasks.length >= 10,
        perfect: tasks.some(function (k) { return p.tasks[k].perfect; }), creator: p.created.length >= 1,
        artist: p.pictures.length >= 1 || !!p.drew, speaker: p.speech >= 10, curious: p.asked >= 5, stars50: p.stars >= 50
      };
      D.badges.forEach(function (b) { if (cond[b.id] && !p.badges[b.id]) { p.badges[b.id] = Date.now(); got.push(b); } });
      if (got.length) {
        store.save();
        setTimeout(function () {
          EA.confetti();
          var b = got[0];
          var more = got.slice(1).map(function (x) { return '<div class="bp-more"><span>' + x.e + '</span><b>' + EA.esc(x.n) + '</b></div>'; }).join('');
          var m = EA.modal('<div class="badge-pop"><div class="bp-ico">' + b.e + '</div><h2>Жаңа марапат!</h2><h3>' + EA.esc(b.n) + '</h3><p>' + EA.esc(b.d) + '</p>' + (more ? '<div class="bp-list">' + more + '</div>' : '') + '<button class="btn btn-yellow" data-close>Керемет! ✨</button></div>', { label: 'Жаңа марапат' });
          m.el.querySelector('[data-close]').onclick = m.close;
          Voice.play(got.map(function (x) { return { text: 'Жаңа марапат: ' + x.n + '!', v: 'f' }; }));
        }, 900);
      }
    }
  };

  /* ───────── Маршрутизатор ───────── */
  EA.pages = EA.pages || {};
  EA.route = { name: '', parts: [], q: {} };
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    var qi = h.indexOf('?'), q = {};
    if (qi >= 0) { h.slice(qi + 1).split('&').forEach(function (kv) { var a = kv.split('='); if (a[0]) q[decodeURIComponent(a[0])] = decodeURIComponent(a[1] || ''); }); h = h.slice(0, qi); }
    var parts = h.split('/').filter(Boolean).map(decodeURIComponent);
    return { name: parts[0] || 'home', parts: parts.slice(1), q: q };
  }
  EA.go = function (path) { location.hash = '#/' + path; };
  EA.render = function () {
    var r = parseHash();
    EA.route = r;
    Voice.stop();
    EA.Sign.set(null);
    if (EA.cleanup) { try { EA.cleanup(); } catch (e) { /* */ } EA.cleanup = null; }
    var page = EA.pages[r.name] || EA.pages.notfound;
    var app = EA.$('#app');
    app.innerHTML = page.html(r);
    app.className = 'page-' + r.name;
    if (page.after) page.after(r, app);
    EA.$$('.main-nav a').forEach(function (a) {
      var on = a.getAttribute('data-r') === r.name;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.body.classList.remove('nav-open');
    var mb = EA.$('#menuBtn'); if (mb) mb.setAttribute('aria-expanded', 'false');
    if (!r.q.keep) window.scrollTo(0, 0);
    var h1 = app.querySelector('h1'); if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    document.title = (page.title ? (typeof page.title === 'function' ? page.title(r) : page.title) + ' — ' : '') + 'Ертегілер әлемі';
  };

  /* ───────── Уақытты есептеу (ата-анаға) ───────── */
  setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    var p = store.p(), d = EA.today(); p.minutes[d] = (p.minutes[d] || 0) + 1;
    var keys = Object.keys(p.minutes).sort(); while (keys.length > 60) delete p.minutes[keys.shift()];
    store.save();
  }, 60000);

  /* ───────── Офлайн ───────── */
  EA.offline = {
    supported: 'caches' in window && location.protocol !== 'file:',
    save: function (urls, key) {
      if (!this.supported) return Promise.reject(new Error('no-cache'));
      return caches.open('ea-audio-v1').then(function (c) {
        var i = 0, n = urls.length, errors = 0;
        function nextBatch() {
          if (i >= n) return Promise.resolve(errors);
          var batch = urls.slice(i, i + 8); i += 8;
          return Promise.all(batch.map(function (u) { return c.match(u).then(function (m) { return m || c.add(u).catch(function () { errors++; }); }); })).then(nextBatch);
        }
        return nextBatch();
      }).then(function (errors) { if (key) { store.data.offline[key] = Date.now(); store.save(); } return errors; });
    },
    has: function (key) { return !!store.data.offline[key]; }
  };

  /* ───────── Іске қосу ───────── */
  document.addEventListener('DOMContentLoaded', function () {
    EA.$$('[data-art]').forEach(function (el) { el.innerHTML = el.getAttribute('data-art') === 'logo' ? EA.art.logo() : EA.art.mascot(); });
    EA.Caption.init();
    EA.applySettings();
    var hs = EA.$('#hdrStars'); if (hs) hs.textContent = store.p().stars;
    window.addEventListener('hashchange', EA.render);
    EA.render();

    // мәзір
    EA.$('#menuBtn').addEventListener('click', function () {
      var open = !document.body.classList.contains('nav-open');
      document.body.classList.toggle('nav-open', open); this.setAttribute('aria-expanded', String(open));
    });
    EA.$('#themeBtn').addEventListener('click', function () { var s = store.set(); EA.setSetting('theme', s.theme === 'dark' ? 'light' : 'dark'); if (EA.route.name === 'home') EA.render(); });
    EA.$('#a11yBtn').addEventListener('click', function () { EA.openSettings(); });
    EA.$('#signClose').addEventListener('click', function () { EA.setSetting('sign', false); });
    EA.$('#capClose').addEventListener('click', function () { EA.Caption.hide(); });

    // «Мәтінді дауыстап оқу»: басқан мәтінді оқиды; батырма мен сілтемені бірінші басқанда оқиды, екінші басқанда ашады
    var armed = null, armedAt = 0;
    document.addEventListener('click', function (e) {
      var el = e.target.closest('[data-say]');
      if (el) { e.preventDefault(); var k = el.getAttribute('data-say'); Voice.say(D.say[k] || k); return; }
      if (!store.set().readAloud) return;
      var t = e.target.closest('h1,h2,h3,p,li,.card-title,.btn,button,a,label,.read');
      if (!t || t.closest('.no-read,.modal,.task-card,.game-card,.canvas-col,.paint-tools,.controls,.voice-pick,.stage-bar,.chat-in,.wiz-body,.sound-panel,.vgrid')) return;
      var raw = t.getAttribute('data-read') || t.getAttribute('aria-label') || t.textContent || '';
      var txt = raw.replace(/[^\p{L}\p{N}\s.,!?«»—–-]/gu, ' ').replace(/\s+/g, ' ').replace(/^[\s.,—–-]+|[\s—–-]+$/g, '').trim();
      if (!txt || txt.length > 400 || (!Voice.has(txt, 'f') && !Voice.browser().length)) return;
      var inter = t.closest('a,button,label');
      if (inter) {
        if (armed === inter && Date.now() - armedAt < 6000) { inter.classList.remove('armed'); armed = null; return; }
        e.preventDefault(); e.stopPropagation();
        if (armed) armed.classList.remove('armed');
        armed = inter; armedAt = Date.now(); inter.classList.add('armed');
      }
      Voice.say(txt);
    }, true);

    // интернет күйі
    function net() { document.documentElement.classList.toggle('is-offline', !navigator.onLine); }
    window.addEventListener('online', net); window.addEventListener('offline', net); net();

    // service worker
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('sw.js').catch(function () { /* */ });
    }
    if (!store.data.onboarded) setTimeout(EA.onboard, 600);
  });
})();
