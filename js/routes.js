/* ============================================================
   BRAMANA — Registro de rutas y vistas
   ============================================================ */

import { router } from './core/router.js';
import { dashboard } from './features/dashboard.js';
import { transactions } from './features/transactions.js';
import { calendar } from './features/calendar.js';
import { budgets } from './features/budgets.js';
import { notes } from './features/notes.js';
import { analytics } from './features/analytics.js';
import { settings } from './features/settings.js';

// Login y PIN son overlays gestionados por auth.js, no vistas del router

router.register('/dashboard', dashboard);
router.register('/transactions', transactions);
router.register('/calendar', calendar);
router.register('/budgets', budgets);
router.register('/notes', notes);
router.register('/settings', settings);