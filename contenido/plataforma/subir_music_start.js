/* AMA-EXP-10.2.3 · AMA Music Start. Uso: node subir_music_start.js IN OUT   (idempotente; solo para la copia de prueba hasta que el director autorice)
   1) Agrega la vista vacía <section id="v-start"> junto a las demás vistas.
   2) Inserta music_start.js justo después del piloto (usa sus componentes) y antes del bloque del rediseño.
   No cambia clases, láminas, videos, reglas de la base ni la vista infantil. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_music_start.js IN OUT'); process.exit(1); }
if (/publicada/.test(path.resolve(OUT))) { console.error('ALTO: la salida no se escribe en publicada/.'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const SEC = '<section class="view" id="v-start" data-nn hidden></section>', VI = '<section class="view" id="v-vinst" hidden></section>';
if (!t.includes(SEC)) { if (t.split(VI).length !== 2) throw new Error('Esperaba una sola vista v-vinst'); t = t.replace(VI, VI + '\n' + SEC); }
const INI = '/* ===== AMA Music Start (AMA-EXP-10.2.3', FIN = '/* ===== /AMA Music Start ===== */', PIL = '/* ===== /G1-C01-PILOTO ===== */';
const mod = fs.readFileSync(path.join(__dirname, 'music_start.js'), 'utf8').replace(/\r\n/g, '\n').replace(/<\/script/gi, '<\\/script');
const a = t.indexOf(INI);
if (a >= 0) { const b = t.indexOf(FIN, a); if (b < 0) throw new Error('No encuentro el final de Music Start'); t = t.slice(0, a) + mod + FIN + t.slice(b + FIN.length); }
else { if (t.split(PIL).length !== 2) throw new Error('Esperaba un solo final del piloto'); t = t.replace(PIL, PIL + '\n' + mod + FIN); }
fs.writeFileSync(OUT, t);
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
