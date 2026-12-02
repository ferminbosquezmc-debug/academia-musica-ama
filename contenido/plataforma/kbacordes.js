/* ===== P-2 (bloque G-3 · P-2, 2026-12-02): acordes que suenan en el teclado del piano. Marcadores en una línea propia: [[kbac-p9]] … [[kbac-p29]].
   · Complementa las láminas (sin cambios): P1_acorde_C, P1_triadas_CFG, P1_acompanamiento, P2_triadas_grados y P3_funciones.
   · Notas y dedos copiados de las tablas de cada clase (desplazamiento en semitonos desde el DO central, DO4 = 0):
       N1 · C DO-MI-SOL (md 1-3-5 · mi 5-3-1, una octava abajo) · F FA-LA-DO · G SOL-SI-RE · bajo de la clase 11: DO 5 · FA 2 · SOL 1.
       N2 · clase 20: las 7 tríadas de Do mayor (md 1-3-5) y CM→Cm, DM→Dm, EM→Em moviendo el dedo 3.
       N3 · clase 29: I – IV – V7 – I con acordes vecinos en Do, Sol y Fa (md I 1-3-5 · IV 1-3-5 · V7 1-4-5); bajo con la izquierda en la octava 3.
   · Cada tecla del acorde lleva su color AMA y su nombre (los ♯ y ♭ conservan el color de su natural) y el número de dedo.
   · «En bloque», «Nota por nota» y la progresión con metrónomo (patrones de la clase). Las teclas suenan al tocarlas (Tab y Enter también).
   · «¿Qué escuchas?»: 10 preguntas de oído de la propia clase; logro con 8 de 10 al primer intento.
   · Reutiliza AC(), viPiano(), NCOL/nc() y mlClic() de mastil.js. Sin dependencias externas. ===== */
/* viPiano con volumen y duración opcionales (P-2). Sin los parámetros nuevos suena exactamente igual que antes (pico .3, caída natural). */
viPiano = function (m, t0, vol, dur) { const c = AC(); if (c.state === 'suspended') c.resume(); const t = t0 || c.currentTime, f = 440 * Math.pow(2, (m - 69) / 12), g = c.createGain(), nat = Math.max(.9, 3.2 - (m - 48) * .06), v = .3 * (vol == null ? 1 : vol);
  const dec = dur ? Math.min(nat, Math.max(.15, dur)) : nat; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006);
  if (dur && dur < nat) { g.gain.exponentialRampToValueAtTime(Math.max(.002, v * .35), t + dec * .85); g.gain.exponentialRampToValueAtTime(.001, t + dec + .08); } else g.gain.exponentialRampToValueAtTime(.001, t + dec);
  g.connect(c.destination); [1, 2, 3, 4, 5].forEach((h, i) => { const o = c.createOscillator(), a = c.createGain(); o.type = 'sine'; o.frequency.value = f * h; a.gain.value = [1, .45, .22, .12, .06][i]; o.connect(a).connect(g); o.start(t); o.stop(t + dec + .12); }); };
