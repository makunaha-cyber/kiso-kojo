// アプリのファイルをスマホに保存しておき、電波がなくても開けるようにする
const CACHE = 'kiso-kojo-v1';
const FILES = ['./', 'index.html', 'type1.html', 'type2.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});

// まずネットから取りに行き、つながらないときだけ保存しておいたものを使う
self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
