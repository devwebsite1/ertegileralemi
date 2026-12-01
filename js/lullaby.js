/* «Ертегілер әлемі» — Бесік жыры: әуен (Web Audio), жыр, ұйықтау таймері */
(function () {
  'use strict';
  const EA = window.EA, D = EA.D, $ = EA.$, $$ = EA.$$, esc = EA.esc, store = EA.store, Voice = EA.Voice;

  /* ───────── Әуендер (жаңа, түпнұсқа әуендер; қазақ әуеніне тән пентатоника) ───────── */
  // [нота (MIDI), ұзақтығы (үлес)], 3/4 өлшем, бесік тербетілгендей
  const MELODIES = {
    box: {
      n: 'Музыкалық қорап', e: '🎵', inst: 'box', bpm: 66,
      bars: [
        [[76, 1], [74, .5], [72, .5], [69, 1]], [[72, 1], [74, 1], [76, 1]], [[79, 1], [76, .5], [74, .5], [72, 1]], [[74, 3]],
        [[76, 1], [74, .5], [72, .5], [69, 1]], [[72, 1], [69, 1], [67, 1]], [[69, 1], [72, 1], [74, 1]], [[69, 3]],
        [[81, 1], [79, .5], [76, .5], [74, 1]], [[76, 1], [79, 1], [76, 1]], [[74, 1], [72, .5], [74, .5], [76, 1]], [[74, 3]],
        [[72, 1], [74, .5], [72, .5], [69, 1]], [[67, 1], [69, 1], [72, 1]], [[74, 1], [72, 1], [67, 1]], [[69, 3]]
      ],
      bass: [45, 48, 48, 50, 45, 48, 45, 45, 50, 48, 43, 50, 45, 43, 50, 45]
    },
    dombra: {
      n: 'Домбыра', e: '🪕', inst: 'pluck', bpm: 60,
      bars: [
        [[69, 1.5], [67, .5], [65, 1]], [[67, 1], [69, 1], [72, 1]], [[74, 1.5], [72, .5], [69, 1]], [[67, 3]],
        [[69, 1.5], [67, .5], [65, 1]], [[62, 1], [65, 1], [67, 1]], [[69, 1], [67, .5], [65, .5], [62, 1]], [[62, 3]],
        [[74, 1.5], [72, .5], [69, 1]], [[72, 1], [74, 1], [77, 1]], [[74, 1], [72, .5], [69, .5], [67, 1]], [[69, 3]],
        [[65, 1.5], [67, .5], [69, 1]], [[67, 1], [65, 1], [62, 1]], [[65, 1], [64, .5], [62, .5], [60, 1]], [[62, 3]]
      ],
      bass: [50, 50, 50, 55, 50, 50, 50, 50, 50, 48, 55, 57, 50, 50, 48, 50]
    },
    flute: {
      n: 'Сыбызғы', e: '🎶', inst: 'flute', bpm: 54,
      bars: [
        [[76, 2], [74, 1]], [[71, 3]], [[69, 1], [71, 1], [74, 1]], [[76, 3]],
        [[79, 2], [76, 1]], [[74, 2], [71, 1]], [[69, 1], [67, 1], [69, 1]], [[71, 3]],
        [[76, 2], [74, 1]], [[71, 2], [69, 1]], [[67, 1], [69, 1], [71, 1]], [[64, 3]]
      ],
      bass: [40, 40, 45, 40, 43, 40, 45, 47, 40, 40, 43, 40]
    }
  };

  /* ───────── Дыбыс қозғалтқышы ───────── */
  const L = EA.Lull = (function () {
    let ctx = null, master = null, music = null, rainGain = null, rainSrc = null;
    let timer = null, playing = false, mel = null, events = [], ei = 0, loopBeats = 0, t0 = 0, loopN = 0, sec = 1;
    const plucks = {};
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);

    function init() {
      if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      music = ctx.createGain(); music.gain.value = 1; music.connect(master);
      // жұмсақ жаңғырық
      const dl = ctx.createDelay(1), fb = ctx.createGain(), lp = ctx.createBiquadFilter(), wet = ctx.createGain();
      dl.delayTime.value = 0.31; fb.gain.value = 0.35; lp.type = 'lowpass'; lp.frequency.value = 2000; wet.gain.value = 0.32;
      music.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(wet); wet.connect(master);
    }
    function env(g, t, a, peak, rel) {
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + a);
      g.gain.exponentialRampToValueAtTime(0.0001, t + a + rel);
    }
    function box(m, t, v) { // музыкалық қорап
      [[1, 1], [2, 0.25], [4.02, 0.06]].forEach(([mul, amp]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = hz(m) * mul;
        env(g, t, 0.006, 0.3 * v * amp, mul === 1 ? 2.2 : 0.9);
        o.connect(g); g.connect(music); o.start(t); o.stop(t + 2.5);
      });
    }
    function ksBuffer(m) { // Карплус–Стронг: шертпелі ішек (домбыра)
      if (plucks[m]) return plucks[m];
      const sr = ctx.sampleRate, n = Math.floor(sr * 2.4), N = Math.max(2, Math.round(sr / hz(m)));
      const buf = ctx.createBuffer(1, n, sr), d = buf.getChannelData(0), ring = new Float32Array(N);
      let last = 0;
      for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; last = last * 0.6 + r * 0.4; ring[i] = last; }
      let idx = 0;
      for (let i = 0; i < n; i++) {
        const cur = ring[idx], nxt = ring[(idx + 1) % N];
        ring[idx] = 0.996 * 0.5 * (cur + nxt);
        d[i] = cur * 0.9;
        idx = (idx + 1) % N;
      }
      plucks[m] = buf; return buf;
    }
    function pluck(m, t, v) {
      const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      s.buffer = ksBuffer(m); f.type = 'lowpass'; f.frequency.value = 2600;
      g.gain.value = 0.5 * v;
      s.connect(f); f.connect(g); g.connect(music); s.start(t);
    }
    function flute(m, t, dur, v) { // сыбызғы
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
      o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = hz(m); o2.frequency.value = hz(m) * 2;
      lfo.frequency.value = 5; lg.gain.value = 0;
      lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(hz(m) * 0.006, t + 0.5);
      lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
      const g2 = ctx.createGain(); g2.gain.value = 0.18;
      const end = t + dur;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16 * v, t + 0.14);
      g.gain.setValueAtTime(0.16 * v, Math.max(t + 0.15, end - 0.25)); g.gain.exponentialRampToValueAtTime(0.0001, end + 0.35);
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(music);
      [o, o2, lfo].forEach(x => { x.start(t); x.stop(end + 0.4); });
      // тыныс
      const nb = noiseBuffer(0.4), ns = ctx.createBufferSource(), nf = ctx.createBiquadFilter(), ng = ctx.createGain();
      ns.buffer = nb; nf.type = 'bandpass'; nf.frequency.value = hz(m) * 2; nf.Q.value = 2; ng.gain.value = 0.05 * v;
      ns.connect(nf); nf.connect(ng); ng.connect(music); ns.start(t);
    }
    function pad(m, t, dur) { // төменгі жұмсақ дыбыс
      [0, 7].forEach(iv => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = hz(m + iv);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(iv ? 0.035 : 0.06, t + 0.4);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.6);
        o.connect(g); g.connect(music); o.start(t); o.stop(t + dur + 0.7);
      });
    }
    let noiseCache = {};
    function noiseBuffer(sec2) {
      if (noiseCache[sec2]) return noiseCache[sec2];
      const n = Math.floor(ctx.sampleRate * sec2), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
      let last = 0;
      for (let i = 0; i < n; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; } // қоңыр шу
      noiseCache[sec2] = b; return b;
    }
    function build(key) {
      mel = MELODIES[key] || MELODIES.box; sec = 60 / mel.bpm; events = []; let beat = 0;
      mel.bars.forEach((bar, bi) => {
        const root = mel.bass[bi % mel.bass.length];
        if (mel.inst === 'flute') events.push({ b: beat, m: root, d: 3, k: 'pad' });
        else { events.push({ b: beat, m: root, k: 'bass', v: 0.55 }); events.push({ b: beat + 1, m: root + 7, k: 'bass', v: 0.32 }); events.push({ b: beat + 2, m: root + 12, k: 'bass', v: 0.28 }); }
        let b = beat;
        bar.forEach(([m, d]) => { events.push({ b, m, d, k: 'mel', v: 0.9 }); if (mel.inst === 'pluck') events.push({ b, m: root + 12, k: 'drone', v: 0.22 }); b += d; });
        beat += 3;
      });
      events.sort((a, b) => a.b - b.b); loopBeats = beat;
    }
    function play1(e, t) {
      const inst = mel.inst;
      if (e.k === 'pad') return pad(e.m, t, e.d * sec);
      if (e.k === 'bass' || e.k === 'drone') return inst === 'pluck' ? pluck(e.m, t, e.v) : box(e.m - 12 * 0, t, e.v * 0.55);
      if (inst === 'box') box(e.m, t, e.v);
      else if (inst === 'pluck') pluck(e.m, t, e.v);
      else flute(e.m, t, e.d * sec * 0.98, e.v);
    }
    function tick() {
      if (!playing) return;
      const ahead = ctx.currentTime + 0.25;
      while (true) {
        const e = events[ei];
        const t = t0 + (loopN * loopBeats + e.b) * sec;
        if (t > ahead) break;
        if (t >= ctx.currentTime - 0.05) play1(e, t);
        ei++; if (ei >= events.length) { ei = 0; loopN++; }
      }
      timer = setTimeout(tick, 60);
    }
    function rain(on) {
      if (!ctx) return;
      if (on && !rainSrc) {
        rainSrc = ctx.createBufferSource(); rainSrc.buffer = noiseBuffer(3); rainSrc.loop = true;
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100;
        rainGain = ctx.createGain(); rainGain.gain.value = 0.0001; rainGain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 1.5);
        rainSrc.connect(f); f.connect(rainGain); rainGain.connect(master); rainSrc.start();
      } else if (!on && rainSrc) {
        const s = rainSrc; rainGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4); setTimeout(() => { try { s.stop(); } catch (e) { /* */ } }, 1500); rainSrc = null;
      }
    }
    return {
      supported: !!(window.AudioContext || window.webkitAudioContext),
      melodies: MELODIES,
      isPlaying: () => playing,
      start(key, vol) {
        init(); if (!ctx) return false;
        this.stop(true);
        build(key); playing = true; ei = 0; loopN = 0; t0 = ctx.currentTime + 0.15;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(0.0001, ctx.currentTime); master.gain.exponentialRampToValueAtTime(Math.max(0.001, vol), ctx.currentTime + 1.2);
        tick(); return true;
      },
      stop(quick) {
        playing = false; clearTimeout(timer);
        if (ctx && master && !quick) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25); }
        if (!quick) rain(false);
      },
      fadeOut(secs) { if (ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + secs); } },
      volume(v) { if (ctx && master && (playing || rainSrc)) master.gain.setTargetAtTime(Math.max(0.001, v), ctx.currentTime, 0.1); },
      duck(on) { if (ctx && music) music.gain.setTargetAtTime(on ? 0.38 : 1, ctx.currentTime, 0.4); },
      rain(on, vol) { init(); if (!ctx) return; if (on && !playing) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(Math.max(0.001, vol), ctx.currentTime, 0.3); } rain(on); },
      kill() { this.stop(); }
    };
  })();

  /* ───────── Бесік суреті ───────── */
  function besikArt() {
    let st = '';
    for (let i = 0; i < 40; i++) { const x = (i * 197) % 800, y = (i * 83) % 260, r = 1 + (i % 3) * 0.7; st += `<circle class="twinkle" style="animation-delay:${(i % 7) * 0.4}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`; }
    return `<svg viewBox="0 0 800 480" class="besik-svg" role="img" aria-label="Түнгі аспан астында тербеліп тұрған қазақ бесігі">
      <defs><linearGradient id="bsk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a4d"/><stop offset="1" stop-color="#3a3f8f"/></linearGradient>
      <radialGradient id="bsk-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
      <linearGradient id="bsk-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d99a55"/><stop offset="1" stop-color="#9c5f28"/></linearGradient></defs>
      <rect width="800" height="480" fill="url(#bsk-sky)"/>${st}
      <circle cx="650" cy="100" r="90" fill="url(#bsk-glow)"/>
      <g class="moon"><circle cx="650" cy="100" r="48" fill="#fff3bf"/><circle cx="672" cy="86" r="44" fill="#1d2560"/>
        <path d="M618 98q6 5 12 0" stroke="#c9a44a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M622 118q8 6 16 0" stroke="#c9a44a" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <g opacity=".35" fill="#fff"><ellipse cx="170" cy="120" rx="80" ry="20"/><ellipse cx="200" cy="108" rx="44" ry="20"/><ellipse cx="520" cy="200" rx="70" ry="16"/></g>
      <path d="M0 410c160-40 300-20 420-6s260 4 380-14v90H0z" fill="#1f2d5c"/>
      <g class="rock">
        <path d="M230 402q170 46 340 0" stroke="#7a4a1e" stroke-width="16" fill="none" stroke-linecap="round"/>
        <path d="M282 330l-20 66M518 330l20 66" stroke="#8d5a2b" stroke-width="12" stroke-linecap="round"/>
        <path d="M268 196v150M532 196v150" stroke="url(#bsk-wood)" stroke-width="16" stroke-linecap="round"/>
        <path d="M258 190h284" stroke="url(#bsk-wood)" stroke-width="14" stroke-linecap="round"/>
        <circle cx="258" cy="190" r="11" fill="#c0392b"/><circle cx="542" cy="190" r="11" fill="#c0392b"/>
        <path d="M262 262q138 34 276 0v58q-138 40-276 0z" fill="url(#bsk-wood)"/>
        <path d="M268 280q132 30 264 0" stroke="#ffc93c" stroke-width="4" fill="none" stroke-dasharray="10 8"/>
        <path d="M276 300l10-8 10 8-10 8zM330 312l10-8 10 8-10 8zM390 316l10-8 10 8-10 8zM450 312l10-8 10 8-10 8zM504 300l10-8 10 8-10 8z" fill="#ffc93c"/>
        <path d="M300 250q100-30 236 6v20q-120 26-236 0z" fill="#d6334a"/>
        <path d="M330 250q12-14 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0" stroke="#ffe08a" stroke-width="3" fill="none"/>
        <circle cx="306" cy="240" r="30" fill="#fff" />
        <circle cx="306" cy="244" r="22" fill="#ffd9b8"/>
        <path d="M294 244q5 4 10 0M310 244q5 4 10 0" stroke="#5b3a29" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="294" cy="254" rx="5" ry="3" fill="#ff9aa8" opacity=".7"/><ellipse cx="318" cy="254" rx="5" ry="3" fill="#ff9aa8" opacity=".7"/>
      </g>
      <g class="zzz" fill="#cfe3ff" font-family="Nunito, sans-serif" font-weight="900"><text x="340" y="200" font-size="26">z</text><text x="362" y="172" font-size="32">z</text><text x="390" y="140" font-size="40">Z</text></g>
    </svg>`;
  }

  /* ───────── Бет ───────── */
  EA.pages.besik = {
    title: 'Бесік жыры',
    html() {
      const s = store.set(), mk = s.lullMel || 'box', tm = s.lullTimer == null ? 15 : s.lullTimer;
      const yt = ((store.data.parent || {}).lullaby || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
      return `
      <section class="besik">
        <div class="wrap besik-grid">
          <div class="besik-art">${besikArt()}</div>
          <div class="besik-panel">
            <h1>🌙 Бесік жыры</h1>
            <p>Бесік жыры — баланың ең алғашқы тыңдайтын әні. Әуенді қос, жырды тыңда да, тәтті ұйықта.</p>
            ${L.supported ? '' : '<p class="note">Бұл браузер әуенді ойната алмайды.</p>'}
            <div class="lull-btns">
              <button class="ctl ctl-play" id="lMusic"><span class="ci">▶</span><span>Әуенді қосу</span></button>
              <button class="ctl ctl-replay" id="lSing"><span class="ci">🎙</span><span>Жырды тыңдау</span></button>
              <button class="ctl ctl-pause" id="lStop"><span class="ci">⏹</span><span>Тоқтату</span></button>
            </div>
            <h3>Әуенді таңда</h3>
            <div class="mel-pick" role="radiogroup" aria-label="Әуен">${Object.keys(MELODIES).map(k => `<button role="radio" aria-checked="${k === mk}" data-m="${k}"><span>${MELODIES[k].e}</span>${MELODIES[k].n}</button>`).join('')}</div>
            <h3>Жырды кім айтады?</h3>
            <div class="voice-pick" role="radiogroup" aria-label="Дауыс">
              <button role="radio" data-v="f" aria-checked="${s.voice !== 'm'}"><span>👩</span> Айгүл <small>анасының дауысындай</small></button>
              <button role="radio" data-v="m" aria-checked="${s.voice === 'm'}"><span>👨</span> Дәулет <small>әкесінің дауысындай</small></button>
            </div>
            <h3>Ұйықтау таймері <span class="timer-left" id="lLeft" aria-live="polite"></span></h3>
            <div class="chips timer-chips">${[5, 10, 15, 30, 0].map(m => `<button class="chip${m === tm ? ' on' : ''}" data-t="${m}">${m ? m + ' мин' : '∞'}</button>`).join('')}</div>
            <div class="lull-row">
              <label class="switch"><input type="checkbox" id="lRain" ${s.lullRain ? 'checked' : ''}><span></span> 🌧️ Жаңбыр дыбысы</label>
              <label class="vol">🔉 <input type="range" id="lVol" min="0.05" max="1" step="0.05" value="${s.lullVol || 0.6}" aria-label="Әуен дыбысы"></label>
            </div>
          </div>
        </div>
      </section>
      <section class="wrap lyrics">
        <div class="lyrics-card">
          <h2>${esc(D.lullaby.t)}</h2>
          <ol id="lLines">${D.lullaby.lines.map(l => `<li class="read">${esc(l)}</li>`).join('')}</ol>
          <p class="muted">Ата-ананың өз дауысы — балаға ең жақсы бесік жыры. Жырды бірге айтуға болады!</p>
        </div>
        ${yt ? `<div class="lyrics-card yt-card"><h2>🎬 Ата-ана таңдаған бесік жыры</h2><div class="yt-frame"><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&modestbranding=1" title="Бесік жыры" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div></div>`
          : `<div class="lyrics-card yt-card empty-yt"><span>🎬</span><p>Ата-ана өзі таңдаған бесік жырының YouTube сілтемесін <a href="#/parents">«Ата-анаға»</a> бөлімінде қоса алады. Ол осы жерде көрсетіледі.</p></div>`}
      </section>`;
    },
    after() {
      const s = () => store.set();
      let mk = s().lullMel || 'box', tm = s().lullTimer == null ? 15 : s().lullTimer, endAt = 0, clock = null;
      const lines = $$('#lLines li');
      const vol = () => +$('#lVol').value;
      function startTimer() {
        clearInterval(clock); endAt = tm ? Date.now() + tm * 60000 : 0; showLeft();
        clock = setInterval(() => {
          showLeft();
          if (!endAt) return;
          const left = endAt - Date.now();
          if (left <= 30000 && left > 29000) L.fadeOut(30);
          if (left <= 0) { stopAll(); EA.toast('Тәтті ұйқы! Қайырлы түн 🌙', '😴', 4000); }
        }, 1000);
      }
      function showLeft() {
        const el = $('#lLeft'); if (!el) return;
        if (!clock || (!L.isPlaying() && !$('#lRain').checked)) { el.textContent = ''; return; }
        if (!endAt) { el.textContent = '∞'; return; }
        const l = Math.max(0, Math.round((endAt - Date.now()) / 1000));
        el.textContent = Math.floor(l / 60) + ':' + ('0' + (l % 60)).slice(-2);
      }
      function setBtn() { $('#lMusic').classList.toggle('on', L.isPlaying()); document.body.classList.toggle('lull-on', L.isPlaying()); }
      function startMusic() { if (L.start(mk, vol())) { if ($('#lRain').checked) L.rain(true, vol()); startTimer(); setBtn(); EA.reward.log('lullaby', MELODIES[mk].n); store.save(); } }
      function stopAll() { L.stop(); Voice.stop(); clearInterval(clock); clock = null; showLeft(); setBtn(); lines.forEach(li => li.classList.remove('on')); const r = $('#lRain'); if (r) r.checked = false; }
      $('#lMusic').onclick = () => { if (L.isPlaying()) return; startMusic(); };
      $('#lStop').onclick = stopAll;
      $('#lSing').onclick = () => {
        if (!L.isPlaying()) startMusic();
        const v = s().voice === 'm' ? 'm' : 'f';
        L.duck(true);
        Voice.play([{ text: D.lullaby.t, v, i: -1 }].concat(D.lullaby.lines.map((t, i) => ({ text: t, v, i }))), {
          gap: 1100,
          onUnit: (k, u) => lines.forEach((li, j) => li.classList.toggle('on', j === u.i)),
          onEnd: () => { L.duck(false); lines.forEach(li => li.classList.remove('on')); },
          onStop: () => L.duck(false)
        });
      };
      $$('.mel-pick button').forEach(b => b.onclick = () => {
        mk = b.dataset.m; EA.setSetting('lullMel', mk);
        $$('.mel-pick button').forEach(x => x.setAttribute('aria-checked', String(x === b)));
        if (L.isPlaying()) L.start(mk, vol()); else startMusic();
      });
      $$('.besik .voice-pick button').forEach(b => b.onclick = () => { EA.setSetting('voice', b.dataset.v); $$('.besik .voice-pick button').forEach(x => x.setAttribute('aria-checked', String(x === b))); });
      $$('.timer-chips .chip').forEach(b => b.onclick = () => {
        tm = +b.dataset.t; EA.setSetting('lullTimer', tm);
        $$('.timer-chips .chip').forEach(x => x.classList.toggle('on', x === b));
        if (L.isPlaying() || $('#lRain').checked) startTimer();
      });
      $('#lVol').oninput = e => { EA.setSetting('lullVol', +e.target.value); L.volume(+e.target.value); };
      $('#lRain').onchange = e => { EA.setSetting('lullRain', e.target.checked); L.rain(e.target.checked, vol()); if (e.target.checked && !clock) startTimer(); };
      EA.cleanup = () => { L.stop(); clearInterval(clock); document.body.classList.remove('lull-on'); };
    }
  };
})();