const KBN = ['DO', 'DO♯', 'RE', 'RE♯', 'MI', 'FA', 'FA♯', 'SOL', 'SOL♯', 'LA', 'LA♯', 'SI'];
const kbNom = f => KBN[((f % 12) + 12) % 12];
/* Acordes: md = mano derecha [desplazamiento, dedo, nombre opcional] · mi = mano izquierda · b = bajo de la izquierda [desplazamiento, dedo] */
const KBA = {
  C: { cif: 'C', nom: 'DO mayor', md: [[0, 1], [4, 3], [7, 5]], mi: [[-12, 5], [-8, 3], [-5, 1]], b: [-12, 5] },
  F: { cif: 'F', nom: 'FA mayor', md: [[5, 1], [9, 3], [12, 5]], mi: [[-7, 5], [-3, 3], [0, 1]], b: [-7, 2] },
  G: { cif: 'G', nom: 'SOL mayor', md: [[7, 1], [11, 3], [14, 5]], mi: [[-5, 5], [-1, 3], [2, 1]], b: [-5, 1] },
  /* Clase 20 (N2): tríadas sobre los grados de Do mayor */
  CM: { cif: 'CM', nom: 'I · mayor', md: [[0, 1], [4, 3], [7, 5]], t: 0 }, Dm: { cif: 'Dm', nom: 'ii · menor', md: [[2, 1], [5, 3], [9, 5]], t: 1 },
  Em: { cif: 'Em', nom: 'iii · menor', md: [[4, 1], [7, 3], [11, 5]], t: 1 }, FM: { cif: 'FM', nom: 'IV · mayor', md: [[5, 1], [9, 3], [12, 5]], t: 0 },
  GM: { cif: 'GM', nom: 'V · mayor', md: [[7, 1], [11, 3], [14, 5]], t: 0 }, Am: { cif: 'Am', nom: 'vi · menor', md: [[9, 1], [12, 3], [16, 5]], t: 1 },
  Bd: { cif: 'B°', nom: 'vii° · disminuido', md: [[11, 1], [14, 3], [17, 5]], t: 2 },
  Cm: { cif: 'Cm', nom: 'DO menor', md: [[0, 1], [3, 3, 'MI♭'], [7, 5]], t: 1 }, DM: { cif: 'DM', nom: 'RE mayor', md: [[2, 1], [6, 3], [9, 5]], t: 0 },
  EM: { cif: 'EM', nom: 'MI mayor', md: [[4, 1], [8, 3], [11, 5]], t: 0 },
  /* Clase 29 (N3): I – IV – V7 – I con acordes vecinos */
  dI: { cif: 'C', nom: 'I · tónica', md: [[0, 1], [4, 3], [7, 5]], b: [-12] }, dIV: { cif: 'F', nom: 'IV · subdominante', md: [[0, 1], [5, 3], [9, 5]], b: [-7] },
  dV: { cif: 'G7', nom: 'V7 · dominante', md: [[-1, 1], [5, 4], [7, 5]], b: [-5] }, dV3: { cif: 'G', nom: 'V · dominante', md: [[-1, 1], [2, 3], [7, 5]], b: [-5] },
  sI: { cif: 'G', nom: 'I · tónica', md: [[7, 1], [11, 3], [14, 5]], b: [-5] }, sIV: { cif: 'C', nom: 'IV · subdominante', md: [[7, 1], [12, 3], [16, 5]], b: [-12] },
  sV: { cif: 'D7', nom: 'V7 · dominante', md: [[6, 1], [12, 4], [14, 5]], b: [-10] },
  fI: { cif: 'F', nom: 'I · tónica', md: [[5, 1], [9, 3], [12, 5]], b: [-7] }, fIV: { cif: 'B♭', nom: 'IV · subdominante', md: [[5, 1], [10, 3, 'SI♭'], [14, 5]], b: [-2, 0, 'SI♭'] },
  fV: { cif: 'C7', nom: 'V7 · dominante', md: [[4, 1], [10, 4, 'SI♭'], [12, 5]], b: [-12] } };
/* Patrones: compases de eventos [tipo, pulso, duración] · a = acorde de la mano elegida · b = bajo · n0, n1, n2 = una nota del acorde (mano derecha) · l = acorde de la mano izquierda */
const KBP = {
  bloque: { nom: 'Redondas en bloque', num: 4, med: [[['a', 0, 4]]] },
  pulso: { nom: 'Redonda, blancas y negras', num: 4, med: [[['a', 0, 4]], [['a', 0, 2], ['a', 2, 2]], [['a', 0, 1], ['a', 1, 1], ['a', 2, 1], ['a', 3, 1]]] },
  armel: { nom: 'Armonía y melodía', num: 4, med: [[['l', 0, 4], ['n0', 0, 1], ['n1', 1, 1], ['n2', 2, 2]]] },
  p1: { nom: 'Patrón 1 · bloque', num: 4, med: [[['b', 0, 4], ['a', 0, 4]]] },
  p2: { nom: 'Patrón 2 · bajo y acorde', num: 4, med: [[['b', 0, 2], ['a', 2, 2]]] },
  p3: { nom: 'Patrón 3 · vals (3/4)', num: 3, med: [[['b', 0, 1], ['a', 1, 1], ['a', 2, 1]]] },
  vec: { nom: 'Bajo y acorde vecino', num: 4, med: [[['b', 0, 4], ['a', 0, 4]]] } };
