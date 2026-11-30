/* ===== G1-C01-PILOTO (2026-11-29, autorizado por el director): Guitarra Nivel 1 · Clase 1 como clase piloto interactiva.
   Marcadores nuevos en el Markdown de la clase (solo guitarra, clase 1):
   · [[descubre]]   Descubrir: la escala suena y el estudiante cuenta los sonidos (8 sonidos, 7 notas).
   · [[explorador]] Observar: explorador de notas; cada grado suena (DO4 261,63 Hz … DO5 523,25 Hz) con nombre, letra, número y color.
   · [[pregunta-sonido]] Evaluar: un fragmento al azar y el estudiante elige si es melodía, armonía o ritmo.
   · [[mision]]     Consolidar: misión lograda solo con 8 de 10 en el Juego de los grados y 5 de 5 en «¿Qué suena?» (S.mis).
   · [[avanzar]]    Avanzar: lo que viene en la clase 2.
   Además, en Mi perfil: tamaño de letra A / A+ / A++ para toda la plataforma (S.fz, por zoom del documento).
   Sonido generado en el teléfono con lbNote (el mismo motor del Laboratorio). Sin dependencias externas. ===== */
const PLN = [['DO', 'C', 'rojo', '#e5312b'], ['RE', 'D', 'naranja', '#f07c1b'], ['MI', 'E', 'amarillo', '#f2c41b'], ['FA', 'F', 'verde', '#3fae4a'],
  ['SOL', 'G', 'celeste', '#3fb6e8'], ['LA', 'A', 'índigo', '#4b4fc4'], ['SI', 'B', 'violeta', '#9b4fd1'], ['DO', 'C', 'rojo', '#e5312b']];
const PLM = [60, 62, 64, 65, 67, 69, 71, 72]; /* MIDI: 60 = DO4 (DO central, 261,63 Hz), 72 = DO5 (523,25 Hz) */
const plHz = m => 440 * Math.pow(2, (m - 69) / 12);
const plSt = () => (S.pl = S.pl || {});
let PLT = [], PLq = null, PLqr = false; /* fragmento que está sonando: no se guarda, hay que escucharlo antes de responder */
function plCalla() { PLT.forEach(clearTimeout); PLT = []; document.querySelectorAll('.pl-g.on').forEach(b => b.classList.remove('on'));
  document.querySelectorAll('.pl-info[aria-live="off"]').forEach(i => i.setAttribute('aria-live', 'polite')); }
/* G1-C01-PERFECCIONAMIENTO: letra del botón encendido con contraste de al menos 4,5:1 (negro; blanco sobre LA y SI) */
const plTx = g => (g === 5 || g === 6 ? '#fff' : '#000');
function plNota(m, t, d) { lbNote(m, t, d || .9, { vol: .26 }); }
/* Toca una serie de grados y enciende cada botón mientras suena.
   Lector de pantalla (G1-C01-PERFECCIONAMIENTO): mientras suena la serie no se anuncia nota por nota;
   se anuncia una sola vez al empezar y una vez al terminar, con todas las notas en orden. */
function plEscala(idx, beat, root) { plCalla(); const t0 = lbNow(), c = AC(), b = beat || .55;
  const info = root && root.querySelector('.pl-info'), sr = root && root.querySelector('.pl-st');
  if (info) info.setAttribute('aria-live', 'off');
  if (sr) sr.textContent = 'Suenan ' + idx.length + ' notas.';
  idx.forEach((g, j) => { plNota(PLM[g], t0 + j * b, b * 1.6);
    PLT.push(setTimeout(() => { if (!root) return; root.querySelectorAll('.pl-g').forEach(x => x.classList.toggle('on', +x.dataset.plg === g)); plInfo(root, g); }, Math.max(0, (t0 + j * b - c.currentTime) * 1000))); });
  PLT.push(setTimeout(() => { if (!root) return; root.querySelectorAll('.pl-g.on').forEach(x => x.classList.remove('on'));
    if (sr) sr.textContent = 'Sonó: ' + idx.map(g => PLN[g][0] + (g === 0 ? ' grave' : g === 7 ? ' agudo' : '')).join(', ') + '.';
    if (info) info.setAttribute('aria-live', 'polite'); }, (t0 + idx.length * b - c.currentTime) * 1000 + 300)); }
