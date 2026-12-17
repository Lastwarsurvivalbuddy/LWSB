const CACHE_NAME = 'lwsb-v2';

const PRECACHE = [
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Never touch other origins (Supabase, Cloudflare RUM, Stripe, etc.).
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  const accept = request.headers.get('Accept') || '';
  const isHtml = request.mode === 'navigate' || accept.includes('text/html');

  if (isHtml) {
    event.respondWith(networkFirst(request));
    return;
  }

  if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(cacheFirst(request));
  }
});

// Always prefer a live document. Cache is only an offline fallback.
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === 'basic') {
      const copy = response.clone();
      try {
        const cache = await caches.open(CACHE_NAME);
        // Navigate-mode requests cannot be cache keys.
        await cache.put(new Request(request.url), copy);
      } catch {
        // A cache write must never replace a response we already fetched.
      }
    }
    return response;
  } catch {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    throw new Error('offline');
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;

  const response = await fetch(request);
  if (response && response.ok && response.type === 'basic') {
    try {
      await cache.put(request, response.clone());
    } catch {
      // Serving the network response matters more than persisting it.
    }
  }
  return response;
}
