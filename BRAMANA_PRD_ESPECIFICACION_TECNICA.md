# BRAMANA — Documento de Especificación de Producto y Arquitectura Técnica (PRD + Specs)

**Producto:** Bramana — PWA de gestión de finanzas personales  
**Versión:** 1.0.0 (Especificación inicial / MVP)  
**Rol responsable:** Principal Full-Stack Engineer + Senior UI/UX Designer  
**Fecha:** 14 de diciembre de 2026  
**Stack:** Vanilla JS (ES6+ módulos), HTML5 semántico, CSS3 (Design Tokens), Firebase Auth + Firestore, Service Worker, Web Crypto API

---

## 0. Resumen Ejecutivo

Bramana es una Progressive Web App (PWA) de finanzas personales de alto rendimiento, dark-mode nativo, con estética púrpura-violeta y mascotera animada ("Michi"). Prioriza carga instantánea, trabajo 100 % offline, sincronización segura en la nube y una experiencia de usuario profundamente personalizada mediante micro-interacciones, contadores animados y gráficas SVG nativas sin librerías externas.

El presente documento define: (1) tokens de diseño CSS, (2) arquitectura de carpetas y módulos JS, (3) esquema de datos JSON, (4) especificación de pantallas y flujos UX (incluyendo los estados interactivos de Michi), y (5) roadmap por fases MVP → V1 → V2.

---

## 1. Sistema de Design Tokens CSS (`variables.css`)

Ubicación: `css/variables.css`. Todos los valores se expresan como CSS custom properties para permitir theming dinámico (dark por defecto, claro opcional, acentos intercambiables).

