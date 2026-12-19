/* Main Piano: service worker. Aplikasi bisa dibuka tanpa internet setelah dimuat sekali. */
const VER = 'mp-v1';
const INTI = ['./', './index.html', './analis.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VER).then(c => c.addAll(INTI)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Lirik, YouTube, dan data dinamis selalu lewat jaringan.
  if (u.hostname === 'lrclib.net' || u.hostname.endsWith('youtube.com') || u.hostname.endsWith('ytimg.com')) return;
  const sama = u.origin === location.origin;
  const font = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (!sama && !font) return;
  if (r.mode === 'navigate' || (sama && /\.html$/.test(u.pathname))) {
    // Halaman: coba jaringan dulu supaya pembaruan cepat sampai, cadangan dari cache.
    e.respondWith(fetch(r).then(res => {
      const cp = res.clone(); caches.open(VER).then(c => c.put(r, cp)); return res;
    }).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || caches.match('./index.html'))));
    return;
  }
  // Lainnya: cache dulu, perbarui di belakang.
  e.respondWith(caches.match(r).then(m => {
    const net = fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(VER).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => m);
    return m || net;
  }));
});
