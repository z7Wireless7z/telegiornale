// Service worker: tiene in memoria l'app stessa, cosi si apre anche senza rete.
// Le notizie NON passano da qui: le gestisce app.js con la sua memoria di 10 minuti.
const VERSIONE = 'telegiornale-v1';
const FILE = ['./', 'index.html', 'stile.css', 'app.js', 'config.js', 'manifest.webmanifest', 'icone/icona.svg', 'icone/icona-192.png', 'icone/icona-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSIONE).then((c) => c.addAll(FILE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== VERSIONE).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // il fattorino non si tocca
  // prima la rete (cosi gli aggiornamenti arrivano subito), se manca la rete la copia salvata
  e.respondWith(
    fetch(e.request)
      .then((r) => { const copia = r.clone(); caches.open(VERSIONE).then((c) => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
