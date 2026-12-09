// Cache de l'application pour un fonctionnement hors ligne.
// Changer VERSION à chaque mise à jour des fichiers.
const VERSION = 'comptes-v30';
const FILES = ['./', './index.html', './manifest.json', './icon-192-v2.png', './icon-512-v2.png', './apple-touch-icon-v2.png', './icon-maskable-512-v2.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord pour la page (récupère les mises à jour), cache en secours hors ligne.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    // no-cache : redemande toujours au serveur s'il y a une version plus récente (GitHub Pages garde les fichiers 10 min en cache)
    fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })
      .then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
