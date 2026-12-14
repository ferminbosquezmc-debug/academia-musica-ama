/* ===== G1-C11-PREP (SMI-08.9): el rasgueo y el pulso · Guitarra N1 clase 11. Marcador en una línea propia: [[rasgueo-c11]].
   SMI-09 (2026-12-02): el mismo componente sirve, con su configuración (RGCFG), a la clase 10 ([[rasgueo-c10]]: el rasgueo hacia
   abajo de «Paso a paso», explicado antes de pedirlo) y a la clase 9 ([[rasgueo-c9]]: Desafío AMA, Em y EM en redondas con el pulgar).
   · Solo los dos rasgueos del currículo de la clase 11 (lámina N1_rasgueo.svg y lista «Practico»):
       Rasgueo 1 · negras   ↓ ↓ ↓ ↓        con A | A | D | D | E | E | A | A   (8 compases × 4 = 32 golpes)
       Rasgueo 2 · corcheas ↓↑ ↓↑ ↓↑ ↓↑    con Em | Em | Am | Am               (4 compases × 8 = 32 golpes)
   · Explica antes de pedir: qué es ↓ y ↑ y cómo se relacionan con el pulso (1 y 2 y 3 y 4 y).
   · 1 · Escucha y observa: suena el patrón con el metrónomo; se resaltan el tiempo, la flecha (dirección) y el acorde.
     Los botones ↓ y ↑ hacen sonar un golpe suelto del acorde elegido.
   · 2 · Interpreta: 4 clics de entrada y el metrónomo; el estudiante toca ↓ o ↑ en cada golpe (botones o flechas del teclado).
     Cuenta la dirección correcta a tiempo (tolerancia: el menor entre 0,25 s y 0,4 de la distancia entre golpes).
     Logro: 29 de 32 (90 %). Empieza a 60 BPM y solo sube de 5 en 5 después de lograrlo (S.rg11.best1 / best2).
   · Reutiliza AC(), viPluck() y las formas de acorde VIG de instrumento.js, y mlClic() de mastil.js. Sin dependencias externas.
   · El sonido se programa justo antes de cada golpe, para que «Detener» calle todo enseguida. ===== */
