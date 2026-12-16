/* ============================================================
   BRAMANA — Router SPA (hash-based, sin recarga)
   ============================================================ */

const views = new Map();
let currentRoute = null;

export const router = {
  routes: {},

  register(path, component) {
    views.set(path, component);
    this.routes[path] = component;
  },

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
    // Enlaces con data-route
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-route]');
      if (btn) {
        e.preventDefault();
        this.navigate(btn.getAttribute('data-route'));
      }
    });
  },

  handleRoute() {
    const hash = window.location.hash.slice(1) || '/dashboard';
    this.navigate(hash, { replace: true });
  },

  navigate(path, { replace = false } = {}) {
    if (path === currentRoute) return;
    currentRoute = path;

    if (!replace) {
      window.location.hash = path;
    }

    this.renderView(path);
  },

  async renderView(path) {
    // Ocultar todas las vistas
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.add('hidden');
      v.removeAttribute('aria-current');
    });

    const viewEl = document.getElementById(`view-${path.slice(1)}`) ||
                   document.querySelector(`[data-view="${path}"]`);

    if (viewEl) {
      viewEl.classList.remove('hidden');
      viewEl.setAttribute('aria-current', 'page');
      viewEl.classList.add('view-enter');
      setTimeout(() => viewEl.classList.remove('view-enter'), 300);
    }

    // Ejecutar controlador de vista si existe
    const comp = views.get(path);
    if (comp && typeof comp.mount === 'function') {
      comp.mount();
    } else if (comp && typeof comp.init === 'function') {
      comp.init();
    }

    // Actualizar navegación activa
    updateActiveNav(path);

    // Anunciar a lectores de pantalla
    announceRouteChange(path);
  }
};

function updateActiveNav(path) {
  // Sidebar
  document.querySelectorAll('.nav-item').forEach((item) => {
    const active = item.getAttribute('data-route') === path;
    item.classList.toggle('nav-active', active);
    item.setAttribute('aria-pressed', active);
  });
  // Bottom nav
  document.querySelectorAll('.bottom-item').forEach((item) => {
    const active = item.getAttribute('data-route') === path;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', active);
  });
}

function announceRouteChange(path) {
  const labels = {
    '/dashboard': 'Inicio',
    '/transactions': 'Movimientos',
    '/calendar': 'Calendario',
    '/budgets': 'Presupuestos',
    '/notes': 'Notas',
    '/settings': 'Ajustes',
    '/login': 'Inicio de sesión',
    '/pin': 'Desbloqueo'
  };
  const live = document.getElementById('route-announcer') || createAnnouncer();
  live.textContent = `Vista: ${labels[path] || path}`;
}

function createAnnouncer() {
  const el = document.createElement('div');
  el.id = 'route-announcer';
  el.className = 'sr-only';
  el.setAttribute('aria-live', 'polite');
  document.body.appendChild(el);
  return el;
}