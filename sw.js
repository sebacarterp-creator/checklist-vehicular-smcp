// Service worker mínimo — su sola presencia (registrada y activa) es uno de
// los requisitos que exige Chrome/Android para ofrecer "Instalar app".
// No cachea nada todavía (eso lo podemos sumar después para uso sin señal).

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // por ahora, deja pasar todas las peticiones directo a la red
  event.respondWith(fetch(event.request));
});
