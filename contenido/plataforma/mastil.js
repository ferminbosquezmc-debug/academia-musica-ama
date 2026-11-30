/* ===== G1-MASTIL (2026-11-30, orden AMA-ML-01, autorizada por el director): mástil interactivo · Guitarra Nivel 1 · Clase 3.
   Primer incremento de AMA Music Lab (docs/AMA_FRETBOARD_SPEC.md y docs/AMA_MUSIC_ENGINE.md).
   · Marcador [[mastil]] (solo guitarra, clase 3), en «👀 Observo · Las seis cuerdas al aire».
   · Reutiliza viFB/viMark/viPluck/viName de instrumento.js (diapasón y sonido de cuerda del instrumento virtual). No hay un mástil nuevo.
   · Afinación estándar, cuerda 1 = MI agudo (arriba), trastes 0 a 5: MIDI 40 (MI2) a 69 (LA4 = 440 Hz). f = 440 × 2^((m−69)/12).
   · Ayudas visuales: sin nombres / notas naturales / todas las notas (se recuerda en S.ml.ver).
   · Teclado: Tab llega al mástil; Enter o Espacio tocan; las flechas recorren cuerdas y trastes. Sin dependencias externas. ===== */
const MLF = 5, MLG = { F: MLF, sy: 44, x0: 62, ow: 48, a11y: true, pal: 'std' }; /* pal: colores del estándar institucional */
const MLCU = { 1: '1.ª, la más aguda', 2: '2.ª', 3: '3.ª', 4: '4.ª', 5: '5.ª', 6: '6.ª, la más grave' };
const mlHz = m => 440 * Math.pow(2, (m - 69) / 12);
/* Datos de una posición: cuerda s (1–6), traste f (0–5) */
function mlPos(s, f) { const m = viOpen('guitarra')[s - 1] + f, [n, l] = viName(m); return { s, f, m, n, l, oct: Math.floor(m / 12) - 1, hz: mlHz(m) }; }
function mlTxt(p) { return 'Cuerda ' + MLCU[p.s] + ' · ' + (p.f ? 'traste ' + p.f : 'al aire') + ' · <b>' + p.n.toUpperCase() + p.oct + '</b> (' + p.l + ')'
  + '<br><span class="mute">Octava ' + p.oct + ' · ' + p.hz.toFixed(2).replace('.', ',') + ' Hz · sonido sintético de cuerda</span>'; }
let MLT = [];
function mlCalla() { MLT.forEach(clearTimeout); MLT = []; document.querySelectorAll('.ml-info[aria-live="off"]').forEach(i => i.setAttribute('aria-live', 'polite')); }
function mlVer() { return (S.ml && S.ml.ver) || 'nat'; }
function mlMastil() { const v = mlVer();
  return '<div class="card ml" data-nn id="ml-fb"><h3>🎸 Mástil interactivo</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">Toca una cuerda al aire o en los trastes 1 a 5: suena y ves su nota, cuerda, traste y octava. La 1.ª cuerda (la más aguda) está arriba.</p>'
    + '<div class="pl-op" role="group" aria-label="Ayudas visuales">' + [['none', 'Sin nombres'], ['nat', 'Notas naturales'], ['all', 'Todas las notas']].map(([k, t]) => '<button class="chip" data-mlv="' + k + '" aria-pressed="' + (k === v) + '">' + t + '</button>').join('') + '</div>'
    + '<div class="vi-scroll ml-sc">' + viFB('guitarra', Object.assign({ show: v }, MLG)) + '</div>'
    + '<p class="ml-info" aria-live="polite">Toca una posición para escucharla.</p>'
    + '<div class="pl-op"><button class="btn ghost" data-mlx="aire">▶ Las 6 cuerdas al aire</button></div></div>'; }
function mlToca(svg, s, f) { const p = mlPos(s, f); viPluck(p.m, 0, false); viMark(svg, [[s, f]]);
  const i = svg.closest('.ml').querySelector('.ml-info'); if (i) i.innerHTML = mlTxt(p); }
/* Las 6 cuerdas al aire, de la 6.ª a la 1.ª. El lector anuncia una vez al empezar y otra al terminar. */
function mlAire(root) { mlCalla(); const svg = root.querySelector('.vi-fb'), i = root.querySelector('.ml-info'), c = AC(), t0 = c.currentTime + .1, b = .75;
  if (c.state === 'suspended') c.resume(); i.setAttribute('aria-live', 'off'); i.textContent = 'Suenan las 6 cuerdas al aire, de la 6.ª a la 1.ª.';
  [6, 5, 4, 3, 2, 1].forEach((s, j) => { viPluck(mlPos(s, 0).m, t0 + j * b, false);
    MLT.push(setTimeout(() => { if (svg.isConnected) viMark(svg, [[s, 0]]); }, (j * b + .1) * 1000)); });
  MLT.push(setTimeout(() => { if (!i.isConnected) return; i.setAttribute('aria-live', 'polite');
    i.innerHTML = 'Sonó: ' + [6, 5, 4, 3, 2, 1].map(s => { const p = mlPos(s, 0); return p.n.toUpperCase() + p.oct; }).join(', ') + '.<br><span class="mute">La 6.ª (MI2) y la 1.ª (MI4) se llaman igual: están a dos octavas.</span>'; }, (6 * b + .4) * 1000)); }

{ const _mdR = mdR; mdR = function (t) { return _mdR(t).replace(/<p style="margin-top:8px">\[\[mastil\]\]<\/p>/g, () => { try { return mlMastil(); } catch (e) { return ''; } }); }; }
document.addEventListener('pointerdown', e => { const r = e.target.closest && e.target.closest('.ml [data-vf]'); if (!r) return; mlCalla(); const [s, f] = r.dataset.vf.split(',').map(Number); mlToca(r.closest('svg'), s, f); });
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; let b;
  if (b = t.closest('.ml [data-mlv]')) { (S.ml = S.ml || {}).ver = b.dataset.mlv; try { save(); } catch (x) {} const root = b.closest('.ml'); mlCalla(); root.outerHTML = mlMastil(); const n = document.querySelector('#ml-fb [data-mlv="' + S.ml.ver + '"]'); if (n) n.focus(); return; }
  if (b = t.closest('.ml [data-mlx="aire"]')) mlAire(b.closest('.ml')); });
document.addEventListener('keydown', e => { const r = e.target.closest && e.target.closest('.ml [data-vf]'); if (!r) return; let [s, f] = r.dataset.vf.split(',').map(Number);
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mlCalla(); mlToca(r.closest('svg'), s, f); return; }
  const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (!d) return; e.preventDefault();
  s = Math.min(6, Math.max(1, s + d[0])); f = Math.min(MLF, Math.max(0, f + d[1])); const n = r.closest('svg').querySelector('[data-vf="' + s + ',' + f + '"]'); if (n) n.focus(); });
{ const css = document.createElement('style');
  css.textContent = '.ml{margin:16px 0}.ml h3{margin:0}.ml-sc{margin-top:10px}.ml rect[data-vf]{outline:none}.ml rect[data-vf]:focus-visible{stroke:var(--gold2);stroke-width:3}'
    + '.ml-info{margin:10px 0 0;min-height:3em;font-size:16px}.ml .chip{min-height:44px}';
  document.head.append(css); }
