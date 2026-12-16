/* ============================================================
   BRAMANA — Control de navegación (sidebar / bottom nav)
   ============================================================ */

export const navigator = {
  init() {
    // Los eventos de clic en [data-route] se manejan en router.js
    // Aquí se puede agregar lógica adicional de navegación si es necesario
  },

  setActive(route) {
    document.querySelectorAll('.nav-item, .bottom-item').forEach((item) => {
      const active = item.getAttribute('data-route') === route;
      item.classList.toggle('nav-active', active);
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', active);
    });
  }
};