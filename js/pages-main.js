/* «Ертегілер әлемі» — басты бет, кітапхана, ертегі оқу, тапсырмалар */
(function () {
  'use strict';
  const EA = window.EA, D = EA.D, A = EA.art, $ = EA.$, $$ = EA.$$, esc = EA.esc, store = EA.store, Voice = EA.Voice;
  const P = EA.pages;
  const ico = (t, c) => A.ico(t, c);
  const L = k => (D.labels && D.labels[k]) || k;

  const AGE_TITLES = { 1: 'Бөбектер', 2: 'Балдырғандар', 3: 'Мектепалды' };
  const AGE_COLORS = { 1: 'peach', 2: 'blue', 3: 'pink' };
  const AGE_PROPS = { 1: '🧸', 2: '🌈', 3: '📚' };
  EA.AGE_TITLES = AGE_TITLES;

  function minutes(s) { const c = s.pages.reduce((a, p) => a + p.t.length, 0); return Math.max(1, Math.round(c / 11 / 60 + 0.3)); }
  EA.storyMinutes = minutes;

  /* ═════════════ БАСТЫ БЕТ ═════════════ */
  P.home = {
    title: '',
    html() {
      const night = store.set().theme === 'dark';
      const p = store.p();
      const ages = D.ages.map(a => `
        <a class="age-card c-${AGE_COLORS[a.id]}" href="#/library?age=${a.id}">
          <div class="ac-art"><span class="ac-big">${a.e}</span><span class="ac-prop">${AGE_PROPS[a.id]}</span></div>
          <h3 class="card-title">${AGE_TITLES[a.id]}</h3>
          <div class="ac-age">(${a.n})</div>
          <p>${esc(a.d)}</p>
          <span class="more">Ашу <b>→</b></span>
        </a>`).join('');
      return `
      <section class="hero">
        <div class="hero-decor decor" aria-hidden="true"><i class="tw d1">✦</i><i class="tw d2">✦</i><i class="tw d3">✧</i><i class="tw d4">✦</i></div>
        <div class="wrap hero-grid">
          <div class="hero-text">
            <span class="pill">✨ 1–6 жастағы балаларға арналған</span>
            <h1 class="hero-title"><span class="t-navy">Сиқырлы</span> <span class="t-yellow">ертегілер</span> <span class="t-blue">әлеміне</span> <span class="t-pink">қош келдің!</span></h1>
            <p class="lead">Қазақ халық ертегілері мен әлем ертегілерін тыңда, өз ертегіңді құрастыр, сурет сал және Сүйкімді Пингвинмен бірге ойна!</p>
            <div class="hero-btns">
              <a class="btn btn-yellow btn-lg" href="#/library">Ертегі тыңдау <span class="arr">→</span></a>
              <a class="btn btn-outline btn-lg" href="#/create"><span class="play-dot">✨</span> Ертегі құрастыру</a>
            </div>
            <button class="masc-say" data-say="welcome"><span class="os-ico">🔊</span> Сүйкімді Пингвиннің сәлемін тыңда</button>
          </div>
          <div class="hero-art">
            ${A.heroArt(night)}
            <span class="float-bfly decor" aria-hidden="true">🦋</span>
            <span class="float-star decor" aria-hidden="true">⭐</span>
          </div>
        </div>
        <svg class="wave-b" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50c180 45 420 60 720 20s540-40 720 0v40H0z" fill="var(--bg)"/></svg>
      </section>

      <section class="wrap feat-wrap">
        <div class="peek-masc decor" aria-hidden="true">${A.mascot({ wave: true })}</div>
        <div class="feat-strip">
          <div class="feat"><span class="fi fi-y">🎧</span><div><b>Тыңда және оқы</b><small>Қазақ тілінде анық, әдемі дауыс</small></div></div>
          <div class="feat"><span class="fi fi-g">🛡️</span><div><b>Қауіпсіз орта</b><small>Жарнамасыз, артық ақпаратсыз</small></div></div>
          <div class="feat"><span class="fi fi-b">♿</span><div><b>Барлығына қолжетімді</b><small>Ерекше қажеттіліктерге бейім</small></div></div>
          <div class="feat"><span class="fi fi-p">💗</span><div><b>Өз қарқыныңмен</b><small>Асықпай, ойнап үйрен</small></div></div>
        </div>
      </section>

      <section class="section">
        <h2 class="sec-title"><span class="st decor">★</span> Жас ерекшелігіне қарай <span class="st decor">★</span></h2>
        <p class="sec-sub">Ертегілердің көлемі, сөздері мен тапсырмалары баланың жасына сай таңдалған</p>
        <div class="wrap age-grid">
          ${ages}
          <a class="age-card c-green" href="#/create">
            <div class="ac-art"><span class="ac-big">🪄</span><span class="ac-prop">✨</span></div>
            <h3 class="card-title">Ертегі құрастыру</h3>
            <div class="ac-age">(барлық жасқа)</div>
            <p>Кейіпкерді, орынды және тақырыпты таңда — ЖИ саған жаңа ертегі құрастырып береді.</p>
            <span class="more">Бастау <b>→</b></span>
          </a>
        </div>
      </section>

      <section class="activities">
        <svg class="wave-t" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90V40c240-50 480-50 720-10s480 40 720 0v60z" fill="var(--blue)"/></svg>
        <div class="act-inner">
          <div class="wrap act-grid">
            <div class="act-text">
              <h2>Қызықты ойындар,<br><span>Пайдалы білім</span></h2>
              <p>Тапсырмалар тілді, есте сақтауды, қиялды және логикалық ойлауды дамытады.</p>
              <a class="btn btn-yellow" href="#/tasks">Барлық ойындар <span class="arr">→</span></a>
            </div>
            <div class="act-circles">
              <a class="act" href="#/tasks"><span class="circ cc1"><span>🧩</span></span><b>Тапсырмалар</b></a>
              <a class="act" href="#/draw"><span class="circ cc2"><span>🎨</span></span><b>Сурет салу</b></a>
              <a class="act" href="#/speech"><span class="circ cc3"><span>🗣️</span></span><b>Сөйлеу жаттығулары</b></a>
              <a class="act" href="#/assistant"><span class="circ cc4"><span>🐧</span></span><b>Сүйкімді Пингвин</b></a>
              <a class="act" href="#/besik"><span class="circ cc5"><span>🌙</span></span><b>Бесік жыры</b></a>
            </div>
          </div>
        </div>
        <svg class="wave-b2" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0v50c240 50 480 50 720 10s480-40 720 0V0z" fill="var(--blue)"/></svg>
      </section>

      <section class="cabinet-sec">
        <div class="wrap cab-grid">
          <div class="phone-wrap">
            <div class="phone" aria-hidden="true">
              <div class="ph-notch"></div>
              <div class="ph-screen">
                <div class="ph-top">${A.logo()}<span>Ертегілер әлемі</span></div>
                <div class="ph-hello"><span class="ph-av">${p.avatar}</span><b>Сәлем, ${esc(p.name)}!</b></div>
                <div class="ph-stars">⭐ <b>${p.stars}</b> жұлдызша</div>
                <div class="ph-badges">${D.badges.slice(0, 6).map(b => `<span class="${p.badges[b.id] ? 'on' : ''}">${b.e}</span>`).join('')}</div>
                <div class="phn-masc">${A.mascot()}</div>
              </div>
            </div>
          </div>
          <div class="cab-text">
            <h2>Жеке кабинет <span>және жетістіктер</span></h2>
            <p>Тыңдаған ертегілер, орындалған тапсырмалар, жұлдызшалар мен марапаттар — бәрі бір жерде сақталады. Ата-ана баланың даму барысын бақылай алады.</p>
            <div class="store-btns">
              <a class="sbtn" href="#/profile"><span>⭐</span><span><small>Менің</small>Кабинетім</span></a>
              <a class="sbtn" href="#/parents"><span>👨‍👩‍👧</span><span><small>Бақылау</small>Ата-анаға</span></a>
            </div>
          </div>
          <form class="form-card" id="homeFeedback" aria-label="Пікір қалдыру">
            <h3>Пікір қалдыр <span class="decor">⭐</span></h3>
            ${EA.feedbackFields('h')}
            <button class="btn btn-blue btn-block" type="submit">Жіберу</button>
          </form>
        </div>
        <div class="grass decor" aria-hidden="true"></div>
      </section>

      <section class="wrap perks">
        <div class="perk"><span>🚫</span>Жарнамасыз</div>
        <div class="perk"><span>🛡️</span>Қауіпсіз ЖИ</div>
        <div class="perk"><span>📥</span>Интернетсіз тыңдау</div>
        <div class="perk"><span>👨‍👩‍👧</span>Ата-ана бақылауы</div>
      </section>`;
    },
    after(r, app) {
      EA.bindFeedback($('#homeFeedback'));
    }
  };

  /* ═════════════ КІТАПХАНА ═════════════ */
  function storyCard(s, i) {
    const p = store.p();
    const done = p.listened[s.id];
    const off = EA.offline.has('story:' + s.id);
    return `<a class="story-card" href="#/story/${s.id}">
      <div class="sc-cover">${A.scene(s.bg, { items: s.cover.split(' '), seed: i + 2, label: s.t })}
        <span class="sc-age a${s.age}">${EA.ageName(s.age)}</span>
        ${done ? '<span class="sc-done" title="Тыңдалды">⭐</span>' : ''}
        ${off ? '<span class="sc-off" title="Интернетсіз қолжетімді">📥</span>' : ''}
      </div>
      <div class="sc-body">
        <h3 class="card-title">${esc(s.t)}</h3>
        <p class="sc-src">${s.o === 'kz' ? ico('#yurt', 'tiny') : '🌍'} ${esc(s.src)}</p>
        <div class="sc-meta"><span>📄 ${s.pages.length} бет</span><span>⏱ ~${minutes(s)} мин</span></div>
      </div>
    </a>`;
  }
  EA.storyCard = storyCard;

  P.library = {
    title: 'Ертегілер',
    html(r) {
      const age = r.q.age === undefined ? 0 : +r.q.age;
      const o = r.q.o || 'all';
      const list = D.stories.filter(s => (!age || s.age === age) && (o === 'all' || s.o === o));
      const tab = (a, label, e) => `<a class="tab${age === a ? ' on' : ''}" href="#/library?age=${a}&o=${o}" ${age === a ? 'aria-current="true"' : ''}>${e ? `<span>${e}</span>` : ''}${label}</a>`;
      const chip = (v, label) => `<a class="chip${o === v ? ' on' : ''}" href="#/library?age=${age}&o=${v}">${label}</a>`;
      return `
      <section class="page-hero ph-sky">
        <div class="wrap ph-grid">
          <div><h1>Ертегілер кітапханасы</h1><p>${D.stories.length} ертегі: қазақ халық ертегілері мен әлем халықтарының ертегілері. Әр ертегіні қыз немесе ұл дауысымен тыңдауға болады.</p></div>
          <button class="ph-masc" data-say="library" aria-label="Пингвиннің кеңесін тыңдау">${A.mascot()}<span class="bubble">Қай ертегіні тыңдағың келеді? 🔊</span></button>
        </div>
      </section>
      <div class="wrap">
        <div class="filters">
          <div class="tabs" role="tablist" aria-label="Жас санаты">
            ${tab(0, 'Барлығы', '📚')}${tab(1, '1–2 жас', '🐥')}${tab(2, '3–4 жас', '🐰')}${tab(3, '5–6 жас', '🦊')}
          </div>
          <div class="chips">${chip('all', 'Барлығы')}${chip('kz', ico('#yurt', 'tiny') + ' Қазақ ертегілері')}${chip('world', '🌍 Әлем ертегілері')}</div>
        </div>
        <div class="story-grid">${list.map((s) => storyCard(s, D.stories.indexOf(s))).join('') || '<p class="empty">Бұл санатта ертегі жоқ.</p>'}</div>
      </div>`;
    }
  };

  /* ═════════════ ЕРТЕГІ ОҚУ ═════════════ */
  P.story = {
    title: r => (EA.story(r.parts[0]) || {}).t || 'Ертегі',
    html(r) {
      const s = EA.story(r.parts[0]);
      if (!s) return P.notfound.html();
      const set = store.set();
      return `
      <div class="wrap reader">
        <nav class="crumbs" aria-label="Жол"><a href="#/">🏠 Басты бет</a><span>›</span><a href="#/library?age=${s.age}">Ертегілер</a><span>›</span><b>${esc(s.t)}</b></nav>
        <div class="reader-grid">
          <div class="stage-col">
            <div class="stage" id="stage"></div>
            <div class="stage-bar">
              <button class="round-btn" id="bPrev" aria-label="Алдыңғы бет">◀</button>
              <div class="dots" id="dots" aria-hidden="true"></div>
              <button class="round-btn" id="bNext" aria-label="Келесі бет">▶</button>
            </div>
          </div>
          <div class="text-col">
            <h1 class="story-title">${esc(s.t)}</h1>
            <p class="story-src">${s.o === 'kz' ? ico('#yurt', 'tiny') : '🌍'} ${esc(s.src)} · ${EA.ageName(s.age)}</p>
            <div class="page-text read" id="pageText" aria-live="polite"></div>
            <div class="sound-viz" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><span id="vizWho"></span></div>
            <div class="controls">
              <button class="ctl ctl-play" id="bPlay"><span class="ci">▶</span><span>Тыңдау</span></button>
              <button class="ctl ctl-pause" id="bPause"><span class="ci">⏸</span><span>Тоқтату</span></button>
              <button class="ctl ctl-replay" id="bReplay"><span class="ci">↺</span><span>Қайта тыңдау</span></button>
            </div>
            <div class="voice-pick" role="radiogroup" aria-label="Дауысты таңдау">
              <button role="radio" data-v="f" aria-checked="${set.voice !== 'm'}"><span>👩</span> Айгүл <small>қыз дауысы</small></button>
              <button role="radio" data-v="m" aria-checked="${set.voice === 'm'}"><span>👨</span> Дәулет <small>ұл дауысы</small></button>
            </div>
            <div class="tools">
              <button class="tool" id="tFull" aria-pressed="false">📜 Толық мәтін</button>
              <button class="tool" id="tSign" aria-pressed="${set.sign}">🤟 Ым-ишара</button>
              <button class="tool" id="tSubs" aria-pressed="${set.subs}">💬 Субтитр</button>
              <button class="tool" id="tSlow" aria-pressed="${set.slow}">🐢 Баяу</button>
              <button class="tool" id="tSave">${EA.offline.has('story:' + s.id) ? '✅ Сақталған' : '📥 Интернетсіз сақтау'}</button>
            </div>
            <div class="full-text" id="fullText" hidden>
              <h2>Ертегінің толық мәтіні</h2>
              ${s.pages.map((p, i) => `<p><span class="fnum">${i + 1}</span>${ico(p.i[0], 'tiny')} ${esc(p.t)}</p>`).join('')}
              <p class="moral">💡 ${esc(s.moral)}</p>
            </div>
          </div>
        </div>
      </div>`;
    },
    after(r) {
      const s = EA.story(r.parts[0]); if (!s) return;
      const n = s.pages.length;
      let cur = -1, marked = false;
      const set = () => store.set();
      const stage = $('#stage'), text = $('#pageText'), dots = $('#dots');
      EA.Sign.set(s.id);
      dots.innerHTML = '<i></i>' + s.pages.map(() => '<i></i>').join('') + '<i></i>';
      const titleUnit = s.t + '. ' + s.src + '.';

      function show(i) {
        cur = Math.max(-1, Math.min(n, i));
        const night = set().theme === 'dark';
        if (cur === -1) {
          stage.innerHTML = A.scene(s.bg, { items: s.cover.split(' '), anim: true, seed: 5, night, label: s.t });
          text.innerHTML = `<div class="cover-txt"><span class="ct-ico">${ico(s.cover.split(' ')[0])}</span><h2>${esc(s.t)}</h2><p>${esc(s.src)}</p><p class="hint">▶ «Тыңдау» батырмасын бас немесе бетті парақта</p></div>`;
        } else if (cur === n) {
          stage.innerHTML = A.scene(s.bg, { items: s.cover.split(' ').concat(['⭐']), anim: true, seed: 9, night, label: s.t });
          text.innerHTML = `<div class="end-card"><div class="ec-stars">⭐⭐⭐</div><h2>Ертегі бітті!</h2><p class="moral">💡 ${esc(s.moral)}</p>
            <div class="end-btns"><a class="btn btn-yellow" href="#/tasks/${s.id}">🧩 Тапсырмаларды орындау</a><a class="btn btn-outline" href="#/draw?story=${s.id}">🎨 Сурет салу</a><a class="btn btn-ghost" href="#/library?age=${s.age}">📚 Басқа ертегі</a></div></div>`;
          markListened();
        } else {
          const pg = s.pages[cur];
          stage.innerHTML = A.scene(pg.bg || s.bg, { items: pg.i, anim: true, seed: cur + 11, night, label: pg.t });
          text.innerHTML = `<p class="pt"><span class="pnum">${cur + 1}/${n}</span>${esc(pg.t)}</p>`;
        }
        $$('i', dots).forEach((d, k) => d.classList.toggle('on', k === cur + 1));
        $('#bPrev').disabled = cur <= -1; $('#bNext').disabled = cur >= n;
      }
      function markListened() {
        if (marked) return; marked = true;
        const p = store.p();
        p.listened[s.id] = (p.listened[s.id] || 0) + 1;
        EA.reward.skill({ 'тіл': 2, 'есте сақтау': 1 });
        EA.reward.interest('age' + s.age); EA.reward.interest(s.o === 'kz' ? 'kz' : 'world');
        EA.reward.log('story', s.id);
        EA.reward.stars(2, 'ертегі тыңдадың');
      }
      function units(from, onlyOne) {
        const v = set().voice === 'm' ? 'm' : 'f', u = [];
        if (from === -1) { u.push({ text: titleUnit, v, page: -1 }); if (onlyOne) return u; from = 0; }
        for (let i = from; i < n; i++) { u.push({ text: s.pages[i].t, v, page: i }); if (onlyOne) return u; }
        u.push({ text: s.moral, v, page: n });
        u.push({ text: D.say.story_end, v: 'f', page: n });
        return u;
      }
      function autoNext() { return !(set().calm || set().simple); }
      function play(from) {
        if (from == null) from = cur === n ? -1 : cur;
        const one = !autoNext();
        Voice.play(units(from, one), {
          onUnit: (i, u) => { if (u.page !== cur) show(u.page); text.classList.add('speaking'); $('#vizWho').textContent = u.v === 'm' ? '👨 Дәулет оқып жатыр' : '👩 Айгүл оқып жатыр'; },
          onEnd: () => { text.classList.remove('speaking'); if (one && cur < n) $('#bNext').classList.add('pulse'); },
          onState: st => { document.body.classList.toggle('reading', st === 'playing'); $('#bPlay').classList.toggle('on', st === 'playing'); $('#bPause').classList.toggle('on', st === 'paused'); if (st !== 'playing') text.classList.remove('speaking'); }
        });
      }
      $('#bPlay').onclick = () => { $('#bNext').classList.remove('pulse'); if (Voice.state() === 'paused') Voice.resume(); else if (Voice.state() !== 'playing') play(); };
      $('#bPause').onclick = () => { if (Voice.state() === 'playing') Voice.pause(); };
      $('#bReplay').onclick = () => { Voice.stop(); show(-1); play(-1); };
      const go = d => {
        const wasPlaying = Voice.state() === 'playing';
        Voice.stop(); $('#bNext').classList.remove('pulse');
        show(cur + d);
        if (cur < n && (wasPlaying || (!autoNext() && d > 0))) play(cur);
      };
      $('#bPrev').onclick = () => go(-1);
      $('#bNext').onclick = () => go(1);
      $$('.voice-pick button').forEach(b => b.onclick = () => {
        EA.setSetting('voice', b.dataset.v);
        $$('.voice-pick button').forEach(x => x.setAttribute('aria-checked', String(x === b)));
        const playing = Voice.state() === 'playing';
        if (playing) { Voice.stop(); play(cur === n ? -1 : cur); }
        else Voice.play([{ text: D.say[b.dataset.v === 'm' ? 'voice_m' : 'voice_f'], v: b.dataset.v }]);
      });
      const tog = (id, fn) => { const b = $(id); b.onclick = () => { const v = fn(); b.setAttribute('aria-pressed', String(v)); }; };
      tog('#tFull', () => { const f = $('#fullText'); f.hidden = !f.hidden; return !f.hidden; });
      tog('#tSign', () => { EA.setSetting('sign', !set().sign); return set().sign; });
      tog('#tSubs', () => { EA.setSetting('subs', !set().subs); return set().subs; });
      tog('#tSlow', () => { EA.setSetting('slow', !set().slow); return set().slow; });
      $('#tSave').onclick = function () {
        const b = this, urls = Voice.unitsFor(s);
        if (!EA.offline.supported) { EA.toast('Интернетсіз сақтау сайт интернетте ашылғанда жұмыс істейді', 'ℹ️', 4000); return; }
        if (!urls.length) { EA.toast('Дыбыс файлдары әлі жасалмаған', '🔇'); return; }
        b.disabled = true; b.textContent = '⏳ Жүктелуде...';
        EA.offline.save(urls, 'story:' + s.id).then(() => { b.textContent = '✅ Сақталған'; b.disabled = false; EA.say('offline_ok'); }).catch(() => { b.textContent = '📥 Қайталау'; b.disabled = false; EA.toast('Жүктеу сәтсіз аяқталды', '⚠️'); });
      };
      // пернетақта және сипау
      const key = e => {
        if (e.target.closest('input,textarea,select')) return;
        if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
        else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); Voice.state() === 'playing' ? Voice.pause() : $('#bPlay').click(); }
      };
      document.addEventListener('keydown', key);
      let tx = null;
      stage.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
      stage.addEventListener('touchend', e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); tx = null; });
      EA.cleanup = () => { document.removeEventListener('keydown', key); document.body.classList.remove('reading'); };
      show(-1);
    }
  };

  /* ═════════════ ТАПСЫРМАЛАР ═════════════ */
  const STEPS = [
    { id: 'chars', n: 'Кейіпкерлерді тап', e: '🔍', say: 't_chars', sk: { 'есте сақтау': 2 } },
    { id: 'order', n: 'Ретімен қой', e: '🔢', say: 't_order', sk: { 'логика': 2 } },
    { id: 'qs', n: 'Сұраққа жауап бер', e: '❓', say: 't_qs', sk: { 'тіл': 1, 'логика': 1 } },
    { id: 'match', n: 'Сәйкестендір', e: '🧩', say: 't_match_sh', sk: { 'есте сақтау': 1, 'логика': 1 } },
    { id: 'tf', n: 'Дұрыс жауапты таңда', e: '✅', say: 't_tf', sk: { 'логика': 1, 'тіл': 1 } }
  ];
  function cfgFor(age) {
    const c = { 1: { ok: 2, no: 2, order: 3, opts: 2, qs: 2, match: 3, tf: 2, shadow: true }, 2: { ok: 3, no: 3, order: 4, opts: 3, qs: 3, match: 4, tf: 3, shadow: true }, 3: { ok: 4, no: 3, order: 5, opts: 4, qs: 4, match: 5, tf: 3, shadow: false } }[age];
    if (store.set().simple) Object.assign(c, { ok: 2, no: 2, order: 3, opts: 2, qs: 2, match: 3, tf: 2 });
    return c;
  }
  function subsetOrder(arr, k) {
    if (arr.length <= k) return arr.slice();
    const idx = [0]; for (let i = 1; i < k - 1; i++) idx.push(Math.round(i * (arr.length - 1) / (k - 1))); idx.push(arr.length - 1);
    return idx.map(i => arr[i]);
  }

  P.tasks = {
    title: r => r.parts[0] ? 'Тапсырмалар: ' + ((EA.story(r.parts[0]) || {}).t || '') : 'Тапсырмалар',
    html(r) {
      if (!r.parts[0]) return chooserHtml(r);
      const s = EA.story(r.parts[0]); if (!s) return P.notfound.html();
      return `
      <div class="wrap tasks-page">
        <nav class="crumbs" aria-label="Жол"><a href="#/">🏠 Басты бет</a><span>›</span><a href="#/tasks">Тапсырмалар</a><span>›</span><b>${esc(s.t)}</b></nav>
        <div class="task-head">
          <div class="th-left"><span class="th-ico">${ico(s.cover.split(' ')[0])}</span><div><h1>${esc(s.t)}</h1><p>${EA.ageName(s.age)} · 5 тапсырма</p></div></div>
          <div class="th-stars" aria-live="polite">⭐ <b id="runStars">0</b></div>
        </div>
        <ol class="steps" id="stepDots">${STEPS.map((st, i) => `<li data-i="${i}"><span>${st.e}</span><small>${st.n}</small></li>`).join('')}</ol>
        <div class="visual-steps" aria-label="Нұсқаулық"><span>👂 Тыңда</span><b>→</b><span>👆 Таңда</span><b>→</b><span>⭐ Жұлдызша ал</span><button class="mini-say" data-say="steps" aria-label="Нұсқаулықты тыңдау">🔊</button></div>
        <div class="task-card" id="taskArea"></div>
      </div>`;
    },
    after(r) { if (r.parts[0]) runTasks(EA.story(r.parts[0])); else { const b = $('#chooseSay'); if (b) setTimeout(() => EA.say('t_choose'), 300); } }
  };

  function chooserHtml(r) {
    const p = store.p();
    const age = r.q.age === undefined ? 0 : +r.q.age;
    const tab = (a, label, e) => `<a class="tab${age === a ? ' on' : ''}" href="#/tasks?age=${a}">${e ? `<span>${e}</span>` : ''}${label}</a>`;
    const list = D.stories.filter(s => !age || s.age === age);
    return `
    <section class="page-hero ph-green">
      <div class="wrap ph-grid">
        <div><h1>Ойындар мен тапсырмалар</h1><p>Ертегі тыңдадың ба? Енді кейіпкерлерді тап, оқиғаларды ретімен қой, сұрақтарға жауап бер!</p></div>
        <button class="ph-masc" id="chooseSay" data-say="t_choose" aria-label="Пингвиннің кеңесін тыңдау">${A.mascot()}<span class="bubble">Қай ертегінің тапсырмаларын орындаймыз? 🔊</span></button>
      </div>
    </section>
    <div class="wrap">
      <div class="game-links">
        <a href="#/speech?tab=games" class="gl gl1"><span>👂</span>Тыңда да тап</a>
        <a href="#/speech?tab=games&g=odd" class="gl gl2"><span>🔎</span>Артық затты тап</a>
        <a href="#/speech?tab=games&g=opp" class="gl gl3"><span>↔️</span>Қарама-қарсы сөздер</a>
        <a href="#/create" class="gl gl4"><span>🪄</span>Ертегі құрастыр</a>
      </div>
      <div class="filters"><div class="tabs">${tab(0, 'Барлығы', '📚')}${tab(1, '1–2 жас', '🐥')}${tab(2, '3–4 жас', '🐰')}${tab(3, '5–6 жас', '🦊')}</div></div>
      <div class="task-list">${list.map(s => {
        const t = p.tasks[s.id];
        return `<a class="task-item" href="#/tasks/${s.id}"><span class="ti-ico">${ico(s.cover.split(' ')[0])}</span><span class="ti-body"><b class="card-title">${esc(s.t)}</b><small>${EA.ageName(s.age)}${p.listened[s.id] ? ' · 🎧 тыңдалды' : ''}</small></span>${t ? `<span class="ti-res">${'⭐'.repeat(t.rating || 1)}</span>` : '<span class="ti-go">Бастау →</span>'}</a>`;
      }).join('')}</div>
    </div>`;
  }

  function runTasks(s) {
    const area = $('#taskArea');
    const c = cfgFor(s.age);
    const simple = store.set().simple, calm = store.set().calm;
    let step = 0, stars = 0, mistakes = 0, stepMistakes = 0;
    const praise = () => { const t = EA.pick(D.praise); Voice.say(t); return t; };
    const oops = () => { mistakes++; stepMistakes++; EA.flash(false); Voice.say(EA.pick(D.tryagain)); };
    const good = () => { EA.flash(true); };
    const setStars = () => { $('#runStars').textContent = stars; };
    const head = (st, extra) => `<div class="tc-head"><span class="tc-ico">${st.e}</span><h2>${st.n}</h2><button class="say-btn" id="sayInstr" aria-label="Тапсырманы тыңдау">🔊</button></div>${extra || ''}`;
    function instr(texts) {
      const units = texts.map(t => ({ text: t, v: 'f' }));
      Voice.play(units);
      const b = $('#sayInstr'); if (b) b.onclick = () => Voice.play(units);
    }
    function done() {
      const st = STEPS[step];
      stars += 1 + (stepMistakes === 0 ? 1 : 0); setStars();
      EA.reward.skill(st.sk);
      $$('#stepDots li')[step].classList.add('done');
      const msg = praise();
      const nextBtn = document.createElement('div'); nextBtn.className = 'step-done';
      nextBtn.innerHTML = `<div class="sd-msg">🎉 ${esc(msg)} ${stepMistakes === 0 ? '<span>+2 ⭐</span>' : '<span>+1 ⭐</span>'}</div><button class="btn btn-yellow btn-lg" id="nextStep">${step < STEPS.length - 1 ? 'Келесі тапсырма →' : 'Нәтижені көру 🏆'}</button>`;
      area.appendChild(nextBtn);
      $('#nextStep').onclick = () => { step++; render(); };
      $('#nextStep').focus({ preventScroll: true });
      nextBtn.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' });
      if (!calm && !simple) { const t = setTimeout(() => { if ($('#nextStep')) $('#nextStep').click(); }, 2600); EA.cleanup = () => clearTimeout(t); }
    }
    function render() {
      stepMistakes = 0;
      $$('#stepDots li').forEach((li, i) => li.classList.toggle('cur', i === step));
      if (step >= STEPS.length) return finish();
      const st = STEPS[step];
      ({ chars, order, qs, match, tf })[st.id](st);
      area.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    }

    function chars(st) {
      const ok = EA.shuffle(s.chars.ok).slice(0, c.ok), no = EA.shuffle(s.chars.no).slice(0, c.no);
      const all = EA.shuffle(ok.concat(no));
      area.innerHTML = head(st, `<p class="tc-q">Ертегіде болған <b>${ok.length}</b> кейіпкерді тап</p>`) +
        `<div class="pick-grid">${all.map(t => `<button class="pick" data-t="${esc(t)}" aria-label="${esc(D.names[t] || '')}">${ico(t)}<small>${esc(D.names[t] || '')}</small></button>`).join('')}</div>`;
      instr([D.say.t_chars]);
      let found = 0;
      $$('.pick', area).forEach(b => b.onclick = () => {
        if (b.disabled) return;
        const t = b.dataset.t, name = D.names[t];
        if (ok.indexOf(t) >= 0) { b.classList.add('ok'); b.disabled = true; good(); found++; if (name) Voice.say(name); if (found === ok.length) setTimeout(done, 700); }
        else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 700); oops(); if (stepMistakes >= (simple ? 1 : 2)) $$('.pick', area).forEach(x => { if (ok.indexOf(x.dataset.t) >= 0 && !x.disabled) x.classList.add('hinted'); }); }
      });
    }

    function order(st) {
      const ev = subsetOrder(s.order, c.order);
      const sh = EA.shuffle(ev.map((e, i) => ({ e, i })));
      area.innerHTML = head(st, '<p class="tc-q">Суреттерді ертегідегі ретімен бас: алдымен не болды?</p>') +
        `<div class="slots">${ev.map((e, i) => `<div class="slot" data-i="${i}"><span class="sn">${i + 1}</span></div>`).join('')}</div>
         <div class="order-cards">${sh.map(x => `<button class="ocard" data-i="${x.i}">${ico(x.e[0])}<span>${esc(x.e[1])}</span></button>`).join('')}</div>`;
      instr([D.say.t_order]);
      let next = 0;
      $$('.ocard', area).forEach(b => b.onclick = () => {
        if (b.disabled) return;
        const i = +b.dataset.i;
        Voice.say(ev[i][1]);
        if (i === next) {
          const slot = $$('.slot', area)[next];
          slot.innerHTML = `<span class="sn">${next + 1}</span>${ico(ev[i][0])}<small>${esc(ev[i][1])}</small>`; slot.classList.add('filled');
          b.disabled = true; b.classList.add('used'); good(); next++;
          if (next === ev.length) setTimeout(done, 900);
        } else {
          b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 700); oops();
          if (stepMistakes >= (simple ? 1 : 2)) $$('.ocard', area).forEach(x => x.classList.toggle('hinted', +x.dataset.i === next));
        }
      });
    }

    function qs(st) {
      const list = s.qs.slice(0, c.qs);
      let qi = 0;
      function one() {
        const q = list[qi];
        const correct = q.o[q.a || 0];
        const opts = EA.shuffle([correct].concat(EA.shuffle(q.o.filter(o => o !== correct)).slice(0, c.opts - 1)));
        area.innerHTML = head(st, `<p class="tc-count">${qi + 1} / ${list.length}</p><p class="tc-q big">${esc(q.q)}</p>`) +
          `<div class="opt-grid n${opts.length}">${opts.map(o => `<button class="opt" data-ok="${o === correct ? 1 : 0}">${ico(o[0])}<span>${esc(o[1])}</span></button>`).join('')}</div>`;
        instr(qi === 0 ? [D.say.t_qs, q.q] : [q.q]);
        let wrong = 0;
        $$('.opt', area).forEach(b => b.onclick = () => {
          if (b.disabled) return;
          if (b.dataset.ok === '1') {
            b.classList.add('ok'); good(); $$('.opt', area).forEach(x => x.disabled = true);
            qi++;
            if (qi < list.length) { Voice.say(EA.pick(D.praise)); setTimeout(one, 1300); } else setTimeout(done, 500);
          } else {
            b.classList.add('bad'); b.disabled = true; oops(); wrong++;
            if (wrong >= (simple ? 1 : 2)) $$('.opt', area).forEach(x => { if (x.dataset.ok === '1') x.classList.add('hinted'); });
          }
        });
      }
      one();
    }

    function match(st) {
      const pairs = EA.shuffle(s.match).slice(0, c.match);
      const right = EA.shuffle(pairs);
      const say = c.shadow ? D.say.t_match_sh : D.say.t_match_w;
      area.innerHTML = head(st, `<p class="tc-q">${c.shadow ? 'Суретті оның көлеңкесіне апар: алдымен суретті, сосын көлеңкені бас' : 'Суретті сөзбен сәйкестендір: алдымен суретті, сосын сөзді бас'}</p>`) +
        `<div class="match-grid"><div class="mcol">${pairs.map(p => `<button class="mitem ml" data-k="${esc(p[0])}">${ico(p[0])}</button>`).join('')}</div>
         <div class="mcol">${right.map(p => `<button class="mitem mr${c.shadow ? ' shadow' : ' word'}" data-k="${esc(p[0])}">${c.shadow ? ico(p[0]) : `<span>${esc(p[1])}</span>`}</button>`).join('')}</div></div>`;
      instr([say]);
      let sel = null, left = pairs.length;
      $$('.ml', area).forEach(b => b.onclick = () => { if (b.disabled) return; $$('.ml', area).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; const pr = pairs.find(p => p[0] === b.dataset.k); if (pr) Voice.say(pr[1]); });
      $$('.mr', area).forEach(b => b.onclick = () => {
        if (b.disabled) return;
        if (!sel) { b.classList.add('nudge'); setTimeout(() => b.classList.remove('nudge'), 500); return; }
        if (b.dataset.k === sel.dataset.k) {
          [b, sel].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; }); good(); sel = null; left--;
          if (left === 0) setTimeout(done, 700);
        } else { b.classList.add('bad'); setTimeout(() => b.classList.remove('bad'), 700); oops(); if (stepMistakes >= (simple ? 1 : 2)) $$('.mr', area).forEach(x => x.classList.toggle('hinted', x.dataset.k === sel.dataset.k)); }
      });
    }

    function tf(st) {
      const list = EA.shuffle(s.tf).slice(0, c.tf);
      let i = 0;
      function one() {
        const t = list[i];
        area.innerHTML = head(st, `<p class="tc-count">${i + 1} / ${list.length}</p><p class="tc-q big">«${esc(t[0])}»</p>`) +
          `<div class="tf-btns"><button class="tfb yes" data-v="1"><span>✅</span>Дұрыс</button><button class="tfb no" data-v="0"><span>❌</span>Бұрыс</button></div>`;
        instr(i === 0 ? [D.say.t_tf, t[0]] : [t[0]]);
        $$('.tfb', area).forEach(b => b.onclick = () => {
          if (b.disabled) return;
          if (+b.dataset.v === t[1]) { b.classList.add('ok'); good(); $$('.tfb', area).forEach(x => x.disabled = true); i++; if (i < list.length) { Voice.say(EA.pick(D.praise)); setTimeout(one, 1300); } else setTimeout(done, 500); }
          else { b.classList.add('bad'); b.disabled = true; oops(); }
        });
      }
      one();
    }

    function finish() {
      const rating = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
      const p = store.p();
      const prev = p.tasks[s.id] || { runs: 0, best: 0 };
      p.tasks[s.id] = { runs: prev.runs + 1, best: Math.max(prev.best || 0, stars), rating: Math.max(prev.rating || 0, rating), mistakes, perfect: prev.perfect || mistakes === 0, last: Date.now() };
      EA.reward.log('tasks', s.id, stars + '⭐ / ' + mistakes + ' қате');
      EA.reward.stars(stars, 'тапсырмалар');
      EA.confetti();
      area.innerHTML = `<div class="finish">
        <div class="fin-stars">${[1, 2, 3].map(k => `<span class="${k <= rating ? 'on' : ''}">★</span>`).join('')}</div>
        <h2>Барлық тапсырма орындалды!</h2>
        <p>Сен <b>${stars}</b> жұлдызша жинадың${mistakes === 0 ? ' — бірде-бір қатесіз! 💯' : '.'}</p>
        <div class="fin-masc">${A.mascot({ wave: true })}</div>
        <div class="end-btns"><button class="btn btn-yellow" id="again">🔄 Қайталау</button><a class="btn btn-outline" href="#/tasks">🧩 Басқа ертегі</a><a class="btn btn-ghost" href="#/profile">⭐ Кабинетім</a></div>
      </div>`;
      Voice.say(D.say.t_done);
      $('#again').onclick = () => { step = 0; stars = 0; mistakes = 0; setStars(); $$('#stepDots li').forEach(li => li.classList.remove('done')); render(); };
    }
    render();
  }
})();
