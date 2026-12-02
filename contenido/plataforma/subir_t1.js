/* Bloque T-1 (2026-12-02). Uso: node subir_t1.js IN OUT
   Se aplica DESPUÉS de subir_g1_bloque.js. Inserta (o reemplaza) t1.js justo después del bloque SMI-09 de guitarra.
   Idempotente. No toca diseno_n1.js, láminas, videos, la base ni sus reglas. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_t1.js IN OUT'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const MOD = fs.readFileSync(path.join(__dirname, 't1.js'), 'utf8').replace(/\r\n/g, '\n'), INI = '/* ===== T-1 (bloque transversal', FIN = '/* ===== /T-1 ===== */', ANC = '/* ===== /SMI-09 G1 ===== */';
const a = t.indexOf(INI);
if (a >= 0) { const b = t.indexOf(FIN, a); if (b < 0) throw new Error('Bloque T-1 sin final'); t = t.slice(0, a) + MOD + FIN + t.slice(b + FIN.length); }
else { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo final del bloque SMI-09'); t = t.replace(ANC, ANC + '\n' + MOD + FIN); }
fs.writeFileSync(OUT, t); console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
