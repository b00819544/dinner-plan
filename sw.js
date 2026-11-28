self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || 'FAN ?', {
    body: d.body || '',
    tag: d.tag || 'fan',
    data: { url: d.url || '/dinner-plan/' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/dinner-plan/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) {
      if ('focus' in c) {
        return c.focus().then(() => { if ('navigate' in c) return c.navigate(url).catch(() => {}); });
      }
    }
    return self.clients.openWindow(url);
  }));
});
