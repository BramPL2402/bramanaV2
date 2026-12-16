/* ============================================================
   BRAMANA — Contadores numéricos animados para KPIs
   ============================================================ */

export function animateNumber(el, start, end, duration = 700, opts = {}) {
  const { prefix = '', suffix = '', decimals = 2 } = opts;
  if (!el) return;
  const startTime = performance.now();
  const diff = end - start;

  const step = (now) => {
    const elapsed = now - startTime;
    const p = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3); // ease-out
    const val = start + diff * ease;
    const formatted = new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: opts.currency || 'USD',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(val);
    el.textContent = `${prefix}${formatted}${suffix}`;
    if (p < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}