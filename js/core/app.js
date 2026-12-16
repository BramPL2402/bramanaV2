/* ============================================================
   BRAMANA — Bootstrap de la aplicación
   Ciclo de vida, tema, modo discreto, online/offline.
   ============================================================ */

import { store } from './store.js';
import { router } from './router.js';
import { authManager } from './auth.js';
import { initAuthUI } from './auth-ui.js';
import './routes.js';

export async function initApp() {
  // 1. Inicializar store
  store.init({
    theme: 'dark',
    discreet: false,
    user: null,
    isUnlocked: false,
    online: navigator.onLine
  });

  // 2. Tema desde store o sistema
  const savedTheme = store.get('theme') || 'dark';
  applyTheme(savedTheme);

  // 3. Modo discreto
  const discreet = store.get('discreet') === true;
  applyDiscreet(discreet);

  // 4. Estado de conexión
  window.addEventListener('online', () => {
    store.set('online', true);
    showToast('Conexión restaurada', 'success');
  });
  window.addEventListener('offline', () => {
    store.set('online', false);
    showToast('Sin conexión — trabajando offline', 'warning');
  });

  // 5. Inicializar Firebase Auth (no bloqueante — la UI se renderiza igual)
  authManager.init().catch(() => {});

  // 6. Inicializar UI de autenticación (login + PIN + Michi)
  initAuthUI();

  // 7. Observador de autenticación Firebase
  authManager.onAuthStateChange((user) => {
    store.set('user', user);
    if (user) {
      const hasPin = localStorage.getItem('bramana:pinHash');
      if (!hasPin) {
        router.navigate('/login');
      } else {
        router.navigate('/pin');
      }
    } else {
      router.navigate('/login');
    }
  });

  // 8. Iniciar router
  router.init();

  // 9. Cerrar sesión global
  window.addEventListener('bramana:logout', () => {
    authManager.signOut();
  });
}

/* ── Temas ───────────────────────────────────────────────── */

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#F8F5FD' : '#0D0A14');
  }
}

export function setTheme(theme) {
  store.set('theme', theme);
  applyTheme(theme);
}

export function toggleDiscreet() {
  const next = !store.get('discreet');
  store.set('discreet', next);
  applyDiscreet(next);
  showToast(next ? 'Modo discreto activado' : 'Modo discreto desactivado', 'info');
}

function applyDiscreet(enabled) {
  document.documentElement.setAttribute('data-discreet', enabled ? 'true' : 'false');
}

/* ── Toast notifications ─────────────────────────────────── */

export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  const colors = {
    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
    danger: 'var(--color-danger)',
    info: 'var(--color-accent)'
  };

  toast.style.cssText = `
    position: fixed;
    bottom: env(safe-area-inset-bottom, 96px);
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    padding: var(--space-4) var(--space-6);
    border-radius: var(--radius-xl);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    color: var(--color-text-primary);
    box-shadow: var(--shadow-lg);
    font-size: var(--text-sm);
    z-index: var(--z-toast);
    opacity: 0;
    transition: opacity var(--transition-base), transform var(--transition-base);
    pointer-events: none;
    border-left: 4px solid ${colors[type] || colors.info};
  `;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}