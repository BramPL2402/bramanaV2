/* ============================================================
   BRAMANA — Utilidades de formateo
   ============================================================ */

export function formatMoney(value, currency = 'USD') {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
}

export function formatDate(dateStr, locale = 'es-ES') {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  });
}

export function formatTime(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

export function parseMoney(str) {
  return parseFloat(str.replace(/[^\d.,]/g, '').replace(',', '.'));
}

export function getMonthLabel(date = new Date()) {
  return date.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
}