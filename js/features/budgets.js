/* ============================================================
   BRAMANA — Presupuestos y Metas ("sobres")
   Tarjetas con barra de progreso SVG y selector de color.
   ============================================================ */

export const budgets = {
  data: {
    tabs: ['Presupuestos', 'Metas'],
    activeTab: 0,
    items: [
      { id: 'b1', name: 'Supermercado', type: 'budget', target: 500, current: 340, color: '#F43F5E', deadline: '2026-12-31', icon: '🛒' },
      { id: 'b2', name: 'Ahorro Vacaciones', type: 'goal', target: 1200, current: 480, color: '#10B981', deadline: '2027-06-30', icon: '🏖️' },
      { id: 'b3', name: 'Transporte', type: 'budget', target: 150, current: 95, color: '#7C3AED', deadline: '2026-12-31', icon: '🚇' }
    ]
  },

  mount() {
    this.render();
    this.bindTabs();
  },

  render() {
    const container = document.getElementById('view-budgets');
    container.innerHTML = `
      <div class="budgets-tabs" id="budgets-tabs">
        ${this.data.tabs.map((t, i) =>
          `<button class="tab-btn ${i === this.data.activeTab ? 'active' : ''}" data-tab="${i}">${t}</button>`
        ).join('')}
      </div>
      <div class="budget-grid" id="budget-grid"></div>
    `;

    this.renderItems();
  },

  bindTabs() {
    const container = document.getElementById('budgets-tabs');
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      this.data.activeTab = parseInt(btn.getAttribute('data-tab'), 10);
      container.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      this.renderItems();
    });
  },

  renderItems() {
    const container = document.getElementById('budget-grid');
    const pct = (item) => Math.min(100, Math.round((item.current / item.target) * 100));

    container.innerHTML = this.data.items
      .filter((it) => it.type === (this.data.activeTab === 0 ? 'budget' : 'goal'))
      .map((it) => {
        const percentage = pct(it);
        const completed = percentage >= 100;
        return `
          <div class="progress-card">
            <div class="progress-header">
              <div class="progress-title">${it.icon} ${it.name}</div>
              <div class="progress-percent">${percentage}%</div>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style="width:0%;transition-width:${percentage}%;background:${it.color}"></div>
            </div>
            <div class="progress-footer">
              <span>$${it.current.toFixed(2)} / $${it.target.toFixed(2)}</span>
              <span class="small">${it.deadline}</span>
            </div>
            ${completed ? '<div class="badge badge-success">Completado</div>' : ''}
          </div>
        `;
      }).join('') || '<p class="small">Sin elementos en esta categoría.</p>';

    // Animar barras de progreso tras render
    requestAnimationFrame(() => {
      document.querySelectorAll('.progress-fill').forEach((fill) => {
        const target = fill.getAttribute('transition-width');
        if (target) fill.style.width = target + '%';
      });
    });
  }
};