/* ============================================================
   BRAMANA — Event bus ligero (pub/sub)
   ============================================================ */

const events = {};

export const eventBus = {
  on(event, cb) {
    if (!events[event]) events[event] = new Set();
    events[event].add(cb);
    return () => {
      events[event].delete(cb);
    };
  },

  off(event, cb) {
    if (!events[event]) return;
    events[event].delete(cb);
  },

  emit(event, data) {
    if (!events[event]) return;
    events[event].forEach((cb) => {
      try { cb(data); } catch (e) { console.error('Event bus error:', e); }
    });
  }
};