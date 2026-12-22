// Keeps a copy of the page so it opens without internet after the first visit.
const NAME = 'dinner-split-v2';
self.addEventListener('install', e => e.waitUntil(
  caches.open(NAME).then(c => c.add(new Request('./', { cache: 'reload' }))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('dinner-split-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(NAME).then(c => c.put('./', copy))); }
    return r;
  }).catch(() => caches.match('./')));
});