```css
/* ============================================================
   BRAMANA — Design Tokens / variables.css
   ============================================================ */

/* ── Paleta de colores (Dark Mode Nativo) ── */
:root {
  /* Canvas / fondo base */
  --color-canvas: #0D0A14;            /* Negro profundo subtono púrpura oscuro */
  --color-canvas-inverse: #FFFFFF;    /* Blanco puro para encabezados alto contraste */

  /* Superficies y tarjetas */
  --color-surface: #161224;           /* Púrpura carbón elevado */
  --color-surface-hover: #1E1830;     /* Hover suave de tarjetas */
  --color-border: #251F38;            /* Borde sutil 1px */
  --color-border-focus: #7C3AED;      │
  --color-border-focus-glow: rgba(124, 58, 237, 0.35);

  /* Color acento principal (violeta eléctrico) */
  --color-accent: #7C3AED;
  --color-accent-hover: #8B5CF6;
  --color-accent-glow: rgba(124, 58, 237, 0.45);
  --color-accent-glow-strong: rgba(139, 92, 246, 0.6);

  /* Texto */
  --color-text-primary: #FFFFFF;
  --color-text-secondary: #8E88A8;    /* Gris lavanda */
  --color-text-muted: #5B5470;
  --color-text-on-accent: #FFFFFF;

  /* Colores semánticos con contenedores translúcidos */
  --color-success: #10B981;           /* Verde esmeralda */
  --color-success-bg: #06281E;
  --color-success-text: #D1FAE5;

  --color-danger: #F43F5E;            /* Rojo/Carmesí suave */
  --color-danger-bg: #2B121B;
  --color-danger-text: #FEE4E6;

  --color-warning: #F59E0B;           /* Ámbar */
  --color-warning-bg: #291E12;
  --color-warning-text: #FEF3C7;

  /* ── Radios y esquinas ── */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-full: 9999px;

  /* ── Sombras y resplandor (glow) ── */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.45);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.5);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.6);
  --glow-accent: 0 0 14px var(--color-accent-glow);
  --glow-accent-hover: 0 0 22px var(--color-accent-glow-strong);
  --glow-success: 0 0 14px rgba(16, 185, 129, 0.35);
  --glow-danger: 0 0 14px rgba(244, 63, 94, 0.35);

  /* ── Espaciado (escala 4px) ── */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;

  /* ── Tipografía ── */
  --font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  --text-xs: 0.75rem;      /* 12px */
  --text-sm: 0.875rem;     /* 14px */
  --text-base: 1rem;       /* 16px */
  --text-lg: 1.125rem;     /* 18px */
  --text-xl: 1.25rem;      /* 20px */
  --text-2xl: 1.5rem;      /* 24px */
  --text-3xl: 1.875rem;    /* 30px */
  --text-4xl: 2.25rem;     /* 36px */

  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;

  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* ── Transiciones y animaciones ── */
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 250ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 400ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-bounce: 350ms cubic-bezier(0.34, 1.56, 0.64, 1);

  /* ── Z-index ── */
  --z-base: 0;
  --z-dropdown: 10;
  --z-sticky: 20;
  --z-fixed: 30;
  --z-modal: 40;
  --z-toast: 50;
  --z-keypad: 60;

  /* ── Breakpoints ── */
  --bp-mobile: 480px;
  --bp-tablet: 768px;
  --bp-desktop: 1024px;
}

/* ── Clase utilitaria: cifras monetarias con alineación tabular ── */
.money {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum";
  font-family: var(--font-mono);
}

/* ── Modo discreto (ocultar saldos) ── */
[data-discreet="true"] .money,
[data-discreet="true"] .discreet-hide {
  visibility: hidden;
}
[data-discreet="true"] .money::before {
  content: "••••••";
  visibility: visible;
  color: var(--color-text-muted);
}

/* ── Skeleton loader acorde al fondo #161224 ── */
.skeleton {
  background: linear-gradient(90deg,
    var(--color-surface) 0%,
    var(--color-surface-hover) 50%,
    var(--color-surface) 100%);
  background-size: 200% 100%;
  animation: skeleton-pulse 1.4s ease-in-out infinite;
  border-radius: var(--radius-md);
}
@keyframes skeleton-pulse {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* ── Glow botón primario ── */
.btn-primary {
  box-shadow: var(--glow-accent);
  transition: box-shadow var(--transition-fast), transform var(--transition-fast);
}
.btn-primary:hover,
.btn-primary:focus-visible {
  box-shadow: var(--glow-accent-hover);
  outline: none;
}
.btn-primary:active {
  transform: scale(0.96);
}

/* ── Indicador de navegación activo ── */
.nav-active {
  background: var(--color-accent);
  box-shadow: var(--glow-accent);
  border-radius: var(--radius-lg);
}

/* ── Reducción de movimiento ── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 1.1 Tokens semánticos adicionales (definición)

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-nav-bg` | `var(--color-surface)` | Barra lateral / bottom nav |
| `--color-card-border` | `var(--color-border)` | Bordes de tarjetas KPI |
| `--color-input-bg` | `#120E1D` | Fondo de inputs de formulario |
| `--color-input-border` | `var(--color-border)` | Borde sutil de inputs |
| `--color-kpi-icon-bg` | `rgba(124, 58, 237, 0.10)` | Fondo translúcido del icono KPI |
| `--color-banner-healthy` | `var(--color-success-bg)` | Banner salud financiera positiva |
| `--color-banner-warning` | `var(--color-warning-bg)` | Banner alerta / pendiente |
| `--color-michi-fur` | `#161224` | Cuerpo del avatar SVG |
| `--color-michi-accent` | `#7C3AED` | Detalles violeta de Michi |
| `--color-michi-eye` | `#FFFFFF` | Esclerótica |
| `--color-michi-pupil` | `#0D0A14` | Pupila |
| `--color-michi-alert` | `#F43F5E` | Carmesí (PIN incorrecto) |

---

## 2. Arquitectura de Carpetas y Módulos JS

### 2.1 Estructura de directorios

