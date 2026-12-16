/* ============================================================
   BRAMANA — Gestión de Transacciones (premium)
   Formulario rápido, lista con filtros, colores semánticos.
   ============================================================ */

import { store } from '../core/store.js';
import { formatMoney, formatDate, formatTime } from '../utils/format.js';
import { showToast } from '../core/app.js';
import { michi } from '../ui/michi.js';

export const transactions = {
  data: {
    accounts: [
      { id: 'acc1', name: 'Efectivo', type: 'cash', balance: 850, color: '#10B981', icon: '💵' },
      { id: 'acc2', name: 'Débito', type: 'debit', balance: 3200, color: '#7C3AED', icon: '💳' },
      { id: 'acc3', name: 'Crédito', type: 'credit', balance: -650, color: '#F43F5E', icon: '💳' },
      { id: 'acc4', name: 'Ahorro', type: 'savings', balance: 4800, color: '#F59E0B', icon: '🏦' }
    ],
    categories: [
      { id: 'cat1', name: 'Alimentación', type: 'expense', color: '#F43F5E', icon: '🛒' },
      { id: 'cat2', name: 'Transporte', type: 'expense', color: '#7C3AED', icon: '⛽' },
      { id: 'cat3', name: 'Salario', type: 'income', color: '#10B981', icon: '💼' },
      { id: 'cat4', name: 'Ocio', type: 'expense', color: '#F59E0B', icon: '🎬' },
      { id: 'cat5', name: 'Servicios', type: 'expense', color: '#A855F7', icon: '💡' },
      { id: 'cat6', name: 'Salud', type: 'expense', color: '#EC4899', icon: '💊' }
    ],
    transactions: [
      { id: 't1', accountId: 'acc2', categoryId: 'cat3', type: 'income', amount: 8500, date: new Date().toISOString().split('T')[0], time: '09:00', note: 'Salario noviembre', status: 'settled' },
      { id: 't2', accountId: 'acc2', categoryId: 'cat1', type: 'expense', amount: 320.45, date: new Date().toISOString().split('T')[0], time: '13:15', note: 'Supermercado semanal', status: 'settled' },
      { id: 't3', accountId: 'acc3', categoryId: 'cat4', type: 'expense', amount: 18.98, date: new Date().toISOString().split('T')[0], time: '14:02', note: 'Streaming mensual', status: 'settled' },
      { id: 't4', accountId: 'acc1', categoryId: 'cat2', type: 'expense', amount: 55.00, date: new Date(Date.now() - 86400000).toISOString().split('T')[0], time: '18:30', note: 'Combustible', status: 'settled' },
      { id: 't5', accountId: 'acc4', categoryId: 'cat3', type: 'income', amount: 1200, date: new Date(Date.now() - 172800000).toISOString().split('T')[0], time: '10:45', note: 'Proyecto freelance', status: 'settled' },
      { id: 't6', accountId: 'acc2', categoryId: 'cat5', type: 'expense', amount: 85.00, date: new Date(Date.now() - 259200000).toISOString().split('T')[0], time: '11:00', note: 'Electricidad', status: 'pending' }
    ]
  },

  mount() {
    this.render();
    this.bindForm();
    this.renderList();
  },

  render() {
    const container = document.getElementById('view-transactions');
    container.innerHTML = `
      <div class="transactions-form">
        <div class="input-group">
          <label>Monto</label>
          <input type="number" id="tx-amount" step="0.01" min="0" placeholder="0.00" />
        </div>
        <div class="input-group">
          <label>Cuenta</label>
          <select id="tx-account"></select>
        </div>
        <div class="input-group">
          <label>Categoría</label>
          <select id="tx-category"></select>
        </div>
        <div class="input-group">
          <label>Fecha</label>
          <input type="date" id="tx-date" value="${new Date().toISOString().split('T')[0]}" />
        </div>
        <div class="input-group">
          <label>Nota</label>
          <input type="text" id="tx-note" placeholder="Nota opcional" />
        </div>
        <button class="btn btn-primary btn-block" id="btn-add-tx">+ Añadir Movimiento</button>
      </div>

      <div class="tx-filters" id="tx-filters"></div>

      <div class="transaction-list" id="tx-list"></div>
    `;

    this.renderFilters();
    this.fillSelects();
  },

  fillSelects() {
    const accSel = document.getElementById('tx-account');
    const catSel = document.getElementById('tx-category');

    accSel.innerHTML = this.data.accounts.map((a) =>
      `<option value="${a.id}">${a.icon} ${a.name}</option>`
    ).join('');

    catSel.innerHTML = this.data.categories.map((c) =>
      `<option value="${c.id}">${c.icon} ${c.name}</option>`
    ).join('');
  },

  renderFilters() {
    const container = document.getElementById('tx-filters');
    const filters = [
      { id: 'all', label: 'Todos' },
      { id: 'income', label: 'Ingresos' },
      { id: 'expense', label: 'Gastos' },
      { id: 'pending', label: 'Pendientes' },
      { id: 'settled', label: 'Liquidados' }
    ];
    container.innerHTML = filters.map((f) =>
      `<button class="filter-pill ${f.id === 'all' ? 'active' : ''}" data-filter="${f.id}">${f.label}</button>`
    ).join('');

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      container.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      this.renderList(btn.getAttribute('data-filter'));
    });
  },

  bindForm() {
    const btn = document.getElementById('btn-add-tx');
    btn.addEventListener('click', () => {
      const amount = parseFloat(document.getElementById('tx-amount').value);
      const accountId = document.getElementById('tx-account').value;
      const categoryId = document.getElementById('tx-category').value;
      const date = document.getElementById('tx-date').value;
      const note = document.getElementById('tx-note').value.trim();

      if (!amount || amount <= 0) {
        showToast('Ingresa un monto válido', 'warning');
        return;
      }

      const cat = this.data.categories.find((c) => c.id === categoryId);
      const type = cat ? cat.type : 'expense';

      const tx = {
        id: crypto.randomUUID(),
        accountId,
        categoryId,
        type,
        amount,
        date,
        time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
        note,
        status: 'settled',
        createdAt: new Date().toISOString()
      };

      this.data.transactions.unshift(tx);
      this.renderList();

      // Limpiar formulario
      document.getElementById('tx-amount').value = '';
      document.getElementById('tx-note').value = '';

      // Feedback Michi
      michi.celebrate();
      showToast('Movimiento registrado', 'success');
    });
  },

  renderList(filter = 'all') {
    const container = document.getElementById('tx-list');
    let filtered = [...this.data.transactions];

    if (filter === 'income') filtered = filtered.filter((t) => t.type === 'income');
    if (filter === 'expense') filtered = filtered.filter((t) => t.type === 'expense');
    if (filter === 'pending') filtered = filtered.filter((t) => t.status === 'pending');
    if (filter === 'settled') filtered = filtered.filter((t) => t.status === 'settled');

    container.innerHTML = filtered.map((t, i) => {
      const cat = this.data.categories.find((c) => c.id === t.categoryId);
      const acc = this.data.accounts.find((a) => a.id === t.accountId);
      const sign = t.type === 'income' ? '+' : '-';
      const colorClass = t.type === 'income' ? 'income' : t.type === 'expense' ? 'expense' : 'transfer';

      return `
        <div class="transaction-item tap-active list-enter" style="animation-delay:${i * 60}ms">
          <div class="tx-icon">${cat ? cat.icon : '📄'}</div>
          <div class="tx-content">
            <div class="tx-title">${t.note || (cat ? cat.name : 'Movimiento')}</div>
            <div class="tx-sub">${acc ? acc.icon + ' ' + acc.name : ''} • ${formatDate(t.date)} ${formatTime(t.time)}</div>
          </div>
          <div class="tx-amount ${colorClass}">${sign}${formatMoney(t.amount)}</div>
          <span class="badge ${t.status === 'pending' ? 'badge-warning' : 'badge-success'}">
            ${t.status === 'pending' ? 'Pendiente' : 'Listo'}
          </span>
        </div>
      `;
    }).join('') || '<p class="small">Sin transacciones.</p>';
  }
};