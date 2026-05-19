const CACHE_NAME = "ls-auto-adornos-v1";
const ASSETS = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "site.webmanifest",
  "assets/favicon.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/logo-ls-mark.jpeg",
  "assets/logo-ls-autoadornos.jpeg",
  "assets/hero-ls-auto-adornos.png",
  "assets/category-audio.png",
  "assets/category-amplificadores.png",
  "assets/category-bajos.png",
  "assets/category-pantallas.png",
  "assets/category-led.png",
  "assets/category-seguridad.png",
  "assets/work-real-trunk.png",
  "assets/work-real-dashboard.png",
  "assets/work-real-custom-box.png",
  "assets/work-real-door.png",
  "assets/work-real-premium.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
    )
  );
});