```
bramana/
├── index.html                      # Punto de entrada único (SPA shell)
├── manifest.json                   # PWA manifest (instalación nativa)
├── sw.js                           # Service Worker (Cache-First / Network-Fallback)
├── firebase-config.js              # Inicialización Firebase (Auth + Firestore)
│
├── css/
│   ├── variables.css               # Design Tokens (Sección 1)
│   ├── reset.css                   # Reset mínimo, box-sizing border-box
│   ├── typography.css              # Tipografía, saludo dinámico, money class
│   ├── layout.css                  # Sidebar desktop, bottom nav mobile, grid
│   ├── components.css              # Botones, inputs, cards, pills, badges
│   ├── screens.css                 # Estilos específicos por pantalla
│   └── animations.css              # Keyframes: fade, slide, stroke-dashoffset, skeleton
│
├── js/
│   ├── core/
│   │   ├── app.js                  # Bootstrap, router, ciclo de vida, theme manager
│   │   ├── router.js               # Navegación sin recarga (hash/history) + transiciones
│   │   ├── store.js                # Store central (estado local reactivo simple)
│   │   ├── auth.js                 # Orquestador Firebase Auth + PIN local
│   │   ├── pin.js                  # Lógica PIN 4 dígitos, intentos, bloqueo, recuperación
│   │   ├── storage.js              # Almacenamiento local cifrado (IndexedDB + Web Crypto)
│   │   └── sync.js                 # Sincronificación local ↔ Firestore (cola offline)
│   │
│   ├── ui/
│   │   ├── michi.js                # Avatar SVG animado (estados, tracking, animaciones)
│   │   ├── keypad.js               # Teclado numérico táctil + feedback háptico/visual
│   │   ├── navigator.js            # Control sidebar / bottom nav, estado activo
│   │   ├── animations.js           # Contadores numéricos animados, trazado SVG
│   │   ├── counters.js             # AnimatedNumber utilidad (ease-out)
│   │   └── skeletons.js            # Inyección/remoción de placeholders skeleton
│   │
│   ├── features/
│   │   ├── dashboard.js            # Dashboard ejecutivo: KPIs, banner, resumen, donut
│   │   ├── transactions.js         # Formulario rápido, lista/tablero, drag & drop, filtros
│   │   ├── calendar.js             # Calendario semanal/mensual, tarjetas por día
│   │   ├── budgets.js              # Apartados/sobres, metas, barras de progreso
│   │   ├── notes.js                # Apuntes financieros, buscador, filtros
│   │   ├── analytics.js            # Gráficas SVG nativas (donut, línea, trigonometría JS)
│   │   └── settings.js             # Tema, moneda, categorías, modo discreto, exportación
│   │
│   ├── services/
│   │   ├── firebaseAuth.js         # Wrapper Firebase Auth (login, logout, observer)
│   │   ├── firestore.js            # Wrapper Firestore (CRUD, listeners en tiempo real)
│   │   └── crypto.js               # Cifrado local (AES-GCM via Web Crypto API)
│   │
│   └── utils/
│       ├── format.js               # formatearMoneda, formatearFecha, parseMoney
│       ├── validators.js           # validarPIN, validarMonto, validarEmail
│       └── events.js               # Pub/Sub ligero para comunicación entre módulos
│
├── assets/
│   ├── svg/
│   │   └── michi/
│   │       ├── michi-idle.svg          # Estado reposo (respiración, ojos seguimiento)
│   │       ├── michi-tracking.svg      # Ojos siguiendo cursor/toque (capa dinámica JS)
│   │       ├── michi-eyes-covered.svg  # Al escribir PIN (tapa ojos / mira a otro lado)
│   │       ├── michi-celebrate.svg     # PIN correcto (micro-celebración, brillos)
│   │       └── michi-alert.svg         # PIN incorrecto (orejas hacia atrás, carmesí)
│   └── icons/                        # Iconos monocromáticos (Sidebar / Bottom Nav)
│
└── tests/                            # Pruebas unitarias (Jest/Vitest ligero o manuales)
```

### 2.2 Contratos de módulos principales (Vanilla JS ES6)

