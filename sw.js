const VERSION = 'moshaf-v155c';
const AUDIO = 'moshaf-audio-v6';
const AUDIO_MAX = 60;
const SHELL = [
  './', './index.html', './style.155.css', './app.155.js', './home.155.js', './tools.155.js', './data.155.js',
  './adhan.umd.min.js', './adhan.mp3', './adhkar.155.js', './adhkar-ui.155.js',
  './duas.155.js', './adhan_tracks.155.js',
  './manifest.webmanifest',
  './fonts/amiri-quran.woff2', './fonts/amiri-400.woff2', './fonts/amiri-700.woff2',
  './fonts/plex-400-ar.woff2', './fonts/plex-600-ar.woff2', './fonts/plex-700-ar.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png',
  './icons/icon-maskable-512.png', './icons/icon-32.png', './icons/icon-48.png', './icons/favicon.ico',
  './reciters/alafasy.jpg', './reciters/sudais.png', './reciters/husary.jpg', './reciters/minshawi.jpg',
  './reciters/abdulbasit.png', './reciters/maher.jpg', './reciters/ajmi.png', './reciters/jibreel.jpg', './reciters/dosari.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION)
    .then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== VERSION && k !== AUDIO).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

async function trim(cache) {
  const keys = await cache.keys();
  if (keys.length > AUDIO_MAX) {
    for (const k of keys.slice(0, keys.length - AUDIO_MAX)) await cache.delete(k);
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // per-ayah audio: cache what gets played, so it replays offline
  if (url.hostname === 'cdn.islamic.network') {
    e.respondWith((async () => {
      const cache = await caches.open(AUDIO);
      const hit = await cache.match(url.href);
      if (hit) return hit;
      try {
        const fresh = await fetch(new Request(url.href, { mode: 'no-cors' }));
        if (fresh && (fresh.ok || fresh.type === 'opaque')) {
          await cache.put(url.href, fresh.clone());
          trim(cache);
        }
        return fresh;
      } catch (err) { return new Response('', { status: 504 }); }
    })());
    return;
  }

  // full-surah audio streams from the network (files are too big to cache)
  if (url.hostname.endsWith('quranicaudio.com')) return;

  // always ask the network for the version marker
  if (url.origin === self.location.origin && url.pathname.endsWith('/version.json')) return;

  if (url.origin === self.location.origin) {
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      const hit = await cache.match(req, { ignoreSearch: true });
      if (req.mode === 'navigate') {
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) cache.put(req, fresh.clone());
          return fresh;
        } catch (err) { return hit || (await cache.match('./index.html')) || Response.error(); }
      }
      if (req.mode === 'navigate' && !hit) {
        try { return await fetch(req); } catch (err) { return (await cache.match('./index.html')) || Response.error(); }
      }
      const network = fetch(req).then((res) => {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(() => hit || (req.mode === 'navigate' ? cache.match('./index.html') : Response.error()));
      return hit || network;
    })());
  }
});
