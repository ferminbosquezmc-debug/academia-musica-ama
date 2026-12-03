/* ===== B-1 · Batería «Interpreta» (2026-12-03) =====
   Se agrega a cada reproductor de ritmos ([[ritmos:…]]). El estudiante elige la parte que toca (bombo, redoblante o hi-hat):
   la plataforma toca las demás partes del ritmo y el estudiante toca la suya en el botón grande (o con Espacio / Enter).
   · Entrada: un compás de clics. Después, al menos 4 compases del ritmo al tempo del reproductor (empieza en 60 BPM si así está).
   · Cuenta los golpes a tiempo (tolerancia: el menor entre 0,16 s y medio paso del ritmo, nunca menos de 0,07 s), los golpes de más
     y si el estudiante va adelantado o atrasado. «Limpio» = 90 % a tiempo y como máximo 1 golpe de más.
   · Regla de batería AMA: se sube 5 BPM cuando sale limpio tres veces seguidas (racha guardada en S.dri, por ritmo y parte).
   · Usa los sonidos y el reloj de audio del reproductor (DRP.hit, DRP.ctx). No usa micrófono ni envía datos. ===== */
const DRIB = { 2: 1, 3: 1, 4: 1, 6: 3, 8: 2, 12: 3, 16: 4 };
const DRIP = { b: ['bombo'], r: ['caja', 'rim'], p: ['hihat', 'hhopen', 'ride'] };
const DRIN = { b: 'el bombo', r: 'el redoblante', p: 'el platillo (hi-hat o ride)' };
let DRI = null;
function driLines(r, ride) { const n = r[4], cols = n * (r[8] || 1), out = {};
  Object.keys(r[7]).forEach(p => { const a = r[7][p], abs = Math.max(...a) >= n, k = ride && (p === 'hihat' || p === 'hhopen') ? 'ride' : p;
    out[k] = out[k] || new Array(cols).fill(0); for (let c = 0; c < cols; c++) if (abs ? a.includes(c) : a.includes(c % n)) out[k][c] = 1; });
  return out; }
const driHtml = () => '<div class="dri" role="group" aria-label="Interpreta"><p class="dri-t"><b>🎯 Interpreta</b> · Tú tocas una parte y la plataforma toca el resto. Usa el tempo de arriba.</p>'
  + '<div class="drp-mix"><span>Yo toco:</span><button data-dri="b">Bombo</button><button data-dri="r">Redoblante</button><button data-dri="p">Platillo</button></div>'
  + '<div class="dri-play" hidden><button class="dri-pad" aria-label="Tocar mi parte">🥁 Toca aquí</button><button class="btn ghost dri-x" data-dri="x">⏹ Detener</button></div>'
  + '<p class="dri-r" aria-live="polite">Elige tu parte: primero suena un compás de clics y después entras tú.</p></div>';
function driStop(msg) { if (!DRI) return; const d = DRI; DRI = null; d.T.forEach(clearTimeout); clearTimeout(d.fin);
  if (d.el.isConnected) { d.el.querySelectorAll('.drp-c.on').forEach(c => c.classList.remove('on')); const pl = d.el.querySelector('.dri-play'); if (pl) pl.hidden = true;
    d.el.querySelectorAll('[data-dri]').forEach(b => b.setAttribute('aria-pressed', 'false')); if (msg) d.el.querySelector('.dri-r').innerHTML = msg; } }
