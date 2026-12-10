// Offline support: the app's own files are cached; your data lives in the browser (localStorage + IndexedDB), not here.
const V = 'ielts-hub-8cf2c8b2';
const FILES = ["./", "index.html", "manifest.webmanifest", "img/folder-floral.webp", "img/folder-landscape.webp", "img/folder-moss.webp", "img/folder-script.webp", "img/folder-tile.webp", "img/green-bloom.webp", "img/h-garden.webp", "img/h-lily.webp", "img/h-literature-club.webp", "img/h-lotus-painting.webp", "img/h-magnolia.webp", "img/h-plaid.webp", "img/h-tiles-green.webp", "img/h-tiles-pink.webp", "img/h-tiles-sage.webp", "img/h-train.webp", "img/h-tree.webp", "img/h-window.webp", "img/ivy-leaf.webp", "img/koi-card.webp", "img/lotus-pink.webp", "img/lotus-pond.webp", "img/moss.webp", "img/pads-cluster.webp", "img/pads-scatter.webp", "img/sakura.webp", "img/stamp-cat.webp", "img/stamp-flower.webp", "img/stamp-hibiscus.webp", "img/stamp-orchid.webp", "img/water-lily.webp", "img/wax-seal.webp", "fonts/healing.otf", "fonts/seasons-bd.otf", "fonts/seasons-it.otf", "fonts/seasons-lt.otf", "fonts/seasons-ltit.otf", "fonts/seasons-reg.otf", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;  // Google Fonts etc. go straight to the network
  // the page itself: newest version when online, cached copy when offline
  if (e.request.mode === 'navigate' || u.pathname.endsWith('/index.html')) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put('index.html', c)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { const c = n.clone(); caches.open(V).then(x => x.put(e.request, c)); return n; })));
});

