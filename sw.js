/* Service worker minimal : aucune mise en cache, donc les mises à jour sont immédiates. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(
    fetch(e.request).catch(() => new Response('Nuvalk est hors ligne. Reconnecte-toi à Internet puis recharge la page.', {
      status: 503,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    }))
  );
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
