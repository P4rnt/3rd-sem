const CACHE = "3rd-sem-shell-v9";
const scopeUrl = new URL("./", self.location.href);
const SHELL = [
  scopeUrl.href,
  new URL("manifest.webmanifest", scopeUrl).href,
  new URL("icon.svg", scopeUrl).href,
  new URL("apple-touch-icon.png", scopeUrl).href,
  new URL("brand-logo.svg", scopeUrl).href,
  new URL("SOFTWARE-LICENSE.txt", scopeUrl).href,
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)),
        ),
      ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    !url.pathname.startsWith(scopeUrl.pathname)
  )
    return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok)
          caches
            .open(CACHE)
            .then((cache) => cache.put(request, response.clone()));
        return response;
      })
      .catch(
        async () =>
          (await caches.match(request)) ||
          (request.mode === "navigate"
            ? caches.match(scopeUrl.href)
            : Response.error()),
      ),
  );
});
