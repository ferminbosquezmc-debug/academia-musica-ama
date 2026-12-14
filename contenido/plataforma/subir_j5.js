/* AMA-EXP-10.4.5 (2026-12-14): mástil de bajo de 5 cuerdas en N1–N3. Uso: node subir_j5.js IN OUT [--repo]   Idempotente.
   1) Reemplaza los bloques de instrumento.js (marcadores 15, 17, 19 y 21 cuando el mástil llega ahí) y de mastil.js + rasgueo.js por los del repositorio.
   2) Agrega a JNC (bajo) solo las líneas de marcador [[mastil-jN]] de las clases cuyo texto o lámina da posiciones exactas; con --repo también a sus .md.
   No cambia texto curricular, láminas, videos ni la base. No escribe en publicada/. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..'), REPO = process.argv.includes('--repo');
if (!IN || !OUT) { console.error('Uso: node subir_j5.js IN OUT [--repo]'); process.exit(1); }
if (path.resolve(OUT).includes(path.join('plataforma', 'publicada'))) throw new Error('No se escribe en publicada/');
let t = fs.readFileSync(IN, 'utf8');
const leer = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\r\n/g, '\n');
{ const I0 = '/* ===== Mi instrumento virtual', F = '/* ===== /instrumento ===== */', a = t.indexOf(I0), b = t.indexOf(F, a);
  if (a < 0 || b < 0 || t.indexOf(I0, a + 1) >= 0) throw new Error('Bloque de instrumento.js'); t = t.slice(0, a) + leer('instrumento.js').trimEnd() + '\n' + t.slice(b); }
{ const M = '/* ===== G1-MASTIL (', F = '/* ===== /G1-MASTIL ===== */', a = t.indexOf(M), b = t.indexOf(F, a);
  if (a < 0 || b < 0) throw new Error('Bloque del mástil'); t = t.slice(0, a) + leer('mastil.js') + leer('rasgueo.js') + t.slice(b); }
function clase(n) { const g0 = t.indexOf('const JNC=['); if (g0 < 0) throw new Error('No encuentro JNC');
  const re = new RegExp('\\{"n": ?' + n + ',', 'g'); re.lastIndex = g0; const m = re.exec(t); if (!m) throw new Error('Clase ' + n);
  const re2 = new RegExp('\\{"n": ?' + (n + 1) + ',', 'g'); re2.lastIndex = m.index + 5; const m2 = re2.exec(t), lim = t.indexOf('}]', m.index);
  return [m.index, m2 && m2.index < lim ? t.lastIndexOf('}', m2.index) + 1 : lim + 1]; }
const MDF = n => 'bajo/nivel-' + (n <= 12 ? 1 : n <= 24 ? 2 : 3) + '/clase-' + n + '.md';
const PR = '### 🎸 Practico\n';
const INS = [[9, PR, ['j9']], [17, PR, ['j17']], [20, PR, ['j20', 'j20b']], [22, '### 📖 Técnica de las dos manos\n', ['j22']],
  [23, '### 📖 Técnica · Notas cortas y largas\n', ['j23']], [25, '### 📖 Patrón 2 de la escala mayor\n', ['j25a']], [25, PR, ['j25']], [27, PR, ['j27']],
  [28, '### 📖 Construyo escalas mayores con el bajo\n', ['j28']], [28, PR, ['j28b']], [32, '### 📖 El relleno del bajista\n', ['j32', 'j32b']], [34, '### 📖 Tocar con la banda\n', ['j34']]];
const aplica = (s, A, X, json) => { const a = json ? JSON.stringify(A).slice(1, -1) : A, x = json ? JSON.stringify(X).slice(1, -1) : X;
  if (s.includes(x)) return s; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + A); return s.replace(a, () => x + a); };
for (const [n, A, ks] of INS) { const X = ks.map(k => '[[mastil-' + k + ']]\n\n').join(''), [i0, i1] = clase(n);
  t = t.slice(0, i0) + aplica(t.slice(i0, i1), A, X, true) + t.slice(i1);
  if (REPO) { const f = path.join(R, MDF(n)); let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n');
    s = aplica(s.replace(/\r\n/g, '\n'), A, X, false); fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); } }
fs.writeFileSync(OUT, t); console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB', INS.length, 'inserciones');