const RGPAT = {
  1: { nom: 'Rasgueo 1 · negras', sym: '↓ ↓ ↓ ↓', cel: 'D·D·D·D·', ac: ['AM', 'AM', 'DM', 'DM', 'EM', 'EM', 'AM', 'AM'], cif: ['A', 'A', 'D', 'D', 'E', 'E', 'A', 'A'] },
  2: { nom: 'Rasgueo 2 · corcheas', sym: '↓↑ ↓↑ ↓↑ ↓↑', cel: 'DUDUDUDU', ac: ['Em', 'Em', 'Am', 'Am'], cif: ['Em', 'Em', 'Am', 'Am'] },
  /* Clase 10: la canción «Paso a paso» (Em Am Em Am E A E A, 1 compás por acorde, ↓ ↓ ↓ ↓) */
  3: { nom: 'Rasgueo 1 · negras', sym: '↓ ↓ ↓ ↓', cel: 'D·D·D·D·', ac: ['Em', 'Am', 'Em', 'Am', 'EM', 'AM', 'EM', 'AM'], cif: ['Em', 'Am', 'Em', 'Am', 'E', 'A', 'E', 'A'] },
  /* Clase 9: «Em | EM | Em | EM en redondas, con el pulgar» (lista Practico), dos veces */
  /* G-2 (2026-12-02), clase 17 (Guitarra N2): los cuatro patrones de G2_rasgueos, leídos de las flechas de la lámina (dorado = acento):
     1 ↓ en cada pulso · 2 ↓↑ en todo el compás · 3 ↓ · ↓↑ · ↑ ↓↑ (balada y pop) · 4 vals 3/4: p (bajo con el pulgar) en el 1, ↓ en el 2 y el 3.
     Acordes de la lista «Practico» y del «Vals de los acordes». Clase 20: I–IV–V–I en Do (C F G C) con el patrón 3. */
  5: { nom: 'Patrón 1 · básico', sym: '↓ ↓ ↓ ↓', cel: 'D·D·D·D·', acento: true, ac: ['GM', 'GM', 'GM', 'GM'], cif: ['G', 'G', 'G', 'G'] },
  6: { nom: 'Patrón 2 · abajo y arriba', sym: '↓↑ ↓↑ ↓↑ ↓↑', cel: 'DUDUDUDU', acento: true, ac: ['GM', 'GM', 'GM', 'GM'], cif: ['G', 'G', 'G', 'G'] },
  7: { nom: 'Patrón 3 · balada y pop', sym: '↓ · ↓↑ · ↑ ↓↑', cel: 'D·DU·UDU', acento: true, ac: ['GM', 'Em', 'CM', 'DM', 'GM', 'Em', 'CM', 'DM'], cif: ['G', 'Em', 'C', 'D', 'G', 'Em', 'C', 'D'] },
  8: { nom: 'Patrón 4 · vals 3/4', sym: 'p ↓ ↓', cel: 'B·D·D·', num: 3, acento: true, ac: ['GM', 'GM', 'CM', 'GM', 'DM', 'DM', 'GM', 'GM', 'CM', 'CM', 'GM', 'Em', 'DM', 'DM', 'GM', 'GM'], cif: ['G', 'G', 'C', 'G', 'D', 'D', 'G', 'G', 'C', 'C', 'G', 'Em', 'D', 'D', 'G', 'G'] },
  9: { nom: 'Patrón 3 con C – F – G – C', sym: '↓ · ↓↑ · ↑ ↓↑', cel: 'D·DU·UDU', acento: true, ac: ['CM', 'Fp', 'GM', 'CM', 'CM', 'Fp', 'GM', 'CM'], cif: ['C', 'F', 'G', 'C', 'C', 'F', 'G', 'C'] },
  /* G-3 (2026-12-02), clase 23 (Guitarra N2): semicorcheas (↓↑↓↑ en cada pulso, «ti-ri-ti-ri», Em), escalera de dinámicas y crescendo
     (patrón 1 con G: p, mf, f), y la «Canción del puente»: A suave (p) con arpegio p-i-m-a y B fuerte (f) con el patrón 3 (síncopa).
     Clase 30 (Guitarra N3): los cinco estilos de G3_estilos, leídos de la lámina, con G – Em – C – D (dos compases por acorde):
     balada p-i-m-a · pop ↓ · ↓↑ · ↑ ↓↑ · vals 3/4 p ↓ ↓ · caribeño p ✕ · ✕ p ✕ · ✕ (✕ = golpe apagado) · shuffle ↓ · ↓ en tresillo (E7 y A7).
     sub = celdas por pulso (2 corcheas, 3 tresillo, 4 semicorcheas) · dyn = dinámica de cada compás.
     Arpegio: p = bajo del acorde (pulgar) · i = 3.ª cuerda · m = 2.ª · a = 1.ª. */
  10: { nom: 'Semicorcheas', sym: '↓↑↓↑ en cada pulso', cel: 'DUDUDUDUDUDUDUDU', sub: 4, ac: ['Em', 'Em', 'Em', 'Em'], cif: ['Em', 'Em', 'Em', 'Em'] },
  11: { nom: 'Escalera de dinámicas', sym: 'p · mf · f', cel: 'D·D·D·D·', ac: Array(12).fill('GM'), cif: Array(12).fill('G'), dyn: ['p', 'p', 'p', 'p', 'mf', 'mf', 'mf', 'mf', 'f', 'f', 'f', 'f'] },
  12: { nom: 'Crescendo', sym: 'de p a f', cel: 'D·D·D·D·', ac: ['GM', 'GM', 'GM', 'GM'], cif: ['G', 'G', 'G', 'G'], dyn: ['p', 'mp', 'mf', 'f'] },
  13: { nom: 'Canción del puente · A (p)', sym: 'p i m a', cel: 'BimaBima', ac: ['GM', 'Em', 'CM', 'DM', 'GM', 'Em', 'CM', 'DM'], cif: ['G', 'Em', 'C', 'D', 'G', 'Em', 'C', 'D'], dyn: Array(8).fill('p') },
  14: { nom: 'Canción del puente · B (f)', sym: '↓ · ↓↑ · ↑ ↓↑', cel: 'D·DU·UDU', acento: true, ac: ['CM', 'DM', 'GM', 'Em', 'CM', 'DM', 'GM', 'GM'], cif: ['C', 'D', 'G', 'Em', 'C', 'D', 'G', 'G'], dyn: Array(8).fill('f') },
  15: { nom: 'Balada', sym: 'p i m a', cel: 'BimaBima', ac: ['GM', 'GM', 'Em', 'Em', 'CM', 'CM', 'DM', 'DM'], cif: ['G', 'G', 'Em', 'Em', 'C', 'C', 'D', 'D'] },
  16: { nom: 'Pop · síncopa', sym: '↓ · ↓↑ · ↑ ↓↑', cel: 'D·DU·UDU', acento: true, ac: ['GM', 'GM', 'Em', 'Em', 'CM', 'CM', 'DM', 'DM'], cif: ['G', 'G', 'Em', 'Em', 'C', 'C', 'D', 'D'] },
  17: { nom: 'Vals 3/4', sym: 'p ↓ ↓', cel: 'B·D·D·', num: 3, acento: true, ac: ['GM', 'GM', 'Em', 'Em', 'CM', 'CM', 'DM', 'DM'], cif: ['G', 'G', 'Em', 'Em', 'C', 'C', 'D', 'D'] },
  18: { nom: 'Caribeño', sym: 'p ✕ · ✕ p ✕ · ✕', cel: 'BX·XBX·X', ac: ['GM', 'GM', 'Em', 'Em', 'CM', 'CM', 'DM', 'DM'], cif: ['G', 'G', 'Em', 'Em', 'C', 'C', 'D', 'D'] },
  19: { nom: 'Shuffle · tresillo', sym: '↓ · ↓ en cada pulso', cel: 'D·DD·DD·DD·D', sub: 3, acento: true, ac: ['E7', 'E7', 'A7', 'A7', 'E7', 'E7', 'A7', 'A7'], cif: ['E7', 'E7', 'A7', 'A7', 'E7', 'E7', 'A7', 'A7'] },
  4: { nom: 'Redondas con el pulgar', sym: '↓ en el 1 de cada compás', cel: 'D·······', ac: ['Em', 'EM', 'Em', 'EM', 'Em', 'EM', 'Em', 'EM'], cif: ['Em', 'EM', 'Em', 'EM', 'Em', 'EM', 'Em', 'EM'] } };