function plInfo(root, g) { const i = root.querySelector('.pl-info'); if (!i) return; const n = PLN[g];
  i.innerHTML = '<b>Grado ' + (g + 1) + (g === 7 ? ' (octava)' : '') + '</b> · <b>' + n[0] + (g === 0 ? ' grave' : g === 7 ? ' agudo' : '') + '</b> · cifrado <b>' + n[1] + '</b> · color ' + n[2]
    + '<br><span class="mute">' + plHz(PLM[g]).toFixed(2).replace('.', ',') + ' Hz' + (g === 7 ? ' · el doble que el DO grave: la misma nota, una octava más arriba' : g === 0 ? ' · el DO grave; el 8 es el mismo DO, más agudo' : '') + '</span>'; }

/* 1 · Descubrir */
function plDescubre() { const P = plSt();
  return '<div class="card pl" data-nn id="pl-desc"><h3>🎧 Antes de empezar, escucha</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">La guitarra va a tocar una escala. Cuenta los sonidos con los dedos.</p>'
    + '<button class="btn" data-pl="desc-oir">▶ Escuchar</button>'
    + '<p style="margin:12px 0 6px;font-weight:600">¿Cuántos sonidos escuchaste?</p><div class="pl-op">' + [5, 7, 8].map(n => '<button class="btn ghost pl-b" data-pld="' + n + '">' + n + '</button>').join('') + '</div>'
    + '<p class="pl-fb" aria-live="polite">' + (P.desc ? '✓ Ya lo descubriste: 8 sonidos y 7 notas.' : '') + '</p></div>'; }
/* 2 · Observar: explorador de notas */
function plExplorador() {
  return '<div class="card pl" data-nn id="pl-exp"><h3>🔎 Explorador de notas</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">Toca cada grado: escucha la nota y mira su nombre, su letra y su color.</p>'
    + '<div class="pl-grid" role="group" aria-label="Grados de la escala de DO">' + PLN.map((n, g) => '<button class="pl-g" data-plg="' + g + '" style="--c:' + n[3] + ';--t:' + plTx(g) + '" aria-label="Grado ' + (g + 1) + ', ' + n[0] + (g === 7 ? ' agudo' : '') + ', cifrado ' + n[1] + '">'
      + '<span class="pl-n">' + (g + 1) + '</span><span class="pl-nm">' + n[0] + '</span><span class="pl-c">' + n[1] + '</span></button>').join('') + '</div>'
    + '<p class="pl-info" aria-live="polite">Toca un grado para escucharlo.</p><p class="pl-sr pl-st" role="status"></p>'
    + '<div class="pl-op"><button class="btn" data-pl="exp-sube">▶ Subir la escala</button><button class="btn ghost" data-pl="exp-baja">▶ Bajar</button><button class="btn ghost" data-pl="exp-18">▶ El 1 y el 8</button></div></div>'; }
/* 3 · Evaluar: pregunta con sonido */
const PLQ = [['m', 'Melodía', 'notas que suenan una después de otra, como cuando alguien canta'], ['a', 'Armonía', 'varias notas que suenan al mismo tiempo: los acordes'], ['r', 'Ritmo', 'sonidos largos y cortos sobre el pulso, sin notas: la batería']];
function plPregunta() { const P = plSt();
  return '<div class="card pl" data-nn id="pl-preg"><h3>🎧 Pregunta con sonido</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">Escucha el fragmento. ¿Qué suena: melodía, armonía o ritmo?</p>'
    + '<button class="btn" data-pl="preg-oir">▶ Escuchar</button><div class="pl-op">' + PLQ.map((q, i) => '<button class="btn ghost pl-b" data-plq="' + i + '">' + q[1] + '</button>').join('') + '</div>'
    + '<p class="pl-fb" aria-live="polite">' + (P.preg ? 'Llevas ' + P.preg + ' respuesta' + (P.preg > 1 ? 's' : '') + ' correcta' + (P.preg > 1 ? 's' : '') + '.' : '') + '</p></div>'; }
function plToca(k) { if (typeof qsStop === 'function') qsStop(); const c = AC(); if (c.state === 'suspended') c.resume(); const g = c.createGain(); g.gain.value = .9; g.connect(c.destination); QS.mst = g;
  const b = 60 / QS.bpm, t0 = c.currentTime + .12;
  if (k === 'm') { let t = t0; QSM.forEach(([m, d]) => { qsTone(c, g, lbF(m), t, d * b * .92, 'triangle', .24); t += d * b; }); }
  if (k === 'a') QSC.forEach((ch, bar) => ch.forEach((m, j) => qsTone(c, g, lbF(m), t0 + bar * 4 * b, 4 * b * .97, j ? 'sine' : 'triangle', j ? .09 : .16)));
  if (k === 'r') for (let e = 0; e < 32; e++) { const t = t0 + e * b / 2, bt = e / 2; if (e % 2 === 0 && bt % 2 === 0) qsDrum(c, g, 'k', t); if (e % 2 === 0 && bt % 2 === 1) qsDrum(c, g, 's', t); qsDrum(c, g, 'h', t); } }