| Módulo | Responsabilidad | Exportes principales | Dependencias |
|--------|----------------|----------------------|--------------|
| `app.js` | Inicializa la app, gestiona tema (dark/light), idioma, discreet mode, escucha `online/offline`. | `initApp()`, `setTheme()`, `toggleDiscreet()` | `store.js`, `auth.js`, `sync.js` |
| `router.js` | Navegación SPA sin recarga. Renderiza vistas por ruta y aplica transición de salida/entrada. | `navigate(path)`, `renderView(name)` | `animations.js` |
| `store.js` | Estado reactivo central (usuarios, cuentas, transacciones, ajustes). Suscriptores simples. | `getState()`, `setState(key, val)`, `subscribe(key, cb)` | — |
| `auth.js` | Orquesta Firebase Auth + capa PIN. Determina si se requiere PIN según sesión/local. | `login(email, pass)`, `logout()`, `verifyPIN(pin)`, `isUnlocked()` | `firebaseAuth.js`, `pin.js`, `storage.js` |
| `pin.js` | Lógica del PIN de 4 dígitos: registro, intentos fallidos (máx. 5), bloqueo temporizado, recuperación por email. | `setupPIN(pin)`, `validatePIN(pin)`, `isLocked()`, `remainingAttempts()` | `crypto.js`, `keypad.js`, `michi.js` |
| `storage.js` | Capa local cifrada (IndexedDB). Lectura/escritura rápida offline. Datos cifrados con clave derivada del PIN. | `save(key, data)`, `load(key)`, `clear()` | `crypto.js` |
| `sync.js` | Cola de sincronización offline. Cuando vuelve conexión, sube cambios pendientes a Firestore y resuelve conflictos (last-write-wins con timestamp). | `enqueue(op, payload)`, `flush()`, `isOnline()` | `firestore.js`, `storage.js` |
| `michi.js` | Avatar SVG puro. Estados: idle, tracking, eyes-covered, celebrate, alert. Tracking de ojos via trigonometría (Math.atan2) sobre cursor/touch. | `mount(container)`, `setState(state)`, `track(x, y)`, `celebrate()`, `alert()` | — |
| `keypad.js` | Teclado numérico táctil personalizado. Vibración (navigator.vibrate) si disponible, feedback visual por tecla, ocultado de dígitos. | `mount(container, onComplete)`, `focus()` | `michi.js` |
| `analytics.js` | Gráficas 100 % SVG nativa. Donut (distribución gastos) con hover/touch interactivo; línea (evolución balance mensual). Trazado con `stroke-dashoffset`. | `renderDonut(container, data)`, `renderLine(container, points)` | `format.js` |
| `crypto.js` | Cifrado local AES-GCM. Clave maestra derivada del PIN + PBKDF2 (Web Crypto). | `encrypt(plaintext, pin)`, `decrypt(ciphertext, pin)` | — |

**Regla de dependencias:** Las capas de UI nunca importan directamente a Firebase. `auth.js` y `sync.js` son los únicos propietarios de servicios de red. Todo flujo de datos sigue: `UI → Store → Auth/Sync → Firestore/LocalStorage`.

---

## 3. Modelo de Datos (Schema JSON)

Todos los documentos incluyen `id`, `userId`, `createdAt`, `updatedAt` (ISO 8601 UTC) y `syncStatus` (`synced` / `pending` / `conflict`). IDs generados con `crypto.randomUUID()`.

### 3.1 Usuario (perfil en Firestore, auth en Firebase Auth)

```json
{
  "id": "u_01H9...",
  "email": "bram@bramana.app",
  "displayName": "Bram",
  "photoURL": null,
  "currency": "USD",
  "locale": "es-ES",
  "theme": "dark",
  "accentColor": "#7C3AED",
  "discreetMode": false,
  "pinEnabled": true,
  "pinHash": "...",               /* hash PBKDF2 del PIN, almacenado localmente */
  "pinAttempts": 0,
  "pinLockedUntil": null,
  "categories": ["cat_...", "..."],
  "accounts": ["acc_...", "..."],
  "createdAt": "2026-12-14T00:00:00Z",
  "updatedAt": "2026-12-14T00:00:00Z"
}
```

### 3.2 Cuenta financiera (Efectivo, Débito, Crédito, Ahorro)

```json
{
  "id": "acc_01H9...",
  "userId": "u_01H9...",
  "name": "Tarjeta Débito Principal",
  "type": "debit",                /* cash, debit, credit, savings */
  "balance": 1250.75,
  "currency": "USD",
  "color": "#7C3AED",
  "icon": "card",
  "isActive": true,
  "createdAt": "...",
  "updatedAt": "..."
}
```

### 3.3 Categoría (ingreso / gasto)

```json
{
  "id": "cat_01H9...",
  "userId": "u_01H9...",
  "name": "Supermercado",
  "type": "expense",              /* income | expense */
  "color": "#F43F5E",
  "icon": "cart",
  "budgetLimit": 300.00,
  "createdAt": "..."
}
```

### 3.4 Transacción

```json
{
  "id": "txn_01H9...",
  "userId": "u_01H9...",
  "accountId": "acc_01H9...",
  "categoryId": "cat_01H9...",
  "type": "expense",              /* income | expense | transfer */
  "amount": 45.50,
  "currency": "USD",
  "date": "2026-12-14",           /* YYYY-MM-DD */
  "time": "14:32",
  "note": "Compra semanal",
  "status": "settled",            /* pending | scheduled | settled */
  "transferToAccountId": null,    /* solo si type === transfer */
  "syncStatus": "synced",
  "createdAt": "...",
  "updatedAt": "..."
}
```

