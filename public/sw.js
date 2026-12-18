// Service worker Prépa CM : pages déjà vues disponibles hors réseau (2G/3G instable), fichiers statiques en cache.
// Les réponses hors ligne ne passent pas ici : elles attendent dans le stockage local (src/components/offline.tsx).
const VERSION = "v3"; // v3 : nouveaux favicon et icônes (logo Marches)
const STATIC = `static-${VERSION}`;
const PAGES = `pages-${VERSION}`;
const OFFLINE_URL = "/offline";
const MAX_PAGES = 60;
// Seules les pages d'exercices sont gardées : jamais /account, /parent, /admin ni /billing (données personnelles).
const CACHEABLE = /^\/(plan|practice\/[\w-]{1,64}|offline)$/;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(PAGES).then((c) => c.add(OFFLINE_URL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== STATIC && k !== PAGES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function trim(cache) {
  const keys = await cache.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - MAX_PAGES))) await cache.delete(k);
}

async function storePage(request, response) {
  if (!CACHEABLE.test(new URL(request.url).pathname)) return;
  if (!response.ok || response.redirected || response.type !== "basic") return;
  const cache = await caches.open(PAGES);
  await cache.put(request, response);
  await trim(cache);
}

self.addEventListener("message", (event) => {
  const msg = event.data || {};
  // Déconnexion : les pages en cache appartiennent à l'ancien compte.
  if (msg.type === "clear") event.waitUntil(caches.delete(PAGES));
  // Préchargement des exercices du soir (formules avec mode hors ligne).
  if (msg.type === "warm" && Array.isArray(msg.urls)) {
    const urls = msg.urls.filter((u) => typeof u === "string" && CACHEABLE.test(u)).slice(0, 20);
    event.waitUntil(Promise.all(urls.map((u) => fetch(u, { credentials: "same-origin" }).then((r) => storePage(new Request(u), r)).catch(() => {}))));
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  if (url.pathname.startsWith("/_next/static/") || /\.(?:webp|png|svg|ico|woff2)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(STATIC).then((c) => c.put(req, copy)); }
        return res;
      })),
    );
    return;
  }

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => { event.waitUntil(storePage(req, res.clone())); return res; })
        .catch(async () => (await caches.match(req, { ignoreVary: true })) || caches.match(OFFLINE_URL)),
    );
  }
});