const RGEXP11 = '<p class="mute" style="font-size:15px;margin:4px 0 6px">Primero entiende el movimiento; después lo tocas con el metrónomo.</p><ul>'
    + '<li><b class="rg-d">↓ Abajo</b>: la mano va hacia el suelo y pasa de la cuerda grave a la aguda. Suena más fuerte.</li>'
    + '<li><b class="rg-u">↑ Arriba</b>: la mano va hacia el techo y roza las cuerdas agudas. Suena más suave.</li>'
    + '<li><b>El pulso</b> se cuenta <b>1, 2, 3, 4</b>. En el <b>rasgueo 1</b> hay un ↓ en cada pulso (negras). En el <b>rasgueo 2</b> hay ↓ en el pulso y ↑ en el «y», justo en medio (corcheas).</li>'
    + '<li>El movimiento sale de la <b>muñeca</b>, no de todo el brazo.</li></ul>';
const RGCFG = {
  'rasgueo-c23': { id: 'rg-c23', st: 'rg23', pats: [10, 11, 12, 13, 14], titulo: '🎸 Semicorcheas, dinámicas y la «Canción del puente», con sonido',
    exp: '<p class="mute" style="font-size:15px;margin:4px 0 6px">Escucha cada ejercicio y obsérvalo; después tócalo con el metrónomo.</p><ul>'
      + '<li><b>Semicorcheas:</b> 4 golpes en cada pulso, <b>↓↑↓↑</b> («ti-ri-ti-ri»). Empieza lento: baja el tempo a 50 con 🐢.</li>'
      + '<li><b>Dinámicas:</b> el mismo rasgueo en <b>p</b> (suave), <b>mf</b> (medio fuerte) y <b>f</b> (fuerte). En el crescendo cada compás suena un poco más fuerte.</li>'
      + '<li><b>«Canción del puente»:</b> la parte A suave, con arpegio <b>p-i-m-a</b> (p = bajo con el pulgar; i, m y a = 3.ª, 2.ª y 1.ª cuerda); la parte B fuerte, con el patrón 3. Su ↑ de la «y» del 2 se deja sonar sobre el 3: la <b>síncopa</b>.</li>'
      + '<li>En «Interpreta», el bajo y las letras del arpegio se marcan con ↓.</li></ul>' },
  'rasgueo-c30': { id: 'rg-c30', st: 'rg30', pats: [15, 16, 17, 18, 19], titulo: '🎸 Cinco estilos, con sonido',
    exp: '<p class="mute" style="font-size:15px;margin:4px 0 6px">Los estilos de la lámina con G – Em – C – D, dos compases por acorde. El shuffle, con E7 y A7.</p><ul>'
      + '<li><b>Balada:</b> arpegio p-i-m-a en corcheas. <b>Pop:</b> la síncopa del patrón 3.</li>'
      + '<li><b>Vals:</b> compás de 3/4, bajo con el pulgar y dos rasgueos.</li>'
      + '<li><b>Caribeño:</b> bajo con el pulgar en el 1 y el 3; <b>✕ golpe apagado</b> (un «chas» corto) en todas las «y».</li>'
      + '<li><b>Shuffle:</b> tresillo «tri-o-la» en cada pulso; suenan la 1.ª y la 3.ª sílaba: largo-corto. Practícalo a 70 BPM.</li>'
      + '<li>En «Interpreta», el bajo, el arpegio y el golpe apagado se marcan con ↓.</li></ul>' },
  'rasgueo-c17': { id: 'rg-c17', st: 'rg17', pats: [5, 6, 7, 8], titulo: '🎸 Los cuatro patrones, con sonido y acento',
    exp: '<p class="mute" style="font-size:15px;margin:4px 0 6px">Los patrones de la lámina, con el acento en el 1 (el golpe un poco más fuerte).</p><ul>'
      + '<li>La mano se mueve <b>siempre</b> abajo-arriba, como un péndulo, aunque no toque: <b>↓</b> en los números y <b>↑</b> en las «y».</li>'
      + '<li>En el <b>patrón 3</b> (balada y pop) la mano pasa sin tocar en la «y» del 1 y en el 3.</li>'
      + '<li>En el <b>vals</b> (3/4), el pulgar toca el <b>bajo</b> del acorde en el 1 (la cuerda más grave del acorde) y la mano rasguea suave en el 2 y el 3. En «Interpreta», el bajo se marca con ↓.</li></ul>' },
  'rasgueo-c20': { id: 'rg-c20', st: 'rg20', pats: [9], reto: true, titulo: '🏆 Desafío AMA · I – IV – V – I en Do',
    exp: '<p class="mute" style="font-size:15px;margin:4px 0 6px">C – F – G – C, dos veces, con el patrón 3 (balada y pop). F es el pequeño: el dedo 1 pisa la 1.ª y la 2.ª cuerda.</p>' },
  'rasgueo-c11': { id: 'rg-c11', st: 'rg11', pats: [1, 2], titulo: '🎸 El rasgueo y el pulso', exp: RGEXP11 },
  'rasgueo-c10': { id: 'rg-c10', st: 'rg10', pats: [3], solo: 'D', titulo: '🎸 Antes de la canción: el rasgueo hacia abajo',
    exp: '<p class="mute" style="font-size:15px;margin:4px 0 6px">La canción «Paso a paso» pide <b>↓ ↓ ↓ ↓</b>. Antes de tocarla, entiende el movimiento.</p><ul>'
      + '<li><b>Rasguear</b> = tocar varias cuerdas con un solo movimiento.</li>'
      + '<li><b class="rg-d">↓ Abajo</b>: la mano va hacia el suelo y pasa de la cuerda grave a la aguda.</li>'
      + '<li>Un <b>↓ en cada pulso</b>: 1, 2, 3, 4. Cada acorde dura <b>un compás</b> (4 golpes).</li>'
      + '<li>El movimiento sale de la <b>muñeca</b>. En la clase 11 aprenderás el golpe hacia arriba ↑.</li></ul>' },
  'rasgueo-c9': { id: 'rg-c9', st: 'rg9', pats: [4], solo: 'D', reto: true, titulo: '🏆 Desafío AMA · Em y EM en redondas',
    exp: '<p class="mute" style="font-size:15px;margin:4px 0 6px">Tu primera pieza con acordes: <b>Em | EM | Em | EM</b>, dos veces, un acorde por compás.</p><ul>'
      + '<li>Con el <b>pulgar</b>, un golpe <b class="rg-d">↓ hacia abajo</b> en el <b>1</b> de cada compás.</li>'
      + '<li>El acorde suena los <b>4 tiempos</b> (redonda) mientras cuentas 1, 2, 3, 4.</li>'
      + '<li>Mientras cuentas, prepara el acorde siguiente: EM es Em + el dedo 1.</li></ul>' } };
