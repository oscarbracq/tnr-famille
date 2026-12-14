// TNR Famille : marche sans réseau. Chaque fichier de l'appli famille est d'abord demandé au réseau (toujours la
// dernière version) ; le cache ne sert que sans réseau. Rien d'autre ne passe ici : ni le TNR Lab (essai.html), ni
// l'appli coach, ni les données (Supabase est toujours lu en direct).
const CACHE = 'fam-v24';
const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
const OWN = /\/(?:index\.html)?$|\/fam[\w.-]*\.(?:js|css|png|webmanifest)$|\/bd-ponyfill\.js$|\/zxing_reader\.wasm$/;   // seulement les fichiers de l'appli, où qu'elle soit en ligne
const SHELL = ['./', 'fam.css?v=24', 'fam-data.js?v=24', 'fam-aliments.js?v=24', 'fam-lib.js?v=24', 'fam-core.js?v=24', 'fam.js?v=24', 'fam-live.js?v=24', 'fam-tips.js?v=24', 'fam.webmanifest', 'fam-192.png', 'fam-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() => c.add(LIB).catch(() => {}))).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('fam-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url), own = url.origin === location.origin && OWN.test(url.pathname);
  if (!own && url.href !== LIB) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(fetch(e.request, own ? {cache: 'no-cache'} : {})
    .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return r; })
    .catch(() => caches.match(key).then(r => r || caches.match(key, {ignoreSearch: true})).then(r => r || Response.error())));
});
// Les notifications du jour (séances et repas) : le logo de l'appli, et un toucher ouvre l'appli.
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = {body: e.data && e.data.text()}; }
  e.waitUntil(self.registration.showNotification(d.title || 'TNR Famille', {body: d.body || '', icon: 'fam-192.png', badge: 'fam-192.png', tag: d.tag || 'fam', data: {url: d.url || './'}}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(L => { const c = L.find(x => 'focus' in x); return c ? c.focus() : self.clients.openWindow(e.notification.data?.url || './'); }));
});
