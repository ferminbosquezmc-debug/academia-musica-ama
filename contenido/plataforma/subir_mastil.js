/* G1-MASTIL (orden AMA-ML-01): mástil interactivo en Guitarra N1 · Clase 3.  Uso: node subir_mastil.js IN OUT [--repo]
   Se puede correr varias veces (idempotente):
   1) Reemplaza el bloque de instrumento.js ya publicado por la versión actual del repositorio (viFB/viMark con opciones; sin opciones dibujan igual que antes).
   2) Inserta mastil.js antes del bloque del rediseño (diseno_n1.js); si ya está, lo reemplaza.
   3) Agrega el marcador [[mastil]] SOLO a la clase 3 de guitarra (GNC1); con --repo también a contenido/guitarra/nivel-1/clase-3.md. */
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
const MOD = leer('mastil.js'), MARCA = MOD.slice(0, 40), FIN = '/* ===== /G1-MASTIL ===== */';
{ const ya = t.indexOf(MARCA);
  if (ya >= 0) { const fin = t.indexOf(FIN, ya); if (fin < 0) throw new Error('No encuentro el final del mástil'); t = t.slice(0, ya) + MOD + FIN + t.slice(fin + FIN.length); }
  else { const DZ = '/* ===== Rediseño de Guitarra Nivel 1 (2026-11-18)', k = t.split(DZ).length - 1; if (k !== 1) throw new Error('El bloque del rediseño aparece ' + k + ' veces'); t = t.replace(DZ, MOD + FIN + '\n' + DZ); } }

/* 3) Marcador, solo en la clase 3 de guitarra */
const A = '![Las seis cuerdas](guitarra/img/N1_cuerdas.svg)\n', B = A + '\n[[mastil]]\n';
const aplica = (s, json) => { const a = json ? JSON.stringify(A).slice(1, -1) : A, b = json ? JSON.stringify(B).slice(1, -1) : B;
  if (s.includes(b)) return s; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + A); return s.replace(a, b); };
const i0 = t.indexOf('{"n":3,', t.indexOf('const GNC1=[{"n":1,')), i1 = t.indexOf('},{"n":4,', i0);
if (i0 < 0 || i1 < 0) throw new Error('No encuentro la clase 3 de guitarra en GNC1');
t = t.slice(0, i0) + aplica(t.slice(i0, i1), true) + t.slice(i1);
if (process.argv.includes('--repo')) { const f = path.join(R, 'guitarra', 'nivel-1', 'clase-3.md'); let m = fs.readFileSync(f, 'utf8'); const crlf = m.includes('\r\n');
  m = aplica(m.replace(/\r\n/g, '\n'), false); fs.writeFileSync(f, crlf ? m.replace(/\n/g, '\r\n') : m); }
fs.writeFileSync(OUT, t);
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
