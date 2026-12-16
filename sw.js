/* ============================================================
   BRAMANA — Service Worker
   Estrategia: Cache-First para assets estáticos;
   Network-Fallback (con caché dinámica) para API/Firestore.
   ============================================================ */

const CACHE_NAME = 'bramana-v1';
const STATIC_CACHE = 'bramana-static-v1';
const DYNAMIC_CACHE = 'bramana-dynamic-v1';

// Assets críticos para Cache-First (offline instantáneo)
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/css/variables.css',
  '/css/reset.css',
  '/css/typography.css',
  '/css/layout.css',
  '/css/components.css',
  '/css/screens.css',
  '/css/animations.css',
  '/js/core/app.js',
  '/js/core/router.js',
  '/js/core/store.js',
  '/js/core/auth.js',
  '/js/core/pin.js',
  '/js/core/storage.js',
  '/js/core/sync.js',
  '/js/ui/michi.js',
  '/js/ui/keypad.js',
  '/js/ui/navigator.js',
  '/js/ui/animations.js',
  '/js/ui/counters.js',
  '/js/ui/skeletons.js',
  '/js/services/firebaseAuth.js',
  '/js/services/firestore.js',
  '/js/services/crypto.js',
  '/js/utils/format.js',
  '/js/utils/validators.js',
  '/js/utils/events.js',
  '/assets/icons/favicon.svg'
];

// Instalación: cachear assets estáticos
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activación: limpiar caches anteriores
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== STATIC_CACHE && key !== DYNAMIC_CACHE)
          .map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Interceptar peticiones
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Estrategia 1: Cache-First para assets estáticos del mismo origen
  if (url.origin === self.location.origin && STATIC_ASSETS.includes(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          const clone = response.clone();
          caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
          return response;
        });
      })
    );
    return;
  }

  // Estrategia 2: Network-Fallback con caché dinámica para peticiones de API/Firestore
  if (request.method === 'GET') {
    event.respondWith(
      fetch(request).then((response) => {
        const clone = response.clone();
        caches.open(DYNAMIC_CACHE).then((cache) => cache.put(request, clone));
        return response;
      }).catch(() => {
        return caches.match(request).then((cached) => {
          if (cached) return cached;
          // Respuesta offline genérica para navegación
          if (request.mode === 'navigate') {
            return caches.match('/index.html');
          }
          return new Response('Sin conexión', { status: 503, statusText: 'Sin conexión' });
        });
      })
    );
    return;
  }

  // Otras peticiones (POST, etc.): intentar red, fallar silenciosamente offline
  event.respondWith(
    fetch(request).catch(() => {
      return new Response(JSON.stringify({ error: 'offline', queued: true }), {
        status: 202,
        headers: { 'Content-Type': 'application/json' }
      });
    })
  );
});

// Sincronización en segundo plano (Background Sync) para operaciones pendientes
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-transactions') {
    event.waitUntil(flushPendingSync());
  }
});

async function flushPendingSync() {
  try {
    const db = await openDB();
    const pending = await db.getAll('pending-sync');
    for (const item of pending) {
      await fetch(item.url, {
        method: item.method,
        headers: { 'Content-Type': 'application/json' },
        body: item.body
      });
      await db.delete('pending-sync', item.id);
    }
  } catch (err) {
    console.error('Background sync falló:', err);
  }
}

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('bramana-sync', 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('pending-sync')) {
        db.createObjectStore('pending-sync', { keyPath: 'id', autoIncrement: true });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}