// Service worker mínimo: permite instalar o CRM como app.
// Não guarda nada em cache, então o app sempre abre a versão mais nova
// e os dados vêm sempre do Supabase.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