### 3.5 Presupuesto / Apartado (sobre / meta de ahorro)

```json
{
  "id": "bud_01H9...",
  "userId": "u_01H9...",
  "categoryId": "cat_01H9...",
  "name": "Ahorro Vacaciones",
  "type": "goal",                 /* budget | goal */
  "targetAmount": 1200.00,
  "currentAmount": 340.00,
  "currency": "USD",
  "color": "#10B981",
  "deadline": "2027-06-30",
  "alertThreshold": 0.80,         /* 80 % dispara alerta */
  "isCompleted": false,
  "createdAt": "...",
  "updatedAt": "..."
}
```

### 3.6 Pago programado / suscripción

```json
{
  "id": "sched_01H9...",
  "userId": "u_01H9...",
  "accountId": "acc_01H9...",
  "categoryId": "cat_01H9...",
  "name": "Netflix",
  "amount": 15.99,
  "currency": "USD",
  "frequency": "monthly",         /* weekly | monthly | yearly | custom */
  "dayOfMonth": 15,
  "nextDate": "2026-12-15",
  "isActive": true,
  "createdAt": "...",
  "updatedAt": "..."
}
```

### 3.7 Apunte financiero (nota rápida)

```json
{
  "id": "note_01H9...",
  "userId": "u_01H9...",
  "title": "Recordar reembolso",
  "content": "Pagar factura de electricidad antes del corte",
  "category": "facturas",
  "tags": ["pendiente", "urgente"],
  "date": "2026-12-14",
  "createdAt": "...",
  "updatedAt": "..."
}
```

### 3.8 Reglas de negocio resumidas

1. **Saldo disponible** = Σ balances de cuentas activas.
2. **Ingresos del mes** = Σ transacciones `type=income`, `status=settled` del mes actual.
3. **Gastos del mes** = Σ transacciones `type=expense`, `status=settled` del mes actual.
4. **Transferencia** afecta dos cuentas (origen -monto, destino +monto) en una sola operación atómica local.
5. **PIN bloqueo:** tras 5 intentos fallidos, bloqueo de 15 min; recuperación solo vía email (Firebase Auth) y restablecimiento de PIN.
6. **Modo discreto:** ofusca todos los campos `.money` y `.discreet-hide` con `••••••`.
7. **Offline primero:** toda escritura se guarda local con `syncStatus=pending`; `sync.js` reintenta al restablecer conexión.

---

## 4. Especificación Detallada de Pantallas y Flujos UX

### 4.1 Pantalla: Acceso / Onboarding (Login + Michi)

**Objetivo:** Autenticar con Firebase y establecer/validar el PIN local de 4 dígitos.

**Elementos:**
- Fondo canvas `#0D0A14`.
- Centro: contenedor de tarjeta (`#161224`, radio `20px`, borde `1px #251F38`).
- **Michi SVG** centrado superior, estado `idle` por defecto (respiración sutil `scale 1.0 → 1.02`, ojos siguiendo cursor con `Math.atan2`).
- Campos: email, contraseña (Firebase Auth).
- Botón primario violeta `Iniciar sesión` (ancho completo, glow).
- Enlace "¿Olvidaste tu contraseña?" (recuperación Firebase).

**Estados de Michi en esta pantalla:**
| Estado | Descripción visual | Trigger |
|--------|-------------------|---------|
| `idle` | Respiración leve, ojos relajados siguiendo cursor lentamente | Pantalla inactiva |
| `tracking` | Pupilas siguen cursor/toque con suavidad (interpolación) | Mover cursor sobre la tarjeta |
| `eyes-covered` | Michi se tapa los ojos con las patas o mira a otro lado; mejillas sonrojadas | Usuario enfoca el campo de contraseña / comienza a teclear PIN |
| `celebrate` | Salto breve, brillos SVG (`<circle>` animados), cola se mueve, ojos en forma de luna | PIN correcto / login exitoso |
| `alert` | Oreja hacia atrás, ojos entrecerrados, contorno carmesí `#F43F5E`, sacudida horizontal (`shake 0.4s`) | PIN incorrecto o error de autenticación |

