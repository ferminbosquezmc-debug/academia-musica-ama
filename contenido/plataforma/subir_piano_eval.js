/* SMI-12 · Fase 1 (2026-12-03, autorizado por el director). Uso: node subir_piano_eval.js IN OUT
   Piano, clases 8, 12, 16, 24, 32 y 36: el título lleva «· Evaluación…» y el texto la sección «### ⭐ Evaluación…», igual que su .md y que las demás carreras.
   Cambio específico y controlado: solo esas 6 clases de piano (arreglo PNC), con los textos de evaluaciones.js, que ya coinciden con los .md aprobados.
   Cada clase se busca por su encabezado completo «# Piano · Nivel N · Clase C: …», nunca por el título solo. Idempotente. No toca las evaluaciones que ya funcionan. */
const fs = require('fs');
const [IN, OUT] = process.argv.slice(2); if (!IN || !OUT) { console.error('Uso: node subir_piano_eval.js IN OUT'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8'); const T0 = t;
const { EVAL, ANTES } = require('./evaluaciones.js'), esc = s => JSON.stringify(s).slice(1, -1), CL = [8, 12, 16, 24, 32, 36];
const p0 = t.indexOf('const PNC='); if (p0 < 0) throw new Error('No encuentro PNC');
const p1 = t.indexOf('\n', p0);   /* PNC ocupa una sola línea */
let pnc = t.slice(p0, p1); let n = 0;
for (const x of EVAL.filter(x => x.inst === 'piano' && CL.includes(x.clase))) {
  const h = `# Piano · Nivel ${x.nivel} · Clase ${x.clase}: `, viejo = esc(h + x.nombre + '\n'), nuevo = esc(h + x.nombre + ' · ' + x.cuando + '\n');
  if (!pnc.includes(nuevo)) { if (pnc.split(viejo).length !== 2) throw new Error('Esperaba un encabezado para piano ' + x.clase); pnc = pnc.replace(viejo, () => nuevo); n++; }
  const i0 = pnc.indexOf(nuevo), j = pnc.indexOf('{"n"', i0 + 5), i1 = j < 0 ? pnc.length : j, cls = pnc.slice(i0, i1);
  if (!cls.includes(esc('### ⭐ ' + x.cuando))) {
    const ps = ANTES.map(a => cls.indexOf(esc('\n' + a))).filter(p => p >= 0); if (!ps.length) throw new Error('Sin lugar para la evaluación de piano ' + x.clase);
    const p = i0 + Math.min(...ps) + esc('\n').length; pnc = pnc.slice(0, p) + esc(x.seccion) + pnc.slice(p); n++; } }
t = t.slice(0, p0) + pnc + t.slice(p1);
/* Integridad: solo cambia la línea de PNC */
const a = T0.split('\n'), b = t.split('\n'); if (a.length !== b.length) throw new Error('Cambió el número de líneas');
const dif = a.map((x, i) => x !== b[i] ? i : -1).filter(i => i >= 0); if (dif.length > 1 || (dif.length && !b[dif[0]].startsWith('const PNC='))) throw new Error('Cambio fuera de PNC');
fs.writeFileSync(OUT, t); console.log('ok', OUT, n, 'cambios en piano');
