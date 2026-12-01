/* «Ертегілер әлемі» — құрастыру, сурет, сөйлеу, көмекші, кабинет, ата-ана, баптаулар */
(function () {
  'use strict';
  const EA = window.EA, D = EA.D, A = EA.art, $ = EA.$, $$ = EA.$$, esc = EA.esc, store = EA.store, Voice = EA.Voice;
  const P = EA.pages, ico = (t, c) => A.ico(t, c);
  const CONFIG = window.EA_CONFIG || {};
  const AVATARS = ['🐣', '🐰', '🦊', '🐻', '🐱', '🐶', '🐼', '🦄', '🐯', '🐸', '🐧', '🐪'];

  /* ───────── Онлайн ЖИ (ата-ана қосса ғана) ───────── */
  const AI = EA.AI = {
    on() { const p = store.data.parent; return !!(p && p.key); },
    async ask(system, user) {
      const cfg = store.data.parent;
      let txt = '';
      if (cfg.provider === 'openai') {
        const res = await fetch(cfg.url || 'https://api.openai.com/v1/chat/completions', {
          method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + cfg.key },
          body: JSON.stringify({ model: cfg.model || 'gpt-4o-mini', temperature: 0.8, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const j = await res.json(); txt = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content || '';
      } else {
        const model = cfg.model || 'gemini-flash-latest';
        const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(cfg.key), {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents: [{ role: 'user', parts: [{ text: user }] }],
            generationConfig: { temperature: 0.85, maxOutputTokens: 1400 },
            safetySettings: ['HARM_CATEGORY_HARASSMENT', 'HARM_CATEGORY_HATE_SPEECH', 'HARM_CATEGORY_SEXUALLY_EXPLICIT', 'HARM_CATEGORY_DANGEROUS_CONTENT'].map(c => ({ category: c, threshold: 'BLOCK_LOW_AND_ABOVE' }))
          })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const j = await res.json();
        txt = ((j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) || []).map(p => p.text || '').join('');
      }
      txt = String(txt).replace(/[*#_`>]/g, '').trim();
      if (!txt || AI.unsafe(txt)) throw new Error('empty or unsafe');
      return txt;
    },
    unsafe(t) { const s = ' ' + String(t).toLowerCase() + ' '; return D.kbUnsafe.some(w => s.indexOf(w) >= 0); },
    system: 'Сен — 1–6 жастағы балаларға арналған «Сүйкімді Пингвин» атты мейірімді көмекшісің. Тек қазақ тілінде, сауатты, қысқа әрі қарапайым сөйлемдермен жаз. Қорқынышты, зорлық-зомбылық, ересектерге арналған, жарнамалық немесе қауіпті ақпарат берме. Жеке деректерді сұрама. Білмейтін немесе балаға жарамайтын сұрақ болса, ата-анасынан сұрауға кеңес бер.'
  };

  /* ───────── Сөйлеуді тану (микрофон) ───────── */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  EA.listen = function (onText, onErr) {
    if (!SR) { onErr && onErr('no'); return null; }
    const r = new SR(); r.lang = 'kk-KZ'; r.interimResults = false; r.maxAlternatives = 3;
    r.onresult = e => { const alts = Array.from(e.results[0]).map(a => a.transcript); onText(alts); };
    r.onerror = e => onErr && onErr(e.error || 'err');
    try { r.start(); } catch (e) { onErr && onErr('err'); }
    return r;
  };
  function similar(a, b) {
    a = a.toLowerCase().replace(/[^\p{L}\s]/gu, '').trim(); b = b.toLowerCase().replace(/[^\p{L}\s]/gu, '').trim();
    if (!a || !b) return 0; if (a.indexOf(b) >= 0 || b.indexOf(a) >= 0) return 1;
    const m = [], la = a.length, lb = b.length;
    for (let i = 0; i <= la; i++) { m[i] = [i]; } for (let j = 0; j <= lb; j++) m[0][j] = j;
    for (let i = 1; i <= la; i++) for (let j = 1; j <= lb; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return 1 - m[la][lb] / Math.max(la, lb);
  }

  /* ═════════════ ЕРТЕГІ ҚҰРАСТЫРУ ═════════════ */
  function buildStory(h, f, p, t, age) {
    const F = D.gen.fixed, out = [];
    const push = (e, text) => out.push({ i: e, t: text });
    if (age === 1) { push(h.e, h.i1); push(p.e, p.p1); push(f.e, F.f1.replace('{n}', f.n)); t.s1.forEach(x => push(x[0], x[1])); }
    else if (age === 2) { push(h.e, h.i2); push(p.e, p.p2); push(p.e, p.d2); push(f.e, F.f2.replace('{n}', f.n)); t.s2.forEach(x => push(x[0], x[1])); push('⭐', F.end2); }
    else { push('✨', F.open3); push(h.e, h.i3); push(h.e, h.t3); push(p.e, p.p3); push(p.e, p.d3); push(f.e, F.f3.replace('{d}', f.d)); t.s3.forEach(x => push(x[0], x[1])); push('⭐', F.end3); }
    return { title: h.n + ' ' + EA.conj(h.n) + ' ' + f.n, hero: h.id, friend: f.id, place: p.id, theme: t.id, age, bg: p.bg, he: h.e, fe: f.e, lines: out, ts: Date.now(), online: false };
  }
  const byId = (arr, id) => arr.find(x => x.id === id);

  P.create = {
    title: 'Ертегі құрастыру',
    html() {
      return `
      <section class="page-hero ph-purple">
        <div class="wrap ph-grid">
          <div><h1>Ертегі құрастыру</h1><p>Кейіпкерді, оның досын, оқиға орнын және тақырыбын таңда — ЖИ ертегішісі саған жас ерекшелігіңе сай жаңа ертегі құрастырып, оны дауыстап оқып береді!</p></div>
          <button class="ph-masc" data-say="c_hero" aria-label="Пингвиннің кеңесін тыңдау">${A.mascot()}<span class="bubble">Ертегіңнің кейіпкерін таңда! 🔊</span></button>
        </div>
      </section>
      <div class="wrap create" id="createArea"></div>`;
    },
    after(r) {
      const G = D.gen, area = $('#createArea');
      const st = { hero: null, friend: null, place: null, theme: null, age: store.p().age, step: 0, online: false };
      if (r.q.saved) { const s = store.p().created.find(x => String(x.ts) === r.q.saved); if (s) return showStory(s, true); }
      const STEPS = [['hero', '🧸', 'Кейіпкер', 'c_hero'], ['friend', '🤝', 'Досы', 'c_friend'], ['place', '🗺️', 'Орны', 'c_place'], ['theme', '💡', 'Тақырыбы', 'c_theme']];
      function bar() {
        return `<ol class="wiz-bar">${STEPS.map((s, i) => {
          const v = st[s[0]]; const it = v && (s[0] === 'place' ? byId(G.places, v) : s[0] === 'theme' ? byId(G.themes, v) : byId(G.heroes, v));
          return `<li class="${i === st.step ? 'cur' : ''}${it ? ' done' : ''}"><button data-go="${i}" ${i > st.step && !it ? 'disabled' : ''}><span class="wb-ico">${it ? ico(it.e) : s[1]}</span><small>${s[2]}</small><b>${it ? esc(it.n) : '—'}</b></button></li>`;
        }).join('')}<li class="${st.step === 4 ? 'cur' : ''}"><button data-go="4" ${st.theme ? '' : 'disabled'}><span class="wb-ico">✨</span><small>Дайын</small><b>Құрастыру</b></button></li></ol>`;
      }
      function tiles(list, key, exclude) {
        return `<div class="ctiles t-${key}">${list.filter(x => x.id !== exclude).map(x => `<button class="ctile${st[key] === x.id ? ' sel' : ''}" data-id="${x.id}">
          ${key === 'place' ? `<span class="ct-scene">${A.scene(x.bg, { seed: 4, label: x.n })}</span>` : `<span class="ct-ico${key === 'theme' ? ' th' : ''}">${ico(x.e)}</span>`}
          <b class="card-title">${esc(x.n)}</b></button>`).join('')}</div>`;
      }
      function render() {
        Voice.stop();
        let body = '';
        if (st.step === 0) body = `<h2 class="wiz-h">1. Басты кейіпкерді таңда</h2>` + tiles(G.heroes, 'hero');
        else if (st.step === 1) body = `<h2 class="wiz-h">2. Оның досын таңда</h2>` + tiles(G.heroes, 'friend', st.hero);
        else if (st.step === 2) body = `<h2 class="wiz-h">3. Оқиға қай жерде болады?</h2>` + tiles(G.places, 'place');
        else if (st.step === 3) body = `<h2 class="wiz-h">4. Ертегі не туралы болсын?</h2>` + tiles(G.themes, 'theme');
        else {
          const h = byId(G.heroes, st.hero), f = byId(G.heroes, st.friend), p = byId(G.places, st.place), t = byId(G.themes, st.theme);
          body = `<div class="summary">
            <div class="sum-scene">${A.scene(p.bg, { items: [h.e, f.e], anim: true, seed: 3 })}</div>
            <div class="sum-body">
              <h2 class="wiz-h">Сенің таңдауың</h2>
              <p class="sum-line">${ico(h.e)} <b>${esc(h.n)}</b> ${EA.conj(h.n)} ${ico(f.e)} <b>${esc(f.n)}</b></p>
              <p class="sum-line">${ico(p.e)} ${esc(p.n)} · ${ico(t.e)} ${esc(t.n)}</p>
              <div class="age-pick" role="radiogroup" aria-label="Жас">${D.ages.map(a => `<button role="radio" aria-checked="${st.age === a.id}" data-age="${a.id}">${a.e} ${a.n}</button>`).join('')}</div>
              ${AI.on() ? `<label class="switch"><input type="checkbox" id="cOnline" ${st.online ? 'checked' : ''}><span></span> 🌐 Онлайн ЖИ ертегішісі (ата-ана қосқан)</label>` : ''}
              <button class="btn btn-magic btn-lg" id="cMake">✨ Сиқырлы ертегі құрастыру</button>
            </div></div>`;
        }
        area.innerHTML = bar() + `<div class="wiz-body">${body}</div>`;
        $$('[data-go]', area).forEach(b => b.onclick = () => { st.step = +b.dataset.go; render(); });
        const key = ['hero', 'friend', 'place', 'theme'][st.step];
        $$('.ctile', area).forEach(b => b.onclick = () => {
          st[key] = b.dataset.id;
          if (key === 'hero' && st.friend === st.hero) st.friend = null;
          const list = key === 'place' ? G.places : key === 'theme' ? G.themes : G.heroes;
          const it = byId(list, b.dataset.id);
          Voice.say(it.n);
          st.step = Math.min(4, st.step + 1);
          while (st.step < 4 && st[['hero', 'friend', 'place', 'theme'][st.step]]) st.step++;
          setTimeout(() => { render(); if (st.step < 4) EA.say(STEPS[st.step][3]); else EA.say('c_ready'); }, 450);
        });
        $$('.age-pick button', area).forEach(b => b.onclick = () => { st.age = +b.dataset.age; $$('.age-pick button', area).forEach(x => x.setAttribute('aria-checked', String(x === b))); });
        const on = $('#cOnline', area); if (on) on.onchange = () => { st.online = on.checked; };
        const mk = $('#cMake', area); if (mk) mk.onclick = make;
      }
      async function make() {
        const h = byId(G.heroes, st.hero), f = byId(G.heroes, st.friend), p = byId(G.places, st.place), t = byId(G.themes, st.theme);
        area.innerHTML = `<div class="magic-load"><div class="ml-masc">${A.mascot({ wave: true })}</div><div class="ml-spark decor">✨ ⭐ ✨</div><h2>ЖИ ертегіші ойлап жатыр...</h2><p>${ico(h.e)} + ${ico(f.e)} + ${ico(p.e)} + ${ico(t.e)}</p></div>`;
        let story = buildStory(h, f, p, t, st.age);
        if (st.online && AI.on()) {
          try {
            const n = st.age === 1 ? 5 : st.age === 2 ? 8 : 12;
            const txt = await AI.ask(AI.system, `${st.age === 1 ? '1–2' : st.age === 2 ? '3–4' : '5–6'} жастағы балаға арнап қазақ тілінде жаңа ертегі құрастыр. Басты кейіпкер: ${h.n} (${D.names[h.e] || h.d}). Досы: ${f.n}. Оқиға орны: ${p.n}. Тақырыбы: ${t.n}. ${n} сөйлем жаз, әр сөйлем жаңа жолдан басталсын. Сөздер қарапайым болсын, соңы жақсы аяқталып, тәрбиелік ой айтылсын. Тек ертегі мәтінін жаз, тақырып қойма.`);
            const lines = txt.split(/\n+/).map(x => x.replace(/^\s*\d+[.)]\s*/, '').trim()).filter(x => x.length > 2).slice(0, 16);
            if (lines.length >= 3) story = Object.assign(story, { online: true, lines: lines.map((x, i) => ({ i: i === 0 ? h.e : i === 1 ? p.e : i === lines.length - 1 ? '⭐' : [h.e, f.e, t.e][i % 3], t: x })) });
          } catch (e) { EA.toast('Онлайн ЖИ жауап бермеді — ертегіні офлайн ЖИ құрастырды', 'ℹ️', 4000); }
        } else {
          await new Promise(res => setTimeout(res, store.set().calm ? 200 : 1400));
        }
        const pr = store.p();
        EA.reward.skill({ 'қиял': 3, 'шығармашылық': 2, 'тіл': 1 });
        EA.reward.interest('theme:' + t.id); EA.reward.interest('hero:' + h.id); EA.reward.interest('place:' + p.id);
        EA.reward.log('create', story.title, t.n);
        pr.created.unshift(story); if (pr.created.length > 20) pr.created.length = 20;
        store.save();
        EA.reward.stars(3, 'жаңа ертегі');
        showStory(story, false);
      }
      function showStory(s, saved) {
        const set = store.set();
        area.innerHTML = `<div class="gen-story">
          <div class="gs-stage" id="gsStage"></div>
          <div class="gs-text">
            <p class="gs-tag">${s.online ? '🌐 Онлайн ЖИ құрастырды' : '🪄 ЖИ ертегішісі құрастырды'} · ${EA.ageName(s.age)}</p>
            <h2 class="story-title">${esc(s.title)}</h2>
            <ol class="gs-lines" id="gsLines">${s.lines.map((l, i) => `<li data-i="${i}">${ico(l.i, 'tiny')} <span>${esc(l.t)}</span></li>`).join('')}</ol>
            ${s.online && !Voice.browser().length ? '<p class="note">ℹ️ Онлайн құрастырылған ертегі тек қазақ дауысы бар браузерде (мысалы, Microsoft Edge) дыбысталады. Мәтін экранда көрсетіледі.</p>' : ''}
            <div class="controls">
              <button class="ctl ctl-play" id="gPlay"><span class="ci">▶</span><span>Тыңдау</span></button>
              <button class="ctl ctl-pause" id="gPause"><span class="ci">⏸</span><span>Тоқтату</span></button>
              <button class="ctl ctl-replay" id="gReplay"><span class="ci">↺</span><span>Қайта тыңдау</span></button>
            </div>
            <div class="voice-pick" role="radiogroup" aria-label="Дауысты таңдау">
              <button role="radio" data-v="f" aria-checked="${set.voice !== 'm'}"><span>👩</span> Айгүл</button>
              <button role="radio" data-v="m" aria-checked="${set.voice === 'm'}"><span>👨</span> Дәулет</button>
            </div>
            <div class="end-btns">
              <a class="btn btn-yellow" href="#/draw?created=${s.ts}">🎨 Суретін салу</a>
              <button class="btn btn-outline" id="gNew">🪄 Жаңа ертегі</button>
              <a class="btn btn-ghost" href="#/profile">⭐ Менің ертегілерім</a>
            </div>
          </div></div>`;
        const stage = $('#gsStage');
        const scene = i => { const l = s.lines[i] || s.lines[0]; const items = [s.he, s.fe]; if (l.i !== s.he && l.i !== s.fe && !/^[⭐✨]$/.test(l.i)) items.push(l.i); stage.innerHTML = A.scene(s.bg, { items, anim: true, seed: 6 + i, night: store.set().theme === 'dark' }); };
        scene(0);
        const lines = $$('#gsLines li');
        const play = () => Voice.play(s.lines.map((l, i) => ({ text: l.t, v: store.set().voice === 'm' ? 'm' : 'f', i })), {
          onUnit: (i) => { lines.forEach((li, k) => li.classList.toggle('on', k === i)); scene(i); },
          onEnd: () => lines.forEach(li => li.classList.remove('on'))
        });
        $('#gPlay').onclick = () => { if (Voice.state() === 'paused') Voice.resume(); else if (Voice.state() !== 'playing') play(); };
        $('#gPause').onclick = () => Voice.pause();
        $('#gReplay').onclick = () => { Voice.stop(); play(); };
        $('#gNew').onclick = () => { Object.assign(st, { hero: null, friend: null, place: null, theme: null, step: 0 }); render(); EA.say('c_hero'); };
        $$('.voice-pick button', area).forEach(b => b.onclick = () => { EA.setSetting('voice', b.dataset.v); $$('.voice-pick button', area).forEach(x => x.setAttribute('aria-checked', String(x === b))); if (Voice.state() === 'playing') { Voice.stop(); play(); } });
        if (!saved) { Voice.say(D.say.c_done, { onEnd: () => setTimeout(play, 300) }); }
      }
      render();
    }
  };

  /* ═════════════ СУРЕТ ═════════════ */
  const EN = { '🐰': 'a cute white bunny', '🦊': 'a cute red fox', '🐻': 'a friendly brown bear', '🐺': 'a gray wolf', '🐪': 'a baby camel', '🐫': 'a mother camel', '🐴': 'a little foal', '🐎': 'a brave horse', '🐥': 'a yellow chick', '🐔': 'a hen', '🐓': 'a rooster', '🦆': 'a duck', '🦢': 'a white swan', '🦉': 'a wise owl', '🦅': 'a giant golden eagle', '#crow': 'a black crow', '#crane': 'a gray crane bird', '🐦': 'a little bird', '🐱': 'a kitten', '🐶': 'a puppy', '🐭': 'a little mouse', '🐸': 'a frog', '🐢': 'a turtle', '🐷': 'a piglet', '🐐': 'a goat', '🐑': 'a lamb', '🐄': 'a cow', '🐘': 'an elephant', '🦁': 'a lion', '🐜': 'an ant', '🦗': 'a grasshopper', '🦋': 'a butterfly', '🐝': 'a bee', '🐉': 'a friendly dragon', '🧙‍♀️': 'an old witch from a fairy tale', '👧': 'a little Kazakh girl', '🧒': 'a little Kazakh boy hero', '👴': 'a kind grandfather', '👵': 'a kind grandmother', '🧑': 'a cheerful young Kazakh man', '🧔': 'a rich bearded man in a fur coat', '#bauyrsaq': 'a round golden bauyrsak bun with a smiling face', '#turnip': 'a giant yellow turnip', '#saqa': 'a golden knucklebone', '#yurt': 'a white Kazakh yurt', '🍎': 'apples', '🌸': 'flowers', '⭐': 'stars', '🌈': 'a rainbow', '🧀': 'cheese', '🍞': 'bread', '🎈': 'balloons' };
  const BG_EN = { forest: 'in a green forest', steppe: 'in the wide Kazakh steppe with red tulips', meadow: 'on a flowery meadow', mountain: 'near snowy mountains', lake: 'by a blue lake', village: 'in a Kazakh village with yurts', garden: 'in a blooming garden', home: 'inside a cozy Kazakh yurt', winter: 'in a snowy winter landscape', autumn: 'in a golden autumn forest', desert: 'in a dry desert', rain: 'in the rain', sky: 'high in the sky among clouds', underground: 'in a magical glowing cave' };
  const STICKERS = ['⭐', '🌈', '☀️', '🌙', '☁️', '🌸', '🌳', '🦋', '🐦', '🍎', '🎈', '❤️', '🐰', '🦊', '🐻', '🐱', '🐶', '🦉', '🐪', '🐴', '#yurt', '#bauyrsaq', '👧', '🧒'];
  const COLORS = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#ffffff', '#1f2937', '#8b5a2b'];

  P.draw = {
    title: 'Сурет салу',
    html(r) {
      const p = store.p();
      const opts = D.ages.map(a => `<optgroup label="${a.n}">${D.stories.filter(s => s.age === a.id).map(s => `<option value="s:${s.id}" ${r.q.story === s.id ? 'selected' : ''}>${esc(s.t)}</option>`).join('')}</optgroup>`).join('') +
        (p.created.length ? `<optgroup label="Менің ертегілерім">${p.created.map(c => `<option value="c:${c.ts}" ${r.q.created === String(c.ts) ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}</optgroup>` : '');
      return `
      <section class="page-hero ph-orange">
        <div class="wrap ph-grid">
          <div><h1>Ертегіге сурет сал</h1><p>Ертегіні таңда немесе өзің жаз — ЖИ мазмұнына сай сурет жасайды. Сосын оны бояп, жапсырмалармен безендір!</p></div>
          <button class="ph-masc" data-say="draw_intro" aria-label="Пингвиннің кеңесін тыңдау">${A.mascot()}<span class="bubble">Ертегіні таңда, мен сурет саламын! 🔊</span></button>
        </div>
      </section>
      <div class="wrap draw-grid">
        <aside class="draw-panel">
          <label class="dp-h" for="dStory">1. Ертегіні таңда</label>
          <select id="dStory"><option value="">— таңдаңыз —</option>${opts}</select>
          <div class="or"><span>немесе</span></div>
          <label class="dp-h" for="dText">2. Өзің жаз</label>
          <textarea id="dText" rows="4" placeholder="Мысалы: Қыс түні орманда кішкентай қоян мен түлкі ойнады"></textarea>
          ${'webkitSpeechRecognition' in window || 'SpeechRecognition' in window ? '<button class="btn btn-ghost btn-sm" id="dMic">🎤 Айтып жаз</button>' : ''}
          <label class="switch"><input type="checkbox" id="dOnline"><span></span> 🌐 Интернеттегі ЖИ суретшісі</label>
          <button class="btn btn-yellow btn-lg btn-block" id="dGen">✨ Сурет жасау</button>
          <div class="d-tags" id="dTags" aria-live="polite"></div>
        </aside>
        <div class="canvas-col">
          <div class="canvas-box" id="cBox"><div id="sceneHolder">${A.scene('meadow', { seed: 2, items: ['🖍️'] })}</div><canvas id="paint" aria-label="Сурет салатын алаң"></canvas></div>
          <div class="paint-tools" role="toolbar" aria-label="Сурет құралдары">
            <div class="colors">${COLORS.map((c, i) => `<button class="col${i === 0 ? ' on' : ''}" data-c="${c}" style="background:${c}" aria-label="Түс"></button>`).join('')}</div>
            <div class="sizes"><button class="sz" data-s="6" aria-label="Жіңішке">•</button><button class="sz on" data-s="14" aria-label="Орташа">●</button><button class="sz" data-s="28" aria-label="Жуан">⬤</button></div>
            <button class="tbtn" id="tErase" aria-pressed="false">🧽 Өшіргіш</button>
            <button class="tbtn" id="tStick" aria-pressed="false">🌟 Жапсырма</button>
            <button class="tbtn" id="tUndo">↩️ Болдырмау</button>
            <button class="tbtn" id="tClear">🗑️ Тазалау</button>
            <button class="tbtn tsave" id="tSaveImg">💾 Сақтау</button>
          </div>
          <div class="stickers" id="stickers" hidden>${STICKERS.map(s => `<button class="stk" data-t="${esc(s)}">${ico(s)}</button>`).join('')}<p class="hint">Жапсырманы таңдап, суреттің үстіне бас. Оны саусақпен жылжытуға болады.</p></div>
          <figure class="ai-img" id="aiImg" hidden></figure>
        </div>
      </div>
      <section class="wrap gallery-sec"><h2>Менің суреттерім</h2><div class="gallery" id="gallery"></div></section>`;
    },
    after(r) {
      const holder = $('#sceneHolder'), canvas = $('#paint'), box = $('#cBox');
      const ctx = canvas.getContext('2d');
      let color = COLORS[0], size = 14, erase = false, stickerMode = false, sticker = null, history = [];
      function fit() {
        const rect = box.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
        const old = canvas.width ? canvas.toDataURL() : null;
        canvas.width = rect.width * dpr; canvas.height = rect.height * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (old) { const im = new Image(); im.onload = () => ctx.drawImage(im, 0, 0, rect.width, rect.height); im.src = old; }
      }
      fit(); window.addEventListener('resize', fit);
      EA.cleanup = () => window.removeEventListener('resize', fit);
      function snap() { history.push(ctx.getImageData(0, 0, canvas.width, canvas.height)); if (history.length > 20) history.shift(); }
      let drawing = false, last = null;
      const pos = e => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
      canvas.addEventListener('pointerdown', e => {
        if (stickerMode && sticker) { addSticker(sticker, e); return; }
        drawing = true; last = pos(e); snap(); canvas.setPointerCapture(e.pointerId); dot(last);
      });
      canvas.addEventListener('pointermove', e => { if (!drawing) return; const p = pos(e); line(last, p); last = p; });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => canvas.addEventListener(ev, () => { drawing = false; }));
      function style() { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = size; ctx.globalCompositeOperation = erase ? 'destination-out' : 'source-over'; ctx.strokeStyle = color; ctx.fillStyle = color; }
      function dot(p) { style(); ctx.beginPath(); ctx.arc(p.x, p.y, size / 2, 0, Math.PI * 2); ctx.fill(); }
      function line(a, b) { style(); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      $$('.col').forEach(b => b.onclick = () => { $$('.col').forEach(x => x.classList.remove('on')); b.classList.add('on'); color = b.dataset.c; erase = false; $('#tErase').setAttribute('aria-pressed', 'false'); setStick(false); });
      $$('.sz').forEach(b => b.onclick = () => { $$('.sz').forEach(x => x.classList.remove('on')); b.classList.add('on'); size = +b.dataset.s; });
      $('#tErase').onclick = function () { erase = !erase; this.setAttribute('aria-pressed', String(erase)); setStick(false); };
      $('#tUndo').onclick = () => { const h = history.pop(); if (h) ctx.putImageData(h, 0, 0); };
      $('#tClear').onclick = () => { snap(); ctx.clearRect(0, 0, canvas.width, canvas.height); $$('#sceneHolder .stk-el').forEach(x => x.remove()); };
      function setStick(on) { stickerMode = on; $('#tStick').setAttribute('aria-pressed', String(on)); $('#stickers').hidden = !on; box.classList.toggle('stick-mode', on); }
      $('#tStick').onclick = () => setStick(!stickerMode);
      $$('.stk').forEach(b => b.onclick = () => { $$('.stk').forEach(x => x.classList.remove('on')); b.classList.add('on'); sticker = b.dataset.t; });
      function addSticker(tok, e) {
        const svg = holder.querySelector('svg'); if (!svg) return;
        const b = svg.getBoundingClientRect();
        // viewBox 800x450, slice → масштаб
        const sc = Math.max(b.width / 800, b.height / 450), ox = (b.width - 800 * sc) / 2, oy = (b.height - 450 * sc) / 2;
        const x = (e.clientX - b.left - ox) / sc, y = (e.clientY - b.top - oy) / sc;
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'stk-el'); g.innerHTML = A.svgItem(tok, x, y, 90).replace(/^<g>|<\/g>$/g, '');
        svg.appendChild(g); dragify(g, svg, sc);
        Voice.say(D.names[tok] || '');
      }
      function dragify(g, svg, sc) {
        let start = null, tx = 0, ty = 0;
        g.addEventListener('pointerdown', e => { e.stopPropagation(); start = { x: e.clientX, y: e.clientY, tx, ty }; g.setPointerCapture(e.pointerId); });
        g.addEventListener('pointermove', e => { if (!start) return; tx = start.tx + (e.clientX - start.x) / sc; ty = start.ty + (e.clientY - start.y) / sc; g.setAttribute('transform', `translate(${tx} ${ty})`); });
        g.addEventListener('pointerup', () => { start = null; });
      }
      function make(online) {
        const sel = $('#dStory').value, txt = $('#dText').value.trim();
        let a, label = '';
        if (txt) { a = A.analyze(txt); label = txt; }
        else if (sel.indexOf('s:') === 0) {
          const s = EA.story(sel.slice(2)); const all = s.t + ' ' + s.pages.map(p => p.t).join(' ');
          a = A.analyze(all); a.bg = s.bg;
          const freq = {}; s.pages.forEach(p => p.i.forEach(i => { if (D.names[i]) freq[i] = (freq[i] || 0) + 1; }));
          const top = Object.keys(freq).sort((x, y) => freq[y] - freq[x]).slice(0, 4);
          if (top.length) a.items = top; label = s.t;
        } else if (sel.indexOf('c:') === 0) {
          const c = store.p().created.find(x => String(x.ts) === sel.slice(2));
          if (c) { a = { bg: c.bg, night: false, items: [c.he, c.fe] }; label = c.title; }
        }
        if (!a) { EA.toast('Алдымен ертегіні таңда немесе мәтін жаз', '✏️'); return; }
        if (!a.items.length) a.items = ['⭐'];
        holder.innerHTML = A.scene(a.bg, { items: a.items, night: a.night || store.set().theme === 'dark', seed: Math.floor(Math.random() * 90) + 3, label: label });
        $('#dTags').innerHTML = `<b>ЖИ тапқаны:</b> ${a.items.map(i => `<span class="tag">${ico(i, 'tiny')} ${esc(D.names[i] || '')}</span>`).join('')} <span class="tag">🖼️ ${esc({ forest: 'орман', steppe: 'дала', meadow: 'шалғын', mountain: 'тау', lake: 'көл', village: 'ауыл', garden: 'бақ', home: 'үй іші', winter: 'қыс', autumn: 'күз', desert: 'шөл', rain: 'жаңбыр', sky: 'аспан', underground: 'жер асты' }[a.bg] || '')}${a.night ? ', түн' : ''}</span>`;
        ctx.clearRect(0, 0, canvas.width, canvas.height); history = [];
        const p = store.p(); p.drew = true; EA.reward.skill({ 'шығармашылық': 2, 'қиял': 1 }); EA.reward.log('draw', label.slice(0, 40)); store.save(); EA.reward.check();
        EA.say('draw_done');
        const fig = $('#aiImg');
        if (online) {
          const prompt = `children's picture book illustration, ${a.items.map(i => EN[i]).filter(Boolean).slice(0, 4).join(' and ')}, ${BG_EN[a.bg] || ''}${a.night ? ', at night under the moon and stars' : ''}, cute, friendly, soft bright colors, Kazakh fairy tale style, no text`;
          const url = 'https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt) + '?width=768&height=512&nologo=true&safe=true&model=flux&seed=' + Math.floor(Math.random() * 99999);
          fig.hidden = false; fig.innerHTML = '<div class="spinner"></div><figcaption>ЖИ суретші сурет салып жатыр... (15–30 секунд)</figcaption>';
          const img = new Image(); img.alt = 'ЖИ салған сурет: ' + label; img.crossOrigin = 'anonymous';
          img.onload = () => { fig.innerHTML = ''; fig.appendChild(img); fig.insertAdjacentHTML('beforeend', `<figcaption>🌐 Интернеттегі ЖИ салған сурет · <a href="${url}" target="_blank" rel="noopener">Үлкейту</a></figcaption>`); };
          img.onerror = () => { fig.innerHTML = '<figcaption>⚠️ Интернеттегі ЖИ қазір жауап бермеді. Жоғарыдағы офлайн сурет дайын!</figcaption>'; };
          img.src = url;
        } else { fig.hidden = true; fig.innerHTML = ''; }
      }
      $('#dGen').onclick = () => make($('#dOnline').checked);
      const mic = $('#dMic'); if (mic) mic.onclick = () => { mic.textContent = '🎤 Тыңдап тұрмын...'; EA.listen(alts => { $('#dText').value = alts[0]; mic.textContent = '🎤 Айтып жаз'; }, () => { mic.textContent = '🎤 Айтып жаз'; EA.toast('Дауысты тану мүмкін болмады', '🎤'); }); };
      $('#tSaveImg').onclick = save;
      function save() {
        const svg = holder.querySelector('svg'); if (!svg) return;
        const W = 1200, H = 675, out = document.createElement('canvas'); out.width = W; out.height = H;
        const o = out.getContext('2d');
        const clone = svg.cloneNode(true); clone.setAttribute('width', W); clone.setAttribute('height', H);
        const xml = new XMLSerializer().serializeToString(clone);
        const img = new Image();
        img.onload = () => {
          o.drawImage(img, 0, 0, W, H); o.drawImage(canvas, 0, 0, W, H);
          let url;
          try { url = out.toDataURL('image/png'); } catch (e) { EA.toast('Бұл браузерде суретті сақтау мүмкін болмады', '⚠️'); return; }
          const a = document.createElement('a'); a.href = url; a.download = 'ertegi-suret.png'; document.body.appendChild(a); a.click(); a.remove();
          const th = document.createElement('canvas'); th.width = 480; th.height = 270; th.getContext('2d').drawImage(out, 0, 0, 480, 270);
          const p = store.p(); p.pictures.unshift({ src: th.toDataURL('image/jpeg', 0.72), t: Date.now() }); if (p.pictures.length > 12) p.pictures.length = 12;
          store.save(); gallery(); EA.reward.stars(2, 'сурет салдың');
        };
        img.onerror = () => EA.toast('Суретті сақтау мүмкін болмады', '⚠️');
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
      }
      function gallery() {
        const p = store.p(), g = $('#gallery');
        g.innerHTML = p.pictures.length ? p.pictures.map(x => `<figure><img src="${x.src}" alt="Менің суретім"><figcaption>${EA.fmtDate(x.t)}</figcaption></figure>`).join('') : '<p class="empty">Әзірге сурет жоқ. «💾 Сақтау» батырмасын басып, суретіңді осында сақта!</p>';
      }
      gallery();
      if (r.q.story || r.q.created) make(false);
    }
  };

  /* ═════════════ СӨЙЛЕУ ЖАТТЫҒУЛАРЫ ═════════════ */
  function speechOk(word, el) {
    const p = store.p(); p.speech++; EA.reward.skill({ 'тіл': 1 }); store.save();
    if (el) el.classList.add('done');
    EA.flash(true); EA.reward.stars(1, word);
  }
  function micBtn(word) {
    return SR ? `<button class="mic" data-w="${esc(word)}" aria-label="Микрофонға айту: ${esc(word)}">🎤</button>` : `<button class="selfok" data-w="${esc(word)}" aria-label="Айттым: ${esc(word)}">✅</button>`;
  }
  function bindMics(root) {
    $$('.mic', root).forEach(b => b.onclick = e => {
      e.stopPropagation();
      const w = b.dataset.w; b.classList.add('rec'); b.textContent = '👂';
      EA.listen(alts => {
        b.classList.remove('rec'); b.textContent = '🎤';
        const best = Math.max.apply(null, alts.map(a => similar(a, w)));
        if (best >= 0.6) { Voice.say(D.say.mic_ok); speechOk(w, b.closest('.wcard,.sw')); }
        else { Voice.say(D.say.mic_again); EA.toast('Мен естідім: «' + alts[0] + '»', '👂', 3500); }
      }, err => { b.classList.remove('rec'); b.textContent = '🎤'; EA.toast(err === 'not-allowed' ? 'Микрофонға рұқсат берілмеді' : 'Дауысты тану мүмкін болмады. Ата-анаң «✅» батырмасын баса алады.', '🎤', 4000); });
    });
    $$('.selfok', root).forEach(b => b.onclick = e => { e.stopPropagation(); Voice.say(EA.pick(D.praise)); speechOk(b.dataset.w, b.closest('.wcard,.sw')); });
  }

  P.speech = {
    title: 'Сөйлеу жаттығулары',
    html(r) {
      const tab = r.q.tab || 'sounds';
      const t = (id, label, e) => `<a class="tab${tab === id ? ' on' : ''}" href="#/speech?tab=${id}"><span>${e}</span>${label}</a>`;
      return `
      <section class="page-hero ph-pink">
        <div class="wrap ph-grid">
          <div><h1>Сөйлеу жаттығулары</h1><p>Дыбыстарды дұрыс айтуды үйрен, сөздерді қайтала, суреттер арқылы жаңа сөздер біл. Логопедиялық жаттығулар ойын түрінде!</p></div>
          <button class="ph-masc" data-say="speech_intro" aria-label="Пингвиннің кеңесін тыңдау">${A.mascot()}<span class="bubble">Дыбыстарды бірге айтайық! 🔊</span></button>
        </div>
      </section>
      <div class="wrap">
        <div class="filters"><div class="tabs">${t('sounds', 'Дыбыстар', '🔤')}${t('words', 'Суретті сөздік', '🖼️')}${t('games', 'Сөз ойындары', '🎲')}</div></div>
        <div id="speechArea"></div>
      </div>`;
    },
    after(r) {
      const area = $('#speechArea'), tab = r.q.tab || 'sounds';
      if (tab === 'sounds') sounds(area, r.q.l);
      else if (tab === 'words') words(area, r.q.c);
      else games(area, r.q.g || 'listen');
    }
  };
  function sounds(area, l) {
    const cur = D.sounds.find(s => s.l === l) || D.sounds[0];
    area.innerHTML = `<div class="letters">${D.sounds.map((s, i) => `<a class="letter c${i % 6}${s === cur ? ' on' : ''}" href="#/speech?tab=sounds&l=${encodeURIComponent(s.l)}&keep=1">${s.l}</a>`).join('')}</div>
      <div class="sound-panel">
        <div class="sp-left">
          <div class="big-letter">${cur.l}</div>
          <button class="btn btn-blue" id="sTip">🔊 Қалай айтамыз?</button>
          <p class="sp-tip read">👄 ${esc(cur.tip)}</p>
        </div>
        <div class="sp-right">
          <h3>Буындарды қайтала</h3>
          <div class="syl">${cur.syl.split(', ').map(x => `<button class="sylb" data-t="${esc(cur.syl)}">${esc(x)}</button>`).join('')}</div>
          <h3>Сөздерді тыңда да, қайтала</h3>
          <div class="wgrid">${cur.words.map(w => `<div class="wcard"><button class="wpic" data-w="${esc(w[1])}">${ico(w[0])}<b>${esc(w[1])}</b></button>${micBtn(w[1])}</div>`).join('')}</div>
          <h3>Жаңылтпаш</h3>
          <div class="sw tw"><p class="read">«${esc(cur.tw)}»</p><button class="btn btn-yellow btn-sm" id="sTw">🔊 Тыңдау</button>${micBtn(cur.tw)}</div>
        </div>
      </div>`;
    $('#sTip').onclick = () => Voice.play([{ text: cur.l + ' дыбысы', v: 'f' }, { text: cur.tip, v: 'f' }]);
    $$('.sylb', area).forEach(b => b.onclick = () => Voice.say(cur.syl));
    $$('.wpic', area).forEach(b => b.onclick = () => Voice.say(b.dataset.w));
    $('#sTw').onclick = () => Voice.say(cur.tw);
    bindMics(area);
  }
  function words(area, c) {
    const cat = D.vocab.find(x => x.id === c) || D.vocab[0];
    area.innerHTML = `<div class="chips">${D.vocab.map(v => `<a class="chip${v === cat ? ' on' : ''}" href="#/speech?tab=words&c=${v.id}&keep=1">${ico(v.e, 'tiny')} ${esc(v.n)}</a>`).join('')}</div>
      <div class="vocab-head"><h2>${ico(cat.e)} ${esc(cat.n)}</h2><button class="btn btn-yellow btn-sm" id="vAll">▶ Барлығын тыңдау</button></div>
      <div class="vgrid">${cat.w.map(w => `<div class="wcard vcard"><button class="wpic" data-w="${esc(w[1])}">${ico(w[0])}<b>${esc(w[1])}</b></button>${micBtn(w[1])}</div>`).join('')}</div>`;
    const cards = $$('.vcard', area);
    $$('.wpic', area).forEach(b => b.onclick = () => Voice.say(b.dataset.w));
    $('#vAll').onclick = () => Voice.play([{ text: cat.n, v: 'f' }].concat(cat.w.map(w => ({ text: w[1], v: 'f' }))), { gap: 650, onUnit: i => cards.forEach((x, k) => x.classList.toggle('on', k === i - 1)), onEnd: () => cards.forEach(x => x.classList.remove('on')) });
    bindMics(area);
  }
  function games(area, g) {
    const gb = (id, e, n) => `<a class="gbtn${g === id ? ' on' : ''}" href="#/speech?tab=games&g=${id}&keep=1"><span>${e}</span>${n}</a>`;
    area.innerHTML = `<div class="gbtns">${gb('listen', '👂', 'Тыңда да тап')}${gb('odd', '🔎', 'Артық затты тап')}${gb('opp', '↔️', 'Қарама-қарсы')}</div><div class="game-card" id="gameArea"></div>`;
    const ga = $('#gameArea');
    const simple = store.set().simple;
    const allW = [].concat.apply([], D.vocab.filter(v => v.id !== 'colors').map(v => v.w.map(w => ({ e: w[0], w: w[1], c: v.id }))));
    let score = 0, round = 0;
    const N = simple ? 2 : 3;
    function finishRound(ok, b) {
      if (ok) { b.classList.add('ok'); EA.flash(true); score++; Voice.say(EA.pick(D.praise)); EA.reward.skill({ 'тіл': 1, 'логика': 1 }); $$('.gopt', ga).forEach(x => x.disabled = true); round++; if (round % 5 === 0) EA.reward.stars(2, 'сөз ойыны'); setTimeout(next, 1400); }
      else { b.classList.add('bad'); b.disabled = true; EA.flash(false); Voice.say(EA.pick(D.tryagain)); }
    }
    function next() {
      if (g === 'listen') {
        const target = EA.pick(allW);
        const others = EA.shuffle(allW.filter(x => x.w !== target.w)).slice(0, N);
        const opts = EA.shuffle([target].concat(others));
        ga.innerHTML = `<p class="g-score">⭐ ${score}</p><p class="tc-q big">Сөзді тыңда да, суретін тап</p><button class="say-btn big" id="gSay" aria-label="Сөзді қайта тыңдау">🔊</button>
          <div class="opt-grid n${opts.length}">${opts.map(o => `<button class="gopt opt" data-w="${esc(o.w)}" aria-label="${esc(o.w)}">${ico(o.e)}</button>`).join('')}</div>`;
        const sayIt = () => Voice.play([{ text: D.say.g_listen, v: 'f' }, { text: target.w, v: 'f' }]);
        $('#gSay').onclick = () => Voice.say(target.w); sayIt();
        $$('.gopt', ga).forEach(b => b.onclick = () => finishRound(b.dataset.w === target.w, b));
      } else if (g === 'odd') {
        const cats = EA.shuffle(D.vocab.filter(v => v.id !== 'colors'));
        const main = EA.shuffle(cats[0].w).slice(0, N), odd = EA.pick(cats[1].w);
        const opts = EA.shuffle(main.map(w => ({ e: w[0], w: w[1], odd: 0 })).concat([{ e: odd[0], w: odd[1], odd: 1 }]));
        ga.innerHTML = `<p class="g-score">⭐ ${score}</p><p class="tc-q big">Артық затты тап: қайсысы басқа топтан?</p><button class="say-btn big" id="gSay" aria-label="Тапсырманы тыңдау">🔊</button>
          <div class="opt-grid n${opts.length}">${opts.map(o => `<button class="gopt opt" data-odd="${o.odd}">${ico(o.e)}<span>${esc(o.w)}</span></button>`).join('')}</div>`;
        $('#gSay').onclick = () => EA.say('g_odd'); EA.say('g_odd');
        $$('.gopt', ga).forEach(b => b.onclick = () => finishRound(b.dataset.odd === '1', b));
      } else {
        const pair = EA.pick(D.opp), rev = Math.random() < 0.5;
        const q = rev ? [pair[2], pair[3]] : [pair[0], pair[1]], a = rev ? [pair[0], pair[1]] : [pair[2], pair[3]];
        const wrong = EA.shuffle(D.opp.filter(x => x !== pair)).slice(0, N - 1).map(x => Math.random() < 0.5 ? [x[0], x[1]] : [x[2], x[3]]);
        const opts = EA.shuffle([a].concat(wrong));
        ga.innerHTML = `<p class="g-score">⭐ ${score}</p><div class="opp-q">${ico(q[0])}<b>${esc(q[1])}</b></div><p class="tc-q">«${esc(q[1])}» сөзінің қарама-қарсысын тап</p><button class="say-btn" id="gSay" aria-label="Тапсырманы тыңдау">🔊</button>
          <div class="opt-grid n${opts.length}">${opts.map(o => `<button class="gopt opt" data-w="${esc(o[1])}">${ico(o[0])}<span>${esc(o[1])}</span></button>`).join('')}</div>`;
        const qt = '«' + q[1] + '» сөзінің қарама-қарсысын тап.';
        $('#gSay').onclick = () => Voice.say(qt); Voice.say(qt);
        $$('.gopt', ga).forEach(b => b.onclick = () => finishRound(b.dataset.w === a[1], b));
      }
    }
    next();
  }

  /* ═════════════ АҚЫЛДЫ ҮКІ (көмекші) ═════════════ */
  const chat = [];
  function kbAnswer(q) {
    const s = ' ' + q.toLowerCase().replace(/[?!.,«»"]/g, ' ').replace(/\s+/g, ' ') + ' ';
    if (AI.unsafe(s)) return { a: D.say.a_unsafe };
    let best = null, score = 0;
    D.kb.forEach(k => { let sc = 0; k.k.forEach(w => { if (s.indexOf(w) >= 0) sc += w.length; }); if (sc > score) { score = sc; best = k; } });
    if (!best) return { a: D.say.a_unknown, unknown: true };
    return { a: Array.isArray(best.a) ? EA.pick(best.a) : best.a, go: best.go };
  }
  P.assistant = {
    title: 'Сүйкімді Пингвин',
    html() {
      const sug = ['Аспан неге көк?', 'Жаңбыр қалай жауады?', 'Жұмбақ айтшы', 'Ер Төстік кім?', 'Түйенің өркеші не үшін керек?', 'Киіз үй деген не?', 'Бірге санайық', 'Сен кімсің?', 'Пингвин ұша ала ма?'];
      return `
      <div class="wrap assistant">
        <div class="as-side">
          <div class="as-masc">${A.mascot({ wave: true })}</div>
          <h1>Сүйкімді Пингвин</h1>
          <p>Маған кез келген сұрақ қой! Мен саған қарапайым әрі түсінікті етіп жауап беремін.</p>
          <p class="note">🛡️ Пингвин тек балаларға арналған тақырыптарда сөйлеседі.${AI.on() ? ' 🌐 Онлайн ЖИ қосулы.' : ''}</p>
        </div>
        <div class="as-chat">
          <div class="chat-log" id="chatLog" aria-live="polite"></div>
          <div class="sugs">${sug.map(x => `<button class="sug">${esc(x)}</button>`).join('')}</div>
          <form class="chat-in" id="chatForm"><label class="sr-only" for="chatQ">Сұрағың</label>
            <input id="chatQ" autocomplete="off" placeholder="Сұрағыңды жаз..." maxlength="200">
            ${SR ? '<button type="button" class="mic-in" id="chatMic" aria-label="Дауыспен сұрау">🎤</button>' : ''}
            <button class="btn btn-blue" type="submit">Жіберу</button></form>
        </div>
      </div>`;
    },
    after() {
      const log = $('#chatLog');
      function draw() {
        log.innerHTML = chat.map((m, i) => m.me ? `<div class="msg me"><span>${esc(m.t)}</span><i>${store.p().avatar}</i></div>` :
          `<div class="msg bot"><i>🐧</i><span>${esc(m.t)}${m.go ? `<a class="btn btn-yellow btn-sm" href="#/${m.go}">Ашу →</a>` : ''}<button class="replay" data-i="${i}" aria-label="Қайта тыңдау">🔊</button></span></div>`).join('');
        log.scrollTop = log.scrollHeight;
        $$('.replay', log).forEach(b => b.onclick = () => Voice.say(chat[+b.dataset.i].t));
      }
      if (!chat.length) { chat.push({ t: D.say.a_hello }); }
      draw();
      async function ask(q) {
        q = q.trim(); if (!q) return;
        chat.push({ me: 1, t: q }); draw();
        const p = store.p(); p.asked++; EA.reward.skill({ 'тіл': 1 }); EA.reward.log('ask', q.slice(0, 60)); store.save(); EA.reward.check();
        let ans = kbAnswer(q);
        if (ans.unknown && AI.on() && !AI.unsafe(q)) {
          chat.push({ t: '🐧 ...' }); draw();
          try { const t = await AI.ask(AI.system + ' Жауабың 2–3 сөйлемнен аспасын.', q); ans = { a: t }; } catch (e) { /* жергілікті жауап қалады */ }
          chat.pop();
        }
        chat.push({ t: ans.a, go: ans.go }); draw();
        Voice.say(ans.a);
      }
      $('#chatForm').onsubmit = e => { e.preventDefault(); const i = $('#chatQ'); ask(i.value); i.value = ''; };
      $$('.sug').forEach(b => b.onclick = () => ask(b.textContent));
      const mic = $('#chatMic'); if (mic) mic.onclick = () => { mic.classList.add('rec'); EA.listen(a => { mic.classList.remove('rec'); ask(a[0]); }, () => { mic.classList.remove('rec'); EA.toast('Дауысты тану мүмкін болмады', '🎤'); }); };
      if (chat.length === 1) setTimeout(() => EA.say('a_hello'), 300);
    }
  };

  /* ═════════════ ЖЕКЕ КАБИНЕТ ═════════════ */
  P.profile = {
    title: 'Жеке кабинет',
    html() {
      const p = store.p(), all = store.data.profiles;
      const listened = Object.keys(p.listened), tasks = Object.keys(p.tasks), badges = Object.keys(p.badges);
      const level = Math.floor(p.stars / 20) + 1, prog = (p.stars % 20) * 5;
      return `
      <div class="wrap profile">
        <div class="prof-card">
          <div class="pc-av">${p.avatar}</div>
          <div class="pc-info"><h1>${esc(p.name)}</h1><p>${EA.AGE_TITLES[p.age]} · ${EA.ageName(p.age)}</p>
            <div class="level"><span>Деңгей ${level}</span><div class="lv-bar"><i style="width:${prog}%"></i></div><small>Келесі деңгейге ${20 - p.stars % 20} ⭐</small></div></div>
          <div class="pc-stars"><b>${p.stars}</b><span>⭐ жұлдызша</span></div>
          <button class="btn btn-ghost btn-sm" id="pEdit">✏️ Өзгерту</button>
        </div>
        <div class="kids">${all.map(x => `<button class="kid${x.id === p.id ? ' on' : ''}" data-id="${x.id}"><span>${x.avatar}</span>${esc(x.name)}</button>`).join('')}<button class="kid add" id="pAdd"><span>➕</span>Жаңа бала</button></div>
        <div class="stat-tiles">
          <div class="stile s1"><span>🎧</span><b>${listened.length}<small>/${D.stories.length}</small></b><p>тыңдалған ертегі</p></div>
          <div class="stile s2"><span>🧩</span><b>${tasks.length}</b><p>орындалған тапсырма</p></div>
          <div class="stile s3"><span>🪄</span><b>${p.created.length}</b><p>өз ертегім</p></div>
          <div class="stile s4"><span>🏅</span><b>${badges.length}<small>/${D.badges.length}</small></b><p>марапат</p></div>
        </div>
        <h2 class="h2i">🏅 Марапаттарым</h2>
        <div class="badges">${D.badges.map(b => `<div class="badge${p.badges[b.id] ? ' on' : ''}"><span>${b.e}</span><b>${esc(b.n)}</b><small>${esc(b.d)}</small></div>`).join('')}</div>
        <h2 class="h2i">🎧 Тыңдаған ертегілерім</h2>
        <div class="chips">${listened.length ? listened.map(id => { const s = EA.story(id); return s ? `<a class="chip" href="#/story/${id}">${ico(s.cover.split(' ')[0], 'tiny')} ${esc(s.t)} ${p.tasks[id] ? '⭐'.repeat(p.tasks[id].rating || 1) : ''}</a>` : ''; }).join('') : '<p class="empty">Әзірге ертегі тыңдалмады. <a href="#/library">Кітапханаға өту →</a></p>'}</div>
        <h2 class="h2i">🪄 Менің ертегілерім</h2>
        <div class="my-stories">${p.created.length ? p.created.map(c => `<a class="ms" href="#/create?saved=${c.ts}"><span>${ico(c.he)}${ico(c.fe)}</span><b>${esc(c.title)}</b><small>${EA.fmtDate(c.ts)}</small></a>`).join('') : '<p class="empty">Өз ертегіңді құрастырып көр! <a href="#/create">Құрастыру →</a></p>'}</div>
        <h2 class="h2i">🎨 Менің суреттерім</h2>
        <div class="gallery">${p.pictures.length ? p.pictures.map(x => `<figure><img src="${x.src}" alt="Менің суретім"><figcaption>${EA.fmtDate(x.t)}</figcaption></figure>`).join('') : '<p class="empty">Әзірге сурет жоқ. <a href="#/draw">Сурет салу →</a></p>'}</div>
      </div>`;
    },
    after() {
      setTimeout(() => EA.say('profile'), 300);
      $('#pEdit').onclick = () => EA.editProfile(store.p(), () => EA.render());
      $('#pAdd').onclick = () => EA.editProfile(null, () => EA.render());
      $$('.kid[data-id]').forEach(b => b.onclick = () => { store.use(b.dataset.id); EA.render(); EA.toast('Сәлем, ' + store.p().name + '!', store.p().avatar); const hs = $('#hdrStars'); if (hs) hs.textContent = store.p().stars; });
    }
  };
  EA.editProfile = function (p, done) {
    const isNew = !p;
    const cur = p || { name: '', avatar: '🐰', age: 2 };
    const m = EA.modal(`<div class="onb">
      <div class="onb-masc">${A.mascot({ wave: true })}</div>
      <h2>${isNew ? 'Жаңа бала қосу' : 'Профильді өзгерту'}</h2>
      <label class="fl">Аты<input id="eName" value="${esc(cur.name)}" maxlength="24" placeholder="Мысалы: Айару" autofocus></label>
      <div class="fl">Бейнесі<div class="avs">${AVATARS.map(a => `<button class="av${a === cur.avatar ? ' on' : ''}" data-a="${a}" aria-label="Бейне ${a}">${a}</button>`).join('')}</div></div>
      <div class="fl">Жасы<div class="age-pick">${D.ages.map(a => `<button role="radio" aria-checked="${cur.age === a.id}" data-age="${a.id}">${a.e} ${a.n}</button>`).join('')}</div></div>
      <div class="end-btns"><button class="btn btn-yellow btn-lg" id="eOk">${isNew ? 'Қосу ✨' : 'Сақтау ✓'}</button>${!isNew && store.data.profiles.length > 1 ? '<button class="btn btn-ghost" id="eDel">🗑️ Профильді өшіру</button>' : ''}</div>
    </div>`, { label: 'Профиль' });
    let av = cur.avatar, age = cur.age;
    $$('.av', m.el).forEach(b => b.onclick = () => { $$('.av', m.el).forEach(x => x.classList.remove('on')); b.classList.add('on'); av = b.dataset.a; });
    $$('.age-pick button', m.el).forEach(b => b.onclick = () => { age = +b.dataset.age; $$('.age-pick button', m.el).forEach(x => x.setAttribute('aria-checked', String(x === b))); });
    $('#eOk', m.el).onclick = () => {
      const name = $('#eName', m.el).value.trim() || 'Балақай';
      if (isNew) store.add(name, av, age); else { p.name = name; p.avatar = av; p.age = age; store.save(); }
      EA.applySettings(); m.close(); done && done();
    };
    const del = $('#eDel', m.el);
    if (del) del.onclick = () => { if (!confirm('«' + p.name + '» профилі мен оның барлық жетістіктері өшіріледі. Келісесіз бе?')) return; store.data.profiles = store.data.profiles.filter(x => x.id !== p.id); store.data.current = store.data.profiles[0].id; store.save(); EA.applySettings(); m.close(); done && done(); };
  };

  /* Алғашқы кіру */
  EA.onboard = function () {
    const p = store.p();
    const m = EA.modal(`<div class="onb">
      <div class="onb-masc">${A.mascot({ wave: true })}</div>
      <h2>Сәлем! Мен — Сүйкімді Пингвинмін 🐧</h2>
      <p>Ертегілер әлеміне қош келдің! Атың кім? Жасың нешеде?</p>
      <button class="btn btn-ghost btn-sm" data-say="hi_name">🔊 Тыңдау</button>
      <label class="fl">Атың<input id="oName" maxlength="24" placeholder="Мысалы: Айару"></label>
      <div class="fl">Бейнеңді таңда<div class="avs">${AVATARS.map((a, i) => `<button class="av${i === 0 ? ' on' : ''}" data-a="${a}" aria-label="Бейне ${a}">${a}</button>`).join('')}</div></div>
      <div class="fl">Жасың<div class="age-pick big">${D.ages.map(a => `<button role="radio" aria-checked="${a.id === 2}" data-age="${a.id}"><span>${a.e}</span>${a.n}</button>`).join('')}</div></div>
      <div class="end-btns"><button class="btn btn-yellow btn-lg" id="oOk">Бастадық! ✨</button><button class="btn btn-ghost" id="oSkip">Кейін</button></div>
    </div>`, { label: 'Қош келдің', onClose: () => { store.data.onboarded = true; store.save(); } });
    let av = AVATARS[0], age = 2;
    $$('.av', m.el).forEach(b => b.onclick = () => { $$('.av', m.el).forEach(x => x.classList.remove('on')); b.classList.add('on'); av = b.dataset.a; });
    $$('.age-pick button', m.el).forEach(b => b.onclick = () => { age = +b.dataset.age; $$('.age-pick button', m.el).forEach(x => x.setAttribute('aria-checked', String(x === b))); });
    $('#oOk', m.el).onclick = () => { p.name = $('#oName', m.el).value.trim() || 'Балақай'; p.avatar = av; p.age = age; store.data.onboarded = true; store.save(); EA.applySettings(); m.close(); EA.render(); EA.say('welcome'); };
    $('#oSkip', m.el).onclick = () => m.close();
  };

  /* ═════════════ БАПТАУЛАР ═════════════ */
  const PRESETS = [
    { id: 'hear', e: '👂', n: 'Есту', d: 'Субтитр, ым-ишара терезесі, толық мәтін, визуалды белгілер', s: { subs: true, sign: true, calm: false } },
    { id: 'see', e: '👁️', n: 'Көру', d: 'Үлкен қаріп, жоғары контраст, басқан мәтінді дауыстап оқу', s: { font: 1.5, contrast: true, readAloud: true } },
    { id: 'speak', e: '🗣️', n: 'Сөйлеу', d: 'Баяу дауыс, сөйлеу жаттығуларына жылдам өту', s: { slow: true } },
    { id: 'autism', e: '🧩', n: 'Аутизм спектрі', d: 'Тыныш интерфейс, анимациясыз, жеке қарқын, көрнекі нұсқаулық', s: { calm: true, simple: false } },
    { id: 'cog', e: '🧠', n: 'Танымдық', d: 'Жеңілдетілген тапсырмалар, көмек, асықпай жұмыс', s: { simple: true, slow: true, calm: true } }
  ];
  function settingsHtml() {
    const s = store.set(), c = Voice.count(), bv = Voice.browser();
    const sw = (k, label, ico2, help) => `<label class="srow"><span class="si">${ico2}</span><span class="st"><b>${label}</b>${help ? `<small>${help}</small>` : ''}</span><span class="switch"><input type="checkbox" data-k="${k}" ${s[k] ? 'checked' : ''}><span></span></span></label>`;
    return `<div class="settings">
      <h2>♿ Қолжетімділік және баптаулар</h2>
      <p class="muted">Баптаулар әр балаға жеке сақталады: <b>${esc(store.p().name)}</b></p>
      <h3>Арнайы режимдер</h3>
      <div class="presets">${PRESETS.map(p => `<button class="preset${s.preset === p.id ? ' on' : ''}" data-p="${p.id}"><span>${p.e}</span><b>${p.n}</b><small>${p.d}</small></button>`).join('')}<button class="preset" data-p="reset"><span>↺</span><b>Қалыпты</b><small>Барлық баптауды бастапқы күйге қайтару</small></button></div>
      <h3>Қаріп өлшемі</h3>
      <div class="fonts" role="radiogroup" aria-label="Қаріп өлшемі">${[1, 1.15, 1.3, 1.5].map((f, i) => `<button role="radio" aria-checked="${s.font === f}" data-f="${f}" style="font-size:${1 + i * 0.2}rem">А${'+'.repeat(i)}</button>`).join('')}</div>
      <h3>Көрініс</h3>
      ${sw('dark', 'Түнгі режим', '🌙', 'Көзге жайлы қараңғы түстер')}
      ${sw('contrast', 'Жоғары контраст', '◐', 'Анық, қарама-қарсы түстер')}
      ${sw('calm', 'Тыныш режим', '🍃', 'Артық анимациясыз, қарапайым интерфейс')}
      <h3>Дыбыс және мәтін</h3>
      <div class="vrow"><span class="si">🔊</span><span class="st"><b>Дыбыс деңгейі</b></span><input type="range" min="0" max="1" step="0.1" value="${s.volume}" id="sVol" aria-label="Дыбыс деңгейі"></div>
      <div class="voice-pick" role="radiogroup" aria-label="Ертегі дауысы"><button role="radio" data-v="f" aria-checked="${s.voice !== 'm'}"><span>👩</span> Айгүл <small>қыз дауысы</small></button><button role="radio" data-v="m" aria-checked="${s.voice === 'm'}"><span>👨</span> Дәулет <small>ұл дауысы</small></button></div>
      ${sw('slow', 'Баяу дауыс', '🐢', 'Ертегілер баяуырақ оқылады')}
      ${sw('subs', 'Субтитр', '💬', 'Айтылған сөз экранның төменгі жағында жазылады')}
      ${sw('sign', 'Ым-ишара тілі терезесі', '🤟', 'Ертегі оқығанда ым-ишара бейнесі көрсетіледі')}
      ${sw('readAloud', 'Мәтінді дауыстап оқу', '🗨️', 'Мәтінді басқанда оқиды; батырманы бірінші басқанда оқып, екінші басқанда ашады')}
      <h3>Тапсырмалар</h3>
      ${sw('simple', 'Жеңілдетілген тапсырмалар', '🧠', 'Жауап нұсқасы аз, көмек көбірек, асықтырмайды')}
      <div class="voice-status"><b>Дауыс жүйесі:</b> ${c.f ? `✅ Айгүл — ${c.f} дыбыс, Дәулет — ${c.m} дыбыс (Microsoft нейрондық дауыстары)` : '⚠️ Дыбыс файлдары әлі жасалмаған (README.md нұсқаулығын қараңыз).'}${bv.length ? `<br>🌐 Браузердің қазақ дауысы: ${esc(bv.join(', '))}` : ''}</div>
    </div>`;
  }
  function bindSettings(root, rerender) {
    $$('input[data-k]', root).forEach(i => i.onchange = () => { const k = i.dataset.k; if (k === 'dark') EA.setSetting('theme', i.checked ? 'dark' : 'light'); else EA.setSetting(k, i.checked); EA.setSetting('preset', ''); rerender(); });
    $$('[data-k="dark"]', root).forEach(i => { i.checked = store.set().theme === 'dark'; });
    $$('.fonts button', root).forEach(b => b.onclick = () => { EA.setSetting('font', +b.dataset.f); rerender(); });
    $('#sVol', root).oninput = e => EA.setSetting('volume', +e.target.value);
    $$('.voice-pick button', root).forEach(b => b.onclick = () => { EA.setSetting('voice', b.dataset.v); Voice.play([{ text: D.say[b.dataset.v === 'm' ? 'voice_m' : 'voice_f'], v: b.dataset.v }]); rerender(); });
    $$('.preset', root).forEach(b => b.onclick = () => {
      const id = b.dataset.p, s = store.set();
      if (id === 'reset') { const keep = { theme: s.theme, voice: s.voice, volume: s.volume }; Object.assign(s, JSON.parse(JSON.stringify(EA.DEF_SET)), keep); }
      else { const pr = PRESETS.find(x => x.id === id); Object.assign(s, pr.s, { preset: id }); }
      store.save(); EA.applySettings(); rerender();
      EA.toast(id === 'reset' ? 'Қалыпты баптаулар қайтарылды' : 'Режим қосылды: ' + PRESETS.find(x => x.id === id).n, '♿');
      if (id === 'speak') setTimeout(() => EA.go('speech'), 600);
    });
  }
  EA.openSettings = function () {
    const m = EA.modal('<div id="setBox"></div>', { cls: 'wide', label: 'Баптаулар' });
    const draw = () => { $('#setBox', m.el).innerHTML = settingsHtml(); bindSettings(m.el, draw); };
    draw();
  };
  P.settings = { title: 'Баптаулар', html: () => '<div class="wrap narrow" id="setPage"></div>', after() { const draw = () => { $('#setPage').innerHTML = settingsHtml(); bindSettings($('#setPage'), draw); }; draw(); const h = $('#setPage h2'); if (h) h.outerHTML = '<h1>♿ Қолжетімділік және баптаулар</h1>'; } };

  /* ═════════════ КЕРІ БАЙЛАНЫС ═════════════ */
  EA.feedbackFields = function (pre) {
    return `<label class="sr-only" for="${pre}fName">Атыңыз</label><input id="${pre}fName" name="name" placeholder="Атыңыз" maxlength="40">
      <label class="sr-only" for="${pre}fRole">Кімсіз?</label><select id="${pre}fRole" name="role"><option>Ата-ана</option><option>Тәрбиеші</option><option>Бала</option><option>Мұғалім</option><option>Басқа</option></select>
      <div class="faces" role="radiogroup" aria-label="Баға">${['😍', '😊', '🙂', '😐', '☹️'].map((f, i) => `<label><input type="radio" name="rate" value="${5 - i}" ${i === 0 ? 'checked' : ''}><span>${f}</span></label>`).join('')}</div>
      <label class="sr-only" for="${pre}fMsg">Пікіріңіз</label><textarea id="${pre}fMsg" name="msg" rows="3" placeholder="Ұсыныс немесе пікіріңізді жазыңыз..." required maxlength="1000"></textarea>`;
  };
  EA.bindFeedback = function (form) {
    if (!form) return;
    form.onsubmit = e => {
      e.preventDefault();
      const f = new FormData(form);
      const item = { name: f.get('name') || '', role: f.get('role'), rate: +f.get('rate'), msg: f.get('msg'), t: Date.now(), who: store.p().name };
      if (!item.msg || !item.msg.trim()) { EA.toast('Пікіріңізді жазыңыз', '✏️'); return; }
      store.data.feedback.unshift(item); store.save();
      EA.say('feedback'); EA.toast('Рақмет! Пікіріңіз сақталды', '💌');
      if (CONFIG.feedbackEmail) window.location.href = 'mailto:' + CONFIG.feedbackEmail + '?subject=' + encodeURIComponent('Ертегілер әлемі: пікір') + '&body=' + encodeURIComponent(item.role + ' ' + item.name + ' (' + item.rate + '/5):\n\n' + item.msg);
      form.reset();
    };
  };
  P.feedback = {
    title: 'Кері байланыс',
    html: () => `<div class="wrap narrow fb-page"><h1>💌 Кері байланыс</h1><p>Сайттың жұмысы туралы ұсыныс, пікір немесе қате туралы хабарлаңыз. Пікірлер «Ата-анаға» бөлімінде сақталады.</p>
      <form class="form-card" id="fbForm">${EA.feedbackFields('p')}<button class="btn btn-blue btn-block" type="submit">Жіберу</button></form></div>`,
    after() { EA.bindFeedback($('#fbForm')); }
  };

  /* ═════════════ АТА-АНАҒА ═════════════ */
  P.parents = {
    title: 'Ата-анаға',
    html() {
      if (sessionStorage.getItem('ea-parent') !== '1') {
        const a = 3 + Math.floor(Math.random() * 6), b = 4 + Math.floor(Math.random() * 5);
        P.parents.ans = a + b;
        return `<div class="wrap narrow gate"><div class="gate-card"><span class="gate-ico">👨‍👩‍👧</span><h1>Ата-ана мен тәрбиешіге арналған бөлім</h1>
          <p>Кіру үшін есепті шығарыңыз:</p><form id="gateF"><label for="gateA" class="gate-q">${a} + ${b} = </label><input id="gateA" inputmode="numeric" maxlength="3" autocomplete="off"><button class="btn btn-blue" type="submit">Кіру</button></form>
          <p class="muted">Бұл тексеру кішкентай балалардың баптауларды кездейсоқ өзгертуінен қорғайды.</p></div></div>`;
      }
      const p = store.p(), all = store.data.profiles;
      const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(Date.now() - i * 864e5); days.push(d); }
      const key = d => d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      const mins = days.map(d => p.minutes[key(d)] || 0), maxM = Math.max(10, ...mins);
      const DN = ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'];
      const sk = EA.SKILLS.map(k => [k, p.skills[k] || 0]); const maxS = Math.max(20, ...sk.map(x => x[1]));
      const tasks = Object.values(p.tasks), avg = tasks.length ? (tasks.reduce((a, t) => a + (t.rating || 1), 0) / tasks.length).toFixed(1) : '—';
      const ages = [1, 2, 3].map(a => Object.keys(p.listened).filter(id => (EA.story(id) || {}).age === a).length);
      const ints = Object.entries(p.interests).filter(x => /^(theme|hero|place):/.test(x[0])).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => {
        const [t, id] = k.split(':'); const it = (t === 'theme' ? D.gen.themes : t === 'hero' ? D.gen.heroes : D.gen.places).find(x => x.id === id);
        return it ? `<span class="tag">${ico(it.e, 'tiny')} ${esc(it.n)} ×${v}</span>` : '';
      }).join('');
      const recs = [];
      if (Object.keys(p.listened).length < 3) recs.push('Күніне 1–2 ертегіні бірге тыңдап, кейіпкерлер туралы әңгімелесіңіз.');
      if ((p.skills['логика'] || 0) < (p.skills['тіл'] || 0) / 2) recs.push('«Ретімен қой» және «Дұрыс па, бұрыс па?» тапсырмалары логикалық ойлауды дамытады.');
      if (!p.created.length) recs.push('«Ертегі құрастыру» бөлімі баланың қиялы мен шығармашылығын дамытады.');
      if (p.speech < 10) recs.push('«Сөйлеу жаттығулары» бөлімінде қазақ тіліне тән дыбыстарды (Қ, Ғ, Ң, Ө, Ұ, Ү, І) жаттықтырыңыз.');
      if (!recs.length) recs.push('Тамаша нәтиже! Жаңа жас санатындағы ертегілерді байқап көріңіз.');
      const T = { lullaby: '🌙 Бесік жырын тыңдады', story: '🎧 Ертегі тыңдады', tasks: '🧩 Тапсырма орындады', create: '🪄 Ертегі құрастырды', draw: '🎨 Сурет салды', ask: '❓ Сұрақ қойды' };
      const parent = store.data.parent;
      return `
      <div class="wrap parents">
        <div class="par-head"><h1>👨‍👩‍👧 Ата-анаға және тәрбиешіге</h1><div class="kids">${all.map(x => `<button class="kid${x.id === p.id ? ' on' : ''}" data-id="${x.id}"><span>${x.avatar}</span>${esc(x.name)}</button>`).join('')}</div></div>
        <div class="stat-tiles">
          <div class="stile s1"><span>🎧</span><b>${Object.keys(p.listened).length}<small>/${D.stories.length}</small></b><p>ертегі тыңдады</p></div>
          <div class="stile s2"><span>🧩</span><b>${tasks.length}</b><p>тапсырма жинағы · орташа ${avg}★</p></div>
          <div class="stile s3"><span>⏱️</span><b>${mins.reduce((a, b) => a + b, 0)}</b><p>минут осы аптада</p></div>
          <div class="stile s4"><span>⭐</span><b>${p.stars}</b><p>жұлдызша</p></div>
        </div>
        <div class="par-grid">
          <section class="pbox"><h2>📈 Даму бағыттары</h2>
            ${sk.map(([k, v]) => `<div class="skill"><span>${esc(k)}</span><div class="sbar"><i style="width:${Math.round(v / maxS * 100)}%"></i></div><b>${v}</b></div>`).join('')}
            <p class="muted">Ұпай ертегі тыңдау, тапсырма, құрастыру, сурет және сөйлеу жаттығулары арқылы жиналады.</p></section>
          <section class="pbox"><h2>🗓️ Апталық белсенділік</h2>
            <div class="week">${mins.map((m, i) => `<div class="wd"><i style="height:${Math.round(m / maxM * 100)}%" title="${m} мин"></i><b>${m}</b><small>${DN[days[i].getDay()]}</small></div>`).join('')}</div></section>
          <section class="pbox"><h2>💡 Қызығушылықтары</h2>
            <p>Жас санаттары бойынша: 🐥 ${ages[0]} · 🐰 ${ages[1]} · 🦊 ${ages[2]}</p>
            <p>Қазақ ертегілері: <b>${p.interests.kz || 0}</b> · Әлем ертегілері: <b>${p.interests.world || 0}</b></p>
            <p>Құрастыруда жиі таңдайды:</p><div class="tags">${ints || '<span class="muted">әзірге дерек жоқ</span>'}</div></section>
          <section class="pbox"><h2>🧭 Ұсыныстар</h2><ul class="recs">${recs.map(r => `<li>${esc(r)}</li>`).join('')}</ul></section>
        </div>
        <section class="pbox"><h2>📋 Соңғы әрекеттер</h2>
          <table class="log"><thead><tr><th>Уақыты</th><th>Әрекет</th><th>Не</th></tr></thead><tbody>${p.log.slice(0, 20).map(l => `<tr><td>${EA.fmtDate(l.t)}</td><td>${T[l.type] || l.type}</td><td>${esc((EA.story(l.ref) || {}).t || l.ref)} ${esc(l.x || '')}</td></tr>`).join('') || '<tr><td colspan="3" class="muted">Әзірге әрекет жоқ</td></tr>'}</tbody></table></section>
        <div class="par-grid">
          <section class="pbox"><h2>🤟 Ым-ишара бейнелері</h2><p class="muted">Әр ертегіге қазақ ым-ишара тіліндегі бейненің сілтемесін (YouTube немесе .mp4) қосыңыз. Ертегі оқылғанда ол бөлек терезеде көрсетіледі.</p>
            <div class="sign-list">${D.stories.map(s => `<label><span>${esc(s.t)}</span><input data-sign="${s.id}" value="${esc(parent.sign[s.id] || '')}" placeholder="https://youtu.be/..."></label>`).join('')}</div></section>
          <section class="pbox"><h2>🌙 Бесік жыры (YouTube)</h2><p class="muted">Сайттың өз әуендері интернетсіз әрі жарнамасыз ойнайды. Қаласаңыз, өзіңіз таңдаған бесік жырының YouTube сілтемесін қосыңыз — ол «Бесік жыры» бетінде көрсетіледі.</p>
            <label class="fl">YouTube сілтемесі<input id="lullYt" value="${esc(parent.lullaby || '')}" placeholder="https://youtu.be/..."></label></section>
          <section class="pbox"><h2>🤖 Онлайн ЖИ (міндетті емес)</h2>
            <p class="muted">Сайт ЖИ-ді әдепкіде интернетсіз, қауіпсіз шаблондар арқылы қолданады. Қаласаңыз, нағыз тілдік модельді қосуға болады — кілт тек осы құрылғыда сақталады.</p>
            <label class="fl">Қызмет<select id="aiProv"><option value="gemini" ${parent.provider !== 'openai' ? 'selected' : ''}>Google Gemini (тегін кілт: aistudio.google.com)</option><option value="openai" ${parent.provider === 'openai' ? 'selected' : ''}>OpenAI-үйлесімді API</option></select></label>
            <label class="fl">API кілті<input id="aiKey" type="password" value="${esc(parent.key || '')}" autocomplete="off" placeholder="кілтті қойыңыз"></label>
            <label class="fl">Модель<input id="aiModel" value="${esc(parent.model || '')}" placeholder="gemini-flash-latest"></label>
            <label class="fl" id="aiUrlRow">API мекенжайы (OpenAI-үйлесімді)<input id="aiUrl" value="${esc(parent.url || '')}" placeholder="https://api.openai.com/v1/chat/completions"></label>
            <div class="end-btns"><button class="btn btn-blue btn-sm" id="aiSave">Сақтау</button><button class="btn btn-ghost btn-sm" id="aiTest">Тексеру</button></div></section>
        </div>
        <div class="par-grid">
          <section class="pbox"><h2>📥 Интернетсіз қолдану</h2><p>Барлық ертегілер мен жаттығулардың дыбыстарын осы құрылғыға жүктеп алыңыз (~${Math.max(1, Math.round(Voice.count().f * 0.045 + Voice.count().m * 0.06))} МБ).</p>
            <button class="btn btn-yellow" id="dlAll">📥 Барлығын жүктеп алу</button><div class="prog" id="dlProg" hidden><i></i></div></section>
          <section class="pbox"><h2>🗂️ Деректер</h2><p class="muted">Барлық дерек тек осы құрылғыда (браузерде) сақталады, ешқайда жіберілмейді.</p>
            <div class="end-btns"><button class="btn btn-ghost btn-sm" id="pPrint">🖨️ Есепті басып шығару</button><button class="btn btn-ghost btn-sm" id="pExport">💾 JSON экспорт</button><button class="btn btn-ghost btn-sm" id="pReset">↺ Нәтижелерді тазалау</button></div></section>
        </div>
        <section class="pbox"><h2>💌 Пікірлер (${store.data.feedback.length})</h2>${store.data.feedback.length ? `<ul class="fb-list">${store.data.feedback.map(f => `<li><b>${'⭐'.repeat(f.rate || 0)}</b> ${esc(f.role)} ${esc(f.name)} · <small>${EA.fmtDate(f.t)}</small><p>${esc(f.msg)}</p></li>`).join('')}</ul>` : '<p class="muted">Пікір әлі жоқ. <a href="#/feedback">Пікір қалдыру →</a></p>'}</section>
        <section class="pbox safety"><h2>🛡️ Қауіпсіздік және педагогика</h2>
          <ul><li>Сайтта жарнама, сыртқы сілтемелер мен тіркелу жоқ; дерек серверге жіберілмейді.</li>
          <li>Ертегі құрастыру мен көмекші әдепкіде алдын ала тексерілген мәтіндерді қолданады; онлайн ЖИ тек ата-ана кілт қосқанда іске қосылады, жауаптар сүзгіден өтеді.</li>
          <li>Онлайн сурет тек қауіпсіз сөздер тізімінен құралған сипаттама арқылы жасалады.</li>
          <li>Платформа баланың тілін, есте сақтауын, қиялын, логикалық ойлауын және шығармашылығын дамытуға бағытталған.</li></ul>
          <p><a href="#/about">Жоба туралы толығырақ →</a></p></section>
      </div>`;
    },
    after() {
      const g = $('#gateF');
      if (g) { $('#gateA').focus(); g.onsubmit = e => { e.preventDefault(); if (+$('#gateA').value === P.parents.ans) { sessionStorage.setItem('ea-parent', '1'); EA.render(); } else { EA.toast('Қате жауап', '🔒'); $('#gateA').value = ''; } }; return; }
      $$('.kid[data-id]').forEach(b => b.onclick = () => { store.use(b.dataset.id); EA.render(); });
      $('#lullYt').onchange = e => { store.data.parent.lullaby = e.target.value.trim(); store.save(); EA.toast('Сақталды', '🌙'); };
      $$('[data-sign]').forEach(i => i.onchange = () => { store.data.parent.sign[i.dataset.sign] = i.value.trim(); store.save(); EA.toast('Сақталды', '🤟'); });
      const prov = $('#aiProv'), urlRow = $('#aiUrlRow');
      const syncRow = () => { urlRow.hidden = prov.value !== 'openai'; }; syncRow(); prov.onchange = syncRow;
      $('#aiSave').onclick = () => { Object.assign(store.data.parent, { provider: prov.value, key: $('#aiKey').value.trim(), model: $('#aiModel').value.trim(), url: $('#aiUrl').value.trim() }); store.save(); EA.toast('ЖИ баптаулары сақталды', '🤖'); };
      $('#aiTest').onclick = async () => { $('#aiSave').click(); if (!AI.on()) { EA.toast('Алдымен кілтті енгізіңіз', '🔑'); return; } EA.toast('Тексерілуде...', '⏳'); try { const t = await AI.ask(AI.system, 'Балаларға бір сөйлеммен сәлем айт.'); EA.toast('Жұмыс істейді: ' + t.slice(0, 80), '✅', 5000); } catch (e) { EA.toast('Қате: ' + e.message, '⚠️', 5000); } };
      $('#dlAll').onclick = function () {
        const urls = Voice.allUrls(); if (!urls.length) { EA.toast('Дыбыс файлдары әлі жасалмаған', '🔇'); return; }
        if (!EA.offline.supported) { EA.toast('Сайт интернетте ашылғанда ғана жұмыс істейді', 'ℹ️'); return; }
        const bar = $('#dlProg'); bar.hidden = false; this.disabled = true;
        let done = 0; const step = 20, parts = [];
        for (let i = 0; i < urls.length; i += step) parts.push(urls.slice(i, i + step));
        const run = () => { const pt = parts.shift(); if (!pt) { EA.toast('Барлық дыбыс жүктелді!', '✅'); D.stories.forEach(s => { store.data.offline['story:' + s.id] = Date.now(); }); store.save(); this.disabled = false; return; }
          EA.offline.save(pt).then(() => { done += pt.length; bar.firstChild.style.width = Math.round(done / urls.length * 100) + '%'; run(); }).catch(() => { EA.toast('Жүктеу үзілді', '⚠️'); this.disabled = false; }); };
        run();
      };
      $('#pPrint').onclick = () => window.print();
      $('#pExport').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(store.p(), null, 2)], { type: 'application/json' })); a.download = 'ertegiler-' + store.p().name + '.json'; a.click(); };
      $('#pReset').onclick = () => { const p = store.p(); if (!confirm('«' + p.name + '» нәтижелерін тазалау керек пе?')) return; Object.assign(p, { stars: 0, listened: {}, tasks: {}, badges: {}, created: [], pictures: [], speech: 0, asked: 0, interests: {}, log: [], minutes: {} }); EA.SKILLS.forEach(k => { p.skills[k] = 0; }); store.save(); EA.render(); };
    }
  };

  /* ═════════════ ЖОБА ТУРАЛЫ ═════════════ */
  P.about = {
    title: 'Жоба туралы',
    html: () => `<div class="wrap narrow about">
      <h1>📖 «Ертегілер әлемі» туралы</h1>
      <p class="lead">1–6 жастағы балаларға арналған қазақ тіліндегі цифрлық ертегі алаңы. Мақсаты — баланың тілін, есте сақтауын, қиялын, логикалық ойлауын және шығармашылық қабілетін ертегі арқылы дамыту.</p>
      <div class="about-grid">
        <div class="ab"><span>🗣️</span><h3>Тіл</h3><p>Анық қазақ дауысы, жаңа сөздер, сөйлеу жаттығулары, ертегі айту.</p></div>
        <div class="ab"><span>🧠</span><h3>Есте сақтау</h3><p>Кейіпкерлерді табу, суреттерді сәйкестендіру.</p></div>
        <div class="ab"><span>🔢</span><h3>Логика</h3><p>Оқиғаны ретімен қою, сұраққа жауап, дұрыс-бұрысты ажырату.</p></div>
        <div class="ab"><span>🌈</span><h3>Қиял</h3><p>Өз ертегіңді құрастыру, ЖИ көмегімен сурет жасау.</p></div>
        <div class="ab"><span>🎨</span><h3>Шығармашылық</h3><p>Сурет салу, бояу, жапсырмамен безендіру.</p></div>
      </div>
      <h2>♿ Инклюзивті мүмкіндіктер</h2>
      <ul><li><b>Есту:</b> толық мәтін, субтитр, ым-ишара терезесі, дыбыстың визуалды белгілері.</li>
        <li><b>Көру:</b> аудионұсқа, мәтінді дауыстап оқу, үлкен қаріп, жоғары контраст, экран оқу бағдарламаларына бейімделген белгілеу.</li>
        <li><b>Сөйлеу:</b> дыбыстарды дұрыс айту, буын және сөз қайталау, суретті сөздік, сөздік ойындар, микрофонмен тексеру.</li>
        <li><b>Аутизм спектрі:</b> тыныш режим, анимациясыз, тұрақты интерфейс, көрнекі нұсқаулық, жеке қарқын.</li>
        <li><b>Танымдық ерекшеліктер:</b> жеңілдетілген тапсырмалар, көмек, қайталау, уақыт шектеуінің болмауы.</li></ul>
      <h2>🎧 Дауыстар туралы</h2>
      <p>Ертегілерді Microsoft компаниясының қазақ тіліндегі нейрондық дауыстары оқиды: <b>Айгүл</b> (қыз дауысы) және <b>Дәулет</b> (ұл дауысы). Дыбыс файлдары сайтпен бірге сақталады, сондықтан ертегілерді интернетсіз де тыңдауға болады.</p>
      <h2>🛡️ Қауіпсіздік</h2>
      <p>Жарнама, тіркелу, жеке деректерді жинау жоқ. Барлық нәтиже тек құрылғыда сақталады. Ата-ана бөлімі есеппен қорғалған.</p>
      <p><a class="btn btn-yellow" href="#/library">Ертегі тыңдау →</a></p>
    </div>`
  };

  P.notfound = { title: 'Бет табылмады', html: () => `<div class="wrap narrow nf"><div class="nf-masc">${A.mascot()}</div><h1>Бұл бет табылмады</h1><p>Сүйкімді Пингвин де бұл жолды білмейді екен.</p><a class="btn btn-yellow" href="#/">🏠 Басты бетке қайту</a></div>` };
})();
