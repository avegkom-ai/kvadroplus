/* Сервис-воркер КвадроПлюс: офлайн-оболочка приложения (работает по http/https).
   При обновлении статики поднимайте версию CACHE — старый кэш будет удалён. */
var CACHE = 'kvadroplus-shell-v3';
var SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/styles.css',
  './assets/app.js',
  './assets/data.js',
  './assets/vk-bridge.min.js',
  './assets/favicon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/gallery/01.jpg', './assets/gallery/02.jpg', './assets/gallery/03.jpg', './assets/gallery/04.jpg',
  './assets/gallery/05.jpg', './assets/gallery/06.jpg', './assets/gallery/07.jpg', './assets/gallery/08.jpg',
  './assets/gallery/09.jpg', './assets/gallery/10.jpg', './assets/gallery/11.jpg', './assets/gallery/12.jpg',
  './assets/images/2026-12-06.jpg', './assets/images/2026-12-07.jpg', './assets/images/2026-12-08.jpg',
  './assets/images/2026-12-09.jpg', './assets/images/2026-12-10.jpg', './assets/images/2026-12-11.jpg',
  './assets/images/2026-12-12.jpg', './assets/images/2026-12-13.jpg', './assets/images/2026-12-14.jpg',
  './assets/images/2026-12-15.jpg', './assets/images/2026-12-16.jpg', './assets/images/2026-12-17.jpg',
  './assets/images/2026-12-18.jpg', './assets/images/2026-12-19.jpg', './assets/images/2026-12-20.jpg',
  './assets/images/2026-12-21.jpg', './assets/images/2026-12-22.jpg', './assets/images/2026-12-23.jpg',
  './assets/images/2026-12-24.jpg'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  var path = url.pathname;

  // Страницы: сначала сеть (чтобы обновления приложения подхватывались сразу), при офлайне — кэш.
  if (request.mode === 'navigate' || /\/$/.test(path) || /\/index\.html$/i.test(path)) {
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        return caches.match(request).then(function (cached) { return cached || caches.match('./index.html'); });
      })
    );
    return;
  }

  // Данные и манифест — всегда из сети без кэша; офлайн-данные встроены в assets/data.js.
  if (/\.json$/i.test(path) || /\.webmanifest$/i.test(path)) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  // Оформление, скрипты и картинки: из кэша сразу, обновление — в фоне.
  event.respondWith(
    caches.match(request).then(function (cached) {
      var network = fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      });
      if (cached) {
        network.catch(function () { /* офлайн — остаёмся на кэше */ });
        return cached;
      }
      return network;
    })
  );
});
