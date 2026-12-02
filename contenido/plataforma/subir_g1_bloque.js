/* SMI-09 · Bloque de Guitarra N1 (2026-12-02). Uso: node subir_g1_bloque.js IN OUT [--repo]
   Se aplica DESPUÉS de subir_alcance_g1.js y subir_mastil.js. Se puede correr varias veces (idempotente).
   1) Inserta (o reemplaza) ritmo.js (G1-07), acordes.js (G1-06), desafios.js (G1-RETOS) y cualidades.js (bloque G-1) justo después del bloque G1-MASTIL.
   2) Agrega a las clases de guitarra N1 (GNC1; con --repo también a sus .md) solo texto y marcadores nuevos; no borra ni cambia nada:
      · G1-C11-PREP (clase 10): [[rasgueo-c10]], el rasgueo hacia abajo explicado antes de la canción «Paso a paso».
      · G1-EXPLICA: clase 4 (SOL encima del pentagrama), 7 (ayuda del ejercicio de la cuenta), 9 (cómo afinar y la escritura E = EM),
        12 (repaso del Nivel 1 en el paso Leer).
      · G1-07: [[ritmo-c5]], [[ritmo-c6]] y [[ritmo-c7]] debajo de sus láminas de ritmo.
      · G1-06: [[acordes-c9]], [[acordes-c10]], [[acordes-c11]] y [[acordes-c12]] junto a los diagramas.
      · G1-RETOS: «🎵 Interpreto · Desafío AMA» en las clases 5, 7 y 9.
   No toca láminas, videos, guiones, otras carreras, la base ni sus reglas. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..');
if (!IN || !OUT) { console.error('Uso: node subir_g1_bloque.js IN OUT [--repo]'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const leer = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\r\n/g, '\n');

/* 1) Módulos */
/* AMA_GRUPOS (opcional, para verificar cada commit por separado): lista de grupos a aplicar, p. ej. AMA_GRUPOS=C11P,EXP. Sin ella, todos. */
const GR = process.env.AMA_GRUPOS ? process.env.AMA_GRUPOS.split(',') : ['C11P', 'EXP', 'G07', 'G06', 'RET', 'G129', 'G128'], usa = g => GR.includes(g);
const MOD = [['ritmo.js', 'G07'], ['acordes.js', 'G06'], ['desafios.js', 'RET'], ['cualidades.js', 'G129']].filter(([, g]) => usa(g)).map(([f]) => leer(f)).join(''), INI = '/* ===== G1-07 · G1-RITMO (SMI-09', FIN = '/* ===== /SMI-09 G1 ===== */', ANC = '/* ===== /G1-MASTIL ===== */';
{ const a = t.indexOf(INI);
  if (a >= 0) { const b = t.indexOf(FIN, a); if (b < 0) throw new Error('Bloque SMI-09 sin final'); t = t.slice(0, a) + MOD + FIN + t.slice(b + FIN.length); }
  else if (MOD) { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo final de G1-MASTIL'); t = t.replace(ANC, ANC + '\n' + MOD + FIN); } }

/* 2) Texto y marcadores: [grupo, clase, ancla, texto, 'antes' | 'despues'] */
const INS = [
  /* G1-C11-PREP · clase 10 */
  ['C11P', 10, '**Acordes:** Em, Am, E y A · **Rasgueo:** ↓ ↓ ↓ ↓ · 1 compás por acorde\n', '\n[[rasgueo-c10]]\n', 'despues'],
  /* G1-EXPLICA */
  ['EXP', 4, '- Notas en los espacios (1.º a 4.º): **FA – LA – DO – MI**.\n', '- **Encima del pentagrama** siguen las notas: justo encima de la 5.ª línea (FA) se escribe **SOL**. Por eso el SOL de la 1.ª cuerda (traste 3) aparece encima del pentagrama.\n', 'despues'],
  ['EXP', 7, '2. Escribe la cuenta: ♫ ♫ ♩ ♩ → 1 ___ 2 ___ 3 ___ 4\n', '\n**Ayuda:** cada par de corcheas (♫) lleva su **y**; la negra (♩) dura el tiempo completo, así que después de ella el espacio queda vacío. Ejemplo: ♫ ♩ → 1 **y** 2.\n', 'despues'],
  ['EXP', 9, '> **Cómo se escriben:** el acorde **mayor** lleva **M** mayúscula (EM = Mi mayor) y el **menor**, **m** minúscula (Em = Mi menor).\n',
    '\n> En las canciones de las clases 10 a 12 el acorde mayor se escribe solo con su letra: **E** = EM = Mi mayor, **A** = La mayor y **D** = Re mayor.\n\n'
    + '### 📖 Cómo afinar con el afinador\n- **Afinar** = ajustar cada cuerda a su nota girando su clavija.\n- Las cuerdas al aire, de la 6.ª a la 1.ª: **MI – LA – RE – SOL – SI – MI** (clase 3).\n'
    + '- Toca una cuerda al aire y mira el afinador: te dice qué nota suena y si está **baja** (le falta) o **alta** (se pasa).\n'
    + '- Gira la clavija **despacio** y vuelve a tocar. Si la nota se aleja del centro, gira hacia el otro lado.\n'
    + '- La primera vez, afina **con ayuda** de tu docente o de un adulto: una cuerda demasiado apretada se puede romper.\n', 'despues'],
  ['EXP', 12, '### 🎵 Canción 1 · «Dos amigos» (canción AMA)\n',
    '### 📖 Repaso del Nivel 1\n- **Mes 1:** las 7 notas con su cifrado, su grado y su color; las partes de la guitarra, la postura y las 6 cuerdas al aire (MI – LA – RE – SOL – SI – MI); el pentagrama y la clave de sol; MI, FA y SOL en la 1.ª cuerda.\n'
    + '- **Mes 2:** pulso, ritmo y tempo; redonda, blanca, negra y sus silencios; los compases de 2/4, 3/4 y 4/4; las corcheas; SI, DO y RE en la 2.ª cuerda; el «Himno de la alegría».\n'
    + '- **Mes 3:** los acordes Em, E, Am, A y D; tono y semitono; el rasgueo en negras y en corcheas; la tablatura; la escala de Do mayor.\n'
    + '- Para prepararte, vuelve a cualquier clase desde «Clases»: los mástiles, los ritmos y los acordes que suenan siguen ahí.\n\n', 'antes'],
  /* G1-07 */
  ['G07', 5, '![Ritmo para leer](guitarra/img/N1_ritmo_figuras.svg)\n', '\n[[ritmo-c5]]\n', 'despues'],
  ['G07', 6, '![Compases](guitarra/img/N1_compases.svg)\n', '\n[[ritmo-c6]]\n', 'despues'],
  ['G07', 7, '![Ritmo con corcheas](guitarra/img/N1_ritmo_corcheas.svg)\n', '\n[[ritmo-c7]]\n', 'despues'],
  /* G1-06 */
  ['G06', 9, '**EM = Em + el dedo 1** en la 3.ª cuerda, traste 1.\n', '\n[[acordes-c9]]\n', 'despues'],
  ['G06', 10, '**Truco:** Am tiene la misma forma que E, una cuerda más abajo. En Am y A **no toco la 6.ª cuerda**.\n', '\n[[acordes-c10]]\n', 'despues'],
  ['G06', 11, '| ![D](guitarra/img/N1_acorde_D.svg) | ![Rasgueos](guitarra/img/N1_rasgueo.svg) |\n', '\n[[acordes-c11]]\n', 'despues'],
  ['G06', 12, '![Acordes del Nivel 1](guitarra/img/N1_acordes.svg)\n', '\n[[acordes-c12]]\n', 'despues'],
  /* G1-RETOS */
  ['RET', 5, '### ✏️ Completa los compases de 4/4\n', '### 🎵 Interpreto · Desafío AMA\n**«Ritmo de figuras»** en la 6.ª cuerda al aire: la lectura de arriba, ahora con el metrónomo.\n\n[[reto-c5]]\n\n', 'antes'],
  ['RET', 7, '### ✏️ Escribo\n', '### 🎵 Interpreto · Desafío AMA\n**«Lectura en dos cuerdas»**: la lectura de arriba, ahora con su ritmo y el metrónomo.\n\n[[mastil-c7i]]\n\n', 'antes'],
  /* Bloque G-1 (G1-28 y G1-29) */
  ['G128', 1, '### ✏️ Completa la tabla\n', '### 🎵 Interpreto · La escala que canto\n- Escucho la escala en el **explorador** de arriba y la canto con el nombre de cada nota, subiendo y bajando: **DO – RE – MI – FA – SOL – LA – SI – DO**.\n- La canto otra vez con su cifrado: **C – D – E – F – G – A – B – C**.\n- Al final, toco la **6.ª cuerda** con el pulgar y la dejo sonar hasta que se apague.\n\n', 'antes'],
  ['G128', 2, '### ✏️ Une con una línea\n', '### 🎵 Interpreto · Desafío AMA\n**Las figuras con el pulso:** una redonda, dos blancas, cuatro negras y ocho corcheas. Escucha, di las sílabas con el pie en el pulso y luego toca 👏 en cada figura.\n\n[[ritmo-c2]]\n\n', 'antes'],
  ['G129', 3, '![Cualidades del sonido](guitarra/img/N1_cualidades_sonido.svg)\n', '\n[[cualidades]]\n', 'despues'],
  ['G128', 4, '### ✏️ Escribe\n', '### 🎵 Interpreto · Desafío AMA\n**MI – FA – SOL – FA – MI** en la 1.ª cuerda, leída en el pentagrama, dos veces seguidas con el metrónomo.\n\n[[mastil-c4i]]\n\n', 'antes'],
  ['RET', 9, '### 🏠 Mi tarea\n', '### 🎵 Interpreto · Desafío AMA\n**Em y EM en redondas**: tu primera pieza con acordes.\n\n[[rasgueo-c9]]\n\n', 'antes'] ];
const aplica = (s, A, X, donde, json) => { const a = json ? JSON.stringify(A).slice(1, -1) : A, x = json ? JSON.stringify(X).slice(1, -1) : X, b = donde === 'antes' ? x + a : a + x;
  if (s.includes(b)) return s; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + A.slice(0, 70)); return s.replace(a, () => b); };
const g0 = t.indexOf('const GNC1=[{"n":1,'); if (g0 < 0) throw new Error('No encuentro GNC1');
for (const [g, n, A, X, donde] of INS) { if (!usa(g)) continue;
  const i0 = t.indexOf('{"n":' + n + ',', g0), i1 = n < 12 ? t.indexOf('},{"n":' + (n + 1) + ',', i0) : t.indexOf('}]', i0);
  if (i0 < 0 || i1 < 0) throw new Error('No encuentro la clase ' + n + ' en GNC1');
  t = t.slice(0, i0) + aplica(t.slice(i0, i1), A, X, donde, true) + t.slice(i1);
  if (process.argv.includes('--repo')) { const f = path.join(R, 'guitarra', 'nivel-1', 'clase-' + n + '.md'); let m = fs.readFileSync(f, 'utf8'); const crlf = m.includes('\r\n');
    m = aplica(m.replace(/\r\n/g, '\n'), A, X, donde, false); fs.writeFileSync(f, crlf ? m.replace(/\n/g, '\r\n') : m); } }
fs.writeFileSync(OUT, t);
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
