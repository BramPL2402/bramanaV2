/* ============================================================
   BRAMANA — Validadores
   ============================================================ */

export function validatePIN(pin) {
  return /^\d{4}$/.test(pin);
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateAmount(amount) {
  const n = parseFloat(amount);
  return !isNaN(n) && n > 0;
}

export function validateRequired(value) {
  return value !== null && value !== undefined && value !== '';
}