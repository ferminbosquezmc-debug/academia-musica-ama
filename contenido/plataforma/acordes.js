/* ===== G1-06 · G1-ACORDES (SMI-09, 2026-12-02): los acordes de Guitarra N1 suenan completos y nota por nota, con sus colores.
   Marcadores en una línea propia: [[acordes-c9]] (Em, EM), [[acordes-c10]] (Am, A), [[acordes-c11]] (D) y [[acordes-c12]] (los cinco).
   · Complementa los diagramas: las láminas N1_acorde_* y N1_acordes no cambian.
   · Formas y dedos copiados de las láminas (de la 6.ª a la 1.ª; -1 = no se toca): Em 0 2 2 0 0 0 (dedos 2, 3) · EM 0 2 2 1 0 0 (2, 3, 1)
     · Am x 0 2 2 1 0 (2, 3, 1) · A x 0 2 2 2 0 (1, 2, 3) · D x x 0 2 3 2 (1, 3, 2).
   · Mástil horizontal de AMA Music Lab (viFB) con el nombre y el color de cada nota, el número de dedo y ✕ en las cuerdas que no suenan.
     «▶ Acorde» rasguea hacia abajo; «▶ Nota por nota» suena cada cuerda de la grave a la aguda y la resalta; cada posición suena al tocarla.
     «▶ Comparar» (clases 9 y 10) suena el menor y el mayor seguidos. Teclado: Tab llega a cada posición; Enter o Espacio la tocan. ===== */
const ACF = {
  Em: { f: [0, 2, 2, 0, 0, 0], d: [0, 2, 3, 0, 0, 0], nom: 'Mi menor', vig: 'Em' },
  EM: { f: [0, 2, 2, 1, 0, 0], d: [0, 2, 3, 1, 0, 0], nom: 'Mi mayor', vig: 'EM' },
  Am: { f: [-1, 0, 2, 2, 1, 0], d: [0, 0, 2, 3, 1, 0], nom: 'La menor', vig: 'Am' },
  AM: { f: [-1, 0, 2, 2, 2, 0], d: [0, 0, 1, 2, 3, 0], nom: 'La mayor', vig: 'AM' },
  DM: { f: [-1, -1, 0, 2, 3, 2], d: [0, 0, 0, 1, 3, 2], nom: 'Re mayor', vig: 'DM' },
  /* G-2 (2026-12-02): acordes de Guitarra N2 y N3, formas y dedos de G2_acordes_mes4, G2_acordes_tonalidad, G2_cejilla,
     G2_septimas, G3_septimas_cejilla y G3_quintas (los acordes de quinta muestran 1, 5 y 8 en lugar de dedos, como la lámina) */
  GM: { f: [3, 2, 0, 0, 0, 3], d: [2, 1, 0, 0, 0, 3], nom: 'Sol mayor' },
  CM: { f: [-1, 3, 2, 0, 1, 0], d: [0, 3, 2, 0, 1, 0], nom: 'Do mayor' },
  Dm: { f: [-1, -1, 0, 2, 3, 1], d: [0, 0, 0, 2, 3, 1], nom: 'Re menor' },
  Fp: { f: [-1, -1, 3, 2, 1, 1], d: [0, 0, 3, 2, 1, 1], nom: 'Fa mayor (pequeño)' },
  Fc: { f: [1, 3, 3, 2, 1, 1], d: [1, 3, 4, 2, 1, 1], nom: 'Fa mayor con cejilla (traste 1)' },
  Bm: { f: [-1, 2, 4, 4, 3, 2], d: [0, 1, 3, 4, 2, 1], nom: 'Si menor con cejilla (traste 2)' },
  G7: { f: [3, 2, 0, 0, 0, 1], d: [3, 2, 0, 0, 0, 1], nom: 'Sol séptima' },
  D7: { f: [-1, -1, 0, 2, 1, 2], d: [0, 0, 0, 2, 1, 3], nom: 'Re séptima' },
  E7: { f: [0, 2, 0, 1, 0, 0], d: [0, 2, 0, 1, 0, 0], nom: 'Mi séptima' },
  A7: { f: [-1, 0, 2, 0, 2, 0], d: [0, 0, 2, 0, 3, 0], nom: 'La séptima' },
  A7c: { f: [5, 7, 5, 6, 5, 5], d: [1, 3, 1, 2, 1, 1], nom: 'La séptima (forma de Mi7, traste 5)' },
  B7c: { f: [-1, 2, 4, 2, 4, 2], d: [0, 1, 3, 1, 4, 1], nom: 'Si séptima (forma de La7, traste 2)' },
  E5: { f: [0, 2, 2, -1, -1, -1], lab: ['1', '5', '8'], nom: 'Mi quinta (power chord)' },
  A5: { f: [-1, 0, 2, 2, -1, -1], lab: ['1', '5', '8'], nom: 'La quinta (power chord)' },
  G5: { f: [3, 5, 5, -1, -1, -1], lab: ['1', '5', '8'], nom: 'Sol quinta (power chord)' },
  C5: { f: [-1, 3, 5, 5, -1, -1], lab: ['1', '5', '8'], nom: 'Do quinta (power chord)' } };