**Flujos:**
1. Usuario no autenticado → pantalla login → Firebase sign-in → si es nuevo, flujo de creación de PIN (4 dígitos, confirmar) → `celebrate` → Dashboard.
2. Usuario autenticado, app cerrada y reabierta → pantalla de desbloqueo PIN (Michi `eyes-covered` mientras se escriben dígitos) → correcto → `celebrate` → Dashboard; incorrecto → `alert`, contador de intentos, tras 5 bloqueo y oferta de recuperación por email.

### 4.2 Pantalla: Dashboard Ejecutivo (Inicio)

**Objetivo:** Vista de estado financiero del mes de un vistazo.

**Layout (desktop sidebar / móvil bottom nav activo en "Inicio"):**

1. **Encabezado:** Saludo dinámico *"Buenas noches, Bram"* + fecha actual (`14 dic 2026`) en gris lavanda `#8E88A8`.
2. **Banner de salud financiera del mes:** contenedor translúcido superior.
   - Saludo financiero positivo → fondo verde `#06281E`, texto esmeralda.
   - Gastos > Ingresos → fondo ámbar `#291E12`, texto ámbar.
   - Texto dinático: *"Gastaste $120 menos que el mes pasado"* o *"Alerta: presupuesto de Supermercado al 95 %"*.
3. **Fila de 3 tarjetas KPI:** icono cuadrado translúcido a la izquierda (`rgba(124,58,237,0.10)`), cifra grande derecha con clase `.money` (tabular-nums).
   - Saldo Disponible
   - Ingresos del Mes
   - Gastos del Mes
   - Los números se actualizan con contador animado (`ease-out 600ms`).
4. **Bloques de resumen rápido (mitad inferior):**
   - *Próximos pagos / suscripciones:* lista horizontal de tarjetas pequeñas con fecha de corte y monto.
   - *Movimientos de hoy:* lista vertical compacta (hora, categoría, monto con signo +/-).
5. **Tarjeta Resumen Financiero / Distribución:** donut SVG interactiva a la izquierda (distribución de gastos por categoría), leyenda porcentual a la derecha con color pill y monto. Hover/touch en segmento resalta y muestra tooltip.

**Micro-interacciones:** entrada de vista con `fade-in` + `slide-up` escalonado por tarjeta (`stagger 80ms`); hover en tarjetas KPI eleva sombra (`--shadow-lg`).

### 4.3 Pantalla: Gestión de Transacciones y Flujo

**Objetivo:** Registrar, clasificar y mover dinero entre cuentas.

**Elementos:**
- **Formulario rápido superior (tarjeta):** Monto (input numérico `.money`), Categoría/Cuenta (selector), Fecha y Hora (date/time pickers nativos), Nota (texto). Botón `+ Añadir Movimiento` violeta brillante (float o ancho completo en móvil).
- **Vista lista / tablero:** toggle de vista. Filtros rápidos: Pendientes / Programados / Liquidados; Cuenta (Efectivo, Débito, Crédito, Ahorro).
- **Cada fila:** avatar de categoría, nombre, monto con color semántico (verde ingreso, rojo gasto), fecha, estado pill.
- **Drag & Drop:** reordenar o cambiar estado (arrastrar a columna "Liquidado" marca `settled`). Implementación nativa HTML5 Drag & Drop para desktop; táctil con `pointer-events` para móvil.
- **Transferencia entre cuentas:** selector origen/destino, mismo monto, creación de dos transacciones ligadas.

**Reglas de negocio:** monto positivo para ingreso, negativo para gasto internamente; `type` se deriva del signo o del selector. Validación: monto > 0, categoría requerida, cuenta requerida.

### 4.4 Pantalla: Calendario Financiero

**Objetivo:** Visualizar compromisos temporales (pagos, cortes, suscripciones).

**Vista semanal (default móvil):** 7 tarjetas horizontales, una por día.
- Día actual: borde violeta brillante `#7C3AED`, fondo ligeramente elevado.
- Cada día muestra: pagos programados, fecha de corte de tarjetas, suscripciones del día.
- Bajo la fila de días: lista de compromisos próximos (próximos 7 días) con monto y cuenta.

**Vista mensual (desktop/tablet):** rejilla de días con puntos indicadores de eventos. Clic en día abre detalle lateral.

