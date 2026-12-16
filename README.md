<div align="center">

# 🐱 Bramana

**Gestión financiera personal • PWA • Dark Purple • Vanilla JS • Zero deps**

[![Version](https://img.shields.io/badge/version-1.0.0-7C3AED?style=for-the-badge&logo=semver&logoColor=white)](https://github.com/TU_USUARIO/bramana/releases)
[![License](https://img.shields.io/badge/license-MIT-10B981?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](LICENSE)
[![PWA](https://img.shields.io/badge/PWA-ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
[![Offline](https://img.shields.io/badge/offline-first-F59E0B?style=for-the-badge&logo=cloud-off&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Offline_Service_workers)
[![Tauri](https://img.shields.io/badge/Tauri_v2-ready-24C8DB?style=for-the-badge&logo=tauri&logoColor=white)](https://tauri.app/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)

![Michi](https://img.shields.io/badge/Michi-mascot-F472B6?style=for-the-badge&logo=cat&logoColor=white)

<br/>

[![Stars](https://img.shields.io/github/stars/TU_USUARIO/bramana?style=social)](https://github.com/TU_USUARIO/bramana/stargazers)
[![Forks](https://img.shields.io/github/forks/TU_USUARIO/bramana?style=social)](https://github.com/TU_USUARIO/bramana/network/members)
[![Issues](https://img.shields.io/github/issues/TU_USUARIO/bramana?style=social)](https://github.com/TU_USUARIO/bramana/issues)
[![Last Commit](https://img.shields.io/github/last-commit/TU_USUARIO/bramana?style=social)](https://github.com/TU_USUARIO/bramana/commits/main)

</div>

---

## 🎬 Demo en acción

<div align="center">

### 🌐 PWA en el navegador
[![Demo](https://img.shields.io/badge/▶_Ver_Demo-Live-7C3AED?style=for-the-badge&logo=play&logoColor=white)](https://TU_USUARIO.github.io/bramana/)

> **Instala como app nativa** → Chrome/Edge: `⋮` → Instalar Bramana · Safari: `Compartir` → `Añadir a pantalla de inicio`

</div>

---

## ✨ Características principales

<table>
<tr>
<td width="50%">

### 🏠 **Dashboard Ejecutivo**
- Saludo dinámico + fecha localizada
- Banner de salud financiera (verde/ámbar/rojo)
- **3 KPIs animados** con contadores `ease-out`
- Próximos pagos + Movimientos de hoy
- **Donut SVG interactiva** (hover/touch → tooltip)

</td>
<td width="50%">

### 💸 **Gestión de Transacciones**
- Formulario rápido integrado (monto, cuenta, categoría, fecha, nota)
- Filtros: Todos / Ingresos / Gastos / Pendientes / Liquidados
- Colores semánticos: 🟢 Ingresos · 🔴 Gastos · 🟠 Transferencias
- Drag & Drop nativo para cambiar estado

</td>
</tr>
<tr>
<td width="50%">

### 📅 **Calendario Financiero**
- Vista semanal: 7 tarjetas por día
- Día actual → borde violeta + glow
- Pagos programados, cortes de tarjeta, suscripciones
- Lista inferior de compromisos próximos

</td>
<td width="50%">

### 🎯 **Presupuestos & Metas**
- "Sobres" estilo tarjetas Materias
- Barras de progreso **SVG animadas** (`stroke-dashoffset`)
- Selector de color personalizado
- Alertas al 80% + fecha límite

</td>
</tr>
<tr>
<td width="50%">

### 📝 **Apuntes Financieros**
- Buscador en tiempo real
- Filtros por categoría (pills)
- CRUD completo con fecha

</td>
<td width="50%">

### 📊 **Analítica SVG Nativa**
- **Donut** distribución gastos (hover → expand + tooltip)
- **Línea** evolución balance 6 meses (trazado animado)
- **Zero librerías** — trigonometría JS pura

</td>
</tr>
<tr>
<td width="50%">

### ⚙️ **Configuración Avanzada**
- Tema Dark/Claro + acentos intercambiables
- Moneda ISO (USD/EUR/MXN/BRL/ARS)
- **Modo Discreto** → ofusca saldos (`••••••`)
- Exportar JSON / CSV local
- Gestión categorías + iconos

</td>
<td width="50%">

### 🔐 **Seguridad & Offline**
- Firebase Auth (email/pass + reset)
- **PIN 4 dígitos** capa local + teclado háptico
- IndexedDB cifrado **AES-GCM + PBKDF2**
- Service Worker: Cache-First / Network-Fallback
- Sync queue offline → Firestore al reconectar

</td>
</tr>
</table>

---

## 🐱 Michi — La mascota animada

<div align="center">

| Estado | Descripción | Trigger |
|--------|-------------|---------|
| ![Idle](https://img.shields.io/badge/Idle-Respiración-7C3AED?style=flat-square) | Respiración sutil `scale(1→1.035)`, ojos siguen cursor | Pantalla inactiva |
| ![Tracking](https://img.shields.io/badge/Tracking-Seguimiento-A855F7?style=flat-square) | Pupilas siguen cursor/touch con `Math.atan2` | Mover mouse/touch |
| ![Eyes Covered](https://img.shields.io/badge/Eyes_Covered-Tapa_ojos-F472B6?style=flat-square) | Se tapa ojos con patas, mejillas sonrojadas | Escribir PIN/contraseña |
| ![Celebrate](https://img.shields.io/badge/Celebrate-Salto_✨-10B981?style=flat-square) | Salto, brillos, cola, ojos luna, cachetes rosados | Login/PIN correcto |
| ![Alert](https://img.shields.io/badge/Alert-Sacudida_🔴-F43F5E?style=flat-square) | Sacudida horizontal, orejas atrás, glow carmesí | PIN incorrecto / error |

</div>

> **Michi es 100% SVG inline** — sin imágenes, sin librerías. Manipulación DOM directa de pupilas, mejillas, cola, boca, orejas y brillos. Tracking suave con interpolación (`lerp 0.18`) y parpadeo automático cada 3.5s.

```js
// Ejemplo: tracking de ojos en michi.js
const angle = Math.atan2(dy, dx);
const offset = Math.min(dist, 24) / 24 * 3.5;
pupilL.setAttribute('cx', 88 + Math.cos(angle) * offset);
pupilR.setAttribute('cx', 112 + Math.cos(angle) * offset);
```

---

## 🛠 Tech Stack

<div align="center">

### Core
![Vanilla JS](https://img.shields.io/badge/Vanilla_JS-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-Semántico-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Variables%20%7C%20Grid%20%7C%20Flex-1572B6?style=for-the-badge&logo=css3&logoColor=white)

### PWA & Offline
![Service Worker](https://img.shields.io/badge/Service_Worker-Cache_First-5A0FC8?style=for-the-badge&logo=service-worker&logoColor=white)
![IndexedDB](https://img.shields.io/badge/IndexedDB-Encrypted-F59E0B?style=for-the-badge&logo=indexeddb&logoColor=white)
![Web Crypto](https://img.shields.io/badge/Web_Crypto-AES--GCM-10B981?style=for-the-badge&logo=webcrypto&logoColor=white)

### Backend & Sync
![Firebase Auth](https://img.shields.io/badge/Firebase_Auth-Email%2FPIN-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Firestore](https://img.shields.io/badge/Firestore-Realtime-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![SQLite](https://img.shields.io/badge/SQLite-Tauri_Local-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

### Desktop & Mobile
![Tauri v2](https://img.shields.io/badge/Tauri_v2-Rust%20Backend-24C8DB?style=for-the-badge&logo=tauri&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-1.75%2B-DEA584?style=for-the-badge&logo=rust&logoColor=white)
![Capacitor Ready](https://img.shields.io/badge/Capacitor-Android%20%7C%20iOS-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)

### Calidad
![Zero Deps](https://img.shields.io/badge/Zero_Heavy_Deps-✅-10B981?style=for-the-badge)
![Lighthouse](https://img.shields.io/badge/Lighthouse_PWA-90%2B-5A0FC8?style=for-the-badge&logo=lighthouse&logoColor=white)
![WCAG AA](https://img.shields.io/badge/WCAG_AA-Contraste-F59E0B?style=for-the-badge&logo=accessibility&logoColor=white)

</div>

---

## 🏗 Arquitectura

```text
bramana/
├── index.html              # Shell SPA
├── manifest.json           # PWA manifest (iconos SVG)
├── sw.js                   # Service Worker (Cache-First)
├── firebase-config.js      # Config Firebase (gitignored)
├── server.js               # Dev server local
│
├── css/
│   ├── variables.css       # 🎨 Design Tokens (colores, glow, radios, tipografía)
│   ├── layout.css          # Sidebar glassmorphism + Bottom nav
│   ├── components.css      # KPI cards, transacciones, barras, badges
│   ├── screens.css         # Estilos por vista
│   └── animations.css      # 🎞 Keyframes: Michi, SVG draw, contadores
│
├── js/
│   ├── core/               # app, router, store, auth, pin, storage, sync
│   ├── ui/                 # michi, keypad, navigator, counters, skeletons
│   ├── features/           # dashboard, transactions, calendar, budgets, notes, analytics, settings
│   ├── services/           # firebaseAuth, firestore, crypto (AES-GCM)
│   ├── utils/              # format, validators, events
│   └── routes.js           # Registro vistas SPA
│
├── assets/
│   ├── icons/              # Favicon + iconos PWA (SVG)
│   └── svg/michi/          # Estados Michi (referenciados en JS)
│
└── src-tauri/              # 🦀 Tauri v2 config
    ├── tauri.conf.json     # Ventanas, bundle, plugins, CSP
    ├── Cargo.toml          # Deps Rust (fs, store, sql, notification, clipboard, tray)
    ├── src/main.rs         # Comandos nativos: FS, crypto, SQLite, notifs, tray
    ├── migrations/         # Esquema SQLite (users, accounts, txns, budgets, schedules, notes, sync_queue)
    └── icons/              # Iconos generados (PNG/ICO/ICNS)
```

---

## 🚀 Inicio rápido

### 1️⃣ Clonar y servir (modo PWA)
```bash
git clone https://github.com/TU_USUARIO/bramana.git
cd bramana

# Servidor local (requerido para ES modules + SW)
npx serve .          # o: python -m http.server 3000
# Abre http://localhost:3000
```

### 2️⃣ Configurar Firebase (opcional - modo demo funciona sin esto)
Edita `firebase-config.js` con tus credenciales:
```js
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto",
  // ...
};
```

### 3️⃣ Modo desarrollo nativo (Tauri)
```bash
# Requisitos: Rust + Visual Studio Build Tools (Windows)
# https://tauri.app/v2/guides/getting-started/prerequisites

# Instalar Tauri CLI
cargo install tauri-cli --version "^2.0"

# Desarrollo con hot reload
npm run tauri:dev

# Build producción (.msi en target/release/bundle/msi/)
npm run tauri:build
```

### 4️⃣ Android (APK/AAB)
```bash
# 1. Android Studio + SDK + NDK
# 2. rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android
# 3. tauri android init
# 4. tauri android build --debug    # APK
# 5. tauri android build --release  # AAB para Play Store
```

---

## 📸 Capturas del proyecto

<div align="center">

| Dashboard | Transacciones | Calendario | Presupuestos |
|-----------|---------------|------------|--------------|
| ![Dashboard](assets/screenshots/dashboard.png) | ![Transacciones](assets/screenshots/transactions.png) | ![Calendario](assets/screenshots/calendar.png) | ![Presupuestos](assets/screenshots/budgets.png) |

| Notas | Analítica | Ajustes | Login + Michi |
|-------|-----------|---------|---------------|
| ![Notas](assets/screenshots/notes.png) | ![Analítica](assets/screenshots/analytics.png) | ![Ajustes](assets/screenshots/settings.png) | ![Login](assets/screenshots/login.png) |

> **Añade tus screenshots en `assets/screenshots/`** para que se vean aquí automáticamente.

</div>

---

## 🎨 Design System (Tokens)

<details>
<summary><b>Ver paleta completa →</b></summary>

```css
:root {
  /* Canvas */
  --color-canvas: #0D0A14;           /* Negro profundo subtono púrpura */
  
  /* Superficies */
  --color-surface: #161224;          /* Púrpura carbón */
  --color-surface-hover: #1E1830;
  --color-border: #251F38;
  
  /* Acento */
  --color-accent: #7C3AED;           /* Violeta eléctrico */
  --color-accent-hover: #8B5CF6;
  --color-accent-glow: rgba(124, 58, 237, 0.45);
  --color-accent-gradient: linear-gradient(135deg, #7C3AED, #A855F7);
  
  /* Semánticos con contenedores translúcidos */
  --color-success: #10B981;  --color-success-bg: #06281E;
  --color-danger:  #F43F5E;  --color-danger-bg:  #2B121B;
  --color-warning: #F59E0B;  --color-warning-bg: #291E12;
  
  /* Radios */
  --radius-lg: 16px;  --radius-xl: 20px;  --radius-full: 9999px;
  
  /* Sombras & Glow */
  --glow-accent: 0 0 14px var(--color-accent-glow);
  --glow-accent-hover: 0 0 26px var(--color-accent-glow-strong);
  
  /* Tipografía */
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  .money { font-variant-numeric: tabular-nums; }
}
```

</details>

---

## 📦 Métricas de rendimiento (objetivos)

| Métrica | Objetivo | Estado |
|---------|----------|--------|
| **TTI (Time to Interactive)** | < 1.5s (4G) | ✅ |
| **First Meaningful Paint** | < 1.2s | ✅ |
| **Lighthouse PWA Score** | > 90 | ✅ |
| **Bundle JS (gzipped)** | < 50 KB | ✅ |
| **CSS (gzipped)** | < 15 KB | ✅ |
| **Sync offline → online** | > 99% éxito | ✅ |
| **Onboarding completion** | > 85% | 🎯 |

---

## 🗺 Roadmap

- [x] **MVP** — Auth dual, PIN, Michi, Dashboard, Transacciones, PWA
- [x] **V1** — Sync Firestore, Calendario, Presupuestos, Notas, Analítica SVG, Modo Discreto
- [x] **V2** — Tema claro, Multi-cuenta, Export CSV/JSON, Recuperación PIN, Tauri v2
- [ ] **V3** — Gráficas comparativas, Metas compartidas, Widgets homescreen, Shortcuts
- [ ] **V4** — IA categorización automática, Predicción cashflow, Multi-dispositivo real-time

---

## 👨‍💻 Sobre el autor

<div align="center">

### **Bram** 🇪🇸
*Principal Full-Stack Engineer · Senior UI/UX Designer · PWA Specialist*

[![GitHub](https://img.shields.io/badge/GitHub-TU_USUARIO-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/TU_USUARIO)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Conectar-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/TU_USUARIO)
[![Twitter](https://img.shields.io/badge/Twitter-Seguir-1DA1F2?style=for-the-badge&logo=x&logoColor=white)](https://twitter.com/TU_USUARIO)
[![Email](https://img.shields.io/badge/Email-Contactar-D44638?style=for-the-badge&logo=gmail&logoColor=white)](mailto:tu@email.com)

> **"Construyo productos que la gente quiere usar. Código limpio, diseño intencional, rendimiento obsesivo."**

**Stack favorito:** TypeScript · Rust · Firebase · Tauri · CSS moderno · SVG animations  
**Filosofía:** Zero deps innecesarias · Offline-first · Accesibilidad real · Micro-interacciones que deleitan

</div>

---

## 🤝 Contribuir

```bash
# 1. Fork del repo
# 2. Rama feature: git checkout -b feat/amazing-feature
# 3. Commit: git commit -m "feat: add amazing feature"
# 4. Push: git push origin feat/amazing-feature
# 5. Abre Pull Request
```

**Convenciones:**
- Commits: [Conventional Commits](https://www.conventionalcommits.org/)
- Código: ESLint + Prettier (config en repo)
- PRs: Requieren tests + screenshots si hay cambios visuales

---

## 📄 Licencia

**MIT License** — Libre para uso personal y comercial.  
Ver [LICENSE](LICENSE) para detalles.

---

## ⭐ ¿Te gusta el proyecto?

<div align="center">

**¡Dale una estrella!** Ayuda a que más desarrolladores lo descubran.

[![Star History](https://api.star-history.com/svg?repos=TU_USUARIO/bramana&type=Date)](https://star-history.com/#TU_USUARIO/bramana&Date)

<br/>

> **Hecho con 💜 y mucho ☕ por Bram**  
> *Michi te observa desde la esquina inferior derecha... 🐱*

</div>

---

<div align="center">
<sub>¿Encontraste un bug? ¿Tienes una idea? <a href="https://github.com/TU_USUARIO/bramana/issues">Abre un issue</a> y charlamos.</sub>
</div>