const kbChord = (o, mi) => mi ? (o.mi || o.md) : o.md;
/* Preguntas de oído (de la lista «Practico» de cada clase) */
const KBQ = {
  melarm: { q: '¿Melodía o armonía?', ops: ['Melodía · una nota tras otra', 'Armonía · todas juntas'], gen: () => { const v = Math.random() < .5 ? 0 : 1; return { ans: v, play: t => kbSuenaAc('C', false, t, v === 0) }; } },
  tipo: { q: '¿Mayor, menor o disminuido?', ops: ['Mayor', 'Menor', 'Disminuido'], gen: () => { const L = ['CM', 'Dm', 'Em', 'FM', 'GM', 'Am', 'Bd'], a = L[Math.floor(Math.random() * 7)]; return { ans: KBA[a].t, play: t => kbSuenaAc(a, false, t) }; } },
  cad: { q: '¿La progresión queda abierta o cierra?', ops: ['Abierta · semicadencia (termina en V)', 'Cierra · cadencia perfecta (V7 → I)'], gen: () => { const v = Math.random() < .5 ? 0 : 1, P = v ? ['dI', 'dIV', 'dV', 'dI'] : ['dI', 'dIV', 'dV3'];
    return { ans: v, play: t => P.forEach((a, j) => { kbSuenaAc(a, false, t + j * 1.4); kbNota(KBA[a].b[0], t + j * 1.4); }) }; } } };
const KBCFG = {
  'kbac-p9': { id: 'kb-p9', st: 'kbp9', titulo: '🎹 La tríada de DO mayor (C), con sonido', manos: true, sets: [{ nom: 'C', ac: ['C'], prog: ['C', 'C', 'C'], pats: ['pulso', 'armel'] }], quiz: 'melarm',
    txt: '<b>Tecla sí, tecla no, tecla sí:</b> DO – MI – SOL. Mano derecha 1-3-5; mano izquierda 5-3-1, una octava abajo. Escucha el acorde en bloque (las tres juntas) y nota por nota. Con el pulso: una redonda, dos blancas y cuatro negras.' },
  'kbac-p10': { id: 'kb-p10', st: 'kbp10', titulo: '🎹 C, F y G, con sonido', manos: true, sets: [{ nom: 'C F G', ac: ['C', 'F', 'G'], prog: ['C', 'F', 'G', 'C'], pats: ['bloque'] }],
    txt: 'Se forman igual que C: <b>tecla sí, tecla no</b>. La mano se mueve <b>entera, con la misma forma</b>. Escucha cada acorde y después la secuencia <b>C – F – G – C</b> en redondas a 60 BPM (Taller práctico #3).' },
  'kbac-p11': { id: 'kb-p11', st: 'kbp11', titulo: '🎹 Bajo y acorde, con sonido', sets: [{ nom: 'C F G', ac: ['C', 'F', 'G'], prog: ['C', 'F', 'G', 'C'], pats: ['p1', 'p2', 'p3'], bajo: true }],
    txt: 'La <b>mano izquierda</b> toca el bajo sin moverse de la posición de DO: DO con el 5, FA con el 2 y SOL con el 1. La <b>mano derecha</b> toca el acorde 1-3-5. Escucha los tres patrones con C – F – G – C.' },
  'kbac-p12': { id: 'kb-p12', st: 'kbp12', titulo: '🎹 Mis acordes del Nivel 1, con sonido', manos: true, sets: [{ nom: 'C F G', ac: ['C', 'F', 'G'], prog: ['C', 'F', 'G', 'C'], pats: ['bloque'] }],
    txt: 'Repasa C, F y G con cada mano antes de acompañar tus canciones: escúchalos en bloque, nota por nota y en la secuencia C – F – G – C.' },
  'kbac-p20': { id: 'kb-p20', st: 'kbp20', titulo: '🎹 Las tríadas de Do mayor, con sonido', quiz: 'tipo',
    sets: [{ nom: 'Los 7 grados', ac: ['CM', 'Dm', 'Em', 'FM', 'GM', 'Am', 'Bd'], prog: ['CM', 'Dm', 'Em', 'FM', 'GM', 'Am', 'Bd', 'CM'], pats: ['bloque'] },
      { nom: 'Mayor ↔ menor', ac: ['CM', 'Cm', 'DM', 'Dm', 'EM', 'Em'], prog: ['CM', 'Cm', 'DM', 'Dm', 'EM', 'Em'], pats: ['bloque'] }],
    txt: 'Una tríada sobre cada grado, con la mano derecha 1-3-5: I CM · ii Dm · iii Em · IV FM · V GM · vi Am · vii° B°. De mayor a menor, <b>baja el dedo 3 un semitono</b>. Escucha la escalera de acordes y di «mayor», «menor» o «disminuido».' },
  'kbac-p29': { id: 'kb-p29', st: 'kbp29', neutro: true, titulo: '🎵 I – IV – V7 – I en tres tonalidades, con sonido', quiz: 'cad',
    sets: [{ nom: 'Do mayor', ac: ['dI', 'dIV', 'dV'], prog: ['dI', 'dIV', 'dV', 'dI'], pats: ['vec'], bajo: true },
      { nom: 'Sol mayor', ac: ['sI', 'sIV', 'sV'], prog: ['sI', 'sIV', 'sV', 'sI'], pats: ['vec'], bajo: true },
      { nom: 'Fa mayor (SI♭)', ac: ['fI', 'fIV', 'fV'], prog: ['fI', 'fIV', 'fV', 'fI'], pats: ['vec'], bajo: true }],
    txt: 'La mano derecha casi no se mueve (acordes vecinos: I 1-3-5 · IV 1-3-5 · V7 1-4-5); la izquierda toca el bajo. Escucha la <b>tónica</b> (reposo), la <b>subdominante</b> (salida) y la <b>dominante</b> (tensión que pide volver). ¡Ojo con el FA♯ en Sol y el SI♭ en Fa!' } };
