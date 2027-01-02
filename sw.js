/* Service worker for MY BUSINESS MY FUTURE BOOK QUIZ – keep this file in the same folder as index.html.
   IMPORTANT: whenever index.html or any other file changes, change the VERSION below.
   A new version makes phones download the new files and show "A new version is available". */
const VERSION = '2.13.2';
const PREFIX = 'mybusinessquiz-';
const CACHE = PREFIX + 'v' + VERSION;
const CORE = ['./', './index.html'];                                                  /* must be cached, or installation fails and is retried */
const OPTIONAL = ['./manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];   /* cached when present */
const SCOPE = new URL('./', self.registration.scope).pathname;
const APP_PATHS = new Set(CORE.concat(OPTIONAL).map(u => new URL(u, self.registration.scope).pathname));   /* only these belong to the app */
const OFFLINE_HTML = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title><body style="font-family:sans-serif;padding:24px;max-width:520px;margin:auto"><h2>You are offline</h2><p>This page was not saved on this device yet. Please connect to the internet once and open the app again. After that it works without internet.</p><h2>आप ऑफ़लाइन हैं</h2><p>यह पेज इस डिवाइस पर अभी सहेजा नहीं गया है। कृपया एक बार इंटरनेट से जुड़कर ऐप खोलें। उसके बाद यह बिना इंटरनेट चलेगा।</p><h2>ਤੁਸੀਂ ਆਫ਼ਲਾਈਨ ਹੋ</h2><p>ਇਹ ਪੰਨਾ ਅਜੇ ਇਸ ਡਿਵਾਈਸ ’ਤੇ ਸੰਭਾਲਿਆ ਨਹੀਂ ਗਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਵਾਰ ਇੰਟਰਨੈੱਟ ਨਾਲ ਜੁੜ ਕੇ ਐਪ ਖੋਲ੍ਹੋ। ਉਸ ਤੋਂ ਬਾਅਦ ਇਹ ਇੰਟਰਨੈੱਟ ਤੋਂ ਬਿਨਾਂ ਚੱਲੇਗੀ।</p></body>';

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    await Promise.all(OPTIONAL.map(u => c.add(u).catch(() => { })));
    for (const u of CORE) if (!(await c.match(u))) throw new Error('required file not cached: ' + u);   /* verify the required files really are in the cache */
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.indexOf(PREFIX) === 0 && k !== CACHE).map(k => caches.delete(k)));   /* only this app's older caches */
    await self.clients.claim();
  })());
});
self.addEventListener('message', async e => {
  const d = e.data || {};
  if (d.type === 'SKIP_WAITING') self.skipWaiting();
  else if (d.type === 'CACHE_STATUS' && e.ports && e.ports[0]) {
    const c = await caches.open(CACHE), have = [], missing = [];
    for (const u of CORE.concat(OPTIONAL)) ((await c.match(u)) ? have : missing).push(u);
    e.ports[0].postMessage({ cache: CACHE, cached: have, missing, requiredOk: CORE.every(u => have.indexOf(u) >= 0) });
  }
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.indexOf(SCOPE) !== 0) return;   /* other sites and other apps on this origin are left alone */
  if (req.mode === 'navigate') {   /* app pages: newest from the network, this app's saved copy when offline */
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res && res.ok && (url.pathname === SCOPE || APP_PATHS.has(url.pathname))) cache.put('./index.html', res.clone()).catch(() => { });
        return res;
      } catch (err) {
        const hit = (await cache.match('./index.html')) || (await cache.match('./'));
        return hit || new Response(OFFLINE_HTML, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
    })());
    return;
  }
  if (!APP_PATHS.has(url.pathname)) return;   /* not one of the app's own files: do not intercept */
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);   /* look only in this app's own cache */
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone()).catch(() => { });
    return res;
  })());
});
