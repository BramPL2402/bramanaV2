/* ============================================================
   BRAMANA — Utilidades de animación (contadores numéricos)
   ============================================================ */

export const animatedCounter = {
  animate(element, start, end, duration = 600, prefix = '', suffix = '') {
    if (!element) return;
    const startTime = performance.now();
    const diff = end - start;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = start + diff * ease;
      element.textContent = `${prefix}${current.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  },

  formatMoney(value, currency = 'USD') {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }
};