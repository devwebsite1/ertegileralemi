/* «Ертегілер әлемі» — Бесік жыры: түпнұсқа әуен (YouTube бейнесі) */
(function () {
  'use strict';
  const EA = window.EA, store = EA.store, esc = EA.esc;

  // Әдепкі бесік жыры (ата-ана «Ата-анаға» бөлімінде басқа бейне қоя алады)
  const DEFAULT_ID = 'f7zwS283Lqg';
  const ytId = url => { const m = String(url || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; };

  function besikArt() {
    let st = '';
    for (let i = 0; i < 40; i++) { const x = (i * 197) % 800, y = (i * 83) % 260, r = 1 + (i % 3) * 0.7; st += `<circle class="twinkle" style="animation-delay:${(i % 7) * 0.4}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`; }
    return `<svg viewBox="0 0 800 480" class="besik-svg" role="img" aria-label="Түнгі аспан астында тербеліп тұрған қазақ бесігі">
      <defs><linearGradient id="bsk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a4d"/><stop offset="1" stop-color="#3a3f8f"/></linearGradient>
      <radialGradient id="bsk-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
      <linearGradient id="bsk-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d99a55"/><stop offset="1" stop-color="#9c5f28"/></linearGradient></defs>
      <rect width="800" height="480" fill="url(#bsk-sky)"/>${st}
      <circle cx="650" cy="100" r="90" fill="url(#bsk-glow)"/>
      <g><circle cx="650" cy="100" r="48" fill="#fff3bf"/><circle cx="672" cy="86" r="44" fill="#1d2560"/></g>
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
        <circle cx="306" cy="240" r="30" fill="#fff"/><circle cx="306" cy="244" r="22" fill="#ffd9b8"/>
        <path d="M294 244q5 4 10 0M310 244q5 4 10 0" stroke="#5b3a29" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="294" cy="254" rx="5" ry="3" fill="#ff9aa8" opacity=".7"/><ellipse cx="318" cy="254" rx="5" ry="3" fill="#ff9aa8" opacity=".7"/>
      </g>
      <g class="zzz" fill="#cfe3ff" font-family="Nunito, sans-serif" font-weight="900"><text x="340" y="200" font-size="26">z</text><text x="362" y="172" font-size="32">z</text><text x="390" y="140" font-size="40">Z</text></g>
    </svg>`;
  }

  EA.pages.besik = {
    title: 'Бесік жыры',
    html() {
      const id = ytId((store.data.parent || {}).lullaby) || DEFAULT_ID;
      const src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1&loop=1&playlist=${id}`;
      return `
      <section class="besik">
        <div class="wrap">
          <div class="besik-head"><h1>🌙 Бесік жыры</h1><p>Бесік жыры — баланың ең алғашқы тыңдайтын әні. Тыңда да, тәтті ұйықта.</p></div>
          <div class="besik-grid">
            <div class="besik-player">
              <div class="yt-frame"><iframe src="${src}" title="Бесік жыры" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
              <p class="offline-only note">📴 Бесік жырын тыңдау үшін интернет қажет.</p>
              <p class="yt-alt">Бейне ашылмаса: <a href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener">YouTube-та тыңдау ↗</a></p>
            </div>
            <div class="besik-art">${besikArt()}</div>
          </div>
        </div>
      </section>`;
    },
    after() { EA.reward.log('lullaby', 'Бесік жыры'); store.save(); }
  };
})();
