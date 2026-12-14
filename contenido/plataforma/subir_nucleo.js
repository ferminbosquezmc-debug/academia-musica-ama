/* AMA-EXP-10.4.3-F0 · Núcleo musical. Uso: node subir_nucleo.js IN OUT   (idempotente; solo copia de prueba hasta que el director autorice)
   Inserta nucleo.js al comienzo del primer <script>, antes de todos los módulos y del bloque de subir_diseno_n1.js.
   No conecta ninguna herramienta: nada existente lo usa en F0. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_nucleo.js IN OUT'); process.exit(1); }
if (/publicada/.test(path.resolve(OUT))) { console.error('ALTO: la salida no se escribe en publicada/.'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const INI = '/* ===== AMA Núcleo musical institucional', FIN = '/* ===== /AMA Núcleo musical ===== */', ANC = '<script>\nconst $=s=>document.querySelector(s);';
const mod = fs.readFileSync(path.join(__dirname, 'nucleo.js'), 'utf8').replace(/\r\n/g, '\n').replace(/<\/script/gi, '<\\/script').trimEnd();
if (!mod.endsWith(FIN)) throw new Error('nucleo.js debe terminar con su marcador final');
const a = t.indexOf(INI);
if (a >= 0) { const b = t.indexOf(FIN, a); if (b < 0) throw new Error('No encuentro el final del núcleo'); t = t.slice(0, a) + mod + t.slice(b + FIN.length); }
else { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo comienzo del script principal'); t = t.replace(ANC, '<script>\n' + mod + '\n' + ANC.slice(9)); }
fs.writeFileSync(OUT, t);
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
