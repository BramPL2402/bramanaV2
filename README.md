# Bramana — PWA de Finanzas Personales

Aplicación web progresiva de gestión financiera personal con estética Dark Purple, mascotera animada "Michi", autenticación dual (Firebase Auth + PIN 4 dígitos) y trabajo 100 % offline.

## Stack
- **Core:** Vanilla JavaScript (ES6+ módulos), HTML5 semántico, CSS3 (Design Tokens)
- **PWA:** `manifest.json` + Service Worker (Cache-First / Network-Fallback)
- **Backend:** Firebase Authentication + Firestore
- **Almacenamiento local:** IndexedDB cifrado (Web Crypto API, AES-GCM)
- **Gráficas:** SVG 100 % nativo (sin librerías externas)

## Estructura
```
index.html             # Shell SPA
manifest.json          # PWA manifest
sw.js                  # Service Worker
firebase-config.js     # Configuración Firebase (credenciales placeholder)
css/
  variables.css        # Design Tokens (colores, radios, glow, tipografía)
  reset.css, typography.css, layout.css, components.css, screens.css, animations.css
js/
  core/                # app.js, router.js, store.js, auth.js, auth-ui.js, pin.js, storage.js, sync.js
  ui/                  # michi.js, keypad.js, navigator.js, animations.js, counters.js, skeletons.js
  features/            # dashboard.js, transactions.js, calendar.js, budgets.js, notes.js, analytics.js, settings.js
  services/            # firebaseAuth.js, firestore.js, crypto.js
  utils/               # format.js, validators.js, events.js
  routes.js            # Registro de vistas del router
assets/
  svg/michi/           # Estados del avatar SVG
  icons/               # Iconos monocromáticos y favicon
```

## Primeros pasos
1. Abre `index.html` en un servidor local (ej. `npx serve` o Live Server de VS Code).
2. En `firebase-config.js`, reemplaza los valores `placeholder` con las credenciales de tu proyecto Firebase Console.
3. Registra un usuario, configura tu PIN de 4 dígitos y comienza a usar Bramana.

## Rutas principales
- `/dashboard` — Inicio con KPIs, banner salud y donut de distribución
- `/transactions` — Formulario rápido y lista de movimientos
- `/calendar` — Calendario semanal financiero
- `/budgets` — Presupuestos y metas de ahorro
- `/notes` — Apuntes financieros
- `/settings` — Tema, moneda, modo discreto, exportación

## Licencia
Privado — Bramana