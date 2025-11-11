// Service Worker para PWA - Cámara con Carrusel
const CACHE_NAME = 'camara-pwa-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/app.js',
    '/manifest.json'
];

// Evento de instalación - Cachear recursos iniciales
self.addEventListener('install', function(event) {
    console.log('[Service Worker] Instalando...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                console.log('[Service Worker] Cache abierto, guardando archivos...');
                return cache.addAll(urlsToCache);
            })
            .then(() => {
                console.log('[Service Worker] Instalación completa');
                return self.skipWaiting();
            })
    );
});

// Evento de activación - Limpiar cachés antiguos
self.addEventListener('activate', function(event) {
    console.log('[Service Worker] Activando...');
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName !== CACHE_NAME) {
                        console.log('[Service Worker] Eliminando caché antiguo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('[Service Worker] Activación completa');
            return self.clients.claim();
        })
    );
});

// Evento fetch - Estrategia Cache First con Network Fallback
self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request)
            .then(function(response) {
                // Si está en caché, devolverlo
                if (response) {
                    console.log('[Service Worker] Sirviendo desde caché:', event.request.url);
                    return response;
                }
                
                // Si no, ir a la red
                console.log('[Service Worker] Obteniendo de la red:', event.request.url);
                return fetch(event.request).then(function(response) {
                    // Verificar si la respuesta es válida
                    if (!response || response.status !== 200 || response.type !== 'basic') {
                        return response;
                    }

                    // Clonar la respuesta para guardarla en caché
                    const responseToCache = response.clone();
                    
                    caches.open(CACHE_NAME)
                        .then(function(cache) {
                            cache.put(event.request, responseToCache);
                        });

                    return response;
                });
            })
            .catch(function(error) {
                console.error('[Service Worker] Error en fetch:', error);
                // Aquí podrías devolver una página offline personalizada
            })
    );
});

// Mensaje de sincronización (opcional para futuras características)
self.addEventListener('message', function(event) {
    if (event.data.action === 'skipWaiting') {
        self.skipWaiting();
    }
});
