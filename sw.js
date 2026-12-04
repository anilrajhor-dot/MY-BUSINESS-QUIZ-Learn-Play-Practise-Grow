/* Service worker for MY BUSINESS QUIZ – keep this file in the same folder as index.html.
   IMPORTANT: whenever index.html or any other file changes, change the VERSION below.
   A new version makes phones download the new files and show "A new version is available". */
const VERSION = '2.0.0';
const PREFIX = 'mybusinessquiz-';
const CACHE = PREFIX + 'v' + VERSION;
const CORE = ['./', './index.html'];
const OPTIONAL = ['./manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];
const OFFLINE_HTML = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title><body style="font-family:sans-serif;padding:24px;max-width:520px;margin:auto"><h2>You are offline</h2><p>This page was not saved on this device yet. Please connect to the internet once and open the app again. After that it works without internet.</p><h2>आप ऑफ़लाइन हैं</h2><p>यह पेज इस डिवाइस पर अभी सहेजा नहीं गया है। कृपया एक बार इंटरनेट से जुड़कर ऐप खोलें। उसके बाद यह बिना इंटरनेट चलेगा।</p></body>';

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);                                   /* the app itself must be cached, otherwise installation fails and is retried */
    await Promise.all(OPTIONAL.map(u => c.add(u).catch(() => { })));   /* a missing icon or manifest must not break installation */
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.indexOf(PREFIX) === 0 && k !== CACHE).map(k => caches.delete(k)));   /* only this app's older caches */
    await self.clients.claim();
  })());
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;               /* never touch other websites */
  if (req.mode === 'navigate') {                            /* pages: newest from the network, saved copy when offline */
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res && res.ok) { const c = await caches.open(CACHE); c.put('./index.html', res.clone()).catch(() => { }); }
        return res;
      } catch (err) {
        const hit = (await caches.match('./index.html')) || (await caches.match('./'));
        return hit || new Response(OFFLINE_HTML, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
    })());
    return;
  }
  e.respondWith((async () => {                              /* other files: saved copy first, otherwise network; failures stay failures */
    const hit = await caches.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res && res.ok) { const c = await caches.open(CACHE); c.put(req, res.clone()).catch(() => { }); }
    return res;
  })());
});
