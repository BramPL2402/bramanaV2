<div align="center">
  <img src="./assets/bramana-hero.svg" alt="Bramana Banner Principal" width="100%" />
</div>

<br />

<div align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=A78BFA&center=true&vCenter=true&width=760&lines=Control+financiero+personal+con+arquitectura+Offline-First;Tarjetas+con+bordes+neon%2C+graficas+SVG+y+bloqueo+por+PIN;Empaquetado+nativo+para+Web%2C+Windows+y+Android" alt="Subtitulo Animado" />
</div>

<br />

<div align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-1E1B4B?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript" />
  <img src="https://img.shields.io/badge/HTML5-CSS3-1E1B4B?style=for-the-badge&logo=html5&logoColor=E34F26" alt="HTML5 CSS3" />
  <img src="https://img.shields.io/badge/Firebase-Auth-1E1B4B?style=for-the-badge&logo=firebase&logoColor=FFCA28" alt="Firebase" />
  <img src="https://img.shields.io/badge/PWA-Offline_Ready-1E1B4B?style=for-the-badge&logo=pwa&logoColor=5A0FC8" alt="PWA" />
  <img src="https://img.shields.io/badge/Tauri-Rust_Core-1E1B4B?style=for-the-badge&logo=tauri&logoColor=24C8DB" alt="Tauri" />
</div>

---

## Gestion de Fondos y Tarjetas

Administracion visual de cuentas de credito, debito y efectivo con limites personalizados, seguimiento de fechas de corte y animaciones de estado.

<div align="center">
  <img src="./assets/bramana-cards.svg" alt="Modulo de Tarjetas" width="100%" />
</div>

---

## Analitica Vectorial en Tiempo Real

Motor de visualizacion construido en SVG puro sin librerias externas para inspeccionar distribucion de gastos y flujo de caja mensual.

<div align="center">
  <img src="./assets/bramana-analytics.svg" alt="Graficas Analiticas" width="100%" />
</div>

---

## Estados Dinamicos de Michi

El asistente integrado reacciona automaticamente al comportamiento de tus finanzas y al estado de seguridad de la sesion.

<div align="center">
  <img src="./assets/bramana-michi-states.svg" alt="Estados de Michi" width="100%" />
</div>

---

## Arquitectura del Sistema

<div align="center">
  <img src="./assets/bramana-architecture.svg" alt="Arquitectura de Bramana" width="100%" />
</div>

<br />

| Componente | Responsabilidad Tecnica |
| :--- | :--- |
| **Nucleo PWA (`sw.js`)** | Cacheo de recursos estaticos y operacion completa sin conexion a internet. |
| **Motor Grafico (`charts.js`)** | Renderizado dinamico de graficas circulares y curvas de tendencia en SVG. |
| **Seguridad Local** | Validacion de sesion con Firebase Authentication y bloqueo rapido por PIN de 4 digitos. |
| **Portabilidad** | Exportacion e importacion directa en formatos CSV y JSON compatibilizados con hojas de calculo. |

---

## Instalacion y Compilacion

```bash
# Clonar repositorio
git clone [https://github.com/BramPL2402/Bramana.git](https://github.com/BramPL2402/Bramana.git)
cd Bramana

# Ejecutar en modo desarrollo
npm install
npm run tauri dev

# Generar ejecutables nativos
npm run tauri build