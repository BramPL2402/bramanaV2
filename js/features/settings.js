/* ============================================================
   BRAMANA — Configuración, Personalización y Respaldo
   Tema, moneda, modo discreto, categorías, exportación.
   ============================================================ */

import { store } from '../core/store.js';
import { setTheme, toggleDiscreet, showToast } from '../core/app.js';
import { authManager } from '../core/auth.js';

export const settings = {
  data: {
    themes: [
      { id: 'dark', name: 'Dark Purple (Insignia)', color: '#0D0A14' },
      { id: 'light', name: 'Modo Claro', color: '#F8F5FD' }
    ],
    currencies: ['USD', 'EUR', 'MXN', 'BRL', 'ARS'],
    accentColors: [
      { id: 'purple', name: 'Violeta', hex: '#7C3AED' },
      { id: 'emerald', name: 'Esmeralda', hex: '#10B981' },
      { id: 'crimson', name: 'Carmesí', hex: '#F43F5E' },
      { id: 'amber', name: 'Ámbar', hex: '#F59E0B' }
    ]
  },

  mount() {
    this.render();
    this.bindEvents();
  },

  render() {
    const discreet = store.get('discreet') === true;
    const theme = store.get('theme') || 'dark';

    const container = document.getElementById('view-settings');
    container.innerHTML = `
      <div class="settings-section">
        <h3>Apariencia</h3>
        <div class="settings-item">
          <label>Tema</label>
          <select id="settings-theme">
            ${this.data.themes.map((t) =>
              `<option value="${t.id}" ${t.id === theme ? 'selected' : ''}>${t.name}</option>`
            ).join('')}
          </select>
        </div>
        <div class="settings-item">
          <label>Color de acento</label>
          <select id="settings-accent">
            ${this.data.accentColors.map((c) =>
              `<option value="${c.id}" style="color:${c.hex}">${c.name}</option>`
            ).join('')}
          </select>
        </div>
        <div class="settings-item">
          <label>Modo Discreto (ocultar saldos)</label>
          <div class="toggle-switch ${discreet ? 'checked' : ''}" id="toggle-discreet"></div>
        </div>
      </div>

      <div class="settings-section">
        <h3>Moneda y Región</h3>
        <div class="settings-item">
          <label>Moneda</label>
          <select id="settings-currency">
            ${this.data.currencies.map((c) => `<option value="${c}">${c}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="settings-section">
        <h3>Gestión de Datos</h3>
        <div class="settings-item">
          <label>Exportar datos</label>
          <button class="btn-ghost" id="btn-export-json">Exportar JSON</button>
          <button class="btn-ghost" id="btn-export-csv">Exportar CSV</button>
        </div>
        <div class="settings-item">
          <label>Cuenta</label>
          <button class="btn btn-danger" id="btn-logout">Cerrar sesión</button>
        </div>
      </div>

      <div style="margin-top:var(--space-8);padding:var(--space-4);background:var(--color-surface);border:1px solid var(--color-border);border-radius:var(--radius-xl);text-align:center">
        <p class="small" style="color:var(--color-text-muted)">Bramana v1.0.0 — PWA de finanzas personales</p>
      </div>
    `;
  },

  bindEvents() {
    document.getElementById('settings-theme').addEventListener('change', (e) => {
      setTheme(e.target.value);
    });

    document.getElementById('settings-accent').addEventListener('change', (e) => {
      const hex = e.target.selectedOptions[0]?.style.color || '#7C3AED';
      document.documentElement.style.setProperty('--color-accent', hex);
      document.documentElement.style.setProperty('--color-accent-glow', `rgba(${this.hexToRgb(hex)}, 0.45)`);
      showToast('Color de acento actualizado', 'info');
    });

    document.getElementById('toggle-discreet').addEventListener('click', () => {
      toggleDiscreet();
      const el = document.getElementById('toggle-discreet');
      el.classList.toggle('checked');
    });

    document.getElementById('btn-export-json').addEventListener('click', () => this.exportJSON());
    document.getElementById('btn-export-csv').addEventListener('click', () => this.exportCSV());
    document.getElementById('btn-logout').addEventListener('click', async () => {
      await authManager.signOut();
    });
  },

  hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
  },

  async exportJSON() {
    const state = store.state;
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    this.download(blob, 'bramana-export.json');
    showToast('Exportado como JSON', 'success');
  },

  async exportCSV() {
    const rows = ['fecha,concepto,tipo,monto,categoria'];
    // Simulado: en producción leer de storage/Firestore
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    this.download(blob, 'bramana-transacciones.csv');
    showToast('Exportado como CSV', 'success');
  },

  download(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
};