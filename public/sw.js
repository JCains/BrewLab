// BrewLab offline cache.
// Every path is relative to where the app is hosted, so the same file works
// at the root of a domain or in a sub-folder such as
// https://<user>.github.io/brewlab/.
// - On install, the whole app (page, fonts, icons and manifest) is saved so
//   BrewLab opens with no connection at all.
// - App page: network first so updates show up right away when online, but
//   if the network is missing or too slow (e.g. one bar in the kitchen) the
//   saved copy is shown after a short wait instead of a blank screen.
// - Fonts, icons and the manifest: cache first (they rarely change).
const CACHE = 'brewlab-v5';
const PAGE_TIMEOUT_MS = 3500;
const BASE = self.registration.scope; // e.g. https://user.github.io/brewlab/
const at = (path) => new URL(path, BASE).href;

const PAGE = at('./');
const PRECACHE = [
  './',
  'manifest.webmanifest',
  'icons/favicon.svg',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'fonts/inter-latin.woff2',
  'fonts/inter-latin-ext.woff2',
  'fonts/fraunces-latin.woff2',
  'fonts/fraunces-latin-ext.woff2',
  'fonts/jetbrains-mono-latin.woff2',
  'fonts/jetbrains-mono-latin-ext.woff2',
].map(at);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // Cache what we can; one missing file shouldn't block installation.
      // `reload` skips the HTTP cache so the saved copy is the latest one.
      Promise.all(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => {})))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('brewlab-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function saveCopy(cacheKey, response) {
  if (response && response.ok && response.type === 'basic') {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
  }
  return response;
}

function networkFirst(request, cacheKey, timeoutMs) {
  const key = cacheKey || request;
  const network = fetch(request).then((response) => saveCopy(key, response));
  if (!timeoutMs) return network.catch(() => caches.match(key));

  // Race the network against a timer; whichever usable answer comes first wins.
  return new Promise((resolve, reject) => {
    let settled = false;
    const useCache = () => caches.match(key).then((cached) => {
      if (cached && !settled) { settled = true; resolve(cached); }
      return cached;
    });
    const timer = setTimeout(useCache, timeoutMs);
    network
      .then((response) => {
        clearTimeout(timer);
        if (!settled) { settled = true; resolve(response); }
      })
      .catch(() => {
        clearTimeout(timer);
        useCache().then((cached) => {
          if (!cached && !settled) { settled = true; reject(new Error('offline')); }
        });
      });
  });
}

function cacheFirst(request) {
  return caches.match(request).then((cached) =>
    cached || fetch(request).then((response) => saveCopy(request, response))
  );
}

// Lets the page ask whether everything needed offline has been saved yet
self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'offline-status') return;
  const port = event.ports && event.ports[0];
  if (!port) return;
  caches.open(CACHE)
    .then((cache) => Promise.all([PAGE, at('fonts/inter-latin.woff2'), at('icons/favicon.svg')].map((url) => cache.match(url))))
    .then((hits) => port.postMessage({ ready: hits.every(Boolean) }))
    .catch(() => port.postMessage({ ready: false }));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(BASE)) return;
  const path = url.href.slice(BASE.length).split(/[?#]/)[0]; // path inside the app folder
  if (path.startsWith('download/')) return;

  if (request.mode === 'navigate' || path === '' || path === 'index.html') {
    event.respondWith(networkFirst(request, PAGE, PAGE_TIMEOUT_MS));
    return;
  }
  // The screenshot reader (vendor/) is large, so it's saved the first time it's used
  if (path.startsWith('fonts/') || path.startsWith('icons/') || path.startsWith('vendor/') || path === 'manifest.webmanifest') {
    event.respondWith(cacheFirst(request));
  }
});
