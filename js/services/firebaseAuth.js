/* ============================================================
   BRAMANA — Wrapper Firebase Auth
   Re-exporta auth y funciones desde firebase-config.js
   ============================================================ */

import {
  auth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail
} from '../firebase-config.js';

export {
  auth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail
};