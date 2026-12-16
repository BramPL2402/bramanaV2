/* ============================================================
   BRAMANA — UI de Autenticación (Login + PIN con Michi)
   ============================================================ */

import { store } from './store.js';
import { router } from './router.js';
import { authManager } from './auth.js';
import { michi } from '../ui/michi.js';
import { keypad } from '../ui/keypad.js';
import { showToast } from './app.js';

export function initAuthUI() {
  const loginOverlay = document.getElementById('auth-overlay');
  const pinOverlay = document.getElementById('pin-overlay');
  const loginForm = document.getElementById('login-form');
  const pinTitle = document.getElementById('pin-title');
  const pinSubtitle = document.getElementById('pin-subtitle');
  const pinError = document.getElementById('pin-error');
  const pinAttemptsDisplay = document.getElementById('pin-attempts');

  // ── Michi montado en login ─────────────────────────────
  michi.mount('michi-container');

  const showLogin = () => {
    loginOverlay.classList.remove('hidden');
    loginOverlay.classList.add('visible');
    pinOverlay.classList.remove('visible');
    pinOverlay.classList.add('hidden');
    michi.container = document.getElementById('michi-container');
    michi.renderSVG();
    michi.bindTracking();
    michi.setState('idle');
  };

  const showPin = () => {
    pinOverlay.classList.remove('hidden');
    pinOverlay.classList.add('visible');
    loginOverlay.classList.remove('visible');
    loginOverlay.classList.add('hidden');
    // Re-montar Michi en el contenedor del PIN
    michi.container = document.getElementById('michi-pin-container');
    michi.renderSVG();
    michi.bindTracking();
    michi.setState('idle');
    pinTitle.textContent = 'Desbloquear Bramana';
    pinSubtitle.textContent = 'Ingresa tu PIN de 4 dígitos';
    pinError.classList.add('hidden');
    keypad.clear();
  };

  const hideAll = () => {
    loginOverlay.classList.add('hidden');
    loginOverlay.classList.remove('visible');
    pinOverlay.classList.add('hidden');
    pinOverlay.classList.remove('visible');
  };

  const checkUnlock = () => {
    const user = store.get('user');
    const unlocked = store.get('isUnlocked');
    if (user && !unlocked) {
      showPin();
    } else if (unlocked) {
      hideAll();
    } else {
      showLogin();
    }
  };

  store.subscribe('isUnlocked', checkUnlock);
  store.subscribe('user', checkUnlock);
  // Ejecutar check inicial
  checkUnlock();

  // ── Login Firebase ─────────────────────────────────────
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    if (!email || !password) return showToast('Ingresa correo y contraseña', 'warning');

    michi.setState('eyes-covered');
    const btn = loginForm.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Autenticando...';
    btn.disabled = true;

    const res = await authManager.login(email, password);

    btn.textContent = originalText;
    btn.disabled = false;

    if (res.success) {
      michi.celebrate();
      setTimeout(() => hideAll(), 900);
      showToast('Bienvenido de vuelta', 'success');
    } else {
      michi.alert();
      showToast(res.error || 'Error al iniciar sesión', 'danger');
    }
  });

  // Registro
  document.getElementById('link-register')?.addEventListener('click', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    if (!email || !password) return showToast('Ingresa correo y contraseña', 'warning');
    authManager.register(email, password).then((res) => {
      if (res.success) {
        showToast('Cuenta creada. Configura tu PIN.', 'success');
      } else {
        showToast(res.error, 'danger');
      }
    });
  });

  // Recuperar contraseña
  document.getElementById('link-reset')?.addEventListener('click', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    if (!email) return showToast('Ingresa tu correo', 'warning');
    authManager.resetPassword(email).then((res) => {
      if (res.success) showToast('Correo de restablecimiento enviado', 'success');
      else showToast(res.error, 'danger');
    });
  });

  // ── Teclado PIN ────────────────────────────────────────
  keypad.mount('pin-keypad', async (pin) => {
    const res = await authManager.verifyPIN(pin);

    if (res.success) {
      michi.celebrate();
      store.set('isUnlocked', true);
      showToast('Desbloqueado', 'success');
    } else if (res.locked) {
      michi.alert();
      pinError.classList.remove('hidden');
      pinAttemptsDisplay.textContent = '0';
      showToast(res.error, 'danger');
      setTimeout(() => keypad.clear(), 800);
    } else {
      michi.alert();
      pinError.classList.remove('hidden');
      pinAttemptsDisplay.textContent = String(res.attemptsRemaining ?? 0);
      showToast(res.error, 'warning');
      keypad.clear();
    }
  });

  keypad.setOnRecover(() => {
    authManager.resetPassword(store.get('user')?.email || '').then((res) => {
      if (res.success) {
        showToast('Revisa tu correo para restablecer el acceso', 'info');
      } else {
        showToast(res.error, 'danger');
      }
    });
  });
}