const RGCEL = ['1', 'y', '2', 'y', '3', 'y', '4', 'y'];
const rgSub = P => P.sub || 2;
const rgCel = P => { const u = rgSub(P); if (u === 2) return RGCEL; const L = []; for (let b = 1; b <= P.cel.length / u; b++) L.push(...(u === 3 ? [String(b), '', 'a'] : [String(b), 'ri', 'ti', 'ri'])); return L; };
const RGDYN = { pp: .35, p: .5, mp: .7, mf: .9, f: 1.2, ff: 1.45 };
const rgSim = x => x === 'D' ? '↓' : x === 'B' ? 'p' : x === 'U' ? '↑' : x === 'X' ? '✕' : 'ima'.includes(x) ? x : '·';
const rgDesc = x => x === 'D' ? 'abajo' : x === 'U' ? 'arriba' : x === 'B' ? 'bajo con el pulgar' : x === 'X' ? 'golpe apagado' : 'ima'.includes(x) ? 'dedo ' + x : 'sin golpe';
let RGK = 'rasgueo-c11';
const rgC = k => RGCFG[k || RGK];
const rgSt = k => { const c = rgC(k); return (S[c.st] = S[c.st] || {}); };
const rgPn = (st, c) => c.pats.includes(st.pat) ? st.pat : c.pats[0];
const rgPat = st => RGPAT[rgPn(st, rgC())];
const rgMeta = n => n < 10 ? n - 1 : Math.ceil(n * .9);
const rgBpmMax = (st, md) => md === 'int' ? Math.max(60, (st['best' + rgPn(st, rgC())] || 55) + 5) : 100;
const rgBpm = (st, md) => Math.min(Math.max(st.bpm || 60, 40), rgBpmMax(st, md));
/* Golpes del patrón: [compás, celda, dirección, tiempo en pulsos] */
const rgN = P => P.num || 4;
const rgGolpes = P => { const g = [], N = rgN(P), u = rgSub(P); P.ac.forEach((_, c) => [...P.cel].forEach((x, i) => { if (x !== '·') g.push([c, i, x, c * N + i / u, !!P.acento && i === 0]); })); return g; };
/* Un golpe del acorde: ↓ de la cuerda grave a la aguda (todas las que suenan); ↑ de la aguda a la grave, solo las agudas y más suave */
/* Golpe apagado (✕): un «chas» corto de ruido filtrado, sin nota */
function rgChas(t, k) { const a = AC(), n = Math.floor(a.sampleRate * .07), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = 2200; f.Q.value = .8; g.gain.value = .9 * (k || 1); s.connect(f).connect(g).connect(a.destination); s.start(t); }
function rgGolpe(ac, up, t, bajo, acc, x, dk) { const sh = (VIG.find(x => x[0] === ac) || [])[1] || (typeof ACF !== 'undefined' && ACF[ac] && ACF[ac].f); if (!sh) return; const op = viOpen('guitarra'), o = sh.map((f, i) => [6 - i, f]).filter(x => x[1] >= 0), k = (acc ? 1.35 : 1) * (dk || 1);
  if (x === 'X') return rgChas(t, k);
  if (x && 'ima'.includes(x)) { const cu = { i: 3, m: 2, a: 1 }[x], p = o.find(y => y[0] === cu); if (p) return viPluck(op[cu - 1] + p[1], t, false, .9 * k, 5000); return; }
  if (bajo) { const [s, f] = o[0]; return viPluck(op[s - 1] + f, t, true, 1.1 * k); }
  if (up) o.filter(x => x[0] <= 4).reverse().forEach(([s, f], j) => viPluck(op[s - 1] + f, t + j * .016, false, (.55 - j * .06) * k, 7500));
  else o.forEach(([s, f], j) => viPluck(op[s - 1] + f, t + j * .03, false, (1.05 + j * .04) * k, 3800)); }