const kbSt = k => (S[KBCFG[k].st] = S[KBCFG[k].st] || {});
const kbSet = (k, st) => KBCFG[k].sets[Math.min(st.set || 0, KBCFG[k].sets.length - 1)];
const kbSel = (k, st) => { const s = kbSet(k, st); return s.ac.includes(st.ac) ? st.ac : s.ac[0]; };
const kbPat = (k, st) => { const s = kbSet(k, st); return s.pats.includes(st.pat) ? st.pat : s.pats[0]; };
let KBT = [];
function kbPara() { KBT.forEach(clearTimeout); KBT = []; }
const kbNota = (f, t, d) => viPiano(60 + f, t, 1, d);
function kbSuenaAc(a, mi, t, arp) { const N = kbChord(KBA[a], mi); N.forEach(([f], j) => kbNota(f, t + (arp ? j * .45 : j * .012))); }
/* Teclado SVG: rango de teclas blancas, notas activas con color, nombre y dedo */
const KBW = [0, 2, 4, 5, 7, 9, 11];
function kbTec(lo, hi, act, neutro) { const ws = []; for (let f = lo; f <= hi; f++) if (KBW.includes(((f % 12) + 12) % 12)) ws.push(f);
  const W = 34, H = 150, B = 22, on = f => act.find(x => x[0] === f);
  let h = '<svg class="vi-kb kb-svg" viewBox="0 0 ' + (ws.length * W) + ' ' + H + '" width="' + (ws.length * W) + '" height="' + H + '" role="group" aria-label="Teclado">';
  ws.forEach((f, i) => { const a = on(f), nm = a && (a[2] || kbNom(f)), col = a ? (neutro ? '#e8d9a8' : (nc(nm.charAt(0) + nm.slice(1).toLowerCase()) || '#fbf7ef')) : '#fbf7ef';
    h += '<rect data-kf="' + f + '" x="' + (i * W + 1) + '" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="5" fill="' + col + '" stroke="#000" tabindex="0" role="button" aria-label="' + (nm || kbNom(f)) + (f === 0 ? ' central' : '') + (a && a[1] ? ', dedo ' + a[1] : '') + '"></rect>';
    if (a) h += '<text x="' + (i * W + W / 2) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + ntx(col) + '" pointer-events="none">' + nm + '</text>'
      + (a[1] ? '<g pointer-events="none"><circle cx="' + (i * W + W / 2) + '" cy="' + (H - 40) + '" r="10" fill="#000"/><text x="' + (i * W + W / 2) + '" y="' + (H - 36) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">' + a[1] + '</text></g>' : '');
    if (f === 0 && !a) h += '<circle cx="' + (i * W + W / 2) + '" cy="' + (H - 14) + '" r="4" fill="#a79f8e" pointer-events="none"/>'; });
  ws.forEach((f, i) => { const n = f + 1; if (KBW.includes(((n % 12) + 12) % 12) || n > hi) return; const a = on(n), nm = a && (a[2] || kbNom(n)), col = a ? (neutro ? '#7a6224' : (nc(nm.charAt(0) + nm.slice(1, nm.length - 1).toLowerCase() + nm.slice(-1)) || '#111')) : '#111', x = (i + 1) * W - B / 2;
    h += '<rect data-kf="' + n + '" x="' + x + '" y="1" width="' + B + '" height="88" rx="3" fill="' + col + '" stroke="#000" stroke-width="' + (a ? 2 : 1) + '" tabindex="0" role="button" aria-label="' + (nm || kbNom(n)) + (a && a[1] ? ', dedo ' + a[1] : '') + '"></rect>';
    if (a) h += '<text x="' + (x + B / 2) + '" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="' + (a ? ntx(col) : '#fff') + '" pointer-events="none">' + nm.replace('♯', '').replace('♭', '') + (nm.includes('♭') ? '♭' : '♯') + '</text>'
      + (a[1] ? '<g pointer-events="none"><circle cx="' + (x + B / 2) + '" cy="58" r="9" fill="#fff"/><text x="' + (x + B / 2) + '" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#000">' + a[1] + '</text></g>' : ''); });
  return h + '</svg>'; }
function kbActivas(k, st, a) { const c = KBCFG[k], s = kbSet(k, st), A = KBA[a], mi = c.manos && st.mano === 'mi'; const L = kbChord(A, mi).slice(); if (s.bajo && A.b) L.push([A.b[0], A.b[1], A.b[2]]); return L; }
function kbRango(k) { const c = KBCFG[k]; let lo = 99, hi = -99; c.sets.forEach(s => s.ac.forEach(a => { const A = KBA[a]; [...A.md, ...(c.manos && A.mi ? A.mi : []), ...(s.bajo && A.b ? [A.b] : [])].forEach(([f]) => { lo = Math.min(lo, f); hi = Math.max(hi, f); }); }));
  lo -= 1; hi += 1; while (!KBW.includes(((lo % 12) + 12) % 12)) lo--; while (!KBW.includes(((hi % 12) + 12) % 12)) hi++; return [lo, hi]; }
function kbHtml(k) { { const c0 = KBCFG[k], s0 = kbSt(k); if (s0.e && !(s0.e.ej && s0.e.ej.play) && c0.quiz) s0.e.ej = KBQ[c0.quiz].gen(); } const c = KBCFG[k], st = kbSt(k), s = kbSet(k, st), a = kbSel(k, st), pn = kbPat(k, st), A = KBA[a], [lo, hi] = kbRango(k), mi = c.manos && st.mano === 'mi', q = st.e;
  return '<div class="card kba" id="' + c.id + '" data-kbk="' + k + '"><h3>' + c.titulo + '</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">' + c.txt + '</p>'
    + (c.sets.length > 1 ? '<div class="pl-op" role="group" aria-label="Grupo de acordes">' + c.sets.map((x, i) => '<button class="chip" data-kbs="' + i + '" aria-pressed="' + (x === s) + '">' + x.nom + '</button>').join('') + '</div>' : '')
    + (c.manos ? '<div class="pl-op" role="group" aria-label="Mano">' + [['md', '✋ Mano derecha'], ['mi', '🤚 Mano izquierda']].map(([m, t]) => '<button class="chip" data-kbm="' + m + '" aria-pressed="' + ((st.mano || 'md') === m) + '">' + t + '</button>').join('') + '</div>' : '')
    + '<div class="pl-op" role="group" aria-label="Acorde">' + s.ac.map(x => '<button class="chip" data-kba="' + x + '" aria-pressed="' + (x === a) + '">' + KBA[x].cif + ' · ' + KBA[x].nom + '</button>').join('') + '</div>'
    + '<div class="vi-scroll">' + kbTec(lo, hi, kbActivas(k, st, a), c.neutro) + '</div>'
    + '<p class="kb-not">' + KBA[a].cif + ' = ' + kbChord(A, mi).map(([f, , n]) => n || kbNom(f)).join(' – ') + ' · dedos ' + kbChord(A, mi).map(x => x[1]).join('-') + (s.bajo && A.b ? ' · bajo ' + (A.b[2] || kbNom(A.b[0])) + (A.b[1] ? ' (dedo ' + A.b[1] + ')' : '') : '') + '</p>'
    + '<div class="pl-op"><button class="btn ghost" data-kbx="bloque">▶ En bloque</button><button class="btn ghost" data-kbx="arp">▶ Nota por nota</button></div>'
    + '<h4 class="m4h4">Con el metrónomo · ' + s.prog.map(x => KBA[x].cif).join(' – ') + '</h4>'
    + (s.pats.length > 1 ? '<div class="pl-op" role="group" aria-label="Patrón">' + s.pats.map(p => '<button class="chip" data-kbp="' + p + '" aria-pressed="' + (p === pn) + '">' + KBP[p].nom + '</button>').join('') + '</div>' : '<p class="mute" style="font-size:14px;margin:0">' + KBP[pn].nom + ' · 60 BPM</p>')
    + '<div class="kb-pr" aria-label="Acordes, un compás cada uno">' + s.prog.map((x, j) => '<span data-kbj="' + j + '">' + KBA[x].cif + '</span>').join('<i>|</i>') + '</div>'
    + '<div class="pl-op"><button class="btn" data-kbx="prog">▶ Escuchar a 60 BPM</button><button class="btn ghost" data-kbx="stop">⏹ Detener</button></div>'
    + '<p class="ml-info kb-info" aria-live="polite">Toca un acorde, «En bloque» o «Nota por nota». Cada tecla suena al tocarla.</p>'
    + (c.quiz ? '<h4 class="m4h4">¿Qué escuchas? · ' + KBQ[c.quiz].q + '</h4><p class="kb-q" aria-live="polite">' + (q ? 'Pregunta ' + (q.n + 1) + ' de 10.' : 'Suena un ejemplo; elige la respuesta. Son 10 preguntas.') + '</p>'
      + '<div class="pl-op"><button class="btn" data-kbq="go">' + (q ? '↺ Empezar de nuevo' : '▶ Empezar (10 preguntas)') + '</button>' + (q ? '<button class="btn ghost" data-kbq="oir">▶ Escuchar otra vez</button>' : '') + '</div>'
      + (q ? '<div class="pl-op kb-r" role="group" aria-label="Respuesta">' + KBQ[c.quiz].ops.map((o, i) => '<button class="btn ghost" data-kbr="' + i + '">' + o + '</button>').join('') + '</div>' : '')
      + '<p class="ml-r mute kb-best">' + (st.best ? 'Tu mejor ronda: ' + st.best + ' de 10' + (st.best >= 8 ? ' · 🏅 ¡Logrado!' : ' · la meta es 8 de 10') : 'Meta: 8 de 10 al primer intento.') + '</p>' : '')
    + '</div>'; }
function kbRe(root, sel) { kbPara(); const k = root.dataset.kbk; root.outerHTML = kbHtml(k); const n = document.querySelector('#' + KBCFG[k].id + ' ' + sel); if (n) n.focus(); }
function kbMarca(root, fs) { root.querySelectorAll('.kb-on').forEach(x => x.classList.remove('kb-on')); fs.forEach(f => { const r = root.querySelector('[data-kf="' + f + '"]'); if (r) { r.classList.add('kb-on'); KBT.push(setTimeout(() => r.classList.remove('kb-on'), 420)); } }); }
function kbProg(root) { kbPara(); const k = root.dataset.kbk, c = KBCFG[k], st = kbSt(k), s = kbSet(k, st), P = KBP[kbPat(k, st)], a = AC(); if (a.state === 'suspended') a.resume();
  const beat = 1, N = P.num, t0 = a.currentTime + .3 + N * beat, osc = [], mi = c.manos && st.mano === 'mi', info = root.querySelector('.kb-info'); info.setAttribute('aria-live', 'off');
  const at = (t, fn) => KBT.push(setTimeout(fn, Math.max(0, (t - a.currentTime - .06) * 1000)));
  for (let n = -N; n < s.prog.length * N; n++) { const t = t0 + n * beat; at(t, () => mlClic(t, ((n % N) + N) % N === 0, osc)); }
  s.prog.forEach((x, j) => { const A = KBA[x], med = P.med[j % P.med.length], T = t0 + j * N * beat;
    at(T, () => { if (!root.isConnected) return; root.querySelectorAll('.kb-pr span').forEach(y => y.classList.toggle('now', +y.dataset.kbj === j)); info.textContent = 'Compás ' + (j + 1) + ' · ' + A.cif + (j + 1 < s.prog.length ? ' · sigue ' + KBA[s.prog[j + 1]].cif : ''); });
    med.forEach(([tp, p, d]) => { const t = T + p * beat, dur = d * beat;
      at(t, () => { const fs = tp === 'b' ? [A.b[0]] : tp === 'l' ? kbChord(A, true).map(y => y[0]) : tp === 'a' ? kbChord(A, mi).map(y => y[0]) : [A.md[+tp.slice(1)][0]];
        fs.forEach(f => kbNota(f, t, dur)); if (root.isConnected) kbMarca(root, fs); }); }); });
  KBT.push(setTimeout(() => { if (!info.isConnected) return; info.setAttribute('aria-live', 'polite'); root.querySelectorAll('.kb-pr span').forEach(y => y.classList.remove('now')); info.textContent = 'Sonó la progresión completa. Ahora tócala tú en el piano, con el metrónomo.'; }, (t0 + s.prog.length * N * beat - a.currentTime + .3) * 1000)); }
function kbOir(e) { if (!e || !e.ej || !e.ej.play) return; const a = AC(); if (a.state === 'suspended') a.resume(); e.ej.play(a.currentTime + .1); }
document.addEventListener('pointerdown', e => { const r = e.target.closest && e.target.closest('.kba [data-kf]'); if (!r) return; e.preventDefault(); const a = AC(); if (a.state === 'suspended') a.resume(); const f = +r.dataset.kf; kbNota(f, a.currentTime + .01);
  const root = r.closest('.kba'); kbMarca(root, [f]); const i = root.querySelector('.kb-info'); i.textContent = 'Tecla ' + (r.getAttribute('aria-label') || kbNom(f)) + '.'; });
document.addEventListener('keydown', e => { const r = e.target.closest && e.target.closest('.kba [data-kf]'); if (!r || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); const a = AC(); kbNota(+r.dataset.kf, a.currentTime + .01); kbMarca(r.closest('.kba'), [+r.dataset.kf]); });
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; const root = t.closest('.kba'); if (!root) return; const k = root.dataset.kbk, c = KBCFG[k], st = kbSt(k); let b; const sv = () => { try { save(); } catch (x) {} };
  if (b = t.closest('[data-kbs]')) { st.set = +b.dataset.kbs; sv(); return kbRe(root, '[data-kbs="' + b.dataset.kbs + '"]'); }
  if (b = t.closest('[data-kbm]')) { st.mano = b.dataset.kbm; sv(); return kbRe(root, '[data-kbm="' + b.dataset.kbm + '"]'); }
  if (b = t.closest('[data-kbp]')) { st.pat = b.dataset.kbp; sv(); return kbRe(root, '[data-kbp="' + b.dataset.kbp + '"]'); }
  if (b = t.closest('[data-kba]')) { st.ac = b.dataset.kba; sv(); kbRe(root, '[data-kba="' + b.dataset.kba + '"]'); const n = document.getElementById(c.id), A = AC(); kbSuenaAc(st.ac, c.manos && st.mano === 'mi', A.currentTime + .05); kbMarca(n, kbActivas(k, st, st.ac).map(x => x[0])); return; }
  if (b = t.closest('[data-kbx]')) { const x = b.dataset.kbx, A = AC(); if (A.state === 'suspended') A.resume(); const a = kbSel(k, st), mi = c.manos && st.mano === 'mi', s = kbSet(k, st), i = root.querySelector('.kb-info');
    if (x === 'stop') { kbPara(); i.setAttribute('aria-live', 'polite'); i.textContent = 'Detenido.'; return; }
    if (x === 'prog') return kbProg(root);
    kbPara(); const N = kbChord(KBA[a], mi), arp = x === 'arp', t0 = A.currentTime + .05; if (s.bajo && KBA[a].b) kbNota(KBA[a].b[0], t0); kbSuenaAc(a, mi, t0 + (arp && s.bajo ? .45 : 0), arp);
    N.forEach(([f], j) => KBT.push(setTimeout(() => root.isConnected && kbMarca(root, arp ? [f] : N.map(y => y[0])), arp ? (j + (s.bajo ? 1 : 0)) * 450 + 50 : 50)));
    i.textContent = (arp ? 'Nota por nota: ' : 'En bloque: ') + N.map(([f, , n]) => n || kbNom(f)).join(' – ') + (arp ? '.' : ', las tres juntas e igual de fuertes.'); return; }
  if (b = t.closest('[data-kbq="go"]')) { kbPara(); st.e = { n: 0, ok: 0 }; st.e.ej = KBQ[c.quiz].gen(); st.e.primero = true; kbRe(root, '[data-kbq="oir"]'); setTimeout(() => kbOir(st.e), 150); return; }
  if (b = t.closest('[data-kbq="oir"]')) { kbOir(st.e); return; }
  if (b = t.closest('[data-kbr]')) { const E = st.e; if (!E || !E.ej) return; const i = root.querySelector('.kb-info');
    if (+b.dataset.kbr !== E.ej.ans) { E.primero = false; i.textContent = '✗ No fue esa. Escucha otra vez.'; return; }
    if (E.primero) E.ok++; E.n++; const fin = E.n >= 10;
    if (fin) { st.best = Math.max(st.best || 0, E.ok); st.e = null; sv(); } else { E.ej = KBQ[c.quiz].gen(); E.primero = true; }
    kbRe(root, fin ? '[data-kbq="go"]' : '[data-kbq="oir"]'); const ni = document.querySelector('#' + c.id + ' .kb-info');
    if (ni) ni.textContent = '✓ ¡Bien!' + (fin ? ' Ronda terminada: ' + E.ok + ' de 10 al primer intento.' + (E.ok >= 8 ? ' 🏅 ¡Logrado!' : ' La meta es 8: ¡otra ronda!') : '');
    if (!fin) setTimeout(() => kbOir(st.e), 700); } });
