/* ============================================================
   BRAMANA — Dashboard Ejecutivo (premium)
   KPIs animados, banner salud, resumen rápido, donut SVG nativo.
   ============================================================ */

import { store } from '../core/store.js';
import { animateNumber } from '../ui/counters.js';
import { formatMoney, getMonthLabel } from '../utils/format.js';
import { michi } from '../ui/michi.js';

export const dashboard = {
  data: {
    balance: 0,
    incomeMonth: 0,
    expenseMonth: 0,
    transactions: [],
    categories: []
  },

  mount() {
    this.render();
    this.loadData();
  },

  async loadData() {
    const user = store.get('user');
    if (!user) return;

    const kpis = document.getElementById('dashboard-kpis');
    if (kpis) {
      kpis.innerHTML = `
        <div class="skeleton skeleton-card stagger-1"></div>
        <div class="skeleton skeleton-card stagger-2"></div>
        <div class="skeleton skeleton-card stagger-3"></div>
      `;
    }

    await new Promise((r) => setTimeout(r, 500));

    // Datos de demo realistas
    const now = new Date();
    this.data = {
      balance: 8450.75,
      incomeMonth: 12500.00,
      expenseMonth: 4049.25,
      transactions: [
        { id: '1', title: 'Salario mensual', amount: 8500, type: 'income', date: now.toISOString().split('T')[0], category: 'Trabajo', icon: '💼' },
        { id: '2', title: 'Supermercado', amount: 320.45, type: 'expense', date: now.toISOString().split('T')[0], category: 'Alimentación', icon: '🛒' },
        { id: '3', title: 'Netflix + Spotify', amount: 18.98, type: 'expense', date: now.toISOString().split('T')[0], category: 'Ocio', icon: '🎬' },
        { id: '4', title: 'Combustible', amount: 55.00, type: 'expense', date: now.toISOString().split('T')[0], category: 'Transporte', icon: '⛽' },
        { id: '5', title: 'Freelance diseño', amount: 1200, type: 'income', date: new Date(Date.now() - 86400000).toISOString().split('T')[0], category: 'Trabajo', icon: '💼' },
        { id: '6', title: 'Renta apartamento', amount: 2800, type: 'expense', date: new Date(Date.now() - 172800000).toISOString().split('T')[0], category: 'Vivienda', icon: '🏠' }
      ],
      categories: [
        { name: 'Vivienda', amount: 2800, color: '#F43F5E', pct: 0 },
        { name: 'Alimentación', amount: 950, color: '#F59E0B', pct: 0 },
        { name: 'Ocio', amount: 210, color: '#A855F7', pct: 0 },
        { name: 'Transporte', amount: 140, color: '#7C3AED', pct: 0 },
        { name: 'Servicios', amount: 180, color: '#10B981', pct: 0 }
      ]
    };

    // Calcular porcentajes
    const totalExp = this.data.categories.reduce((s, c) => s + c.amount, 0);
    this.data.categories.forEach((c) => { c.pct = Math.round((c.amount / totalExp) * 100); });

    this.renderKPIs();
    this.renderHealthBanner();
    this.renderSummary();
    this.renderDonut();
  },

  render() {
    const container = document.getElementById('view-dashboard');
    const now = new Date();
    const greeting = this.getGreeting();
    const monthLabel = getMonthLabel(now);
    const dayLabel = now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

    container.innerHTML = `
      <div class="dashboard-header">
        <div class="greeting">${greeting}, Bram</div>
        <div class="greeting-date">${dayLabel} • ${monthLabel}</div>
      </div>

      <div class="health-banner healthy banner-glow" id="health-banner">
        <span style="font-size:var(--text-lg)">💚</span>
        <span>Tu salud financiera es positiva este mes. Estás ${formatMoney(this.data.incomeMonth - this.data.expenseMonth)} por encima de tus gastos.</span>
      </div>

      <div class="dashboard-kpis" id="dashboard-kpis"></div>

      <div class="dashboard-summary">
        <div class="summary-card">
          <h3>📅 Próximos pagos</h3>
          <div id="upcoming-payments" class="transaction-list"></div>
        </div>
        <div class="summary-card">
          <h3>🕒 Movimientos de hoy</h3>
          <div id="today-transactions" class="transaction-list"></div>
        </div>
      </div>

      <div class="summary-card distribution-card">
        <h3>📊 Distribución de gastos</h3>
        <div class="distribution-donut" id="donut-container"></div>
        <div class="distribution-legend" id="donut-legend"></div>
      </div>
    `;
  },

  renderKPIs() {
    const container = document.getElementById('dashboard-kpis');
    container.innerHTML = `
      <div class="kpi-card stagger-1">
        <div class="kpi-icon">💰</div>
        <div class="kpi-content">
          <div class="kpi-label">Saldo Disponible</div>
          <div class="kpi-value money count-anim" id="kpi-balance">$0.00</div>
        </div>
      </div>
      <div class="kpi-card stagger-2">
        <div class="kpi-icon">📥</div>
        <div class="kpi-content">
          <div class="kpi-label">Ingresos del Mes</div>
          <div class="kpi-value money count-anim" id="kpi-income">$0.00</div>
        </div>
      </div>
      <div class="kpi-card stagger-3">
        <div class="kpi-icon">📤</div>
        <div class="kpi-content">
          <div class="kpi-label">Gastos del Mes</div>
          <div class="kpi-value money count-anim" id="kpi-expense">$0.00</div>
        </div>
      </div>
    `;

    const balEl = document.getElementById('kpi-balance');
    const incEl = document.getElementById('kpi-income');
    const expEl = document.getElementById('kpi-expense');

    // Animar números con delay escalonado
    setTimeout(() => animateNumber(balEl, 0, this.data.balance, 900), 100);
    setTimeout(() => animateNumber(incEl, 0, this.data.incomeMonth, 900), 200);
    setTimeout(() => animateNumber(expEl, 0, this.data.expenseMonth, 900), 300);
  },

  renderHealthBanner() {
    const banner = document.getElementById('health-banner');
    const healthy = this.data.incomeMonth > this.data.expenseMonth;
    const diff = this.data.incomeMonth - this.data.expenseMonth;
    banner.className = `health-banner ${healthy ? 'healthy' : 'danger'} banner-glow`;
    banner.innerHTML = healthy
      ? `<span style="font-size:var(--text-lg)">💚</span><span>Salud financiera positiva. Tienes ${formatMoney(diff)} disponibles este mes.</span>`
      : `<span style="font-size:var(--text-lg)">⚠️</span><span>Atención: tus gastos superan a tus ingresos por ${formatMoney(Math.abs(diff))}.</span>`;
  },

  renderSummary() {
    const upcoming = document.getElementById('upcoming-payments');
    const today = document.getElementById('today-transactions');
    const todayStr = new Date().toISOString().split('T')[0];

    upcoming.innerHTML = this.data.transactions
      .filter((t) => t.type === 'expense')
      .slice(0, 3)
      .map((t, i) => `
        <div class="transaction-item stagger-${i + 1}">
          <div class="tx-icon">${t.icon}</div>
          <div class="tx-content">
            <div class="tx-title">${t.title}</div>
            <div class="tx-sub">${t.category} • ${t.date}</div>
          </div>
          <div class="tx-amount expense">-${formatMoney(t.amount)}</div>
        </div>
      `).join('') || '<p class="small">Sin pagos próximos.</p>';

    today.innerHTML = this.data.transactions
      .filter((t) => t.date === todayStr)
      .map((t, i) => `
        <div class="transaction-item stagger-${i + 1}">
          <div class="tx-icon">${t.icon}</div>
          <div class="tx-content">
            <div class="tx-title">${t.title}</div>
            <div class="tx-sub">${t.category}</div>
          </div>
          <div class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '-'}${formatMoney(t.amount)}</div>
        </div>
      `).join('') || '<p class="small">Sin movimientos hoy.</p>';
  },

  renderDonut() {
    const container = document.getElementById('donut-container');
    const legend = document.getElementById('donut-legend');
    const total = this.data.categories.reduce((s, c) => s + c.amount, 0);

    const cx = 80, cy = 80, r = 62, sw = 16;
    const circumference = 2 * Math.PI * r;

    let currentOffset = 0;
    const svgPaths = this.data.categories.map((cat) => {
      const pct = cat.amount / total;
      const dash = pct * circumference;
      const path = `
        <path
          class="svg-draw"
          d="M ${cx} ${cy} m -${r} 0 a ${r} ${r} 0 1 1 ${2 * r} 0 a ${r} ${r} 0 1 1 ${-2 * r} 0"
          fill="none"
          stroke="${cat.color}"
          stroke-width="${sw}"
          stroke-dasharray="${dash} ${circumference - dash}"
          stroke-dashoffset="${currentOffset}"
          stroke-linecap="round"
        />
      `;
      currentOffset += dash;
      return path;
    }).join('');

    container.innerHTML = `
      <svg viewBox="0 0 160 160" class="donut-svg">
        ${svgPaths}
        <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="17" font-weight="bold" fill="var(--color-text-primary)">
          ${formatMoney(total)}
        </text>
        <text x="${cx}" y="${cy + 24}" text-anchor="middle" font-size="11" fill="var(--color-text-muted)">
          Gastos mes
        </text>
      </svg>
    `;

    legend.innerHTML = this.data.categories.map((cat) => `
      <div class="legend-item">
        <div class="legend-color" style="background:${cat.color}"></div>
        <span>${cat.name}</span>
        <span style="margin-left:auto">${cat.pct}%</span>
      </div>
    `).join('');
  },

  getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Buenos días';
    if (h < 20) return 'Buenas tardes';
    return 'Buenas noches';
  }
};