const ACCFG = {
  'acordes-c9': { id: 'ac-c9', ac: ['Em', 'EM'], cif: { Em: 'Em', EM: 'EM' }, comp: ['Em', 'EM'], titulo: '🎸 Em y EM que suenan',
    txt: 'Toca un acorde: suena completo, después nota por nota. Compara: <b>Em</b> (menor) suena más triste y <b>EM</b> (mayor), más alegre. EM = Em + el dedo 1 en la 3.ª cuerda, traste 1.' },
  'acordes-c10': { id: 'ac-c10', ac: ['Am', 'AM'], cif: { Am: 'Am', AM: 'A' }, comp: ['Am', 'AM'], titulo: '🎸 Am y A que suenan',
    txt: 'Am y A empiezan en la 5.ª cuerda (LA): la 6.ª no se toca (✕). Compara el menor y el mayor.' },
  'acordes-c11': { id: 'ac-c11', ac: ['DM'], cif: { DM: 'D' }, titulo: '🎸 D que suena',
    txt: 'D suena solo de la 4.ª a la 1.ª cuerda: la 6.ª y la 5.ª no se tocan (✕).' },
  'acordes-c12': { id: 'ac-c12', ac: ['Em', 'EM', 'Am', 'AM', 'DM'], cif: { Em: 'Em', EM: 'E', Am: 'Am', AM: 'A', DM: 'D' }, titulo: '🎸 Mis acordes del Nivel 1, con sonido',
    txt: 'Repasa los cinco acordes: escúchalos completos y nota por nota antes de tocarlos.' },
  'acordes-c16': { id: 'ac-c16', ac: ['GM', 'CM', 'DM', 'Em', 'Am'], cif: { GM: 'G', CM: 'C', DM: 'D', Em: 'Em', Am: 'Am' }, titulo: '🎸 Mis cinco acordes, con sonido',
    txt: 'G, C, D, Em y Am: escucha cada uno completo y nota por nota. Con ellos acompañas las canciones del mes 4.' },
  'acordes-c20': { id: 'ac-c20', ac: ['CM', 'Dm', 'Em', 'Fp', 'GM', 'Am'], cif: { CM: 'C', Dm: 'Dm', Em: 'Em', Fp: 'F', GM: 'G', Am: 'Am' }, comp: ['Dm', 'Fp'], titulo: '🎸 Los acordes de Do, con sonido',
    txt: 'I C · ii Dm · iii Em · IV F · V G · vi Am. En F (pequeño) el dedo 1 pisa la 1.ª y la 2.ª cuerda: tu primera mini-cejilla.' },
  'acordes-c21': { id: 'ac-c21', ac: ['Fc', 'Bm'], cif: { Fc: 'F', Bm: 'Bm' }, titulo: '🎸 La cejilla, con sonido',
    txt: 'F con cejilla en el traste 1 y Bm con cejilla en el traste 2: el dedo 1 pisa varias cuerdas a la vez. Escucha si suenan todas.' },
  'acordes-c22': { id: 'ac-c22', ac: ['G7', 'D7', 'E7', 'A7'], cif: { G7: 'G7', D7: 'D7', E7: 'E7', A7: 'A7' }, titulo: '🎸 Los acordes de séptima, con sonido',
    txt: 'G7, D7, E7 y A7. Cada séptima pide resolver: G7 → C · D7 → G · A7 → D · E7 → A.' },
  'acordes-c26': { id: 'ac-c26', ac: ['E5', 'A5', 'G5', 'C5'], cif: { E5: 'E5', A5: 'A5', G5: 'G5', C5: 'C5' }, titulo: '🎸 Acordes de quinta, con sonido',
    txt: 'Solo la nota base (1), su quinta (5) y la octava (8): una quinta justa = 7 semitonos. Las demás cuerdas no suenan (✕).' },
  'acordes-c28': { id: 'ac-c28', ac: ['A7c', 'B7c'], cif: { A7c: 'A7', B7c: 'B7' }, titulo: '🎸 Séptimas móviles con cejilla, con sonido',
    txt: 'A7 con la forma de Mi7 en el traste 5 y B7 con la forma de La7 en el traste 2. Moviendo la misma forma, cambias de acorde.' } };
