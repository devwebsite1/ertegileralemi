/* «Ертегілер әлемі» — офлайн жұмыс (service worker) */
const SHELL = 'ea-shell-v2', AUDIO = 'ea-audio-v1', FONTS = 'ea-fonts-v1';
const FILES = ['./', 'index.html', 'css/style.css', 'js/config.js', 'js/data.js', 'audio/manifest.js', 'js/art.js', 'js/core.js',
  'js/pages-main.js', 'js/pages-more.js', 'js/lullaby.js', 'manifest.webmanifest', 'img/icon.svg', 'img/icon-192.png', 'img/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => [SHELL, AUDIO, FONTS].indexOf(k) < 0).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Safari аудионы бөліп сұрайды (Range) — кэштен 206 жауап құрамыз
async function ranged(req, res) {
  const range = req.headers.get('range');
  if (!range) return res;
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const start = m[1] ? +m[1] : 0, end = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content',
    headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Content-Length': String(end - start + 1) } });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Дыбыстар: кэштен, жоқ болса жүктеп, кэшке сақтаймыз (тыңдалған ертегі интернетсіз де ойнайды)
  if (url.origin === location.origin && /\/audio\/[fm]\/[0-9a-f]+\.mp3$/.test(url.pathname)) {
    e.respondWith(caches.open(AUDIO).then(async c => {
      let res = await c.match(url.pathname, { ignoreSearch: true }) || await c.match(req.url);
      if (!res) {
        res = await fetch(req.url, { credentials: 'same-origin' });
        if (res.ok && res.status === 200) await c.put(req.url, res.clone());
      }
      return ranged(req, res);
    }));
    return;
  }
  // Қаріптер
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  // Сайт файлдары: алдымен кэштен, фонда жаңартамыз
  if (url.origin === location.origin) {
    e.respondWith(caches.open(SHELL).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit || c.match('index.html'));
      return hit || net;
    }));
  }
});
