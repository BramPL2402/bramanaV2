<div align="center">
  <img src="./assets/bramana-hero.svg" alt="Bramana Banner Animado" width="100%" />
</div>

<br />

<div align="center">
  <a href="https://git.io/typing-svg">
    <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3200&pause=1000&color=A78BFA&center=true&vCenter=true&width=720&lines=Control+total+de+ingresos%2C+gastos+y+presupuestos;Graficas+vectoriales+interactivas+y+exportacion+CSV%2FJSON;Arquitectura+multiplataforma+Offline-First" alt="Typing SVG" />
  </a>
</div>

<br />

<div align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-1E1B4B?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5-CSS3-1E1B4B?style=for-the-badge&logo=html5&logoColor=E34F26" alt="HTML5 CSS3" />
  <img src="https://img.shields.io/badge/Firebase-Auth-1E1B4B?style=for-the-badge&logo=firebase&logoColor=FFCA28" alt="Firebase" />
  <img src="https://img.shields.io/badge/PWA-Service_Worker-1E1B4B?style=for-the-badge&logo=pwa&logoColor=5A0FC8" alt="PWA" />
  <img src="https://img.shields.io/badge/Tauri-Desktop_%26_Android-1E1B4B?style=for-the-badge&logo=tauri&logoColor=24C8DB" alt="Tauri" />
</div>

---

## Acerca del Proyecto

**Bramana (Mis Finanzas)** es una aplicacion de gestion financiera personal disenada bajo un enfoque **Offline-First** y multiplataforma. Combina una interfaz reactiva de alto contraste con visualizaciones vectoriales personalizadas, control de seguridad mediante PIN y sincronizacion en la nube.

---

## Caracteristicas Principales

| Modulo | Descripcion Tecnica |
| :--- | :--- |
| **Panel Analitico** | Visualizacion de balances, distribucion por categorias y tendencias mediante graficas SVG construidas sin dependencias externas. |
| **Gestion de Fondos** | Administracion de tarjetas de credito, debito y efectivo con limites personalizados y seguimiento de movimientos. |
| **Pagos Recurrentes** | Control automatizado de suscripciones, fechas de corte y recordatorios de vencimiento. |
| **Seguridad y Acceso** | Autenticacion mediante Firebase Authentication respaldada por bloqueo local con PIN de 4 digitos. |
| **Portabilidad de Datos** | Importacion y exportacion estructurada en formatos CSV y JSON para respaldo y auditoria externa. |
| **Asistente Visual** | Mascota interactiva integrada en la interfaz con estados dinamicos segun la actividad financiera del usuario. |

---

## Arquitectura y Stack Tecnologico

```text
Bramana/
├── assets/
│   └── bramana-hero.svg      # Identidad visual y banner vectorial animado
├── css/
│   └── styles.css            # Sistema de temas (oscuro/claro) y tokens de diseno
├── js/
│   ├── app.js                # Nucleo de estado y enrutamiento de vistas
│   ├── charts.js             # Motor de renderizado de graficas SVG
│   └── storage.js            # Persistencia local y sincronizacion
├── index.html                # Estructura principal de la aplicacion
├── manifest.json             # Configuracion de instalacion PWA
└── sw.js                     # Service Worker para funcionamiento sin conexion