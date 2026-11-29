const V = 'hakimlik-v2';
const FILES = ["./", "index.html", "data.json", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "img/anayasa_1.jpg", "img/anayasa_2.jpg", "img/anayasa_3.jpg", "img/borclar_1.jpg", "img/borclar_2.jpg", "img/borclar_3.jpg", "img/ceza_1.jpg", "img/ceza_2.jpg", "img/ceza_3.jpg", "img/hmk_1.jpg", "img/hmk_2.jpg", "img/idari_1.jpg", "img/idari_2.jpg", "img/medeni_1.jpg", "img/medeni_2.jpg", "img/medeni_3.jpg", "img/siyaset_1.jpg", "img/siyaset_2.jpg", "img/siyaset_3.jpg", "img/tsh_1.jpg", "img/tsh_2.jpg", "img/tsh_3.jpg", "img/vergi_tur_1.jpg", "img/vergi_ver_1.jpg", "img/vergi_ver_2.jpg", "img/yonetim_1.jpg", "img/yonetim_2.jpg", "img/yonetim_3.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
