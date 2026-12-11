/* Aaradhya Mart PWA Service Worker — root and GitHub Pages project-path safe */
const CACHE_NAME = 'aaradhya-mart-pwa-v4';
const BASE_URL = new URL('./', self.registration.scope);
const CORE_ASSETS = [
  new URL('./', BASE_URL).href,
  new URL('index.html', BASE_URL).href,
  new URL('manifest.json', BASE_URL).href,
  new URL('icons/icon-192.png', BASE_URL).href,
  new URL('icons/icon-512.png', BASE_URL).href
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE_ASSETS.map(async url => {
      try { const res = await fetch(url, {cache:'reload'}); if (res.ok) await cache.put(url, res); } catch(e) {}
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('aaradhya-mart-pwa-') && k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.ok && (res.type === 'basic' || res.type === 'cors')) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(req, res.clone());
      }
      return res;
    } catch (e) {
      const cached = await caches.match(req);
      if (cached) return cached;
      if (req.mode === 'navigate') {
        const home = await caches.match(new URL('index.html', BASE_URL).href);
        if (home) return home;
      }
      return Response.error();
    }
  })());
});
