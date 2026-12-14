/* ===== G1-07 · G1-RITMO (SMI-09, 2026-12-02): las láminas de ritmo de Guitarra N1 se escuchan y se practican con metrónomo.
   Marcadores en una línea propia: [[ritmo-c5]] (clase 5), [[ritmo-c6]] (clase 6), [[ritmo-c7]] (clase 7) y [[reto-c5]] (Desafío AMA de la clase 5).
   · Ritmos copiados de las láminas (sílabas, figuras y barras de compás verificadas en el SVG; las láminas no cambian):
       N1_ritmo_negras     4/4 · ta ta ta ta | ta ta ta ta
       N1_ritmo_figuras    4/4 · taa-aa-aa-aa | taa-aa taa-aa | ta ta taa-aa | ta ta ta ta
       N1_ritmo_silencios  4/4 · ta sh ta sh | taa-aa sh(blanca) | ta ta sh(blanca)
       N1_compases         2/4 · ta ta | taa-aa · 3/4 · ta ta ta | taa-aa ta · 4/4 · ta ta ta ta | taa-aa-aa-aa
       N1_ritmo_corcheas   4/4 · ti ti ti ti ta ta | ti ti ta taa-aa
   · Sonido: la 6.ª cuerda al aire (MI2) en las clases 5 y 6, como pide «Practico»; la 1.ª (MI4) en la clase 7 (corcheas en la 1.ª cuerda).
     Metrónomo con el 1 de cada compás más fuerte.
   · 1 · Escucha y observa: suena con el metrónomo y se resalta cada figura con su sílaba, su duración y su tiempo.
   · 2 · Interpreta: 4 clics de entrada; el estudiante toca 👏 en cada nota y no toca en los silencios ni mientras dura una nota larga.
     Cada figura y cada silencio cuentan. Logro: 90 % (con menos de 10 figuras, todas menos una). Empieza a 60 BPM y sube de 5 en 5
     solo después de lograrlo. Teclado: Enter, Espacio o la flecha ↓ sobre el botón.
   · Reutiliza AC(), viPluck() y mlClic(). Sin dependencias externas. ===== */
