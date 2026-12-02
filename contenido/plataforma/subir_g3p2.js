/* Bloques G-3 (Guitarra: consolidación) y P-2 (Piano: consolidación integral), 2026-12-02. Uso: node subir_g3p2.js IN OUT [--repo]
   Se aplica DESPUÉS de subir_g2p1.js. Idempotente. Inserta kbacordes.js (acordes del piano con sonido) después del bloque G-2/P-1 y agrega
   solo marcadores y secciones «🎵 Interpreto» nuevas a GNC23 (guitarra 13–36) y PNC (piano 1–36); con --repo también a sus .md.
   Los demás componentes viven en rasgueo.js, mastil.js, cualidades.js y desafios.js (los insertan sus propios scripts). No toca láminas, videos ni la base. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..');
if (!IN || !OUT) { console.error('Uso: node subir_g3p2.js IN OUT [--repo]'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const INI = '/* ===== G-3 y P-2 (2026-12-02): módulos', MOD = INI + ' ===== */\n' + fs.readFileSync(path.join(__dirname, 'kbacordes.js'), 'utf8').replace(/\r\n/g, '\n'), FIN = '/* ===== /G-3 P-2 ===== */', ANC = '/* ===== /G-2 P-1 ===== */';
{ const a = t.indexOf(INI); if (a >= 0) { const b = t.indexOf(FIN, a); t = t.slice(0, a) + MOD + FIN + t.slice(b + FIN.length); }
  else { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo final de G-2/P-1'); t = t.replace(ANC, ANC + '\n' + MOD + FIN); } }
const G = 'GNC23', P = 'PNC';
const INS = [
  [G, 23, 'guitarra/nivel-2/clase-23.md', '### ✏️ Escribo\n', '[[rasgueo-c23]]\n\n', 'antes'],
  [G, 30, 'guitarra/nivel-3/clase-30.md', '### ✏️ Escribo\n', '[[rasgueo-c30]]\n\n', 'antes'],
  [G, 33, 'guitarra/nivel-3/clase-33.md', '### ✏️ Escribo\n', '### 🎵 Interpreto · «Estudio en Do»\nPrimero la melodía sola (paso 4) y después la obra completa (paso 5), con el metrónomo y la expresión del paso 6.\n\n[[mastil-c33m]]\n\n[[mastil-c33]]\n\n', 'antes'],
  [P, 1, 'piano/nivel-1/clase-1.md', '### ✏️ Completa la tabla\n', '### 🎵 Interpreto · La escala que canto\n- Con el dedo 3 de la mano derecha toco la escala desde el **DO central** y la canto con el nombre de cada nota, subiendo y bajando: **DO – RE – MI – FA – SOL – LA – SI – DO**.\n- La canto otra vez con su cifrado: **C – D – E – F – G – A – B – C**.\n- Al final, toco el **DO más grave** del piano y lo dejo sonar hasta que se apague.\n\n', 'antes'],
  [P, 3, 'piano/nivel-1/clase-3.md', '![Cualidades del sonido en el piano](piano/img/P1_cualidades_piano.svg)\n', '\n[[cualidades-p3]]\n', 'despues'],
  [P, 3, 'piano/nivel-1/clase-3.md', '### 👧 Para los más pequeños\n', '### 🎵 Interpreto\n**La orquesta del silencio:** con el metrónomo, mantengo una tecla 4 tiempos y callo 4 tiempos; si hay un compañero o familiar, toco cuando levanta la mano y paro cuando la baja.\n\n', 'antes'],
  [P, 9, 'piano/nivel-1/clase-9.md', '![Tríada de DO mayor](piano/img/P1_acorde_C.svg)\n', '\n[[kbac-p9]]\n', 'despues'],
  [P, 10, 'piano/nivel-1/clase-10.md', '![Tríadas C, F y G](piano/img/P1_triadas_CFG.svg)\n', '\n[[kbac-p10]]\n', 'despues'],
  [P, 11, 'piano/nivel-1/clase-11.md', '![C–F–G–C con bajo y acorde](piano/img/P1_acompanamiento.svg)\n', '\n[[kbac-p11]]\n', 'despues'],
  [P, 12, 'piano/nivel-1/clase-12.md', '![Tríadas C, F y G](piano/img/P1_triadas_CFG.svg)\n', '\n[[kbac-p12]]\n', 'despues'],
  [P, 19, 'piano/nivel-2/clase-19.md', '### 🖤 Lectura sin color\n', '### 🎵 Interpreto · Desafío AMA\n**La escala de Sol mayor** con la mano derecha y el metrónomo. ¡No olvides el FA♯!\n\n[[teclado-p19]]\n\n', 'antes'],
  [P, 20, 'piano/nivel-2/clase-20.md', '![Tríadas sobre los grados de Do mayor](piano/img/P2_triadas_grados.svg)\n', '\n[[kbac-p20]]\n', 'despues'],
  [P, 20, 'piano/nivel-2/clase-20.md', '### 🖤 Lectura sorpresa (sin color)\n', '### 🎵 Interpreto · La escalera de acordes\nCon la mano derecha (1-3-5) toco **CM – Dm – Em – FM – GM – Am – B° – CM**, una redonda por acorde con el metrónomo a 60 BPM, sin detenerme en los cambios. Primero la escucho en el teclado de arriba.\n\n', 'antes'],
  [P, 29, 'piano/nivel-3/clase-29.md', '![I–IV–V7–I en Do, Sol y Fa](piano/img/P3_funciones.svg)\n', '\n[[kbac-p29]]\n', 'despues'],
  [P, 29, 'piano/nivel-3/clase-29.md', '### ✏️ Escribo\n', '### 🎵 Interpreto · I – IV – V7 – I en tres tonalidades\nCon el metrónomo a 60 BPM, 4 tiempos por acorde: primero en **Do**, después en **Sol** y en **Fa**, con el bajo en la mano izquierda. Termino cada vuelta con la cadencia perfecta **V7 → I**.\n\n', 'antes'] ];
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
