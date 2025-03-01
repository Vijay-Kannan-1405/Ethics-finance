// sw-notification.js (in public/ or root)
self.addEventListener('push', (event) => {
    console.log('[Service Worker] Push Received:', event);

    let title = 'Default Title';
    let body = 'Default Body';
    let data = {};

    if (event.data) {
        try {
            data = event.data.json();
            console.log('[Service Worker] Push Data:', data);
            title = data.notification?.title || data.data?.title || title;
            body = data.notification?.body || data.data?.message || body;
        } catch (e) {
            console.log('[Service Worker] Error parsing push data:', e);
            body = event.data.text();
        }
    }

    const options = {
        body,
        icon: '/icon.png',
        data,
    };

    event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
    console.log('[Service Worker] Notification clicked');
    event.notification.close();
    event.waitUntil(self.clients.openWindow('/'));
});

self.addEventListener('install', (event) => {
    console.log('[Service Worker] Installed');
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    console.log('[Service Worker] Activated');
    event.waitUntil(self.clients.claim());
});
