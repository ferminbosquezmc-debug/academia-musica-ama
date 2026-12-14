/* AMA-EXP-10.3.3 · AMA Music Journey J1. Uso: node subir_music_journey.js IN OUT   (idempotente; solo copia de prueba hasta que el director autorice)
   1) Agrega la vista vacía <section id="v-journey"> junto a v-start.
   2) Inserta music_journey.js justo después de Music Start (usa su modo sin efectos).
   No cambia clases, láminas, videos, reglas de la base, evaluaciones ni la vista infantil. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_music_journey.js IN OUT'); process.exit(1); }
if (/publicada/.test(path.resolve(OUT))) { console.error('ALTO: la salida no se escribe en publicada/.'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const SEC = '<section class="view" id="v-journey" data-nn hidden></section>', ST = '<section class="view" id="v-start" data-nn hidden></section>';
if (!t.includes(SEC)) { if (t.split(ST).length !== 2) throw new Error('Esperaba una sola vista v-start'); t = t.replace(ST, ST + '\n' + SEC); }
const INI = '/* ===== AMA Music Journey · J1', FIN = '/* ===== /AMA Music Journey ===== */', MSF = '/* ===== /AMA Music Start ===== */';
const mod = fs.readFileSync(path.join(__dirname, 'music_journey.js'), 'utf8').replace(/\r\n/g, '\n').replace(/<\/script/gi, '<\\/script');
const a = t.indexOf(INI);
if (a >= 0) { const b = t.indexOf(FIN, a); if (b < 0) throw new Error('No encuentro el final de Music Journey'); t = t.slice(0, a) + mod + FIN + t.slice(b + FIN.length); }
else { if (t.split(MSF).length !== 2) throw new Error('Esperaba un solo final de Music Start'); t = t.replace(MSF, MSF + '\n' + mod + FIN); }
fs.writeFileSync(OUT, t);
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