/* 4 · Consolidar: misión de la clase */
function plGd() { const G = S.gd || {}, h = (G.hist || []).concat(G.fin ? [G.fin] : []); return h.reduce((a, f) => Math.max(a, f && f.tot >= 10 ? f.ok : 0), 0); }
function plMision() { const g = plGd(), q = (S.qs && S.qs.best) || 0, okg = g >= 8, okq = q >= 5, P = plSt();
  if (okg && okq && !P.mis) { P.mis = new Date().toISOString(); try { save(); } catch (e) {} }
  const fila = (ok, t, r) => '<li class="pl-li"><span aria-hidden="true">' + (ok ? '✅' : '⬜') + '</span><span><b>' + t + '</b><br><span class="mute">' + r + '</span></span><span class="pl-sr">' + (ok ? 'Logrado' : 'Pendiente') + '</span></li>';
  return '<div class="card pl" data-nn id="pl-mis" style="border-color:' + (P.mis ? 'var(--gold)' : 'var(--line)') + '"><h3>🎯 Misión de la clase 1</h3><p class="mute" style="font-size:15px;margin:4px 0 6px">La misión se cumple cuando lo demuestras, no por el tiempo que pasas aquí.</p><ul class="pl-ul">'
    + fila(okg, 'Acierto 8 de 10 en el Juego de los grados', g ? 'Tu mejor ronda: ' + g + ' de 10.' : 'Todavía no terminas una ronda.')
    + fila(okq, 'Reconozco los 5 fragmentos de «¿Qué suena?»', q ? 'Tu mejor resultado: ' + q + ' de 5.' : 'Todavía no lo revisas.') + '</ul>'
    + '<p class="pl-fb" style="font-weight:600">' + (P.mis ? '🏅 ¡Misión cumplida! Ya reconoces las notas y los elementos de la música.' : 'Los dos ejercicios están en el paso Practicar de esta clase.') + '</p></div>'; }
/* 5 · Avanzar */
function plAvanzar() {
  return '<div class="card pl" data-nn><h3>➡️ En la clase 2</h3><div class="pl-av"><img src="guitarra/img/G02_partes_guitarra.jpg" alt="Una guitarra clásica" loading="lazy">'
    + '<p>Vas a <b>conocer tu guitarra</b>: sus 10 partes, cómo sentarte con ella y cómo se llaman tus dedos. Ten tu guitarra cerca.</p></div></div>'; }

const PLMK = { descubre: plDescubre, explorador: plExplorador, 'pregunta-sonido': plPregunta, mision: plMision, avanzar: plAvanzar };
{ const _mdR = mdR; mdR = function (t) { return _mdR(t).replace(/<p style="margin-top:8px">\[\[(descubre|explorador|pregunta-sonido|mision|avanzar)\]\]<\/p>/g, (_, k) => { try { return PLMK[k](); } catch (e) { return ''; } }); }; }
const plRefresca = () => setTimeout(() => { const m = document.getElementById('pl-mis'); if (m) m.outerHTML = plMision(); }, 60);

