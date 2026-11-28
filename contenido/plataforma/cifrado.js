/* ===== Canción con cifrado (2026-11-28): los bloques de texto con acordes se vuelven una canción que suena y se ilumina.
   Dos formas de escribirlos en el Markdown (dentro de ```):
   · acordes sobre la letra: una línea con acordes y, debajo, la línea de la letra (el acorde va sobre la sílaba donde cambia);
     cada acorde dura un compás.
   · por compases: | C | F C | G C |  (si un compás tiene dos acordes, se reparten los tiempos).
   Primera línea opcional «@ 3/4 · 90» = compás y velocidad (BPM). Sin ella: 4/4 a 72. ===== */
const CFRX = /^[A-G][#♯b♭]?(m|maj7|m7|7|dim|°|sus2|sus4|6|9)?(\/[A-G][#♯b♭]?)?$/;
const cfEsChord = l => { const t = l.trim().split(/\s+/).filter(x => x && x !== '|'); return t.length > 0 && t.every(x => CFRX.test(x)); };
function cfParse(txt) {
  const L = String(txt).replace(/\r/g, '').split('\n'), meta = { b: 4, bpm: 72 }, lines = []; let i = 0, hay = false;
  if (L[0] && /^\s*@/.test(L[0])) { const m = L[0].match(/(\d+)\s*\/\s*\d+/), n = L[0].match(/·\s*(\d+)/); if (m) meta.b = +m[1]; if (n) meta.bpm = +n[1]; i = 1; }
  for (; i < L.length; i++) { const l = L[i]; if (!l.trim()) continue;
    if (/^\s*\|/.test(l)) { const ab = /^\s*\|:/.test(l), ci = /:\|\s*$/.test(l), bars = l.replace(/^\s*\|:/, '|').replace(/:\|\s*$/, '|').split('|').map(x => x.trim()).filter(Boolean).map(b => b.split(/\s+/));
      if (!bars.length || !bars.every(b => b.every(x => CFRX.test(x)))) return null; lines.push({ t: 'bar', bars, ab, ci }); hay = true; continue; }
    if (cfEsChord(l)) { const ch = []; l.replace(/\S+/g, (m, p) => { ch.push([p, m]); return m; }); const nx = L[i + 1];
      if (nx !== undefined && nx.trim() && !cfEsChord(nx) && !/^\s*\|/.test(nx)) { lines.push({ t: 'ly', ch, ly: nx }); i++; } else lines.push({ t: 'ly', ch, ly: '' });
      hay = true; continue; }
    lines.push({ t: 'tx', ly: l }); }
  return hay ? { meta, lines } : null;
}
function cfHTML(d) {
  let h = '', k = 0; const ev = [], porLinea = [];
  d.lines.forEach((ln, li) => { const ini = ev.length; porLinea[li] = () => ev.slice(ini).filter(e => e.li === li).map(e => e.k);
    if (ln.t === 'bar') { h += '<div class="cfl cfbar">' + (ln.ab ? '<span class="cfrep">‖:</span>' : '') + ln.bars.map(b => '<span class="cfm">' + b.map(c => { ev.push({ k, li, beats: d.meta.b / b.length, c }); return '<b class="cfc" data-k="' + (k++) + '">' + esc(c) + '</b>'; }).join(' ') + '</span>').join('') + (ln.ci ? '<span class="cfrep">:‖</span>' : '') + '</div>'; return; }
    if (ln.t === 'tx') { h += '<div class="cfl"><span class="cfs"><span class="cft">' + esc(ln.ly) + '</span></span></div>'; return; }
    const ly = ln.ly, cuts = ln.ch.map(c => c[0]); let s = '';
    if (cuts[0] > 0 && ly.slice(0, cuts[0]).trim()) s += '<span class="cfs"><b class="cfc cfv">&nbsp;</b><span class="cft">' + esc(ly.slice(0, cuts[0])) + '</span></span>';
    ln.ch.forEach(([p, c], j) => { const fin = j + 1 < cuts.length ? cuts[j + 1] : ly.length, seg = ly.slice(p, Math.max(fin, p));
      ev.push({ k, li, beats: d.meta.b, c }); s += '<span class="cfs" data-s="' + k + '"><b class="cfc" data-k="' + (k++) + '">' + esc(c) + '</b><span class="cft">' + (seg ? esc(seg) : '&nbsp;') + '</span></span>'; });
    h += '<div class="cfl">' + s + '</div>'; });
  /* Orden de lectura con repeticiones: de ‖: a :‖ se toca dos veces (si no hay ‖:, desde el principio) */
  const orden = []; let desde = 0;
  d.lines.forEach((ln, li) => { if (ln.ab) desde = orden.length; orden.push(...porLinea[li]()); if (ln.ci) { orden.push(...orden.slice(desde)); desde = orden.length; } });
  return { h, ev, orden };
}
/* Sonido: acorde rasgueado (bajo + tríada) en cada tiempo; el 1 más fuerte. Cuenta de entrada con clics. */
let cfAC = null, cfRun = null;
const CFN = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, cfAlt = s => /[#♯]/.test(s) ? 1 : /[b♭]/.test(s) ? -1 : 0;
function cfNotas(c) {
  const m = c.match(/^([A-G])([#♯b♭]?)(.*)$/); const r = CFN[m[1]] + cfAlt(m[2]); let q = m[3], bajo = r; const sl = q.indexOf('/');
  if (sl >= 0) { const b = q.slice(sl + 1).match(/^([A-G])([#♯b♭]?)/); if (b) bajo = CFN[b[1]] + cfAlt(b[2]); q = q.slice(0, sl); }
  const men = /^m(?!aj)/.test(q), dis = /dim|°/.test(q), iv = [0, men || dis ? 3 : 4, dis ? 6 : 7]; if (/maj7/.test(q)) iv.push(11); else if (/7/.test(q)) iv.push(10);
  return { bajo: 40 + ((bajo % 12) + 12) % 12, tonos: iv.map(x => 55 + ((r + x - 7) % 12 + 12) % 12) };
}
const cfHz = n => 440 * Math.pow(2, (n - 69) / 12);
function cfTono(dest, t, f, dur, g, tipo) { const o = cfAC.createOscillator(), v = cfAC.createGain(); o.type = tipo || 'triangle'; o.frequency.value = f;
  v.gain.setValueAtTime(0.0001, t); v.gain.linearRampToValueAtTime(g, t + .012); v.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(v); v.connect(dest); o.start(t); o.stop(t + dur + .05); }
function cfParar() { if (!cfRun) return; const r = cfRun; cfRun = null; r.tm.forEach(clearTimeout); try { r.master.gain.setValueAtTime(0, cfAC.currentTime); setTimeout(() => r.master.disconnect(), 200); } catch (e) {}
  r.box.classList.remove('cfon'); r.box.querySelectorAll('.cfnow').forEach(x => x.classList.remove('cfnow')); r.box.querySelector('.cfgo').textContent = '▶ Tocar y seguir'; r.box.querySelector('.cfest').textContent = r.box._cf.meta.b + ' tiempos por compás'; }
function cfTocar(box) {
  if (cfRun) { const era = cfRun.box; cfParar(); if (era === box) return; }
  cfAC = cfAC || new (window.AudioContext || window.webkitAudioContext)(); if (cfAC.resume) cfAC.resume();
  const d = box._cf, bpm = d.meta.bpm * (box.dataset.lento === '1' ? .75 : 1), spb = 60 / bpm, nb = d.meta.b, seq = [];
  d.orden.forEach((ix, j) => { const e = d.ev[ix]; for (let b = 0; b < Math.round(e.beats); b++) seq.push({ e, j, b }); });
  const master = cfAC.createGain(); master.gain.value = .9; master.connect(cfAC.destination);
  const r = { box, tm: [], master }; cfRun = r; box.classList.add('cfon'); box.querySelector('.cfgo').textContent = '■ Parar';
  const t0 = cfAC.currentTime + .2, est = box.querySelector('.cfest'), ui = (t, fn) => r.tm.push(setTimeout(() => { if (cfRun !== r) return; if (!box.isConnected) return cfParar(); fn(); }, Math.max(0, (t - cfAC.currentTime) * 1000)));
  for (let c = 0; c < nb; c++) { const t = t0 + c * spb; cfTono(master, t, c ? 1000 : 1500, .08, .25, 'sine'); ui(t, () => { est.textContent = 'Preparo… ' + (c + 1); }); }
  seq.forEach((s, i) => { const t = t0 + (nb + i) * spb, n = cfNotas(s.e.c), g = s.b ? .07 : .12;
    cfTono(master, t, cfHz(n.bajo), spb * (s.b ? 1 : 1.8), g * 1.4); n.tonos.forEach((x, q) => cfTono(master, t + .018 * (q + 1), cfHz(x), spb * 1.4, g));
    if (!s.b) ui(t, () => { box.querySelectorAll('.cfnow').forEach(x => x.classList.remove('cfnow')); box.querySelectorAll('[data-k="' + s.e.k + '"],[data-s="' + s.e.k + '"]').forEach(x => x.classList.add('cfnow'));
      const sig = d.ev[d.orden[s.j + 1]]; est.innerHTML = 'Ahora: <b>' + esc(s.e.c) + '</b>' + (sig ? ' · Sigue: <b>' + esc(sig.c) + '</b>' : ' · ¡Último!'); }); });
  ui(t0 + (nb + seq.length) * spb + .3, () => cfParar());
}
function cfInit(pre) {
  pre.dataset.cf = '1'; const d = cfParse(pre.textContent); if (!d) return; const { h, ev, orden } = cfHTML(d); if (!ev.length) return; d.ev = ev; d.orden = orden;
  const box = document.createElement('div'); box.className = 'cfbox'; box._cf = d;
  box.innerHTML = '<div class="cfbar0"><button class="btn cfgo" type="button">▶ Tocar y seguir</button><label class="cflen"><input type="checkbox"> Más lento</label></div><div class="cfest">' + d.meta.b + ' tiempos por compás</div><div class="cfcuerpo">' + h + '</div>';
  box.querySelector('.cfgo').onclick = () => cfTocar(box); box.querySelector('.cflen input').onchange = e => { box.dataset.lento = e.target.checked ? '1' : ''; if (cfRun && cfRun.box === box) { cfParar(); cfTocar(box); } };
  pre.replaceWith(box);
}
(function () {
  const css = document.createElement('style');
  css.textContent = '.cfbox{border:1.5px solid var(--gold,#c9a227);border-radius:14px;padding:12px 14px;margin:10px 0 14px}.cfbar0{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.cflen{font-size:.9rem;display:flex;gap:6px;align-items:center}'
    + '.cfest{font-size:.92rem;opacity:.85;margin:8px 0 6px;min-height:1.3em}.cfest b{color:var(--gold,#b8860b);font-size:1.1em}.cfcuerpo{overflow-x:auto}.cfl{margin:8px 0;font-size:1.08rem;line-height:1.3}'
    + '.cfs{display:inline-flex;flex-direction:column;vertical-align:bottom}.cfc{font-weight:800;color:var(--gold,#b8860b);min-height:1.35em;padding:0 5px;border-radius:7px;align-self:flex-start;transition:background .15s}'
    + '.cft{white-space:pre-wrap}.cfc.cfnow{background:var(--gold,#c9a227);color:#1b1206}.cfs.cfnow .cft{text-decoration:underline;text-decoration-color:var(--gold,#c9a227);text-decoration-thickness:3px;text-underline-offset:4px}'
    + '.cfrep{flex:0 0 auto;font-weight:800;color:var(--gold,#b8860b);padding:4px 3px;font-size:1.1em}.cfbar{display:flex}.cfbar .cfm{flex:1 1 0;min-width:0;border-left:2px solid currentColor;padding:4px 8px;white-space:nowrap}.cfbar .cfm:last-child{border-right:2px solid currentColor}';
  document.head.appendChild(css);
  const ver = () => document.querySelectorAll('pre.gpre:not([data-cf])').forEach(cfInit);
  new MutationObserver(ver).observe(document.body, { childList: true, subtree: true }); ver();
})();
