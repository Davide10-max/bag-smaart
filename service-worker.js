self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('smartbag-v3').then((cache) => {
      return cache.addAll([
        '.',
        'index.html',
        'weight.html',
        'items.html',
        'style.css',
        'script.js',
        'weight.js',
        'items.js',
        'manifest.json',
        'icon-192.png',
        'icon-512.png'
      ]);
    })
  );
});
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((resp) => {
      return resp || fetch(event.request);
    })
  );
});