/* El estado de una pregunta tiene una función: no se guarda (save) mientras la ronda está abierta */
{ const _mdR = mdR; mdR = function (t) { return _mdR(t).replace(/<p style="margin-top:8px">\[\[(kbac-p(?:9|10|11|12|20|29))\]\]<\/p>/g, (_, k) => { try { return kbHtml(k); } catch (e) { return ''; } }); }; }
{ const css = document.createElement('style'); css.textContent = '.kba{margin:16px 0}.kba h3{margin:0}.kba .pl-op{flex-wrap:wrap}.kba [data-kba],.kba [data-kbs],.kba [data-kbp],.kba [data-kbr]{flex:1 1 auto;white-space:normal;max-width:100%;text-align:center}'
  + '.kb-svg{display:block;max-width:none}.kb-svg rect[data-kf]{cursor:pointer;outline:none}.kb-svg rect[data-kf]:focus-visible{stroke:var(--gold2);stroke-width:4}.kb-svg .kb-on{fill:var(--gold2)!important}'
  + '.kb-not{font-weight:600;margin:8px 0 4px}.kb-pr{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:8px 0 0;font-weight:700}.kb-pr span{min-width:2.4em;text-align:center;padding:4px 6px;border:1px solid var(--line);border-radius:8px}.kb-pr span.now{border-color:var(--gold2);box-shadow:0 0 0 2px var(--gold2)}.kb-pr i{color:var(--mute);font-style:normal}'
  + '.kb-info{min-height:2.5em}.kb-q{font-size:17px;margin:6px 0 0}'; document.head.append(css); }
