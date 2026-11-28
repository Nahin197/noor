const STATIC_CACHE = "noor-static-v2";
const PAGES_CACHE = "noor-pages-v2";
const AUDIO_CACHE = "noor-audio-v2";

const PRECACHE_URLS = [
  "/",
  "/offline",
  "/manifest.webmanifest",
  "/icon.svg",
  "/pwa-icon/192",
  "/pwa-icon/512",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(STATIC_CACHE);
        await Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            fetch(url, { credentials: "same-origin" }).then((res) => {
              if (res.ok) return cache.put(url, res);
            })
          )
        );
      } catch {
        // Non-fatal precache
      }
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const allowed = new Set([STATIC_CACHE, PAGES_CACHE, AUDIO_CACHE]);
      await Promise.all(
        keys
          .filter((key) => key.startsWith("noor-") && !allowed.has(key))
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "CLEAR_USER_CACHE") {
    event.waitUntil(caches.delete(PAGES_CACHE));
  }
});

function isAudioRequest(url) {
  return (
    url.hostname === "everyayah.com" ||
    url.hostname === "cdn.islamic.network" ||
    url.pathname === "/api/audio/tts" ||
    url.pathname.endsWith(".mp3") ||
    url.pathname.endsWith(".m4a")
  );
}

function isStaticAsset(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/pwa-icon/") ||
    url.pathname === "/icon.svg" ||
    url.pathname === "/apple-icon" ||
    url.pathname === "/manifest.webmanifest" ||
    /\.(?:css|js|svg|png|jpg|jpeg|webp|woff2?)$/i.test(url.pathname)
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Cache-first only for cached non-opaque audio; never interfere with live Range streaming
  if (isAudioRequest(url)) {
    const rangeHeader = request.headers.get("range");
    if (rangeHeader) {
      event.respondWith(
        (async () => {
          try {
            const cache = await caches.open(AUDIO_CACHE);
            const cached = await cache.match(request.url);
            if (cached && cached.type !== "opaque" && cached.status === 200) {
              const buffer = await cached.arrayBuffer();
              const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
              if (match) {
                const start = match[1] ? Number.parseInt(match[1], 10) : 0;
                const end = match[2]
                  ? Math.min(Number.parseInt(match[2], 10), buffer.byteLength - 1)
                  : buffer.byteLength - 1;
                if (start >= 0 && start <= end && start < buffer.byteLength) {
                  return new Response(buffer.slice(start, end + 1), {
                    status: 206,
                    statusText: "Partial Content",
                    headers: {
                      "Content-Type":
                        cached.headers.get("Content-Type") || "audio/mpeg",
                      "Content-Range": `bytes ${start}-${end}/${buffer.byteLength}`,
                      "Content-Length": String(end - start + 1),
                      "Accept-Ranges": "bytes",
                    },
                  });
                }
              }
            }
          } catch {
            // Fall through to native network request
          }
          return fetch(request);
        })()
      );
      return;
    }

    event.respondWith(
      (async () => {
        try {
          const cache = await caches.open(AUDIO_CACHE);
          const cached = await cache.match(request);
          if (cached) return cached;
          const response = await fetch(request);
          if (response.ok && response.type !== "opaque") {
            cache.put(request, response.clone()).catch(() => {});
          }
          return response;
        } catch {
          return Response.error();
        }
      })()
    );
    return;
  }

  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  // Stale-while-revalidate for static assets
  if (isStaticAsset(url)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(STATIC_CACHE);
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((res) => {
            if (res.ok) {
              cache.put(request, res.clone()).catch(() => {});
            }
            return res;
          })
          .catch(() => null);

        if (cached) return cached;
        const fresh = await networkPromise;
        return fresh || Response.error();
      })()
    );
    return;
  }

  // Network-first for HTML page navigations with cached page + /offline fallback
  const isNavigation =
    request.mode === "navigate" ||
    (request.headers.get("accept") || "").includes("text/html");

  if (isNavigation) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(PAGES_CACHE);
        try {
          const networkRes = await fetch(request);
          if (networkRes.ok && networkRes.type === "basic") {
            cache.put(request, networkRes.clone()).catch(() => {});
          }
          return networkRes;
        } catch {
          const cachedPage = await cache.match(request);
          if (cachedPage) return cachedPage;
          const staticCache = await caches.open(STATIC_CACHE);
          const offlineFallback = await staticCache.match("/offline");
          if (offlineFallback) return offlineFallback;
          return new Response(
            "<h1>Noor Offline</h1><p>Reconnect or open /offline.</p>",
            { headers: { "Content-Type": "text/html; charset=utf-8" } }
          );
        }
      })()
    );
  }
});

self.addEventListener("push", (event) => {
  let payload = {
    title: "Noor — Daily Reminder",
    body: "Time for your prayers and remembrance of Allah.",
    url: "/dashboard",
    tag: "noor-reminder",
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = {
        ...payload,
        ...parsed,
      };
    } catch {
      payload.body = event.data.text() || payload.body;
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: "/pwa-icon/192",
      badge: "/pwa-icon/192",
      tag: payload.tag || "noor-reminder",
      data: { url: payload.url || "/dashboard" },
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl =
    (event.notification.data && event.notification.data.url) || "/dashboard";

  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if ("focus" in client) {
            client.navigate(targetUrl);
            return client.focus();
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(targetUrl);
        }
      })
  );
});