let RGT = [], RGI = null;
function rgPara() { RGT.forEach(clearTimeout); RGT = []; RGI = null; }
function rgHtml(k) { if (k) RGK = k; const C = rgC(), st = rgSt(), pn = rgPn(st, C), P = RGPAT[pn], md = st.modo || 'obs', b = rgBpm(st, md), mx = rgBpmMax(st, md), n = rgGolpes(P).length, meta = rgMeta(n), best = st['best' + pn];
  return '<div class="card rg" id="' + C.id + '" data-rgk="' + RGK + '"><h3>' + C.titulo + '</h3>'
    + '<div class="rg-exp">' + C.exp + '</div>'
    + (C.pats.length > 1 ? '<div class="pl-op" role="group" aria-label="Rasgueo">' + C.pats.map(p => '<button class="chip" data-rgp="' + p + '" aria-pressed="' + (pn === p) + '">' + RGPAT[p].nom + ' · ' + RGPAT[p].sym + '</button>').join('') + '</div>' : '')
    + '<div class="pl-op" role="group" aria-label="Modalidad">' + [['obs', '1 · Escucha y observa'], ['int', '2 · Interpreta']].map(([m, t]) => '<button class="chip" data-rgm="' + m + '" aria-pressed="' + (m === md) + '">' + t + '</button>').join('') + '</div>'
    + '<div class="pl-op ml-tempo" role="group" aria-label="Tempo"><button class="btn ghost" data-rgt="-"' + (b <= 40 ? ' disabled' : '') + ' aria-label="Más lento: bajar 5">🐢 −5</button>'
    + '<span class="ml-bpm"><b>' + b + '</b> BPM</span><button class="btn ghost" data-rgt="+"' + (b >= mx ? ' disabled' : '') + ' aria-label="Más rápido: subir 5">🐇 +5</button></div>'
    + (md === 'int' && b >= mx ? '<p class="mute ml-r">' + (best ? 'Para subir a ' + (mx + 5) + ' BPM, logra primero el rasgueo a ' + mx + '.' : 'Empieza a 60 BPM. Cuando lo logres, se abre 65.') + '</p>' : '')
    + '<div class="rg-ac" aria-label="Acordes, un compás cada uno">' + P.cif.map((a, c) => '<span data-rgc="' + c + '">' + a + (P.dyn ? ' <em class="rg-dy">' + P.dyn[c] + '</em>' : '') + '</span>').join('<i>|</i>') + '</div>'
    + '<div class="rg-g' + (P.cel.length > 8 ? ' rg-gp' : '') + '" style="grid-template-columns:repeat(' + P.cel.length + ',minmax(0,1fr))" role="img" aria-label="' + P.nom + ': ' + [...P.cel].map((x, i) => (rgCel(P)[i] || '·') + ' ' + rgDesc(x)).join(', ') + '">'
    + rgCel(P).map((x, i) => '<b class="' + (i % rgSub(P) ? 'y' : '') + '">' + x + '</b>').join('')
    + [...P.cel].map((x, i) => '<span data-rgi="' + i + '" class="' + (x === 'U' ? 'u' : x === '·' ? 'n' : x === 'X' ? 'x' : 'd') + '">' + rgSim(x) + '</span>').join('') + '</div>'
    + '<div class="rg-big" aria-hidden="true"><span class="rg-flecha">' + (P.cel[0] === 'U' ? '↑' : '↓') + '</span><span class="rg-pul"></span></div>'
    + '<div class="pl-op">' + (md === 'int' ? '<button class="btn" data-rgx="int">▶ Empezar</button>' : '<button class="btn" data-rgx="obs">▶ Escuchar el rasgueo</button>') + '<button class="btn ghost" data-rgx="stop">⏹ Detener</button></div>'
    + '<div class="rg-tap' + (C.solo ? ' rg-1' : '') + '" role="group" aria-label="Golpes"><button class="rg-b rg-d" data-rgd="D" aria-label="Golpe hacia abajo">↓<small>Abajo</small></button>' + (C.solo ? '' : '<button class="rg-b rg-u" data-rgd="U" aria-label="Golpe hacia arriba">↑<small>Arriba</small></button>') + '</div>'
    + '<p class="ml-info rg-info" aria-live="polite">' + (md === 'int' ? 'Toca ▶ Empezar: suenan 4 clics y entras con el primer golpe. Toca ' + (C.solo ? '↓ (o la flecha ↓ del teclado)' : '↓ o ↑ (o las flechas del teclado)') + ' en cada golpe.' : 'Toca ▶ Escuchar el rasgueo, o ' + (C.solo ? '↓' : '↓ y ↑') + ' para oír cada golpe.') + '</p>'
    + '<p class="ml-r mute rg-meta">' + (md === 'int' ? (best ? '🏅 Ya lograste este rasgueo a ' + best + ' BPM. ' : '') + 'Meta: ' + meta + ' de ' + n + ' golpes ' + (C.solo ? '' : 'en la dirección correcta ') + 'y a tiempo, a 60 BPM. Luego sube de 5 en 5.' : P.cel[2] === '·' ? 'Escucha: un ↓ en el 1 y el acorde suena hasta el compás siguiente.' : 'Escucha cómo el ↓ cae en el pulso (1, 2, 3, 4)' + (P.cel[1] === 'U' ? ' y el ↑ en el «y».' : '.')) + '</p></div>'; }
