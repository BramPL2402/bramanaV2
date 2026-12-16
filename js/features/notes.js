/* ============================================================
   BRAMANA — Apuntes Financieros
   Buscador, filtros por categoría, lista de notas.
   ============================================================ */

export const notes = {
  data: {
    categories: ['Facturas', 'Ingresos', 'Ahorro', 'Deudas', 'General'],
    notes: [
      { id: 'n1', title: 'Recordar reembolso', content: 'Pagar factura de electricidad antes del corte', category: 'Facturas', date: new Date().toISOString().split('T')[0] },
      { id: 'n2', title: 'Revisar suscripciones', content: 'Cancelar servicios no utilizados este mes', category: 'General', date: new Date(Date.now() - 86400000).toISOString().split('T')[0] }
    ],
    filter: 'todos'
  },

  mount() {
    this.render();
    this.bindSearch();
    this.bindFilters();
    this.renderList();
  },

  render() {
    const container = document.getElementById('view-notes');
    container.innerHTML = `
      <div class="notes-search">
        <input type="text" id="notes-search" placeholder="Buscar notas..." />
      </div>
      <div class="tx-filters" id="notes-filters"></div>
      <div class="notes-list" id="notes-list"></div>
    `;
  },

  bindSearch() {
    document.getElementById('notes-search').addEventListener('input', (e) => {
      this.renderList(e.target.value);
    });
  },

  bindFilters() {
    const container = document.getElementById('notes-filters');
    const filters = ['todos', ...this.data.categories];
    container.innerHTML = filters.map((f) =>
      `<button class="filter-pill ${this.data.filter === f ? 'active' : ''}" data-filter="${f}">${f}</button>`
    ).join('');

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      this.data.filter = btn.getAttribute('data-filter');
      container.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      this.renderList(document.getElementById('notes-search').value);
    });
  },

  renderList(search = '') {
    const container = document.getElementById('notes-list');
    const q = search.toLowerCase();
    const filtered = this.data.notes.filter((n) => {
      const matchSearch = n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
      const matchFilter = this.data.filter === 'todos' || n.category === this.data.filter;
      return matchSearch && matchFilter;
    });

    container.innerHTML = filtered.map((n) => `
      <div class="note-item">
        <div class="note-content">
          <div class="note-title">${n.title}</div>
          <div class="note-date">${n.category} • ${n.date}</div>
        </div>
        <div style="font-size:var(--text-xs);color:var(--color-text-muted)">${n.content}</div>
      </div>
    `).join('') || '<p class="small">Sin notas encontradas.</p>';
  }
};