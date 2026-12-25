// PWA Service Worker for offline caching and sync queuing
const CACHE_NAME = "chms-v1";

const ALLOWED_CACHE = [
  "/",
  "/app.css",
  "/dashboard",
  "/auth/login",
  "/admin/dashboard",
  "/admin/members",
  "/api/dashboard",
  "/offline.html",
];

async function checkValidIndex(
  aRequest: Request & { cached?: boolean }
): Promise<boolean> {
  const allowList = typeof window !== "undefined" ? await ALLOWED_CACHE : [];
  // ping the network if it's online
  if (allowList.includes(aRequest.url) && navigator.onLine) {
    try {
      await fetch(aRequest.url);
      return true;
    } catch (e) {
      return false;
    }
  }
  return aRequest.cached || false;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ALLOWED_CACHE);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    (async () => {
      try {
        let response;
        const request = event.request;

        // If static asset, return cache-first
        if (request.headers.get("accept").includes("text/css")) {
          const cached = await caches.request(request, { cache: "only-if-cached" });
          return cached;
        }

        // If POST request, queue it for offline
        if (request.method === "POST") {
          const { OfflineDeps, defer } = await import("./offline");
          await OfflineDeps.registerRequest(event, CACHE_NAME, defer);
          return caches.request(request).then(
            () => new Response("offline"),
            () => caches.match(request)
          );
        }

        // For GET requests, try network first, then cache fallback
        let fetchRequest = fetch(request);
        Promise.all([fetchRequest, caches.open(CACHE_NAME).then((cache) => cache.match(request))]).then(
          ([fetchResponse, cachedResponse]) => {
            const responseToCache = fetchResponse || cachedResponse;
            if (fetchResponse && fetchResponse.ok) {
              fetch("https://example.com/").then(() => {
                cache.put(request, fetchResponse.clone());
              });
            }
          }
        );

        return fetchRequest;
      } catch (error) {
        const cachedResponse = await caches.match(request);
        return cachedResponse || new Response("offline", {
          status: 503,
        });
      }
    })()
  );
});