const acSt = () => (S.ac1 = S.ac1 || {});
const acSel = (k) => { const c = ACCFG[k], s = acSt()[k]; return c.ac.includes(s) ? s : c.ac[0]; };
/* Notas que suenan: [cuerda, traste, midi] de la 6.ª a la 1.ª */
const acNotas = a => ACF[a].f.map((f, i) => [6 - i, f]).filter(x => x[1] >= 0).map(([s, f]) => [s, f, viOpen('guitarra')[s - 1] + f]);
const acNom = m => { const [n] = viName(m); return n.toUpperCase().replace('#', '♯'); };
function acHtml(k) { const c = ACCFG[k], a = acSel(k), A = ACF[a], N = acNotas(a), dist = [...new Set(N.map(x => acNom(x[2])))], sost = dist.some(x => x.includes('♯'));
  const FF = Math.max(3, ...A.f); let svg = viFB('guitarra', { show: 'all', F: FF, sy: 44, x0: 62, ow: 48, a11y: true, pal: 'std', only: N.map(([s, f]) => s + ',' + f) });
  const x0 = 62, fw = 58, sy = 44, y0 = 26;
  const ov = A.f.map((f, i) => { const s = 6 - i, y = y0 + (s - 1) * sy, d = A.d ? A.d[i] : 0;
    if (f < 0) return '<text x="' + (x0 - 24) + '" y="' + (y + 6) + '" text-anchor="middle" font-size="18" font-weight="700" fill="#e0685a" pointer-events="none">✕</text>';
    const lab = A.lab ? A.lab[N.findIndex(n => n[0] === s)] : d;
    if (f > 0 && lab) { const x = x0 + (f - .5) * fw; return '<g pointer-events="none"><circle cx="' + x + '" cy="' + (y + 21) + '" r="9" fill="#fbf7ef"/><text x="' + x + '" y="' + (y + 25) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#000">' + lab + '</text></g>'; }
    return ''; }).join('');
  svg = svg.replace('<g class="vi-mk">', ov + '<g class="vi-mk">');
  return '<div class="card acd" id="' + c.id + '" data-ack="' + k + '"><h3>' + c.titulo + '</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">' + c.txt + '</p>'
    + (c.ac.length > 1 ? '<div class="pl-op" role="group" aria-label="Acorde">' + c.ac.map(x => '<button class="chip" data-acs="' + x + '" aria-pressed="' + (x === a) + '">' + c.cif[x] + ' · ' + ACF[x].nom + '</button>').join('') + '</div>' : '')
    + '<div class="vi-scroll ml-sc">' + svg + '</div>'
    + '<p class="mute ac-ley">' + c.cif[a] + ' · ' + A.nom + ': suenan ' + N.length + ' cuerdas (' + N.map(x => acNom(x[2])).join(' – ') + '). Notas distintas: <b>' + dist.join(', ') + '</b>.' + (sost ? ' ♯ = sostenido: un semitono más agudo.' : '') + (A.lab ? ' Círculos: 1 = nota base · 5 = quinta · 8 = octava; ✕ = no se toca.</p>' : ' Círculo blanco = dedo; ✕ = no se toca.</p>')
    + '<div class="pl-op"><button class="btn" data-acx="todo">▶ Acorde</button><button class="btn ghost" data-acx="arp">▶ Nota por nota</button>'
    + (c.comp ? '<button class="btn ghost" data-acx="comp">▶ Comparar ' + c.cif[c.comp[0]] + ' y ' + c.cif[c.comp[1]] + '</button>' : '') + '</div>'
    + '<p class="ml-info ac-info" aria-live="polite">Toca ▶ Acorde, o una posición del mástil para escuchar esa nota.</p></div>'; }
let ACT = [];
function acPara() { ACT.forEach(clearTimeout); ACT = []; }
function acRas(a, t) { const N = acNotas(a); N.forEach(([, , m], j) => viPluck(m, t + j * .03, false, 1.05 + j * .04, 3800)); }
function acTodo(root) { acPara(); const k = root.dataset.ack, a = acSel(k), c = ACCFG[k], x = AC(); if (x.state === 'suspended') x.resume(); acRas(a, x.currentTime + .05);
  viMark(root.querySelector('.vi-fb'), acNotas(a).map(([s, f]) => [s, f])); root.querySelector('.ac-info').textContent = 'Suena ' + c.cif[a] + ' completo, de la cuerda grave a la aguda.'; }
function acArp(root) { acPara(); const k = root.dataset.ack, a = acSel(k), c = ACCFG[k], x = AC(), N = acNotas(a), svg = root.querySelector('.vi-fb'), i = root.querySelector('.ac-info'); if (x.state === 'suspended') x.resume();
  const t0 = x.currentTime + .05; i.setAttribute('aria-live', 'off');
  N.forEach(([s, f, m], j) => { viPluck(m, t0 + j * .7, false); ACT.push(setTimeout(() => { if (!svg.isConnected) return; viMark(svg, [[s, f]]); i.textContent = 'Cuerda ' + s + '.ª · ' + (f ? 'traste ' + f : 'al aire') + ' · ' + acNom(m); }, j * 700 + 60)); });
  ACT.push(setTimeout(() => { if (!i.isConnected) return; i.setAttribute('aria-live', 'polite'); i.textContent = 'Sonaron las ' + N.length + ' cuerdas de ' + c.cif[a] + ': ' + N.map(z => acNom(z[2])).join(' – ') + '.'; }, N.length * 700 + 300)); }
function acComp(root) { acPara(); const k = root.dataset.ack, c = ACCFG[k], x = AC(), i = root.querySelector('.ac-info'); if (x.state === 'suspended') x.resume(); const t = x.currentTime + .05;
  acRas(c.comp[0], t); acRas(c.comp[1], t + 2); i.textContent = 'Suena ' + c.cif[c.comp[0]] + ' (menor, más triste) y después ' + c.cif[c.comp[1]] + ' (mayor, más alegre).'; }
function acToca(svg, s, f) { const root = svg.closest('.acd'), m = viOpen('guitarra')[s - 1] + f; viPluck(m, 0, false); viMark(svg, [[s, f]]);
  root.querySelector('.ac-info').textContent = 'Cuerda ' + s + '.ª · ' + (f ? 'traste ' + f : 'al aire') + ' · ' + acNom(m); }
{ const _mdR = mdR; mdR = function (t) { return _mdR(t).replace(/<p style="margin-top:8px">\[\[(acordes-c(?:9|10|11|12|16|20|21|22|26|28))\]\]<\/p>/g, (_, k) => { try { return acHtml(k); } catch (e) { return ''; } }); }; }
document.addEventListener('pointerdown', e => { const r = e.target.closest && e.target.closest('.acd [data-vf]'); if (!r) return; const [s, f] = r.dataset.vf.split(',').map(Number); acToca(r.closest('svg'), s, f); });
document.addEventListener('keydown', e => { const r = e.target.closest && e.target.closest('.acd [data-vf]'); if (!r || !['Enter', ' '].includes(e.key)) return; e.preventDefault(); const [s, f] = r.dataset.vf.split(',').map(Number); acToca(r.closest('svg'), s, f); });
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; let b;
  if (b = t.closest('.acd [data-acs]')) { const root = b.closest('.acd'), k = root.dataset.ack; acPara(); acSt()[k] = b.dataset.acs; try { save(); } catch (x) {} root.outerHTML = acHtml(k); const n = document.querySelector('#' + ACCFG[k].id + ' [data-acs="' + b.dataset.acs + '"]'); if (n) n.focus(); return; }
  if (b = t.closest('.acd [data-acx="todo"]')) return acTodo(b.closest('.acd'));
  if (b = t.closest('.acd [data-acx="arp"]')) return acArp(b.closest('.acd'));
  if (b = t.closest('.acd [data-acx="comp"]')) return acComp(b.closest('.acd')); });
{ const css = document.createElement('style'); css.textContent = '.acd{margin:16px 0}.acd h3{margin:0}.acd .chip{min-height:44px}.acd rect[data-vf]{outline:none}.acd rect[data-vf]:focus-visible{stroke:var(--gold2);stroke-width:3}.ac-ley{font-size:14px;margin:8px 0 0}.ac-info{min-height:2.5em}.acd .pl-op{flex-wrap:wrap}.acd [data-acs]{flex:1 1 auto;white-space:normal;max-width:100%;text-align:center}'; document.head.append(css); }
