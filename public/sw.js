// Service worker de Kalost: permite abrir la app sin conexión y muestra los recordatorios.
// La API y el perfil de iPhone nunca se guardan en caché.
// v31: Pequeño Monstruo para TDAH, desliz sin vergüenza, aliado de escudo y mentiras nuevas (rpg-data v4).
const CACHE = 'kalost-v31';
const SHELL = ['/', '/index.html', '/rpg-data.js?v=4', '/rpg.js?v=4', '/manifest.webmanifest', '/icons/icon-64.png', '/icons/icon-192.png', '/icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.endsWith('.mobileconfig')) return;
  // Red primero para la página (así llegan las actualizaciones); caché si no hay conexión.
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('/index.html')))
  );
});

// ---------- Recordatorios ----------
self.addEventListener('push', e => {
  let msg = {};
  try { msg = e.data ? e.data.json() : {}; } catch { msg = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(msg.title || 'Kalost', {
    body: msg.body || 'Tus misiones de hoy te esperan.',
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-64.png',
    tag: msg.tag || 'kalost',
    renotify: false,
    lang: 'es',
    data: { url: msg.url || '/#hoy' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || '/#hoy', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) {
      if (new URL(c.url).origin === self.location.origin && 'focus' in c) { c.navigate(target).catch(() => {}); return c.focus(); }
    }
    return self.clients.openWindow(target);
  }));
});
// Si el navegador renueva la suscripción, la app la vuelve a registrar al abrirse.
