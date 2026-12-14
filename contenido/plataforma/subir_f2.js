/* AMA-EXP-10.4.3-F2 · El motor de sonido general AC() toma su contexto del núcleo (AMA.son), el mismo objeto para todos.
   Uso: node subir_f2.js IN OUT   (idempotente; requiere el núcleo de subir_nucleo.js; se niega a escribir en publicada/)
   Cada paso cambia una sola definición y da exactamente la misma salida (regresion_f2.js). No toca la batería, el oído, el cifrado ni los metrónomos. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_f2.js IN OUT'); process.exit(1); }
if (/publicada/.test(path.resolve(OUT))) { console.error('ALTO: la salida no se escribe en publicada/.'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
if (!t.includes('/* ===== /AMA Núcleo musical ===== */')) throw new Error('Falta el núcleo: ejecutar antes subir_nucleo.js');
const PASOS = [
  // [nombre, definición original de la v190, alias al núcleo]
  ["AC", "let ac;const AC=()=>ac=ac||new (window.AudioContext||window.webkitAudioContext)();", "let ac;const AC=()=>ac=ac||AMA.son.contexto({compatible:true});"],
];
for (const [n, viejo, nuevo] of PASOS) {
  if (t.includes(nuevo)) continue;
  if (t.split(viejo).length !== 2) throw new Error('Paso ' + n + ': esperaba una sola definición original');
  t = t.replace(viejo, nuevo); console.log('paso', n);
}
fs.writeFileSync(OUT, t);
console.log('ok', OUT, PASOS.length + ' pasos');
