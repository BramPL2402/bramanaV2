/* ============================================================
   BRAMANA — Sincronización local ↔ Firestore (cola offline)
   ============================================================ */

import { store } from './store.js';
import { firestore } from '../services/firestore.js';

const COLLECTIONS = ['accounts', 'categories', 'transactions', 'budgets', 'schedules', 'notes'];
const PENDING_KEY = 'bramana:syncQueue';

let isOnline = navigator.onLine;

export const sync = {
  isOnline() {
    return isOnline;
  },

  setOnline(val) {
    isOnline = val;
    if (val) this.flush();
  },

  /* Encolar operación pendiente */
  enqueue(collectionName, op, payload) {
    const queue = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
    queue.push({
      id: crypto.randomUUID(),
      collection: collectionName,
      op, // 'create' | 'update' | 'delete'
      payload,
      timestamp: Date.now()
    });
    localStorage.setItem(PENDING_KEY, JSON.stringify(queue));
  },

  /* Procesar cola pendiente cuando hay conexión */
  async flush() {
    if (!isOnline) return;
    const queue = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
    if (queue.length === 0) return;

    for (const item of queue) {
      try {
        switch (item.op) {
          case 'create':
            await firestore.add(`${item.collection}/${store.get('user').uid}`, item.payload);
            break;
          case 'update':
            await firestore.update(`${item.collection}/${store.get('user').uid}/${item.payload.id}`, item.payload);
            break;
          case 'delete':
            await firestore.remove(`${item.collection}/${store.get('user').uid}/${item.payload.id}`);
            break;
        }
      } catch (err) {
        console.error(`Sync falló para ${item.op} ${item.collection}:`, err);
      }
    }

    localStorage.removeItem(PENDING_KEY);
  }
};

window.addEventListener('online', () => {
  isOnline = true;
  sync.flush();
});
window.addEventListener('offline', () => {
  isOnline = false;
});