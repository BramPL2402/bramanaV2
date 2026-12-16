/* ============================================================
   BRAMANA — Analítica SVG nativa (sin librerías)
   Donut distribución de gastos + línea evolución balance.
   ============================================================ */

import { formatMoney } from '../utils/format.js';

export const analytics = {
  data: {
    distribution: [
      { name: 'Alimentación', amount: 450, color: '#F43F5E' },
      { name: 'Transporte', amount: 120, color: '#7C3AED' },
      { name: 'Ocio', amount: 80, color: '#10B981' },
      { name: 'Servicios', amount: 200, color: '#F59E0B' }
    ],
    balanceHistory: [
      { month: 'Jul', balance: 3200 },
      { month: 'Ago', balance: 3800 },
      { month: 'Sep', balance: 3400 },
      { month: 'Oct', balance: 4100 },
      { month: 'Nov', balance: 4500 },
      { month: 'Dic', balance: 4850 }
    ]
  },

  mount() {
    this.render();
  },

  render() {
    const container = document.getElementById('view-analytics') || document.getElementById('view-settings');
    // Analytics se renderiza en una sección dentro de settings o vista propia
    container.innerHTML = `
      <div style="padding:var(--space-6)">
        <h2 style="font-size:var(--text-xl);margin-bottom:var(--space-6);color:var(--color-text-primary)">Analítica Financiera</h2>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-6)">
          <div class="summary-card">
            <h3 style="font-size:var(--text-base);margin-bottom:var(--space-4);color:var(--color-text-primary)">Distribución de Gastos</h3>
            <div id="analytics-donut" style="width:220px;height:220px;margin:0 auto"></div>
          </div>
          <div class="summary-card">
            <h3 style="font-size:var(--text-base);margin-bottom:var(--space-4);color:var(--color-text-primary)">Evolución de Balance</h3>
            <div id="analytics-line" style="width:100%;height:200px"></div>
          </div>
        </div>
      </div>
    `;

    this.renderDonut();
    this.renderLine();
  },

  renderDonut() {
    const container = document.getElementById('analytics-donut');
    if (!container) return;

    const total = this.data.distribution.reduce((s, c) => s + c.amount, 0);
    const cx = 110, cy = 110, r = 80, sw = 18;
    const circumference = 2 * Math.PI * r;

    let currentOffset = 0;
    const paths = this.data.distribution.map((cat) => {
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

    const legend = this.data.distribution.map((cat) => `
      <div class="legend-item" style="margin-top:var(--space-2)">
        <div class="legend-color" style="background:${cat.color}"></div>
        <span>${cat.name}</span>
        <span style="margin-left:auto">${Math.round((cat.amount / total) * 100)}%</span>
      </div>
    `).join('');

    container.innerHTML = `
      <svg viewBox="0 0 220 220">
        ${paths}
        <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="18" font-weight="bold" fill="var(--color-text-primary)">
          ${formatMoney(total)}
        </text>
      </svg>
      <div style="display:flex;flex-direction:column;gap:var(--space-2);margin-top:var(--space-4)">
        ${legend}
      </div>
    `;
  },

  renderLine() {
    const container = document.getElementById('analytics-line');
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = 200;
    const padding = 40;
    const maxBalance = Math.max(...this.data.balanceHistory.map((p) => p.balance));

    const points = this.data.balanceHistory.map((p, i) => {
      const x = padding + (i / (this.data.balanceHistory.length - 1)) * (width - 2 * padding);
      const y = height - padding - (p.balance / maxBalance) * (height - 2 * padding);
      return `${x},${y}`;
    }).join(' ');

    // Path de línea
    const pathD = this.data.balanceHistory.map((p, i) => {
      const x = padding + (i / (this.data.balanceHistory.length - 1)) * (width - 2 * padding);
      const y = height - padding - (p.balance / maxBalance) * (height - 2 * padding);
      return (i === 0 ? 'M' : 'L') + x + ' ' + y;
    }).join(' ');

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:100%">
        <polyline points="${points}" fill="none" stroke="var(--color-accent)" stroke-width="3" class="svg-draw" />
        <text x="20" y="30" font-size="12" fill="var(--color-text-muted)">Máx: $${maxBalance.toFixed(0)}</text>
        <text x="20" y="${height - 10}" font-size="12" fill="var(--color-text-muted)">Mín: $${Math.min(...this.data.balanceHistory.map(p => p.balance)).toFixed(0)}</text>
        ${this.data.balanceHistory.map((p, i) => {
          const x = padding + (i / (this.data.balanceHistory.length - 1)) * (width - 2 * padding);
          const y = height - padding - (p.balance / maxBalance) * (height - 2 * padding);
          return `<circle cx="${x}" cy="${y}" r="4" fill="var(--color-accent)" />`;
        }).join('')}
      </svg>
    `;
  }
};