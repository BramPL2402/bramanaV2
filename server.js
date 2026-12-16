/* ============================================================
   BRAMANA — Servidor de desarrollo local
   Ejecuta: node server.js
   Luego abre: http://localhost:3000
   ============================================================ */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  let filePath = path.join(PUBLIC_DIR, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // Fallback a index.html para rutas SPA (hash-based no lo necesita, pero por si acaso)
        fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (err2, home) => {
          if (err2) {
            res.writeHead(500);
            res.end('Error del servidor');
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(home);
          }
        });
      } else {
        res.writeHead(500);
        res.end(`Error: ${err.code}`);
      }
      return;
    }

    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`\n Bramana servidor corriendo en http://localhost:${PORT}`);
  console.log(` Presiona Ctrl+C para detener\n`);
});