/* ============================================================
   BRAMANA — Placeholders skeleton (fondo #161224)
   ============================================================ */

export const skeletons = {
  container: null,

  init(containerId) {
    this.container = document.getElementById(containerId);
  },

  show(count = 3) {
    if (!this.container) return;
    this.container.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const skel = document.createElement('div');
      skel.className = 'skeleton skeleton-card';
      skel.innerHTML = `
        <div class="skeleton-text wide" style="height:24px;margin-bottom:12px;"></div>
        <div class="skeleton-text medium" style="height:32px;margin-bottom:8px;"></div>
        <div class="skeleton-text" style="height:16px;width:80%;"></div>
      `;
      this.container.appendChild(skel);
    }
  },

  hide() {
    if (!this.container) return;
    this.container.innerHTML = '';
  }
};