**Interacción:** deslizar semanas horizontalmente en móvil; navegar meses con flechas.

### 4.5 Pantalla: Presupuestos, Metas y Apuntes

**Pestaña A — Apartados / Metas ("sobres"):**
- Tarjetas estilo "Materias": etiqueta `pill` violeta, nombre, barra de progreso (`stroke-dashoffset` animada), fecha límite, monto actual / objetivo.
- Selector de color personalizado (círculos de color preset + input `color`).
- Acción: ingresar ahorro rápido (`+`), editar meta.

**Pestaña B — Apuntes financieros:**
- Buscador por título/contenido.
- Filtro por categoría (pills).
- Lista de notas con fecha, preview, botón editar/eliminar.

### 4.6 Pantalla: Analítica y Visualización de Datos (SVG Custom)

**Gráfica 1 — Donut de distribución de gastos:**
- 100 % SVG nativo. Segmentos calculados con trigonometría JS (`cos/sin` para arcos).
- Hover/touch: segmento se expande (`translate`), tooltip con categoría y %.
- Centro: total del mes (`.money`).

**Gráfica 2 — Evolución de balance mensual:**
- Línea SVG con puntos. Eje X: últimos 6 meses. Eje Y: saldo.
- Animación de trazado: `stroke-dashoffset` desde longitud total hasta 0 al renderizar.
- Tooltip al pasar sobre punto: fecha y saldo.

**Render:** `requestAnimationFrame` para animaciones de trazado; redibuja en resize manteniendo proporción `viewBox`.

### 4.7 Pantalla: Configuración, Personalización y Respaldo

- **Tema:** selector Dark (insignia) / Claro; acentos de color (violeta por defecto, opciones esmeralda, carmesí, ámbar).
- **Moneda:** selector ISO (USD, EUR, MXN, etc.) con formateo local.
- **Categorías e iconos:** CRUD de categorías, elección de ícono monocromático y color.
- **Modo Discreto:** toggle; al activar, atributo `data-discreet="true"` en `<html>` y ofuscación de saldos.
- **Exportación:** botones "Exportar CSV" y "Exportar JSON" (descarga local, `Blob`, sin enviar a servidor salvo petición expresa).
- **Cuenta:** cerrar sesión (Firebase sign-out), borrar datos locales.

### 4.8 Matriz de estados de Michi (resumen ejecutivo)

| Contexto | Estado de Michi | Animación clave | Color señal |
|----------|----------------|-----------------|-------------|
| Login / Dashboard inactivo | `idle` | Respiración `scale` + ojos seguimiento suave | Violeta |
| Escritura de contraseña / PIN | `eyes-covered` | Patas sobre ojos o mirada lateral; sonrojo | Violeta tenue |
| PIN correcto / login OK | `celebrate` | Salto, brillos, cola, ojos luna | Verde esmeralda + violeta |
| PIN incorrecto / error auth | `alert` | Sacudida, orejas atrás, ojos entrecerrados | Carmesí `#F43F5E` |
| Transacción exitosa | micro `celebrate` breve | Salto pequeño | Verde esmeralda |
| Alerta presupuesto excedido | `alert` breve | Parpadeo carmesí | Carmesí |

**Tecnología Michi:** SVG incrustado en DOM (no ``) para manipular partes (ojos, patas, cola) con JS. Tracking de ojos: listener `pointermove` sobre contenedor; `Math.atan2(dy, dx)` rota las pupilas dentro de sus límites (clamp ±15px). Soporte táctil (`touchmove`) con `preventDefault` para evitar scroll mientras se rastrea.

---

## 5. Plan de Implementación por Fases (Roadmap)

### Fase 0 — Infrestructura y Setup (Semana 0, antes del MVP)
- Repositorio, `index.html` shell SPA, `manifest.json`, `sw.js` (Cache-First estáticos / Network-Fallback API), `firebase-config.js`.
- `css/variables.css` con todos los tokens (Sección 1).
- Módulos core: `app.js`, `router.js`, `store.js`, `auth.js` (Firebase Auth básico).
- Definición de rutas: `/login`, `/pin`, `/dashboard`, `/transactions`, `/calendar`, `/budgets`, `/notes`, `/analytics`, `/settings`.

**Criterio de salida:** App instala como PWA, funciona offline para el shell, login Firebase funcional.