function driGo(el, g) { DRP.stop(); driStop(); const r = DRP.RY.find(x => x[0] === el.dataset.cur); if (!r) return;
  const ride = el.dataset.pl === '1', L = driLines(r, ride), mine = DRIP[g].filter(p => L[p]), out = el.querySelector('.dri-r');
  if (!mine.length) { out.textContent = 'Este ritmo no tiene ' + DRIN[g] + '. Elige otra parte.'; return; }
  const ac = DRP.ctx(), bpm = +el.querySelector('.drp-bpm').value || 60, n = r[4], bars = r[8] || 1, cols = n * bars, dur = 60 / bpm / DRIB[n],
    beat = 60 / bpm, porC = n / DRIB[n], vueltas = Math.max(2, Math.ceil(4 / bars)), t0 = ac.currentTime + .15, ent = t0 + porC * beat, exp = [], T = [];
  for (let k = 0; k < porC; k++) DRP.hit('rim', t0 + k * beat);
  for (let v = 0; v < vueltas; v++) for (let c = 0; c < cols; c++) { const t = ent + (v * cols + c) * dur;
    Object.keys(L).forEach(p => { if (!L[p][c]) return; if (mine.includes(p)) { if (!exp.length || Math.abs(exp[exp.length - 1] - t) > 1e-6) exp.push(t); } else DRP.hit(p, t); });
    T.push(setTimeout(() => { if (DRI && DRI.el === el && el.isConnected) el.querySelectorAll('.drp-c').forEach(x => x.classList.toggle('on', +x.dataset.k === c)); }, Math.max(0, (t - ac.currentTime) * 1000))); }
  for (let k = 0; k < porC; k++) T.push(setTimeout(() => { if (DRI && DRI.el === el) out.textContent = 'Prepárate… ' + (k + 1) + (k + 1 < porC ? '' : ' · ¡entra!'); }, Math.max(0, (t0 + k * beat - ac.currentTime) * 1000)));
  const fin = ent + vueltas * cols * dur, win = Math.min(.16, Math.max(.07, dur * .5));
  DRI = { el, g, r, bpm, exp, taps: [], win, T, snd: mine[0] === 'hhopen' ? 'hihat' : mine[0], fin: setTimeout(() => driFin(), Math.max(0, (fin + win - ac.currentTime) * 1000) + 60) };
  el.querySelector('.dri-play').hidden = false; el.querySelectorAll('[data-dri]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dri === g)));
  const pad = el.querySelector('.dri-pad'); pad.textContent = '🥁 Toca aquí: ' + DRIN[g].replace('el ', ''); try { pad.focus({ preventScroll: true }); } catch (e) {} }
function driTap() { if (!DRI) return; const ac = DRP.ctx(); DRI.taps.push(ac.currentTime); DRP.hit(DRI.snd); }
function driFin() { if (!DRI) return; const d = DRI, used = new Set(); let ok = 0, sum = 0;
  d.exp.forEach(t => { let best = -1, bd = d.win; d.taps.forEach((x, i) => { if (!used.has(i) && Math.abs(x - t) <= bd) { bd = Math.abs(x - t); best = i; } });
    if (best >= 0) { used.add(best); ok++; sum += d.taps[best] - t; } });
  const extra = d.taps.length - used.size, E = d.exp.length, limpio = ok >= Math.ceil(E * .9) && extra <= 1, k = d.r[0] + '-' + d.g;
  let racha = 0; try { S.dri = S.dri || {}; const s = S.dri[k] = S.dri[k] || {}; s.racha = limpio && s.bpm === d.bpm ? (s.racha || 0) + 1 : limpio ? 1 : 0; s.bpm = d.bpm;
    if (limpio) s.best = Math.max(s.best || 0, d.bpm); racha = s.racha; save(); } catch (e) { racha = limpio ? 1 : 0; }
  const med = ok ? sum / ok : 0, tend = ok && Math.abs(med) > .03 ? (med < 0 ? ' Vas un poco <b>adelantado</b>: espera el golpe.' : ' Vas un poco <b>atrasado</b>: anticipa un poco.') : '';
  driStop('Golpes a tiempo: <b>' + ok + ' de ' + E + '</b>' + (extra ? ' · ' + extra + ' golpe' + (extra > 1 ? 's' : '') + ' de más' : '') + ' · ' + d.bpm + ' BPM.' + tend
    + (limpio ? (racha >= 3 ? '<br>🏅 ¡Limpio tres veces seguidas! Ya puedes subir el tempo <b>5 BPM</b>.' : '<br>✓ ¡Limpio! Racha: ' + racha + ' de 3 a este tempo.') : '<br>Meta: 9 de cada 10 golpes a tiempo. ¡Otra vez, sin prisa!')); }
{ const _pl = DRP.player, _st = DRP.stop;
  DRP.player = function (ids) { const h = _pl.apply(this, arguments); return h ? h.replace(/<\/div>$/, driHtml() + '</div>') : h; };
  DRP.stop = function () { driStop(); return _st.apply(this, arguments); }; }
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; const el = t.closest('.drp'); if (!el) return; let b;
  if (b = t.closest('[data-dri]')) { const g = b.dataset.dri; if (g === 'x') return driStop('Detenido. Elige tu parte cuando quieras.'); return driGo(el, g); }
  if (DRI && DRI.el === el && t.closest('.drp-go,[data-r],[data-ride]')) driStop(); }, true);
document.addEventListener('pointerdown', e => { const p = e.target.closest && e.target.closest('.dri-pad'); if (!p) return; e.preventDefault(); driTap(); });
document.addEventListener('keydown', e => { const p = e.target.closest && e.target.closest('.dri-pad'); if (!p || e.repeat || (e.key !== ' ' && e.key !== 'Enter')) return; e.preventDefault(); driTap(); });
{ const css = document.createElement('style');
  css.textContent = '.dri{margin-top:12px;padding-top:10px;border-top:1px solid var(--line)}.dri-t{margin:0 0 6px;font-size:15px}.dri .drp-mix button{min-height:44px}'
    + '.dri-play{display:flex;gap:10px;align-items:stretch;flex-wrap:wrap;margin-top:10px}.dri-play[hidden]{display:none}'
    + '.dri-pad{flex:1 1 200px;min-height:88px;font:inherit;font-size:20px;font-weight:700;border-radius:16px;border:2px solid var(--gold2);background:var(--card);color:inherit;cursor:pointer;touch-action:manipulation}'
    + '.dri-pad:active{transform:scale(.98)}.dri-pad:focus-visible{outline:3px solid var(--gold2);outline-offset:2px}.dri-x{min-height:44px}.dri-r{margin:10px 0 0;font-size:16px;min-height:2.4em}'
    + '@media (prefers-reduced-motion:reduce){.dri-pad:active{transform:none}}';
  document.head.append(css); }