document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; let b;
  if (t.closest('#qs-rev') || t.closest('[data-gdx],[data-gda],.gd button')) plRefresca();
  const root = t.closest('.pl'); if (!root) return;
  if (b = t.closest('.pl-g')) { const g = +b.dataset.plg; plCalla(); plNota(PLM[g], lbNow(), 1.1); b.classList.add('on'); PLT.push(setTimeout(() => b.classList.remove('on'), 700)); plInfo(root, g); return; }
  if (!(b = t.closest('[data-pl],[data-pld],[data-plq]'))) return;
  const fb = root.querySelector('.pl-fb'), a = b.dataset.pl, P = plSt();
  if (a === 'desc-oir') return plEscala([0, 1, 2, 3, 4, 5, 6, 7], .6, null);
  if (a === 'exp-sube') return plEscala([0, 1, 2, 3, 4, 5, 6, 7], .55, root);
  if (a === 'exp-baja') return plEscala([7, 6, 5, 4, 3, 2, 1, 0], .55, root);
  if (a === 'exp-18') return plEscala([0, 7, 0, 7], .8, root);
  if (b.dataset.pld) { const n = +b.dataset.pld, bien = n === 8;
    root.querySelectorAll('[data-pld]').forEach(x => x.classList.toggle('pl-ok', bien && x === b));
    fb.innerHTML = bien ? '✓ <b>¡Exacto, 8 sonidos!</b> Pero son solo <b>7 notas</b>: el último sonido es otra vez DO, más agudo. En esta clase vas a descubrir por qué.'
      : '✗ Fueron <b>8 sonidos</b>. Escucha otra vez con ▶ y cuéntalos con los dedos.';
    if (bien && !P.desc) { P.desc = 1; try { save(); } catch (x) {} } return; }
  if (a === 'preg-oir') { PLq = Math.floor(Math.random() * 3); PLqr = false; fb.textContent = ''; root.querySelectorAll('[data-plq]').forEach(x => x.classList.remove('pl-ok')); return plToca(PLQ[PLq][0]); }
  if (b.dataset.plq) { if (PLq == null) { fb.textContent = 'Primero toca ▶ Escuchar.'; return; } if (PLqr) return;
    const i = +b.dataset.plq, q = PLQ[PLq], bien = i === PLq; PLqr = true;
    if (bien) { P.preg = (P.preg || 0) + 1; b.classList.add('pl-ok'); }
    fb.innerHTML = (bien ? '✓ <b>¡Bien! Era ' + q[1].toLowerCase() + ':</b> ' : '✗ <b>Era ' + q[1].toLowerCase() + ':</b> ') + q[2] + '. Toca ▶ Escuchar para otro fragmento.';
    try { save(); } catch (x) {} if (typeof arpiCheer === 'function' && bien && P.preg % 3 === 0) arpiCheer(2, 'Ya reconociste ' + P.preg + ' fragmentos por el oído.'); } });

/* Tamaño de letra (Mi perfil): A / A+ / A++ */
const PLFZ = [1, 1.15, 1.3];
function plFz() { const z = PLFZ[(S && S.fz) || 0] || 1; document.documentElement.style.zoom = z === 1 ? '' : z; }
{ const _perfil = perfil; perfil = function () { _perfil.apply(this, arguments); const v = document.getElementById('v-perfil'); if (!v || v.querySelector('#pl-fz')) return;
  const c = document.createElement('div'); c.className = 'card'; c.id = 'pl-fz';
  c.innerHTML = '<h3>🔠 Tamaño de letra</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">Agranda las letras de toda la plataforma.</p><div class="pl-op" role="group" aria-label="Tamaño de letra">'
    + ['A', 'A+', 'A++'].map((x, i) => '<button class="chip" data-plfz="' + i + '" aria-pressed="' + (((S.fz || 0) === i)) + '" style="font-size:' + (16 + i * 3) + 'px">' + x + '</button>').join('') + '</div>';
  const h = v.querySelector('h2'); if (h) h.after(c); else v.prepend(c); }; }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-plfz]'); if (!b) return; S.fz = +b.dataset.plfz; try { save(); } catch (x) {} plFz();
  document.querySelectorAll('[data-plfz]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
try { plFz(); } catch (e) {}

{ const css = document.createElement('style');
  css.textContent = '.pl{margin:16px 0}.pl h3{margin:0}.pl-op{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.pl-b{min-width:64px;min-height:44px}.pl-b.pl-ok{background:var(--gold);color:#120c04;border-color:var(--gold)}'
    + '.pl-fb{margin:12px 0 0;min-height:1.4em}.pl-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}'
    + '.pl-g{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:76px;padding:8px 4px;border-radius:14px;border:1px solid var(--line);border-top:6px solid var(--c);background:#1c160f;color:var(--ivory);font-family:inherit;cursor:pointer;transition:transform .12s,background .12s}'
    + '.pl-g.on,.pl-g:active{background:var(--c);color:var(--t,#000);transform:translateY(-2px)}.pl-g.on .pl-n,.pl-g:active .pl-n{opacity:1}.pl-g:focus-visible{outline:3px solid var(--gold);outline-offset:2px}'
    + '.pl-n{font-size:13px;opacity:.8}.pl-nm{font-weight:700;font-size:19px}.pl-c{font-size:15px}.pl-info{margin:12px 0 0;min-height:3em;font-size:16px}'
    + '.pl-ul{list-style:none;padding:0;margin:8px 0 0}.pl-li{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}.pl-li>span:first-child{font-size:20px}'
    + '.pl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.pl-av{display:grid;grid-template-columns:minmax(0,120px) minmax(0,1fr);gap:12px;align-items:center;margin-top:8px}.pl-av img{width:100%;border-radius:12px}.pl-av p{margin:0}'
    + '@media (min-width:640px){.pl-grid{grid-template-columns:repeat(8,minmax(0,1fr))}}@media (prefers-reduced-motion:reduce){.pl-g{transition:none}.pl-g.on{transform:none}}';
  document.head.append(css); }
