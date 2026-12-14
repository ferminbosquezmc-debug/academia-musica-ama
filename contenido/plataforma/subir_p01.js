/* AMA-PRE-PROD-P01 (2026-12-14). Uso: node subir_p01.js IN OUT [--repo]. Se aplica DESPUÉS de subir_j5.js. Idempotente. Solo Piano (PNC).
   · P-PRE-07 (clase 14) y P-PRE-08 (clase 24): correcciones autorizadas por el director (los .md ya están corregidos; aquí se copia el cambio a PNC).
   · P-PRE-04: inserta demos_piano.js después del bloque G-3/P-2 y los marcadores [[demo-pNN]] antes de «### 🎹 Practico» en 11 clases; con --repo también en sus .md.
   No toca láminas, videos, locuciones, otras carreras ni la base. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..'), REPO = process.argv.includes('--repo');
if (!IN || !OUT) { console.error('Uso: node subir_p01.js IN OUT [--repo]'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const INI = '/* ===== P01-DEMOS (', FIN = '/* ===== /P01-DEMOS ===== */', ANC = '/* ===== /G-3 P-2 ===== */', MOD = fs.readFileSync(path.join(__dirname, 'demos_piano.js'), 'utf8').replace(/\r\n/g, '\n').trimEnd();
{ const a = t.indexOf(INI); if (a >= 0) { const b = t.indexOf(FIN, a); t = t.slice(0, a) + MOD + t.slice(b + FIN.length); }
  else { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo final de G-3/P-2'); t = t.replace(ANC, ANC + '\n' + MOD); } }
const CAMBIOS = [
  [14, 'piano/nivel-2/clase-14.md', 'ahí vive **FA**, el que está justo debajo del DO central.', 'ahí vive **FA** (FA3), el primer FA a la izquierda del DO central: cuatro teclas blancas más abajo.', 'reemplazo'],
  [24, 'piano/nivel-2/clase-24.md', 'Dedos:  1  1  4   4   |', 'Dedos:  ¹  ¹  4   4   |', 'reemplazo'] ];
[13, 15, 17, 18, 21, 23].forEach(n => CAMBIOS.push([n, 'piano/nivel-2/clase-' + n + '.md', '### 🎹 Practico', '[[demo-p' + n + ']]\n\n', 'antes']));
[25, 27, 30, 32, 33].forEach(n => CAMBIOS.push([n, 'piano/nivel-3/clase-' + n + '.md', '### 🎹 Practico', '[[demo-p' + n + ']]\n\n', 'antes']));
const aplica = (s, A, X, modo, json) => { const a = json ? JSON.stringify(A).slice(1, -1) : A, x = json ? JSON.stringify(X).slice(1, -1) : X, b = modo === 'antes' ? x + a : x;
  if (s.includes(b)) return s; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + A.slice(0, 60)); return s.replace(a, () => b); };
for (const [n, md, A, X, modo] of CAMBIOS) {
  const g0 = t.indexOf('const PNC=['); if (g0 < 0) throw new Error('No encuentro PNC');
  const re = new RegExp('\\{"n": ?' + n + ',', 'g'); re.lastIndex = g0; const m = re.exec(t); if (!m) throw new Error('No encuentro la clase ' + n);
  const re2 = new RegExp('\\{"n": ?' + (n + 1) + ',', 'g'); re2.lastIndex = m.index + 5; const m2 = re2.exec(t), lim = t.indexOf('}]', m.index), i1 = m2 && m2.index < lim ? m2.index : lim;
  t = t.slice(0, m.index) + aplica(t.slice(m.index, i1), A, X, modo, true) + t.slice(i1);
  if (REPO) { const f = path.join(R, md); let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n');
    s = aplica(s.replace(/\r\n/g, '\n'), A, X, modo, false); fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); } }
fs.writeFileSync(OUT, t); console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
