// Offline copy of the book. Browsers re-check the imported recipes.js, so adding a recipe refreshes the copy by itself.
self.window = self;
importScripts("recipes.js");
const CACHE = "kate-cooking-book";
const CORE = ["./", "recipes.js", "cook.js", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE.map((u) => new Request(u, { cache: "no-cache" })));
    // One failed photo must not block the recipes; it is saved the next time it is viewed.
    await Promise.allSettled(self.RECIPES.map(async (r) => (await cache.match(r.img)) || cache.add(r.img)));
  })());
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const fresh = (async () => {
    // "no-cache" asks the server whether the file changed, so new recipes show at once.
    const res = await fetch(e.request.url, { cache: "no-cache" });
    if (res.ok) await (await caches.open(CACHE)).put(e.request.url.split(/[?#]/)[0], res.clone());
    return res;
  })();
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(e.request, { ignoreSearch: true });
    if (!saved) return fresh;
    if (e.request.destination === "image") return saved;
    // Newest version first, but don't leave her waiting on a weak signal.
    const slow = new Promise((ok) => setTimeout(ok, 3000, saved));
    return Promise.race([fresh.then((r) => (r.ok ? r : saved), () => saved), slow]);
  })());
});
