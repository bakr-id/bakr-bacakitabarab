/* Service worker Ba'kr - ubah VERSION setiap kali Anda mengganti index.html
   agar semua pengguna otomatis mendapat versi terbaru. */
const VERSION = '2026.12.18-2';
const CACHE = 'bakr-' + VERSION;
const SCOPE = self.registration.scope;               // mis. https://user.github.io/repo/
const PAGE = new URL('index.html', SCOPE).href;
const NET_TIMEOUT = 3500;                            // jika jaringan lambat, pakai salinan tersimpan

self.addEventListener('install', (event) => {
  self.skipWaiting();                                // versi baru langsung aktif
  event.waitUntil(
    caches.open(CACHE).then((c) =>
      Promise.all([PAGE, 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'].map((u) => {
        const href = new URL(u, SCOPE).href;
        return fetch(href, { cache: 'reload' }).then((r) => { if (r.ok) return c.put(href, r); }).catch(() => {});
      }))
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('bakr-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fromNetwork(request, key) {
  return fetch(request).then((res) => {
    if (res && (res.ok || res.type === 'opaque')) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(key || request, copy)).catch(() => {});
    }
    return res;
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Halaman utama: jaringan dulu (selalu terbaru), cadangan dari cache bila offline / lambat
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cached = await caches.match(PAGE);
      const net = fromNetwork(req, PAGE);
      if (!cached) return net.catch(() => new Response('Anda sedang offline.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }));
      event.waitUntil(net.catch(() => {}));
      return Promise.race([
        net.catch(() => cached),
        new Promise((resolve) => setTimeout(() => resolve(cached), NET_TIMEOUT)),
      ]);
    })());
    return;
  }

  // Font Google & berkas lain se-origin: pakai cache dulu, perbarui di belakang layar
  const sameOrigin = url.origin === self.location.origin;
  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (sameOrigin || fonts) {
    event.respondWith(
      caches.match(req).then((hit) => {
        const net = fromNetwork(req).catch(() => hit);
        return hit || net;
      })
    );
  }
});
