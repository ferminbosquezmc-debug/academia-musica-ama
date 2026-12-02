/* G1-MASTIL (órdenes AMA-ML-01 y AMA-ML-09): mástil interactivo en Guitarra N1 · Clases 3, 4, 6 y 7.  Uso: node subir_mastil.js IN OUT [--repo]
   Se puede correr varias veces (idempotente):
   1) Reemplaza el bloque de instrumento.js ya publicado por la versión actual del repositorio (viFB/viMark con opciones; sin opciones dibujan igual que antes).
   2) Inserta mastil.js antes del bloque del rediseño (diseno_n1.js); si ya está, lo reemplaza.
   3) Agrega [[mastil]] a la clase 3 [[mastil-c4]] a la clase 4 [[mastil-c6]] a la 6, [[mastil-c7]] a la 7 y [[mastil-c8]] a la 8 de guitarra (GNC1); con --repo también a sus .md.
   G1-C11-PREP (SMI-08.9): el bloque lleva también rasgueo.js, y la clase 11 recibe [[mastil-c11n]] (antes de la lámina de la escala),
   [[mastil-c11]] (después de la lámina) y [[rasgueo-c11]] (al empezar «🎸 Practico»). */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..');
let t = fs.readFileSync(IN, 'utf8');
const leer = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\r\n/g, '\n');

/* 1) instrumento.js: del encabezado hasta su marca final, o, la primera vez, hasta el piloto que lo sigue */
const INS = leer('instrumento.js').trimEnd(), FIN_I = '/* ===== /instrumento ===== */', I0 = '/* ===== Mi instrumento virtual';
{ const a = t.indexOf(I0); if (a < 0 || t.indexOf(I0, a + 1) >= 0) throw new Error('Esperaba un solo bloque de instrumento.js');
  let b = t.indexOf(FIN_I, a); if (b >= 0) b += FIN_I.length; else { b = t.indexOf('\n/* ===== G1-C01-PILOTO', a); if (b < 0) throw new Error('No encuentro el final de instrumento.js'); }
  t = t.slice(0, a) + INS + '\n' + FIN_I + t.slice(b); }

/* 2) mastil.js */
const MOD = leer('mastil.js') + leer('rasgueo.js'), MARCA = '/* ===== G1-MASTIL (', FIN = '/* ===== /G1-MASTIL ===== */';
{ const ya = t.indexOf(MARCA);
  if (ya >= 0) { const fin = t.indexOf(FIN, ya); if (fin < 0) throw new Error('No encuentro el final del mástil'); t = t.slice(0, ya) + MOD + FIN + t.slice(fin + FIN.length); }
  else { const DZ = '/* ===== Rediseño de Guitarra Nivel 1 (2026-11-18)', k = t.split(DZ).length - 1; if (k !== 1) throw new Error('El bloque del rediseño aparece ' + k + ' veces'); t = t.replace(DZ, MOD + FIN + '\n' + DZ); } }

/* 3) Marcadores: [[mastil]] en la clase 3 y [[mastil-c4]] en la clase 4 de guitarra (GNC1); con --repo también en sus .md */
const MARC = [[3, '![Las seis cuerdas](guitarra/img/N1_cuerdas.svg)\n', '[[mastil]]'], [4, '![MI, FA y SOL](guitarra/img/N1_cuerda1.svg)\n', '[[mastil-c4]]'], [6, '![SI, DO y RE](guitarra/img/N1_cuerda2.svg)\n', '[[mastil-c6]]'], [7, '![Lectura en la 1.ª y la 2.ª cuerda](guitarra/img/N1_cuerdas_1y2.svg)\n', '[[mastil-c7]]'],
  [8, '![Las notas del himno en la 1.ª y la 2.ª cuerda](guitarra/img/N1_cuerdas_1y2.svg)\n', '[[mastil-c8]]'], /* clase 8: G1-HIMNO (SMI-08.7) */
  [11, '### 🎵 La escala de Do mayor\n', '[[mastil-c11n]]\n'], [11, '![Escala de Do mayor](guitarra/img/N1_escala_do.svg)\n', '[[mastil-c11]]'],
  [11, '### 🎸 Practico\n', '[[rasgueo-c11]]\n']]; /* clase 11: G1-C11-PREP (SMI-08.9) */
for (const [n, A, M] of MARC) { const B = A + '\n' + M + '\n';
  const aplica = (s, json) => { const a = json ? JSON.stringify(A).slice(1, -1) : A, b = json ? JSON.stringify(B).slice(1, -1) : B;
    if (s.includes(b)) return s; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + A); return s.replace(a, b); };
  const i0 = t.indexOf('{"n":' + n + ',', t.indexOf('const GNC1=[{"n":1,')), i1 = t.indexOf('},{"n":' + (n + 1) + ',', i0);
  if (i0 < 0 || i1 < 0) throw new Error('No encuentro la clase ' + n + ' de guitarra en GNC1');
  t = t.slice(0, i0) + aplica(t.slice(i0, i1), true) + t.slice(i1);
  if (process.argv.includes('--repo')) { const f = path.join(R, 'guitarra', 'nivel-1', 'clase-' + n + '.md'); let m = fs.readFileSync(f, 'utf8'); const crlf = m.includes('\r\n');
    m = aplica(m.replace(/\r\n/g, '\n'), false); fs.writeFileSync(f, crlf ? m.replace(/\n/g, '\r\n') : m); } }
fs.writeFileSync(OUT, t);
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