const RTR = {
  negras: { nom: 'Ritmo en negras', img: 'N1_ritmo_negras', num: 4, ev: [[1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta']] },
  figuras: { nom: 'Ritmo de figuras', img: 'N1_ritmo_figuras', num: 4, ev: [[4, 'n', 'taa-aa-aa-aa'], [2, 'n', 'taa-aa'], [2, 'n', 'taa-aa'], [1, 'n', 'ta'], [1, 'n', 'ta'], [2, 'n', 'taa-aa'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta']] },
  silencios: { nom: 'Ritmo con silencios', img: 'N1_ritmo_silencios', num: 4, ev: [[1, 'n', 'ta'], [1, 'r', 'sh'], [1, 'n', 'ta'], [1, 'r', 'sh'], [2, 'n', 'taa-aa'], [2, 'r', 'sh'], [1, 'n', 'ta'], [1, 'n', 'ta'], [2, 'r', 'sh']] },
  c24: { nom: '2/4 · marcha', img: 'N1_compases', num: 2, ev: [[1, 'n', 'ta'], [1, 'n', 'ta'], [2, 'n', 'taa-aa']] },
  c34: { nom: '3/4 · vals', img: 'N1_compases', num: 3, ev: [[1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [2, 'n', 'taa-aa'], [1, 'n', 'ta']] },
  c44: { nom: '4/4', img: 'N1_compases', num: 4, ev: [[1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [4, 'n', 'taa-aa-aa-aa']] },
  /* G1-28 (bloque G-1), clase 2: «una redonda, dos blancas, cuatro negras y ocho corcheas» (lista «Practico» de la clase) */
  silabas2: { nom: 'Las figuras con el pulso', img: '', num: 4, ev: [[4, 'n', 'taa-aa-aa-aa'], [2, 'n', 'taa-aa'], [2, 'n', 'taa-aa'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [1, 'n', 'ta'], [.5, 'n', 'ti'], [.5, 'n', 'ti'], [.5, 'n', 'ti'], [.5, 'n', 'ti'], [.5, 'n', 'ti'], [.5, 'n', 'ti'], [.5, 'n', 'ti'], [.5, 'n', 'ti']] },
  corcheas: { nom: 'Ritmo con corcheas', img: 'N1_ritmo_corcheas', num: 4, ev: [[.5, 'n', 'ti'], [.5, 'n', 'ti'], [.5, 'n', 'ti'], [.5, 'n', 'ti'], [1, 'n', 'ta'], [1, 'n', 'ta'], [.5, 'n', 'ti'], [.5, 'n', 'ti'], [1, 'n', 'ta'], [2, 'n', 'taa-aa']] } };
const RTCFG = {
  'ritmo-c5': { id: 'rt-c5', st: 'rt5', rit: ['negras', 'figuras'], modos: ['obs'], m: 40, cu: '6.ª cuerda al aire (MI)', titulo: '🥁 Escucho los ritmos de la clase',
    txt: 'Escucha cada lámina con el metrónomo a 60 BPM: 60 pulsos por minuto, un pulso por segundo. El clic fuerte marca el 1 de cada compás.' },
  'ritmo-c6': { id: 'rt-c6', st: 'rt6', rit: ['silencios', 'c24', 'c34', 'c44'], modos: ['obs', 'int'], m: 40, cu: '6.ª cuerda al aire (MI)', titulo: '🥁 Silencios y compases que se escuchan',
    txt: 'En el silencio («sh») no suena nada, pero el pulso sigue: cuenta y apaga la cuerda. En 2/4, 3/4 y 4/4 el clic fuerte marca el 1: <b>UN</b>-dos, <b>UN</b>-dos-tres, <b>UN</b>-dos-tres-cuatro.' },
  'ritmo-c7': { id: 'rt-c7', st: 'rt7', rit: ['corcheas'], modos: ['obs', 'int'], m: 64, cu: '1.ª cuerda al aire (MI)', titulo: '🥁 Las corcheas que se escuchan',
    txt: 'Cada corchea dura medio tiempo: el número cae con el clic y la «y» justo en medio. En la guitarra: i en el número, m en la «y».' },
  'ritmo-c2': { id: 'rt-c2', st: 'rt2', rit: ['silabas2'], modos: ['obs', 'int'], m: 40, cu: '6.ª cuerda al aire (MI)', reto: true, titulo: '🏆 Desafío AMA · Las figuras con el pulso',
    txt: 'Primero escucha y di la sílaba de cada figura con el pie en el pulso. Después, en «Interpreta», toca 👏 en cada figura y deja pasar el tiempo de las largas.' },
  /* P-1 (2026-12-02): Piano N1 usa las mismas láminas de ritmo (teoría común). Suena el DO central (DO4) en el piano. */
  'ritmo-p5': { id: 'rt-p5', st: 'rtp5', piano: true, rit: ['negras', 'figuras'], modos: ['obs'], m: 60, cu: 'tecla DO central', titulo: '🥁 Escucho los ritmos de la clase',
    txt: 'Escucha cada lámina con el metrónomo a 60 BPM: un pulso por segundo. El clic fuerte marca el 1 de cada compás.' },
  'ritmo-p6': { id: 'rt-p6', st: 'rtp6', piano: true, rit: ['silencios', 'c24', 'c34', 'c44'], modos: ['obs', 'int'], m: 60, cu: 'tecla DO central', titulo: '🥁 Silencios y compases que se escuchan',
    txt: 'En el silencio («sh») no suena nada, pero el pulso sigue: levanta el dedo y sigue contando. El clic fuerte marca el 1: <b>UN</b>-dos, <b>UN</b>-dos-tres, <b>UN</b>-dos-tres-cuatro.' },
  'ritmo-p7': { id: 'rt-p7', st: 'rtp7', piano: true, rit: ['corcheas'], modos: ['int', 'obs'], m: 60, cu: 'tecla DO central', reto: true, titulo: '🏆 Desafío AMA · Las corcheas',
    txt: 'La lectura de corcheas de la clase en la tecla DO central: el número cae con el clic y la «y» justo en medio. Meta: 9 de 10, a 60 BPM.' },
  'ritmo-p2': { id: 'rt-p2', st: 'rtp2', piano: true, rit: ['silabas2'], modos: ['obs', 'int'], m: 60, cu: 'tecla DO central', reto: true, titulo: '🏆 Desafío AMA · Las figuras con el pulso',
    txt: 'Primero escucha y di la sílaba de cada figura con el pie en el pulso. Después, en «Interpreta», toca 👏 en cada figura y deja pasar el tiempo de las largas.' },
  'reto-p5': { id: 'rt-rp5', st: 'rtp5r', piano: true, rit: ['figuras'], modos: ['int', 'obs'], m: 60, cu: 'tecla DO central', reto: true, titulo: '🏆 Desafío AMA · Ritmo de figuras',
    txt: 'Toca la lectura «Ritmo para leer» con el metrónomo en la tecla DO central: una nota en cada figura y mantén la tecla abajo en las largas.' },
  'reto-c5': { id: 'rt-r5', st: 'rt5r', rit: ['figuras'], modos: ['int', 'obs'], m: 40, cu: '6.ª cuerda al aire (MI)', reto: true, titulo: '🏆 Desafío AMA · Ritmo de figuras',
    txt: 'Toca la lectura «Ritmo para leer» con el metrónomo: una nota en cada figura y deja sonar las largas. En la guitarra, la 6.ª cuerda al aire con el pulgar.' } };
const RTFIG = (d, t) => t === 'r' ? (d >= 2 ? 'silencio de blanca (2 tiempos)' : 'silencio de negra (1 tiempo)') : d >= 4 ? 'redonda (4 tiempos)' : d >= 2 ? 'blanca (2 tiempos)' : d >= 1 ? 'negra (1 tiempo)' : 'corchea (medio tiempo)';
const rtSt = k => { const c = RTCFG[k]; return (S[c.st] = S[c.st] || {}); };
const rtRit = (k, st) => { const c = RTCFG[k]; return c.rit.includes(st.rit) ? st.rit : c.rit[0]; };
const rtModo = (k, st) => { const c = RTCFG[k]; return c.modos.includes(st.modo) ? st.modo : c.modos[0]; };
const rtMeta = n => n < 10 ? n - 1 : Math.ceil(n * .9);
const rtBpmMax = (st, md, r) => md === 'int' ? Math.max(60, (st['best_' + r] || 55) + 5) : 100;
const rtBpm = (st, md, r) => Math.min(Math.max(st.bpm || 60, 40), rtBpmMax(st, md, r));
/* Posición de cada figura en pulsos, su compás y su cuenta («1», «2», «y») */
const rtPos = R => { let p = 0; return R.ev.map(([d, t, s]) => { const o = { d, t, s, p, c: Math.floor(p / R.num + 1e-9), cu: Math.abs(p - Math.round(p)) < 1e-6 ? String(Math.round(p) % R.num + 1) : 'y' }; p += d; return o; }); };
let RTT = [], RTI = null;
function rtPara() { RTT.forEach(clearTimeout); RTT = []; RTI = null; }
function rtHtml(k) { const c = RTCFG[k], st = rtSt(k), r = rtRit(k, st), R = RTR[r], md = rtModo(k, st), b = rtBpm(st, md, r), mx = rtBpmMax(st, md, r), E = rtPos(R), n = E.length, best = st['best_' + r];
  let h = '<div class="card rt" id="' + c.id + '" data-rtk="' + k + '"><h3>' + c.titulo + '</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">' + c.txt + '</p>';
  if (c.rit.length > 1) h += '<div class="pl-op" role="group" aria-label="Ritmo">' + c.rit.map(x => '<button class="chip" data-rtr="' + x + '" aria-pressed="' + (x === r) + '">' + RTR[x].nom + '</button>').join('') + '</div>';
  if (c.modos.length > 1) h += '<div class="pl-op" role="group" aria-label="Modalidad">' + c.modos.map(m => '<button class="chip" data-rtm="' + m + '" aria-pressed="' + (m === md) + '">' + (m === 'obs' ? 'Escucha y observa' : 'Interpreta') + '</button>').join('') + '</div>';
  h += '<div class="pl-op ml-tempo" role="group" aria-label="Tempo"><button class="btn ghost" data-rtt="-"' + (b <= 40 ? ' disabled' : '') + ' aria-label="Más lento: bajar 5">🐢 −5</button><span class="ml-bpm"><b>' + b + '</b> BPM</span><button class="btn ghost" data-rtt="+"' + (b >= mx ? ' disabled' : '') + ' aria-label="Más rápido: subir 5">🐇 +5</button></div>'
    + (md === 'int' && b >= mx ? '<p class="mute ml-r">' + (best ? 'Para subir a ' + (mx + 5) + ' BPM, logra primero el ritmo a ' + mx + '.' : 'Empieza a 60 BPM. Cuando lo logres, se abre 65.') + '</p>' : '');
  h += '<div class="rt-tira" aria-label="' + R.nom + ', compás de ' + R.num + '/4">' + E.map((e, j) => (j && e.c !== E[j - 1].c ? '<span class="rt-bar" aria-hidden="true">|</span>' : '')
    + '<span class="rt-f' + (e.t === 'r' ? ' rt-r' : '') + '" data-rtj="' + j + '" style="flex-grow:' + e.d + '" aria-label="' + e.s + ': ' + RTFIG(e.d, e.t) + '"><b>' + e.s + '</b><small>' + e.cu + '</small></span>').join('') + '<span class="rt-bar" aria-hidden="true">‖</span></div>'
    + '<p class="mute ml-ley">Compás de ' + R.num + '/4 · debajo de cada figura, el tiempo en que empieza. «sh» = silencio. Suena la ' + c.cu + '.</p>';
  h += '<div class="pl-op">' + (md === 'int' ? '<button class="btn" data-rtx="int">▶ Empezar</button>' : '<button class="btn" data-rtx="obs">▶ Escuchar a ' + b + ' BPM</button>') + '<button class="btn ghost" data-rtx="stop">⏹ Detener</button></div>';
  if (md === 'int') h += '<div class="rg-tap rg-1"><button class="rg-b rt-b" data-rtd="1" aria-label="Tocar la nota">👏<small>Toca aquí en cada nota</small></button></div>';
  h += '<p class="ml-info rt-info" aria-live="polite">' + (md === 'int' ? 'Toca ▶ Empezar: suenan 4 clics y entras con la primera figura. En los silencios y mientras suena una nota larga, no toques.' : 'Toca ▶ Escuchar, o una figura para oír su duración.') + '</p>'
    + (md === 'int' ? '<p class="ml-r mute rt-meta">' + (best ? '🏅 Ya lograste este ritmo a ' + best + ' BPM. ' : '') + 'Meta: ' + rtMeta(n) + ' de ' + n + ' figuras y silencios a tiempo, a 60 BPM. Luego sube de 5 en 5.</p>' : '');
  return h + '</div>'; }
function rtRe(root, sel) { rtPara(); const k = root.dataset.rtk; root.outerHTML = rtHtml(k); const n = document.querySelector('#' + RTCFG[k].id + ' ' + sel); if (n) n.focus(); }
function rtVer(root, j, E) { root.querySelectorAll('.rt-f').forEach(x => x.classList.toggle('now', +x.dataset.rtj === j));
  const i = root.querySelector('.rt-info'), e = E && E[j]; if (e && i) i.textContent = 'Compás ' + (e.c + 1) + ' · tiempo ' + e.cu + ' · ' + e.s + ' · ' + RTFIG(e.d, e.t); }
function rtAt(t, fn) { const a = AC(); RTT.push(setTimeout(fn, Math.max(0, (t - a.currentTime - .06) * 1000))); }
const rtSnd = (c, t) => c.piano ? viPiano(c.m, t) : viPluck(c.m, t, c.m < 50, 1, c.m < 50 ? 3000 : 4500);
function rtNota(c, t, d, beat) { rtSnd(c, t); }
function rtObs(root) { AMA.metro.empieza('ritmo', () => { rtPara(); if (root.isConnected) rtVer(root, -1); }); rtPara(); const k = root.dataset.rtk, c = RTCFG[k], st = rtSt(k), r = rtRit(k, st), R = RTR[r], E = rtPos(R), a = AC(); if (a.state === 'suspended') a.resume();
  const beat = 60 / rtBpm(st, 'obs', r), t0 = a.currentTime + .3, fin = E[E.length - 1].p + E[E.length - 1].d, osc = [];
  const i = root.querySelector('.rt-info'); i.setAttribute('aria-live', 'off');
  for (let n = 0; n < fin; n++) { const t = t0 + n * beat; rtAt(t, () => mlClic(t, n % R.num === 0, osc)); }
  E.forEach((e, j) => { const t = t0 + e.p * beat; rtAt(t, () => { if (e.t === 'n') rtNota(c, t, e.d, beat); RTT.push(setTimeout(() => root.isConnected && rtVer(root, j, E), 60)); }); });
  RTT.push(setTimeout(() => { if (!i.isConnected) return; rtVer(root, -1); i.setAttribute('aria-live', 'polite'); i.innerHTML = 'Sonó «' + R.nom + '». Ahora léelo con sílabas y palmas, y después tócalo en la guitarra' + (c.modos.includes('int') ? ', o pasa a «Interpreta».' : '.'); }, (t0 + fin * beat - a.currentTime + .3) * 1000)); }
function rtFig(root, j) { AMA.metro.empieza('ritmo', () => { rtPara(); if (root.isConnected) rtVer(root, -1); }); rtPara(); const k = root.dataset.rtk, c = RTCFG[k], st = rtSt(k), R = RTR[rtRit(k, st)], E = rtPos(R), e = E[j], a = AC(); if (a.state === 'suspended') a.resume();
  const beat = 60 / rtBpm(st, 'obs', rtRit(k, st)), t0 = a.currentTime + .05, osc = []; for (let n = 0; n < Math.max(1, Math.ceil(e.d)); n++) mlClic(t0 + n * beat, n === 0, osc);
  if (e.t === 'n') rtNota(c, t0, e.d, beat); rtVer(root, j, E); const i = root.querySelector('.rt-info'); i.setAttribute('aria-live', 'polite');
  i.textContent = e.s + ': ' + RTFIG(e.d, e.t) + (e.t === 'r' ? '. No suena: los clics siguen contando.' : '.'); }
function rtInt(root) { AMA.metro.empieza('ritmo', () => { rtPara(); if (root.isConnected) rtVer(root, -1); }); rtPara(); const k = root.dataset.rtk, c = RTCFG[k], st = rtSt(k), r = rtRit(k, st), R = RTR[r], E = rtPos(R), a = AC(); if (a.state === 'suspended') a.resume();
  const bpm = rtBpm(st, 'int', r), beat = 60 / bpm, fin = E[E.length - 1].p + E[E.length - 1].d, t0 = a.currentTime + .3 + R.num * beat, osc = [], dmin = Math.min(...E.map(e => e.d));
  RTI = { k, E, t0, beat, bpm, r, res: E.map(e => e.t === 'r' ? 'ok' : null), tol: Math.min(.25, .4 * dmin * beat), fin };
  for (let n = -R.num; n < fin; n++) { const t = t0 + n * beat; rtAt(t, () => mlClic(t, ((n % R.num) + R.num) % R.num === 0, osc)); }
  const i = root.querySelector('.rt-info'); i.setAttribute('aria-live', 'off');
  for (let n = R.num; n >= 1; n--) RTT.push(setTimeout(() => { if (i.isConnected) i.textContent = 'Prepárate… ' + n; }, Math.max(0, (t0 - n * beat - a.currentTime) * 1000)));
  E.forEach((e, j) => RTT.push(setTimeout(() => { if (!RTI || !root.isConnected) return; rtVer(root, j, E); if (j === 0) i.textContent = '¡Toca! Sigue la figura resaltada.'; }, Math.max(0, (t0 + e.p * beat - a.currentTime) * 1000))));
  RTT.push(setTimeout(() => rtFin(root), Math.max(0, (t0 + fin * beat - a.currentTime) * 1000) + 300)); }
/* Un toque: si cae cerca del inicio de una nota todavía sin tocar, la cuenta; si no, es un toque de más dentro de una figura (error de esa figura) */
function rtToca(root) { const k = root.dataset.rtk, c = RTCFG[k], a = AC(); if (a.state === 'suspended') a.resume(); const i = root.querySelector('.rt-info');
  if (!RTI || RTI.k !== k) { rtSnd(c, a.currentTime + .01); i.textContent = 'Así suena la ' + c.cu + '. Toca ▶ Empezar para tocar con el metrónomo.'; return; }
  const now = a.currentTime, b = (now - RTI.t0) / RTI.beat, E = RTI.E; if (b < -RTI.tol / RTI.beat) { i.textContent = '⏳ Todavía no: espera la primera figura.'; return; }
  rtSnd(c, now);
  const j = E.findIndex((e, x) => e.t === 'n' && RTI.res[x] == null && Math.abs(now - (RTI.t0 + e.p * RTI.beat)) <= RTI.tol);
  if (j >= 0) { RTI.res[j] = 'ok'; i.textContent = '✓ ' + E[j].s; }
  else { const x = E.findIndex(e => b >= e.p - 1e-6 && b < e.p + e.d); if (x >= 0) { RTI.res[x] = 'mal'; i.textContent = E[x].t === 'r' ? '✗ Era un silencio: no se toca.' : '✗ Tocaste de más: esa figura todavía suena.'; } }
  rtCuenta(root); }
function rtCuenta(root) { const m = root.querySelector('.rt-meta'), r = RTI.res; if (m) m.textContent = '✓ ' + r.filter(x => x === 'ok').length + ' · ✗ ' + r.filter(x => x === 'mal').length + ' de ' + r.length; }
function rtFin(root) { if (!RTI || !root.isConnected) return; const k = RTI.k, st = rtSt(k), E = RTI.E, r = RTI.res.map(x => x || 'tarde'), n = E.length, bpm = RTI.bpm, rr = RTI.r;
  const ok = r.filter(x => x === 'ok').length, mal = r.filter(x => x === 'mal').length, tarde = r.filter(x => x === 'tarde').length, meta = rtMeta(n), logro = ok >= meta;
  const malos = [...new Set(E.map((e, j) => r[j] !== 'ok' ? e.c + 1 : 0).filter(Boolean))];
  if (logro) { st['best_' + rr] = Math.max(st['best_' + rr] || 0, bpm); st.fe = new Date().toISOString().slice(0, 10); } try { save(); } catch (x) {}
  rtRe(root, '[data-rtx="int"]'); const nr = document.getElementById(RTCFG[k].id); if (!nr) return; const i = nr.querySelector('.rt-info'); i.setAttribute('aria-live', 'polite');
  i.innerHTML = '<b>' + ok + ' de ' + n + '</b> figuras y silencios bien a ' + bpm + ' BPM · ✗ de más o en silencio: ' + mal + ' · ⏱ tarde o sin tocar: ' + tarde + '.'
    + (malos.length ? '<br>Repasa ' + (malos.length > 1 ? 'los compases ' + malos.slice(0, -1).join(', ') + ' y ' + malos.slice(-1) : 'el compás ' + malos[0]) + ' en «Escucha y observa».' : '')
    + (logro ? '<br>🏅 ¡Logrado a ' + bpm + ' BPM! ' + (bpm < 100 ? 'Ya puedes subir a ' + (bpm + 5) + '.' : '') : '<br>La meta es ' + meta + ' de ' + n + '. ¡Otra vez, con calma!'); }
{ const _mdR = mdR; mdR = function (t) { return _mdR(t).replace(/<p style="margin-top:8px">\[\[((?:ritmo-c[2567])|reto-c5|ritmo-p[2567]|reto-p5)\]\]<\/p>/g, (_, k) => { try { return rtHtml(k); } catch (e) { return ''; } }); }; }
document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('.rt [data-rtd]'); if (!b) return; e.preventDefault(); rtToca(b.closest('.rt')); });
document.addEventListener('keydown', e => { const b = e.target.closest && e.target.closest('.rt [data-rtd]'); if (!b || !['Enter', ' ', 'ArrowDown'].includes(e.key)) return; e.preventDefault(); rtToca(b.closest('.rt')); });
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; let b;
  if (b = t.closest('.rt [data-rtr]')) { const root = b.closest('.rt'); rtSt(root.dataset.rtk).rit = b.dataset.rtr; try { save(); } catch (x) {} return rtRe(root, '[data-rtr="' + b.dataset.rtr + '"]'); }
  if (b = t.closest('.rt [data-rtm]')) { const root = b.closest('.rt'); rtSt(root.dataset.rtk).modo = b.dataset.rtm; try { save(); } catch (x) {} return rtRe(root, '[data-rtm="' + b.dataset.rtm + '"]'); }
  if (b = t.closest('.rt [data-rtt]')) { const root = b.closest('.rt'), k = root.dataset.rtk, st = rtSt(k), r = rtRit(k, st), md = rtModo(k, st);
    st.bpm = Math.min(Math.max(rtBpm(st, md, r) + (b.dataset.rtt === '+' ? 5 : -5), 40), rtBpmMax(st, md, r)); try { save(); } catch (x) {} return rtRe(root, '[data-rtt="' + b.dataset.rtt + '"]'); }
  if (b = t.closest('.rt [data-rtx="obs"]')) return rtObs(b.closest('.rt'));
  if (b = t.closest('.rt [data-rtx="int"]')) return rtInt(b.closest('.rt'));
  if (b = t.closest('.rt [data-rtx="stop"]')) { const root = b.closest('.rt'); rtPara(); rtVer(root, -1); const i = root.querySelector('.rt-info'); i.setAttribute('aria-live', 'polite'); i.textContent = 'Detenido.'; return; }
  if (b = t.closest('.rt [data-rtj]')) { const root = b.closest('.rt'); if (rtModo(root.dataset.rtk, rtSt(root.dataset.rtk)) === 'obs') rtFig(root, +b.dataset.rtj); } });
{ const css = document.createElement('style');
  css.textContent = '.rt{margin:16px 0}.rt h3{margin:0}.rt .chip{min-height:44px}.rt-tira{display:flex;gap:4px;align-items:stretch;margin-top:12px}'
    + '.rt-f{flex-basis:0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:56px;border:1px solid var(--gold);border-radius:10px;background:#1c1608;cursor:pointer;overflow:hidden}'
    + '.rt-f b{font-size:14px;line-height:1.1;text-align:center;word-break:break-word}.rt-f small{font-size:12px;color:var(--mute)}.rt-r{border-style:dashed;border-color:#5a5240;background:none}.rt-r b{color:var(--mute)}'
    + '.rt-f.now{outline:3px solid #fff;outline-offset:2px;background:var(--gold)}.rt-f.now b,.rt-f.now small{color:#000}.rt-bar{align-self:center;color:var(--mute);font-weight:700}.rt-info{min-height:3em}';
  document.head.append(css); }