---

### MVP — Fase 1 (Semanas 1-4): Valor desde el día 1

| Entregable | Descripción |
|------------|-------------|
| Autenticación dual | Firebase login + pantalla Michi + PIN 4 dígitos con teclado táctil, feedback háptico y estados `idle`/`eyes-covered`/`celebrate`/`alert`. |
| Almacenamiento local cifrado | IndexedDB + Web Crypto (AES-GCM), clave derivada del PIN. |
| Dashboard ejecutivo | Saludo + fecha, banner salud, 3 tarjetas KPI con contadores animados, resumen rápido, donut SVG distribución. |
| Transacciones básicas | Formulario rápido, lista de movimientos, filtro por tipo, colores semánticos. |
| Navegación | Sidebar desktop 64px; bottom nav móvil; transiciones de vista sin recarga. |
| PWA instalable | `manifest.json`, iconos, SW offline para assets críticos. |

**Criterio de salida MVP:** Usuario puede registrarse, desbloquear con PIN, ver saldo, agregar un gasto/ingreso y trabajar totalmente offline con sincronización pendiente.

---

### V1 — Fase 2 (Semanas 5-8): Sincronización y planificación

| Entregable | Descripción |
|------------|-------------|
| Sincronización en la nube | `sync.js` con cola offline, Firestore listeners tiempo real, resolución de conflictos (timestamp). |
| Calendario financiero | Vista semanal tarjetas por día, día actual resaltado violeta, lista compromisos próximos. |
| Presupuestos y metas | Apartados/sobres, barra progreso `stroke-dashoffset`, fecha límite, selector de color. |
| Apuntes financieros | CRUD de notas, buscador, filtros por categoría. |
| Analítica SVG | Donut interactivo con hover/touch, línea evolución balance mensual, trazado animado. |
| Modo discreto | Toggle global y ofuscación de saldos. |

**Criterio de salida V1:** Datos sincronizan entre dispositivos; usuario puede planificar pagos, presupuestos y ver analíticas sin librerías externas.

---

### V2 — Fase 3 (Semanas 9-12): Personalización avanzada y operaciones

| Entregable | Descripción |
|------------|-------------|
| Tema claro + acentos | Switch dark/light, selector de color de acento que sobrescribe `--color-accent` dinámicamente. |
| Gestión de cuentas múltiples | Efectivo, Débito, Crédito, Ahorro con transferencias entre cuentas. |
| Exportación CSV/JSON | Descarga local de todos los datos del usuario. |
| Recuperación de PIN | Flujo completo por email (Firebase password reset + restablecimiento PIN). |
| Micro-interacciones avanzadas | Skeleton loaders `#161224`, estados carga, animaciones de salida/entrada entre vistas, haptic feedback refinado. |
| Optimización desktop | Sidebar compacta, atajos de teclado, vista mensual de calendario completa. |

**Criterio de salida V2:** App lista para producción con multi-dispositivo, exportación, temas y experiencia pulida.

---

### Métricas de éxito (KPIs de producto)
- Tiempo hasta interactivo (TTI) < 1.5s en red 4G (shell + login).
- Primera pintura significativa < 1.2s.
- Tasa de completación de onboarding (login + PIN) > 85 %.
- Sincronización offline → online exitosa > 99 % de operaciones.
- Score Lighthouse PWA > 90.

---

## Notas de Implementación

1. **No usar librerías de gráficas.** Todas las visualizaciones son SVG puro + JS (`Math.sin/cos` para arcos, `stroke-dashoffset` para trazado). Esto cumple el requisito de carga instantánea y cero dependencias pesadas.
2. **Firebase Auth es la fuente de verdad de identidad.** El PIN es una capa local adicional; nunca reemplaza Firebase Auth. El hash del PIN se guarda solo en IndexedDB local, nunca en Firestore.
3. **Service Worker estrategia:** Cache-First para assets estáticos (HTML, CSS, JS, íconos, SVG de Michi); Network-Fallback con cache dinámico para llamadas a Firestore (cuando exista caché offline previa).
4. **Accesibilidad:** todos los controles táctiles mínimo 44×44px, contraste WCAG AA sobre `#0D0A14`, soporte `prefers-reduced-motion`, roles ARIA en nav y modales.

Fin del documento.