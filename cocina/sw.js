// Service worker mínimo del prototipo: permite instalar la PWA. No guarda pedidos en caché.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
