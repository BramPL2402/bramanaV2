/* ============================================================
   BRAMANA — Calendario Financiero
   Tarjetas por día (semanal) + compromisos próximos.
   ============================================================ */

import { formatDate } from '../utils/format.js';

export const calendar = {
  data: {
    events: [
      { id: 'e1', title: 'Pago tarjeta crédito', amount: 120, date: new Date().toISOString().split('T')[0], type: 'expense' },
      { id: 'e2', title: 'Suscripción Spotify', amount: 10.99, date: new Date(Date.now() + 86400000).toISOString().split('T')[0], type: 'expense' },
      { id: 'e3', title: 'Corte de débito', amount: 0, date: new Date(Date.now() + 172800000).toISOString().split('T')[0], type: 'info' }
    ]
  },

  mount() {
    this.render();
  },

  render() {
    const container = document.getElementById('view-calendar');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Generar 7 días a partir de hoy
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      days.push(d);
    }

    container.innerHTML = `
      <div style="margin-bottom:var(--space-6)">
        <h2 style="font-size:var(--text-xl);margin-bottom:var(--space-2);color:var(--color-text-primary)">Calendario Financiero</h2>
        <p class="small">Vista semanal — compromisos y pagos programados</p>
      </div>

      <div class="calendar-week" id="calendar-week"></div>

      <div style="margin-top:var(--space-6)">
        <h3 style="font-size:var(--text-base);margin-bottom:var(--space-3);color:var(--color-text-primary)">Próximos compromisos</h3>
        <div class="calendar-upcoming" id="calendar-upcoming"></div>
      </div>
    `;

    this.renderWeek(days);
    this.renderUpcoming();
  },

  renderWeek(days) {
    const container = document.getElementById('calendar-week');
    const todayStr = new Date().toISOString().split('T')[0];

    container.innerHTML = days.map((d) => {
      const isToday = d.toISOString().split('T')[0] === todayStr;
      const dayEvents = this.data.events.filter((e) => e.date === d.toISOString().split('T')[0]);

      return `
        <div class="calendar-day ${isToday ? 'today' : ''}">
          <div class="day-name">${d.toLocaleDateString('es-ES', { weekday: 'short' })}</div>
          <div class="day-number">${d.getDate()}</div>
          <div class="day-events">
            ${dayEvents.map((e) => `
              <div style="font-size:var(--text-xs);color:var(--color-text-secondary);margin-bottom:2px">${e.title}</div>
              <div style="font-size:var(--text-xs);font-weight:bold;color:${e.type === 'expense' ? 'var(--color-danger)' : 'var(--color-accent)'}">
                ${e.type === 'expense' ? '-' : ''}${e.amount ? '$' + e.amount.toFixed(2) : '—'}
              </div>
            `).join('') || '<span style="color:var(--color-text-muted)">Sin eventos</span>'}
          </div>
        </div>
      `;
    }).join('');
  },

  renderUpcoming() {
    const container = document.getElementById('calendar-upcoming');
    const upcoming = this.data.events.slice(0, 5);
    container.innerHTML = upcoming.map((e) => `
      <div class="transaction-item">
        <div class="tx-icon">📅</div>
        <div class="tx-content">
          <div class="tx-title">${e.title}</div>
          <div class="tx-sub">${formatDate(e.date)}</div>
        </div>
        <div class="tx-amount ${e.type === 'expense' ? 'expense' : 'info'}">
          ${e.type === 'expense' ? '-' : ''}$${e.amount ? e.amount.toFixed(2) : '—'}
        </div>
      </div>
    `).join('');
  }
};