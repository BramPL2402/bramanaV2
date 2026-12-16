/* ============================================================
   BRAMANA — Gestión del PIN de 4 dígitos (capa local)
   ============================================================ */

import { cryptoService } from '../services/crypto.js';

const STORAGE_KEY = 'bramana:pinHash';
const SALT_KEY = 'bramana:pinSalt';

export const pinManager = {
  async setup(pin) {
    if (!/^\d{4}$/.test(pin)) {
      throw new Error('El PIN debe tener exactamente 4 dígitos numéricos.');
    }
    const { hash, salt } = await cryptoService.hashPIN(pin);
    localStorage.setItem(STORAGE_KEY, hash);
    localStorage.setItem(SALT_KEY, salt);
    localStorage.removeItem('bramana:pinAttempts');
    localStorage.removeItem('bramana:pinLockedUntil');
    return { success: true };
  },

  async validate(pin) {
    const storedHash = localStorage.getItem(STORAGE_KEY);
    const storedSalt = localStorage.getItem(SALT_KEY);
    if (!storedHash || !storedSalt) return false;
    return cryptoService.verifyHashPIN(pin, storedHash, storedSalt);
  },

  async change(currentPin, newPin) {
    const valid = await this.validate(currentPin);
    if (!valid) return { success: false, error: 'PIN actual incorrecto.' };
    await this.setup(newPin);
    return { success: true };
  },

  async reset() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SALT_KEY);
    localStorage.removeItem('bramana:pinAttempts');
    localStorage.removeItem('bramana:pinLockedUntil');
  },

  isConfigured() {
    return !!localStorage.getItem(STORAGE_KEY);
  }
};