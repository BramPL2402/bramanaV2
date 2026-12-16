/* ============================================================
   BRAMANA — Autenticación dual: Firebase Auth + PIN local
   Resiliente: funciona incluso si Firebase no está configurado.
   ============================================================ */

import { store } from './store.js';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail
} from '../services/firebaseAuth.js';
import { pinManager } from './pin.js';

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutos

let authUnsub = null;
let _authCb = null;

export const authManager = {
  isInitialized: false,
  firebaseReady: false,

  async init() {
    if (this.isInitialized) return;
    try {
      authUnsub = onAuthStateChanged(auth, (user) => {
        store.set('user', user);
        if (_authCb) _authCb(user);
      });
      this.firebaseReady = true;
    } catch (err) {
      console.warn('Firebase no configurado, modo demo activado:', err.message);
      this.firebaseReady = false;
      // Modo demo: usuario simulado para poder navegar la UI
      store.set('user', { uid: 'demo-user', email: 'demo@bramana.app', displayName: 'Bram' });
      if (_authCb) _authCb(store.get('user'));
    }
    this.isInitialized = true;
  },

  onAuthStateChange(cb) {
    _authCb = cb;
  },

  async login(email, password) {
    if (!this.firebaseReady) {
      // Modo demo: aceptar cualquier credencial
      await new Promise((r) => setTimeout(r, 800));
      store.set('user', { uid: 'demo-user', email, displayName: email.split('@')[0] });
      return { success: true, user: store.get('user') };
    }
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: cred.user };
    } catch (err) {
      return { success: false, error: this.mapFirebaseError(err) };
    }
  },

  async register(email, password) {
    if (!this.firebaseReady) {
      await new Promise((r) => setTimeout(r, 800));
      store.set('user', { uid: 'demo-user', email, displayName: email.split('@')[0] });
      return { success: true, user: store.get('user') };
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      return { success: true, user: cred.user };
    } catch (err) {
      return { success: false, error: this.mapFirebaseError(err) };
    }
  },

  async resetPassword(email) {
    if (!this.firebaseReady) {
      await new Promise((r) => setTimeout(r, 600));
      return { success: true };
    }
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (err) {
      return { success: false, error: this.mapFirebaseError(err) };
    }
  },

  async signOut() {
    if (this.firebaseReady) {
      try {
        await signOut(auth);
      } catch (err) {
        return { success: false, error: err.message };
      }
    }
    store.set('isUnlocked', false);
    store.set('user', null);
    return { success: true };
  },

  /* ── Capa PIN local ──────────────────────────────────── */

  async setupPIN(pin) {
    return pinManager.setup(pin);
  },

  async verifyPIN(pin) {
    // Verificar bloqueo por intentos
    const lockedUntil = localStorage.getItem('bramana:pinLockedUntil');
    if (lockedUntil && Date.now() < parseInt(lockedUntil, 10)) {
      const remaining = Math.ceil((parseInt(lockedUntil, 10) - Date.now()) / 1000 / 60);
      return {
        success: false,
        locked: true,
        remainingMinutes: remaining,
        error: `PIN bloqueado por ${remaining} minuto(s). Intenta más tarde o usa recuperación.`
      };
    }

    const valid = await pinManager.validate(pin);

    if (valid) {
      localStorage.removeItem('bramana:pinAttempts');
      store.set('isUnlocked', true);
      return { success: true };
    }

    // Incrementar intentos fallidos
    let attempts = parseInt(localStorage.getItem('bramana:pinAttempts') || '0', 10) + 1;
    localStorage.setItem('bramana:pinAttempts', String(attempts));

    if (attempts >= MAX_ATTEMPTS) {
      const until = Date.now() + LOCKOUT_MS;
      localStorage.setItem('bramana:pinLockedUntil', String(until));
      return {
        success: false,
        locked: true,
        remainingMinutes: 15,
        error: `Demasiados intentos. PIN bloqueado por 15 minutos.`
      };
    }

    return {
      success: false,
      attemptsRemaining: MAX_ATTEMPTS - attempts,
      error: `PIN incorrecto. Te quedan ${MAX_ATTEMPTS - attempts} intento(s).`
    };
  },

  isUnlocked() {
    return store.get('isUnlocked') === true;
  },

  hasPIN() {
    return !!localStorage.getItem('bramana:pinHash');
  },

  mapFirebaseError(err) {
    const map = {
      'auth/user-not-found': 'Usuario no encontrado.',
      'auth/wrong-password': 'Contraseña incorrecta.',
      'auth/email-already-in-use': 'El correo ya está registrado.',
      'auth/weak-password': 'La contraseña es demasiado débil.',
      'auth/invalid-email': 'Correo electrónico inválido.',
      'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde.',
      'auth/network-request-failed': 'Sin conexión a internet.'
    };
    return map[err.code] || err.message || 'Error de autenticación.';
  }
};