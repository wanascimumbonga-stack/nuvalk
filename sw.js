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
