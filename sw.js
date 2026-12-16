/* ============================================================
   BRAMANA — Service Worker v2 (Arquitectura Single-File)
   Estrategia: Cache-First para index.html y SVGs;
   Network-Fallback con caché dinámica para Firebase/APIs;
   Background Sync con IndexedDB nativo.
   ============================================================ */

const STATIC_CACHE = 'bramana-static-v2';
const DYNAMIC_CACHE = 'bramana-dynamic-v2';

// Solo archivos reales de tu estructura single-file
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/bramana-hero.svg',
  './assets/bramana-cards.svg',
  './assets/bramana-analytics.svg',
  './assets/bramana-michi-states.svg',
  './assets/bramana-architecture.svg'
];

// Instalación resiliente
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(async (cache) => {
      await Promise.allSettled(
        STATIC_ASSETS.map((url) =>
          cache.add(url).catch((err) => console.warn('[SW] Recurso omitido:', url, err))
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// Activación: eliminar cachés viejas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== STATIC_CACHE && key !== DYNAMIC_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Interceptar peticiones
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (!url.protocol.startsWith('http')) return;

  // Estrategia 1: Cache-First para index.html, manifest y assets locales
  if (url.origin === self.location.origin && request.method === 'GET') {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const clone = response.clone();
              caches.open(STATIC_CACHE).then((cache) => cache.put(request, clone));
            }
            return response;
          })
          .catch(() => {
            if (request.mode === 'navigate') {
              return caches.match('./index.html');
            }
            return new Response('Sin conexion', { status: 503 });
          });
      })
    );
    return;
  }

  // Estrategia 2: Network-Fallback para peticiones externas (Firebase / CDNs)
  if (request.method === 'GET') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(DYNAMIC_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Peticiones de escritura (POST/PUT/DELETE) sin conexión
  event.respondWith(
    fetch(request).catch(() =>
      new Response(JSON.stringify({ error: 'offline', queued: true }), {
        status: 202,
        headers: { 'Content-Type': 'application/json' }
      })
    )
  );
});

// Background Sync con transacciones nativas de IndexedDB
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-transactions') {
    event.waitUntil(flushPendingSync());
  }
});

async function flushPendingSync() {
  try {
    const db = await openDB();
    const pending = await getAllFromStore(db, 'pending-sync');
    for (const item of pending) {
      const res = await fetch(item.url, {
        method: item.method,
        headers: { 'Content-Type': 'application/json' },
        body: item.body
      });
      if (res.ok) {
        await deleteFromStore(db, 'pending-sync', item.id);
      }
    }
  } catch (err) {
    console.error('[SW] Background sync fallo:', err);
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

function getAllFromStore(db, storeName) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function deleteFromStore(db, storeName, id) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const req = tx.objectStore(storeName).delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}