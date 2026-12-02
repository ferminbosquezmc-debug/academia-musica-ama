/* Bloques G-2 (Guitarra N2 y N3) y P-1 (Piano N1), 2026-12-02. Uso: node subir_g2p1.js IN OUT [--repo]
   Se aplica DESPUÉS de subir_t1.js. Idempotente. Inserta g2p1.js (CSS) después del bloque T-1 y agrega solo marcadores y
   secciones «🎵 Interpreto» nuevas a GNC23 (guitarra 13–36) y PNC (piano 1–36); con --repo también a sus .md.
   Los componentes viven en mastil.js, acordes.js, rasgueo.js, ritmo.js y desafios.js. No toca láminas, videos ni la base. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..');
if (!IN || !OUT) { console.error('Uso: node subir_g2p1.js IN OUT [--repo]'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const MOD = fs.readFileSync(path.join(__dirname, 'g2p1.js'), 'utf8').replace(/\r\n/g, '\n'), INI = '/* ===== G-2 y P-1 (2026-12-02): ajustes', FIN = '/* ===== /G-2 P-1 ===== */', ANC = '/* ===== /T-1 ===== */';
{ const a = t.indexOf(INI); if (a >= 0) { const b = t.indexOf(FIN, a); t = t.slice(0, a) + MOD + FIN + t.slice(b + FIN.length); }
  else { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo final de T-1'); t = t.replace(ANC, ANC + '\n' + MOD + FIN); } }
const G = 'GNC23', P = 'PNC';
const INS = [
  [G, 15, 'guitarra/nivel-2/clase-15.md', '![Escala de Sol mayor en primera posición](guitarra/img/G2_escala_sol.svg)\n', '\n[[mastil-c15]]\n', 'despues'],
  [G, 16, 'guitarra/nivel-2/clase-16.md', '![Los cinco acordes del mes 4](guitarra/img/G2_acordes_mes4.svg)\n', '\n[[acordes-c16]]\n', 'despues'],
  [G, 17, 'guitarra/nivel-2/clase-17.md', '![Patrones de rasgueo](guitarra/img/G2_rasgueos.svg)\n', '\n[[rasgueo-c17]]\n', 'despues'],
  [G, 19, 'guitarra/nivel-2/clase-19.md', '### ✏️ Escribe los grados\n', '### 🎵 Interpreto · Desafío AMA\n**La escala de DO con sus grados**, con el metrónomo: di el grado de cada nota mientras la tocas.\n\n[[mastil-c19]]\n\n', 'antes'],
  [G, 20, 'guitarra/nivel-2/clase-20.md', '![Los acordes de la tonalidad de Do mayor](guitarra/img/G2_acordes_tonalidad.svg)\n', '\n[[acordes-c20]]\n', 'despues'],
  [G, 20, 'guitarra/nivel-2/clase-20.md', '### ✅ Evaluación del mes 5\n', '### 🎵 Interpreto · Desafío AMA\n**I – IV – V – I en Do:** C – F – G – C con el patrón 3 de rasgueo.\n\n[[rasgueo-c20]]\n\n', 'antes'],
  [G, 21, 'guitarra/nivel-2/clase-21.md', '![La cejilla: F y Bm](guitarra/img/G2_cejilla.svg)\n', '\n[[acordes-c21]]\n', 'despues'],
  [G, 22, 'guitarra/nivel-2/clase-22.md', '![Acordes de séptima: G7, D7, E7 y A7](guitarra/img/G2_septimas.svg)\n', '\n[[acordes-c22]]\n', 'despues'],
  [G, 25, 'guitarra/nivel-3/clase-25.md', '![Escalas de La menor y Mi menor](guitarra/img/G3_escalas_menores.svg)\n', '\n[[mastil-c25a]]\n\n[[mastil-c25b]]\n', 'despues'],
  [G, 26, 'guitarra/nivel-3/clase-26.md', '![Acordes de quinta](guitarra/img/G3_quintas.svg)\n', '\n[[acordes-c26]]\n', 'despues'],
  [G, 28, 'guitarra/nivel-3/clase-28.md', '![Séptimas móviles con cejilla](guitarra/img/G3_septimas_cejilla.svg)\n', '\n[[acordes-c28]]\n', 'despues'],
  [G, 32, 'guitarra/nivel-3/clase-32.md', '![Pentatónica de La menor, caja 1](guitarra/img/G3_pentatonica.svg)\n', '\n[[mastil-c32]]\n', 'despues'],
  [P, 2, 'piano/nivel-1/clase-2.md', '### 🛡️ Cuido mi piano\n', '### 🎵 Interpreto · Desafío AMA\n**Las figuras con el pulso:** una redonda, dos blancas, cuatro negras y ocho corcheas. Escucha, di las sílabas con el pie en el pulso y luego toca 👏 en cada figura.\n\n[[ritmo-p2]]\n\n', 'antes'],
  [P, 4, 'piano/nivel-1/clase-4.md', '![DO-RE-MI](piano/img/P1_do_re_mi.svg)\n', '\n[[teclado-c4]]\n', 'despues'],
  [P, 5, 'piano/nivel-1/clase-5.md', '![Ritmo para leer](guitarra/img/N1_ritmo_figuras.svg)\n', '\n[[ritmo-p5]]\n', 'despues'],
  [P, 5, 'piano/nivel-1/clase-5.md', '![Ejercicio de cinco dedos](piano/img/P1_cinco_dedos.svg)\n', '\n[[teclado-c5]]\n', 'despues'],
  [P, 5, 'piano/nivel-1/clase-5.md', '### ✏️ Completa los compases de 4/4\n', '### 🎵 Interpreto · Desafío AMA\n**«Ritmo de figuras»** en la tecla DO central: la lectura de arriba, ahora con el metrónomo.\n\n[[reto-p5]]\n\n', 'antes'],
  [P, 6, 'piano/nivel-1/clase-6.md', '![Compases](guitarra/img/N1_compases.svg)\n', '\n[[ritmo-p6]]\n', 'despues'],
  [P, 7, 'piano/nivel-1/clase-7.md', '### ✏️ Escribo\n', '### 🎵 Interpreto · Desafío AMA\n**Las corcheas** de la lámina en la tecla DO central, con el metrónomo.\n\n[[ritmo-p7]]\n\n', 'antes'],
  [P, 8, 'piano/nivel-1/clase-8.md', '![El Himno en la posición de DO: notas y dedos](piano/img/P1_himno_dedos.svg)\n', '\n[[teclado-c8]]\n', 'despues'],
  [P, 11, 'piano/nivel-1/clase-11.md', '![Escala de Do con el paso del pulgar](piano/img/P1_escala_do_md.svg)\n', '\n[[teclado-c11]]\n', 'despues'] ];
const aplica = (s, A, X, donde, json) => { const a = json ? JSON.stringify(A).slice(1, -1) : A, x = json ? JSON.stringify(X).slice(1, -1) : X, b = donde === 'antes' ? x + a : a + x;
  if (s.includes(b)) return s; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + A.slice(0, 70)); return s.replace(a, () => b); };
for (const [arr, n, md, A, X, donde] of INS) {
  const g0 = t.indexOf('const ' + arr + '=['); if (g0 < 0) throw new Error('No encuentro ' + arr);
  const re = new RegExp('\\{"n": ?' + n + ',', 'g'); re.lastIndex = g0; const m = re.exec(t); if (!m) throw new Error('No encuentro la clase ' + n + ' en ' + arr);
  const i0 = m.index, re2 = new RegExp('\\{"n": ?' + (n + 1) + ',', 'g'); re2.lastIndex = i0 + 5; const m2 = re2.exec(t); const i1 = m2 ? m2.index : t.indexOf('}]', i0);
  t = t.slice(0, i0) + aplica(t.slice(i0, i1), A, X, donde, true) + t.slice(i1);
  if (process.argv.includes('--repo')) { const f = path.join(R, md); let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n');
    s = aplica(s.replace(/\r\n/g, '\n'), A, X, donde, false); fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); } }
fs.writeFileSync(OUT, t); console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
