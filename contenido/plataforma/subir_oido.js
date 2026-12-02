/* G1-OIDO (SMI-08.1, 2026-12-02): sube solo el módulo «Entreno mi oído» (oido.js) a la plataforma.
   Uso: node subir_oido.js IN OUT
   - Reemplaza en la página el bloque de oido.js (desde su comentario inicial hasta «\nfunction perfil(){»)
     por el oido.js actual. No toca nada más: ni el texto de las clases, ni las láminas, ni las carpetas *_img.
   - Se puede correr varias veces: el resultado es el mismo (idempotente).
   - No escribe en el repositorio (no tiene opción --repo): el texto de las clases no cambia.
   Motivo: subir_diseno_n1.js también incluye oido.js, pero al correr copia láminas de diseno/muestra a *_img
   y pisa correcciones posteriores (incidencia registrada en SMI-08.1). */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_oido.js IN OUT'); process.exit(1); }
const t = fs.readFileSync(IN, 'utf8'), od = fs.readFileSync(path.join(__dirname, 'oido.js'), 'utf8');
const INI = '/* ===== Entreno mi oído: un ejercicio corto de oído', FIN = '\nfunction perfil(){';
const a = t.indexOf(INI); if (a < 0 || t.indexOf(INI, a + 1) >= 0) throw new Error('El bloque de oido.js debe aparecer una sola vez');
const b = t.indexOf(FIN, a); if (b < 0) throw new Error('No encuentro el final del bloque de oido.js');
const out = t.slice(0, a) + od + t.slice(b);
fs.writeFileSync(OUT, out);
console.log('ok', OUT, (out.length / 1024).toFixed(0) + ' KB · bloque de oido.js: ' + (b - a) + ' → ' + od.length + ' caracteres');
