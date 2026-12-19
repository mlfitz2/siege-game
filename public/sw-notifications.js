// Siege PWA Service Worker Notification Handlers
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const gameId = data.gameId || null;
  const targetUrl = data.url || (gameId ? `/?game=${encodeURIComponent(gameId)}` : '/');

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.focus();
          if (gameId) {
            client.postMessage({ type: 'SIEGE_OPEN_GAME', gameId });
          }
          return;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});

// Ready for future Web Push / FCM payloads when server-side push is connected
self.addEventListener('push', (event) => {
  if (!event.data) return;
  let payload = {};
  try {
    payload = event.data.json();
  } catch {
    payload = { title: 'Siege', body: event.data.text() };
  }
  const title = payload.title || 'Your turn in Siege!';
  const options = {
    body: payload.body || 'Tap to open your match.',
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag: payload.tag || 'siege-push',
    renotify: true,
    vibrate: [160, 80, 160],
    data: {
      gameId: payload.gameId || null,
      url: payload.url || (payload.gameId ? `/?game=${encodeURIComponent(payload.gameId)}` : '/')
    }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