function rgRe(root, sel) { rgPara(); const k = root.dataset.rgk; root.outerHTML = rgHtml(k); const n = document.querySelector('#' + RGCFG[k].id + ' ' + sel); if (n) n.focus(); }
const rgUsa = root => { RGK = root.dataset.rgk; return root; };
/* Resalta la celda, la dirección, el pulso y el acorde */
function rgVer(root, c, i, dir) { root.querySelectorAll('.rg-g span').forEach(x => x.classList.toggle('now', +x.dataset.rgi === i));
  root.querySelectorAll('.rg-ac span').forEach(x => x.classList.toggle('now', +x.dataset.rgc === c));
  const f = root.querySelector('.rg-flecha'), p = root.querySelector('.rg-pul');
  if (f) { f.textContent = dir === 'U' ? '↑' : dir === 'X' ? '✕' : dir === 'B' || 'ima'.includes(dir) ? rgSim(dir) : '↓'; f.className = 'rg-flecha ' + (dir === 'U' ? 'u' : 'd') + ' on'; void f.offsetWidth; }
  if (p) { const P = rgPat(rgSt()), u = rgSub(P); p.textContent = c < 0 ? '' : 'Compás ' + (c + 1) + ' · ' + (i % u ? (u === 2 ? '«y»' : 'entre pulsos') : 'pulso ' + (i / u + 1)) + ' · ' + rgDesc(dir) + (P.dyn ? ' · ' + P.dyn[c] : ''); } }
/* Programa un sonido justo antes de su hora (60 ms), para poder detenerlo */
function rgAt(t, fn) { const a = AC(); RGT.push(setTimeout(fn, Math.max(0, (t - a.currentTime - .06) * 1000))); }
function rgObs(root) { AMA.metro.empieza('rasgueo', () => { rgPara(); if (root.isConnected) rgVer(root, -1, -1, 'D'); }); rgPara(); rgUsa(root); const st = rgSt(), P = rgPat(st), a = AC(); if (a.state === 'suspended') a.resume();
  const N = rgN(P), beat = 60 / rgBpm(st, 'obs'), t0 = a.currentTime + .3, osc = [], G = rgGolpes(P), fin = P.ac.length * N;
  const i = root.querySelector('.rg-info'); i.setAttribute('aria-live', 'off'); i.textContent = 'Suena ' + P.nom.toLowerCase() + ' con ' + P.cif.join(' | ') + '.';
  for (let n = 0; n < fin; n++) { const t = t0 + n * beat; rgAt(t, () => mlClic(t, n % N === 0, osc)); }
  G.forEach(([c, ci, d, tp, acc]) => { const t = t0 + tp * beat; rgAt(t, () => { rgGolpe(P.ac[c], d === 'U', t, d === 'B', acc, d, P.dyn && RGDYN[P.dyn[c]]); RGT.push(setTimeout(() => root.isConnected && rgVer(root, c, ci, d), 60)); }); });
  RGT.push(setTimeout(() => { if (!i.isConnected) return; i.setAttribute('aria-live', 'polite'); rgVer(root, -1, -1, 'D');
    i.innerHTML = 'Sonó el rasgueo completo. Ahora tócalo tú en la guitarra, o pasa a «Interpreta».'; }, (t0 + fin * beat - a.currentTime + .2) * 1000)); }
function rgInt(root) { AMA.metro.empieza('rasgueo', () => { rgPara(); if (root.isConnected) rgVer(root, -1, -1, 'D'); }); rgPara(); rgUsa(root); const st = rgSt(), P = rgPat(st), a = AC(); if (a.state === 'suspended') a.resume();
  const N = rgN(P), bpm = rgBpm(st, 'int'), beat = 60 / bpm, G = rgGolpes(P), fin = P.ac.length * N, t0 = a.currentTime + .3 + N * beat, osc = [];
  const paso = beat * Math.min(1, ...G.slice(1).map((g, j) => g[3] - G[j][3]).filter(x => x > 0));
  RGI = { G, t0, beat, bpm, j: 0, res: [], tol: Math.min(.25, .4 * paso), P, k: RGK };
  for (let n = -N; n < fin; n++) { const t = t0 + n * beat; rgAt(t, () => mlClic(t, ((n % N) + N) % N === 0, osc)); }
  const i = root.querySelector('.rg-info'); i.setAttribute('aria-live', 'off');
  for (let n = N; n >= 1; n--) RGT.push(setTimeout(() => { if (i.isConnected) i.textContent = 'Prepárate… ' + n; }, Math.max(0, (t0 - n * beat - a.currentTime) * 1000)));
  G.forEach(([c, ci, d, tp], j) => { const t = t0 + tp * beat;
    RGT.push(setTimeout(() => { if (!RGI || !root.isConnected) return; rgVer(root, c, ci, d); if (j === 0) i.textContent = '¡Toca! Sigue la flecha resaltada.'; }, Math.max(0, (t - a.currentTime) * 1000)));
    RGT.push(setTimeout(() => rgVence(root), Math.max(0, (t + RGI.tol - a.currentTime) * 1000) + 20)); }); }
