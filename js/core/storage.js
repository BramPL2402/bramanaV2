/* ============================================================
   BRAMANA — Almacenamiento local cifrado (IndexedDB)
   Lectura/escritura rápida offline. Datos cifrados con clave del PIN.
   ============================================================ */

import { cryptoService } from '../services/crypto.js';

const DB_NAME = 'bramana-local';
const DB_VERSION = 1;
const STORE_NAME = 'data';

let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

export const storage = {
  async save(key, data, pin) {
    const db = await openDB();
    const payload = {
      id: key,
      data,
      updatedAt: Date.now()
    };
    let toStore = payload;
    if (pin) {
      toStore = { ...payload, encrypted: true };
      toStore.ciphertext = await cryptoService.encrypt(JSON.stringify(data), pin);
      delete toStore.data;
    }
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(toStore);
      req.onsuccess = () => resolve(key);
      req.onerror = () => reject(req.error);
    });
  },

  async load(key, pin) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = (e) => {
        const item = e.target.result;
        if (!item) return resolve(null);
        if (item.encrypted && pin) {
          try {
            const plain = cryptoService.decrypt(item.ciphertext, pin);
            return resolve(JSON.parse(plain));
          } catch (err) {
            return reject(new Error('No se pudo descifrar el dato local.'));
          }
        }
        resolve(item.data || null);
      };
      req.onerror = () => reject(req.error);
    });
  },

  async remove(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  },

  async clear() {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.clear();
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }
};