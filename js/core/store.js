/* ============================================================
   BRAMANA — Store central reactivo (memoria + localStorage)
   ============================================================ */

const subscribers = new Map();

function getKey(key) {
  return `bramana:${key}`;
}

export const store = {
  state: {},

  init(initial = {}) {
    this.state = { ...initial };
    // Cargar persistencia ligera de localStorage si existe
    try {
      const raw = localStorage.getItem('bramana-state');
      if (raw) {
        const parsed = JSON.parse(raw);
        this.state = { ...this.state, ...parsed };
      }
    } catch (e) {
      console.warn('Store: no se pudo leer localStorage', e);
    }
  },

  get(key) {
    return this.state[key];
  },

  set(key, value) {
    this.state[key] = value;
    this.persist();
    this.notify(key, value);
  },

  patch(key, values) {
    const current = this.state[key] || {};
    const next = { ...current, ...values };
    this.state[key] = next;
    this.persist();
    this.notify(key, next);
  },

  subscribe(key, cb) {
    if (!subscribers.has(key)) subscribers.set(key, new Set());
    subscribers.get(key).add(cb);
    return () => {
      subscribers.get(key).delete(cb);
    };
  },

  notify(key, value) {
    const set = subscribers.get(key);
    if (set) {
      set.forEach((cb) => {
        try { cb(value); } catch (e) { console.error('Store subscriber error:', e); }
      });
    }
  },

  persist() {
    try {
      localStorage.setItem('bramana-state', JSON.stringify(this.state));
    } catch (e) {
      console.warn('Store: no se pudo persistir', e);
    }
  }
};