function rgVence(root) { if (!RGI || !root.isConnected || root.dataset.rgk !== RGI.k) return; const a = AC();
  while (RGI.j < RGI.G.length && a.currentTime > RGI.t0 + RGI.G[RGI.j][3] * RGI.beat + RGI.tol) { RGI.res[RGI.j] = 'tarde'; RGI.j++; }
  rgCuenta(root); if (RGI.j >= RGI.G.length) rgFin(root); }
function rgCuenta(root) { const r = RGI.res, m = root.querySelector('.rg-meta'); if (m) m.textContent = '✓ ' + r.filter(x => x === 'ok').length + ' · ✗ ' + r.filter(x => x === 'mal').length + ' · ⏱ ' + r.filter(x => x === 'tarde').length + ' de ' + RGI.G.length + ' golpes'; }
function rgToca(root, dir) { rgUsa(root); if (rgC().solo && dir === 'U') return; const st = rgSt(), P = rgPat(st), a = AC(); if (a.state === 'suspended') a.resume(); const i = root.querySelector('.rg-info');
  if (!RGI) { const c = Math.max(0, [...root.querySelectorAll('.rg-ac span')].findIndex(x => x.classList.contains('now'))); rgGolpe(P.ac[c], dir === 'U', a.currentTime + .01);
    i.setAttribute('aria-live', 'polite'); i.innerHTML = (dir === 'U' ? '↑ <b>Arriba</b>: de la cuerda aguda hacia la grave, solo las agudas, más suave.' : '↓ <b>Abajo</b>: de la cuerda grave a la aguda, todas, más fuerte.') + ' Acorde ' + P.cif[c] + '.'; return; }
  if (RGI.k !== RGK) return; rgVence(root); if (!RGI) return; const j = RGI.j; if (j >= RGI.G.length) return; const [c, , d, tp] = RGI.G[j], t = RGI.t0 + tp * RGI.beat, now = a.currentTime;
  if (now < t - RGI.tol) { i.textContent = '⏳ Todavía no: espera el golpe.'; return; }
  rgGolpe(P.ac[c], dir === 'U', now, d === 'B' && dir === 'D', false, dir === 'D' && d !== 'D' && d !== 'B' ? d : null, P.dyn && RGDYN[P.dyn[c]]); const ok = dir === (d === 'U' ? 'U' : 'D'); RGI.res[j] = ok ? 'ok' : 'mal'; RGI.j++;
  i.textContent = ok ? '✓ ' + (d === 'U' ? '↑' : '↓') : '✗ Era ' + (d === 'U' ? '↑ arriba' : '↓ abajo') + '.'; rgCuenta(root);
  if (RGI.j >= RGI.G.length) RGT.push(setTimeout(() => rgFin(root), 300)); }
