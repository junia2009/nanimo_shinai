// なにもしない ― サービスワーカー
// 一度ひらけば、オフラインでも遊べるようにする。
// ゲームのファイルは「ネットワークを先に、だめならキャッシュ」：更新はすぐ届き、圏外でも動く。
// ネットワークへは、ブラウザのキャッシュをとおさず、かならずサーバーにたしかめにいく（古いファイルがのこらないように）。
// フォントは「キャッシュを先に」：一度とどいたら、それをつかう。

importScripts('./js/version.js'); // バージョンは js/version.js でひとつに
const VERSION = self.APP_VERSION;
const APP = `nanimo-app-${VERSION}`, FONTS = 'nanimo-fonts';
const SHELL = [
  './', './index.html', './title.css', './js/postcard.js', './js/memory.js', './manifest.webmanifest',
  './js/version.js', './js/data.js', './js/scene.js', './js/extra.js', './js/mori.js', './js/life.js', './js/animals.js', './js/animals2.js', './js/gift.js', './js/world.js', './js/inu.js', './js/breeze.js', './js/landscape.js', './js/light.js', './js/soundscape.js', './js/growth.js', './js/main.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('nanimo-app-') && k !== APP).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }).catch(() => caches.match(req)));
    return;
  }

  if (url.origin !== self.location.origin) return;
  e.respondWith(fetch(req.url, {cache: 'no-cache', credentials: 'same-origin'}).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(APP).then(c => c.put(req, copy)); }
    return res;
  }).catch(async () => (await caches.match(req, {ignoreSearch: true})) ||
    (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
