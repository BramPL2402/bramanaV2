/* ============================================================
   BRAMANA — Generador de iconos Tauri (SVG → PNG/ICO/ICNS)
   Ejecutar: node generate-icons.mjs
   ============================================================ */

import sharp from 'sharp';
import { mkdirSync, existsSync, copyFileSync, readFileSync } from 'fs';
import { resolve } from 'path';

const ICONS_DIR = resolve('./icons');
const SVG_PATH = resolve('./icons/icon.svg');
const ALT_SVG_PATH = resolve('../assets/icons/icon-192x192.svg');

const SIZES = [
  { name: '32x32.png', size: 32 },
  { name: '128x128.png', size: 128 },
  { name: '128x128@2x.png', size: 256 },
  { name: '256x256.png', size: 256 },
  { name: '512x512.png', size: 512 },
];

async function generateIcons() {
  if (!existsSync(ICONS_DIR)) {
    mkdirSync(ICONS_DIR, { recursive: true });
  }

  // Usar el SVG alternativo si el principal no existe
  let svgBuffer;
  if (existsSync(SVG_PATH)) {
    svgBuffer = readFileSync(SVG_PATH);
  } else if (existsSync(ALT_SVG_PATH)) {
    console.log('Usando icono alternativo:', ALT_SVG_PATH);
    svgBuffer = readFileSync(ALT_SVG_PATH);
    // Copiar para futuras ejecuciones
    copyFileSync(ALT_SVG_PATH, SVG_PATH);
  } else {
    console.error('❌ No se encontró ningún archivo SVG de icono');
    return;
  }

  console.log('🎨 Generando iconos para Tauri...\n');

  for (const { name, size } of SIZES) {
    const outputPath = resolve(ICONS_DIR, name);
    try {
      await sharp(svgBuffer)
        .resize(size, size, { fit: 'contain', background: { r: 13, g: 10, b: 20, alpha: 1 } })
        .png({ compressionLevel: 9 })
        .toFile(outputPath);
      console.log(`  ✅ ${name} (${size}x${size})`);
    } catch (err) {
      console.error(`  ❌ ${name}: ${err.message}`);
    }
  }

  // Generar .ico para Windows
  try {
    await sharp(svgBuffer)
      .resize(256, 256, { fit: 'contain', background: { r: 13, g: 10, b: 20, alpha: 1 } })
      .toFile(resolve(ICONS_DIR, 'icon.ico'));
    console.log('  ✅ icon.ico (Windows)');
  } catch (err) {
    console.error(`  ❌ icon.ico: ${err.message}`);
  }

  console.log('\n🎉 Iconos generados en src-tauri/icons/');
}

generateIcons().catch(console.error);