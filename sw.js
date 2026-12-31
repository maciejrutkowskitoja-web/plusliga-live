/* PlusLiga Live Pro: otwieranie aplikacji bez internetu. Dane meczów trzyma sama aplikacja. */
const CACHE = 'plusliga-2';
const PLIKI = [
  './', 'hala.webp', 'ikona-192.png', 'jezyki2.js?v=8', 'jezyki3.js?v=1', 'jezyki.js?v=13',
  'https://cdn.tailwindcss.com/3.4.17',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js',
  'https://cdn.jsdelivr.net/npm/lucide@0.453.0/dist/umd/lucide.min.js',
];
const STALE = ['cdn.tailwindcss.com', 'cdn.jsdelivr.net', 'fonts.gstatic.com', 'fonts.googleapis.com', 'www.tauronliga.pl'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(PLIKI.map(async u => {
    const r = await fetch(new Request(u, u === './' ? { cache: 'reload' } : { mode: 'no-cors' }));
    if (r.ok || r.type === 'opaque') await c.put(u, r);
  }))));
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())
));

/* strona: najpierw internet (zawsze najnowsza wersja), po 4 s bez odpowiedzi kopia z telefonu */
async function strona(req) {
  const c = await caches.open(CACHE), kopia = await c.match('./');
  const siec = fetch(req).then(r => { if (r.ok) c.put('./', r.clone()); return r; });
  if (!kopia) return siec;
  siec.catch(() => {});
  return Promise.race([siec, new Promise(ok => setTimeout(() => ok(kopia), 4000))]).catch(() => kopia);
}

/* biblioteki, czcionki, grafiki i herby mają stałe adresy, więc wystarczy je pobrać raz */
async function biblioteka(req) {
  const c = await caches.open(CACHE), jest = await c.match(req.url);
  if (jest) return jest;
  const r = await fetch(req);
  if (r.ok || r.type === 'opaque') c.put(req.url, r.clone());
  return r;
}

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate' && u.origin === location.origin) e.respondWith(strona(e.request));
  else if (STALE.includes(u.host) || u.origin === location.origin && /\.(webp|png|js)$/.test(u.pathname)) e.respondWith(biblioteka(e.request));
});

/* powiadomienie od bota: pokaż je, a po dotknięciu otwórz mecz */
self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title || 'TAURON Liga Mężczyzn LIVE PRO', {
    body: d.body, icon: 'ikona-192.png', tag: d.tag, renotify: !!d.tag, data: d.link || '',
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const adres = self.registration.scope + (/^#mecz\/[\w-]+$/.test(e.notification.data) ? e.notification.data : '');
  e.waitUntil((async () => {
    const okno = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find(o => o.url.startsWith(self.registration.scope));
    if (!okno) return self.clients.openWindow(adres);
    await okno.focus();
    okno.postMessage({ otworz: new URL(adres).hash.slice(1) });
  })());
});