function rgFin(root) { if (!RGI) return; RGK = RGI.k; const st = rgSt(), k = 'best' + rgPn(st, rgC()), r = RGI.res, n = RGI.G.length, bpm = RGI.bpm, G = RGI.G;
  const ok = r.filter(x => x === 'ok').length, mal = r.filter(x => x === 'mal').length, tarde = n - ok - mal, meta = rgMeta(n), logro = ok >= meta;
  if (logro) st.fe = new Date().toISOString().slice(0, 10);
  const malos = [...new Set(G.map((g, j) => r[j] !== 'ok' ? g[0] + 1 : 0).filter(Boolean))];
  if (logro) st[k] = Math.max(st[k] || 0, bpm); try { save(); } catch (x) {}
  const C = rgC(); rgRe(root, '[data-rgx="int"]'); const nr = document.getElementById(C.id); if (!nr) return; const i = nr.querySelector('.rg-info'); i.setAttribute('aria-live', 'polite');
  i.innerHTML = '<b>' + ok + ' de ' + n + '</b> golpes correctos y a tiempo a ' + bpm + ' BPM · ' + (C.solo ? '' : '✗ dirección equivocada: ' + mal + ' · ') + '⏱ tarde o sin tocar: ' + tarde + '.'
    + (malos.length ? '<br>Repasa ' + (malos.length > 1 ? 'los compases ' + malos.slice(0, -1).join(', ') + ' y ' + malos.slice(-1) : 'el compás ' + malos[0]) + ' en «Escucha y observa».' : '')
    + (logro ? '<br>🏅 ¡Logrado a ' + bpm + ' BPM! ' + (bpm < 100 ? 'Ya puedes subir a ' + (bpm + 5) + '.' : '') : '<br>La meta es ' + meta + ' de ' + n + '. ¡Otra vez, con calma!'); }
{ const _mdR = mdR; mdR = function (t) { return _mdR(t).replace(/<p style="margin-top:8px">\[\[(rasgueo-c(?:9|10|11|17|20|23|30))\]\]<\/p>/g, (_, k) => { try { return rgHtml(k); } catch (e) { return ''; } }); }; }
document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('.rg [data-rgd]'); if (!b) return; e.preventDefault(); rgToca(b.closest('.rg'), b.dataset.rgd); });
document.addEventListener('keydown', e => { const root = e.target.closest && e.target.closest('.rg'); if (!root) return;
  const b = e.target.closest('[data-rgd]'), d = e.key === 'ArrowDown' ? 'D' : e.key === 'ArrowUp' ? 'U' : b && (e.key === 'Enter' || e.key === ' ') ? b.dataset.rgd : null;
  if (!d) return; e.preventDefault(); rgToca(root, d); });
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; let b; const st = () => rgSt(rgUsa(b.closest('.rg')).dataset.rgk);
  if (b = t.closest('.rg [data-rgp]')) { st().pat = +b.dataset.rgp; try { save(); } catch (x) {} return rgRe(b.closest('.rg'), '[data-rgp="' + b.dataset.rgp + '"]'); }
  if (b = t.closest('.rg [data-rgm]')) { st().modo = b.dataset.rgm; try { save(); } catch (x) {} return rgRe(b.closest('.rg'), '[data-rgm="' + b.dataset.rgm + '"]'); }
  if (b = t.closest('.rg [data-rgt]')) { const s = st(), md = s.modo || 'obs'; s.bpm = Math.min(Math.max(rgBpm(s, md) + (b.dataset.rgt === '+' ? 5 : -5), 40), rgBpmMax(s, md)); try { save(); } catch (x) {} return rgRe(b.closest('.rg'), '[data-rgt="' + b.dataset.rgt + '"]'); }
  if (b = t.closest('.rg [data-rgx="obs"]')) return rgObs(b.closest('.rg'));
  if (b = t.closest('.rg [data-rgx="int"]')) return rgInt(b.closest('.rg'));
  if (b = t.closest('.rg [data-rgx="stop"]')) { const root = b.closest('.rg'); rgPara(); rgVer(root, -1, -1, 'D'); const i = root.querySelector('.rg-info'); i.setAttribute('aria-live', 'polite'); i.textContent = 'Detenido.'; } });
{ const css = document.createElement('style');
  css.textContent = '.rg{margin:16px 0}.rg h3{margin:0}.rg-exp ul{margin:0 0 6px;padding-left:20px;font-size:15px}.rg-exp li{margin-top:4px}.rg .chip{min-height:44px}'
    + '.rg .pl-op{flex-wrap:wrap}.rg [data-rgp]{flex:1 1 auto;white-space:normal;max-width:100%;text-align:center}.rg-d{color:var(--gold2)}.rg-u{color:#bfe3f5}'
    + '.rg-ac{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:10px 0 0;font-weight:700}.rg-ac span{min-width:2.4em;text-align:center;padding:4px 6px;border:1px solid var(--line);border-radius:8px}.rg-ac span.now{border-color:var(--gold2);box-shadow:0 0 0 2px var(--gold2)}.rg-ac i{color:var(--mute);font-style:normal}'
    + '.rg-g{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin-top:10px;text-align:center}.rg-g b{font-size:14px;color:var(--gold2)}.rg-g b.y{opacity:.65;font-weight:400}'
    + '.rg-g span{height:40px;line-height:40px;border-radius:8px;font-size:22px;font-weight:700}.rg-g .d{background:var(--gold);color:#000}.rg-g .u{background:#fbf7ef;color:#000}.rg-g .n{border:1px dashed #5a5240;color:#5a5240}'
    + '.rg-g span.now{outline:3px solid #fff;outline-offset:2px;transform:scale(1.08)}.rg-g .x{background:#3a3226;color:#fbf7ef}.rg-gp{gap:2px}.rg-gp span{font-size:15px;height:34px;line-height:34px;border-radius:6px}.rg-gp b{font-size:11px}.rg-dy{font-style:italic;font-weight:600;color:var(--gold2);font-family:Georgia,serif}'
    + '.rg-big{display:flex;align-items:center;gap:14px;margin-top:10px;min-height:64px}.rg-flecha{font-size:52px;line-height:1;font-weight:700;width:60px;text-align:center}.rg-flecha.d{color:var(--gold2)}.rg-flecha.u{color:#bfe3f5}'
    + '.rg-flecha.on.d{animation:rgab .25s ease-out}.rg-flecha.on.u{animation:rgar .25s ease-out}@keyframes rgab{from{transform:translateY(-14px)}}@keyframes rgar{from{transform:translateY(14px)}}'
    + '.rg-pul{font-size:16px}'
    + '.rg-tap{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.rg-b{min-height:72px;border-radius:16px;border:2px solid var(--line);font:700 30px/1 Jost,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;touch-action:manipulation;background:#0b0905}'
    + '.rg-b small{font-size:14px;font-weight:600}.rg-b.rg-d{border-color:var(--gold)}.rg-b.rg-u{border-color:#bfe3f5}.rg-tap.rg-1{grid-template-columns:1fr}.rg-b:active{transform:scale(.97)}.rg-info{min-height:3em}'
    + '@media (prefers-reduced-motion:reduce){.rg-flecha.on.d,.rg-flecha.on.u{animation:none}.rg-g span.now{transform:none}}';
  document.head.append(css); }
