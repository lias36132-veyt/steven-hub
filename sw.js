coconst CACHE_NAME = 'nexus-arcade-v2';

const FILES_TO_CACHE = [
    './',
    './index.html',
    './Settings.html',
    './g/honorofkings.html',
    './g/brawlstars.html',
    './g/subwaysurfers.html',
    './g/paperio2.html',
    './g/cubefield.html',
    './g/2048.html',
    './g/cookie.html',
    './g/spacebar.html'
];

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE)));
});

self.addEventListener('fetch', (event) => {
    event.respondWith(caches.match(event.request).then((res) => res || fetch(event.request)));
});
