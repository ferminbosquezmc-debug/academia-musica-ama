/* ===== C-1 · Canto: solfeo que se ve y se comprueba con el micrófono, solo en el teléfono (2026-12-03) =====
   · [[escuchar:Título|DO4 RE4 MI4:2 …]] (canto) ahora MUESTRA cada nota con su nombre y su color AMA y la ilumina mientras suena.
   · «🎤 Canto y compruebo»: suena cada nota, el estudiante la canta y el micrófono dice si quedó afinada (± 50 cents), alta (↑) o baja (↓).
     Se acepta cualquier octava (voces graves y agudas). Al final: «Afinadas: X de N».
   · Laboratorio › Afinador: afinador en vivo con el micrófono (nota, octava, Hz y cents, con flecha y texto, no solo color).
   · Privacidad: el sonido se analiza en el teléfono con Web Audio (AnalyserNode). No se graba, no se guarda y no se envía a ningún lugar.
     El micrófono se apaga al terminar, al tocar «Detener» o al salir de la pantalla. Detección: autocorrelación normalizada (65–1050 Hz). ===== */
const VZK = { DO: 'Do', RE: 'Re', MI: 'Mi', FA: 'Fa', SOL: 'Sol', LA: 'La', SI: 'Si' }, VZN = ['DO', 'DO♯', 'RE', 'RE♯', 'MI', 'FA', 'FA♯', 'SOL', 'SOL♯', 'LA', 'LA♯', 'SI'];
let VZ = { st: null, an: null, buf: null, run: 0, card: null, T: [] }, VZlast = null;
function vzTok(s) { return String(s).trim().split(/\s+/).map(tk => { const p = tk.split(':'), d = +(p[1] || 1) || 1; if (p[0] === '-') return { lab: '', m: [], d };
  const ns = p[0].split('+').map(x => x.match(/^(DO|RE|MI|FA|SOL|LA|SI)([#♯b♭]?)(\d)$/)).filter(Boolean);
  return { d, lab: ns.map(r => r[1] + (/[#♯]/.test(r[2]) ? '♯' : /[b♭]/.test(r[2]) ? '♭' : '')).join('+'), base: ns.length ? VZK[ns[0][1]] : null,
    m: ns.map(r => 12 * (+r[3] + 1) + ESCN[r[1]] + (/[#♯]/.test(r[2]) ? 1 : /[b♭]/.test(r[2]) ? -1 : 0)) }; }); }
escCard = function (t, s) { const q = vzTok(s); let j = -1;
  const chips = q.map(x => { if (!x.m.length) return '<span class="vz-sep" aria-hidden="true">·</span>'; j++; const col = NCOL[x.base] || '#888';
    return '<span class="vz-n" data-vzj="' + j + '" style="background:' + col + ';color:' + ntx(col) + '">' + x.lab + (x.d >= 2 ? '<small>' + (x.d >= 4 ? 'redonda' : 'blanca') + '</small>' : '') + '</span>'; }).join('');
  return '<div class="card vz" data-nn data-vzs="' + esc(s) + '"><h3>🔊 ' + esc(t) + '</h3><p class="mute" style="font-size:14px;margin:4px 0 8px">Mira las notas, escúchalas y repítelas con tu voz.</p>'
    + '<p class="vz-tira" role="img" aria-label="Notas: ' + esc(q.filter(x => x.m.length).map(x => x.lab).join(', ')) + '">' + chips + '</p>'
    + '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-esc="' + esc(s) + '" data-bpm="60">▶ Lento</button><button class="btn" data-esc="' + esc(s) + '" data-bpm="90">▶ Normal</button>'
    + '<button class="btn ghost" data-vzc="1" aria-pressed="false">🎤 Canto y compruebo</button></div>'
    + '<p class="vz-r" aria-live="polite"></p><p class="mute vz-priv">🎤 El micrófono se usa solo con tu permiso. El sonido se analiza en tu teléfono: no se graba ni se envía. Canta suave y cómodo; si sientes molestia, para y descansa.</p></div>'; };
escPlay = function (s, bpm) { const q = vzTok(s), b = 60 / bpm, card = VZlast && VZlast.isConnected ? VZlast : null; let t = lbNow(), j = -1; const t0 = t, a = AC();
  vzClear(card); q.forEach(x => { x.m.forEach(m => lbNote(m, t, Math.max(.25, x.d * b * .95), { vol: .2 })); if (x.m.length && card) { const jj = ++j, ms = (t - a.currentTime) * 1000;
      VZ.T.push(setTimeout(() => vzNow(card, jj), Math.max(0, ms))); } t += x.d * b; });
  if (card) VZ.T.push(setTimeout(() => vzNow(card, -1), Math.max(0, (t - a.currentTime) * 1000))); };
function vzClear(card) { VZ.T.forEach(clearTimeout); VZ.T = []; if (card) card.querySelectorAll('.vz-n').forEach(n => { n.classList.remove('now'); n.removeAttribute('data-r'); }); }
function vzNow(card, j) { if (!card.isConnected) return; card.querySelectorAll('.vz-n').forEach(n => n.classList.toggle('now', +n.dataset.vzj === j)); }
/* ---- Micrófono y detección de altura (todo local) ---- */
async function vzMic() { if (VZ.st) return true; if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return false;
  try { VZ.st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); } catch (e) { VZ.st = null; return false; }
  const a = AC(); if (a.state === 'suspended') a.resume(); const src = a.createMediaStreamSource(VZ.st); VZ.an = a.createAnalyser(); VZ.an.fftSize = 2048; src.connect(VZ.an);
  VZ.buf = new Float32Array(VZ.an.fftSize); return true; }
function vzOff() { VZ.run++; if (VZ.st) VZ.st.getTracks().forEach(k => k.stop()); VZ.st = null; VZ.an = null; }
function vzHz() { if (!VZ.an) return 0; VZ.an.getFloatTimeDomainData(VZ.buf); const sr = AC().sampleRate / 2, N = VZ.buf.length / 2, x = new Float32Array(N);
  for (let i = 0; i < N; i++) x[i] = (VZ.buf[2 * i] + VZ.buf[2 * i + 1]) / 2; return vzPitch(x, sr); }
function vzPitch(x, sr) { const N = x.length; let e = 0; for (let i = 0; i < N; i++) e += x[i] * x[i]; if (Math.sqrt(e / N) < .01) return 0;
  const lo = Math.floor(sr / 1050), hi = Math.min(N - 2, Math.ceil(sr / 65)), n = new Float32Array(hi + 2);
  for (let L = 1; L <= hi + 1; L++) { let r = 0, m = 0; for (let i = 0; i < N - L; i++) { r += x[i] * x[i + L]; m += x[i] * x[i] + x[i + L] * x[i + L]; } n[L] = m ? 2 * r / m : 0; }
  let L = 1; while (L <= hi && n[L] > 0) L++; let mx = 0; const pk = [];
  for (; L <= hi; L++) if (L >= lo && n[L] > 0 && n[L] >= n[L - 1] && n[L] >= n[L + 1]) { pk.push(L); if (n[L] > mx) mx = n[L]; }
  if (mx < .6) return 0; const k = pk.find(p => n[p] >= .9 * mx), a = n[k - 1], b = n[k], c = n[k + 1], d = a - 2 * b + c; return sr / (k + (d ? .5 * (a - c) / d : 0)); }
const vzMid = f => 69 + 12 * Math.log2(f / 440);
const vzCents = (f, m) => { const c = (vzMid(f) - m) * 100; return ((c % 1200) + 1800) % 1200 - 600; }; /* cualquier octava */
const vzEspera = ms => new Promise(r => VZ.T.push(setTimeout(r, ms)));
/* ---- Canto y compruebo ---- */
async function vzCheck(card) { const btn = card.querySelector('[data-vzc]'), out = card.querySelector('.vz-r');
  if (VZ.card === card) { vzOff(); VZ.card = null; btn.setAttribute('aria-pressed', 'false'); btn.textContent = '🎤 Canto y compruebo'; out.textContent = 'Detenido.'; return; }
  if (VZ.card) vzOff(); vzClear(card); out.textContent = 'Pidiendo permiso para el micrófono…';
  if (!(await vzMic())) { out.textContent = 'No se pudo usar el micrófono. Revisa el permiso del navegador. Puedes seguir practicando con ▶ Lento y ▶ Normal.'; return; }
  const run = ++VZ.run, notas = vzTok(card.dataset.vzs).filter(x => x.m.length), chips = card.querySelectorAll('.vz-n'); VZ.card = card;
  btn.setAttribute('aria-pressed', 'true'); btn.textContent = '⏹ Detener'; let ok = 0;
  for (let j = 0; j < notas.length; j++) { if (run !== VZ.run || !card.isConnected) return; const m = notas[j].m[0], ch = chips[j];
    vzNow(card, j); out.innerHTML = 'Nota ' + (j + 1) + ' de ' + notas.length + ': escucha <b>' + notas[j].lab + '</b>…';
    lbNote(m, lbNow(), 1, { vol: .2 }); await vzEspera(1250); if (run !== VZ.run) return;
    out.innerHTML = 'Nota ' + (j + 1) + ' de ' + notas.length + ': ahora canta <b>' + notas[j].lab + '</b> 🎤'; await vzEspera(350);
    const L = []; for (let k = 0; k < 36 && run === VZ.run; k++) { const f = vzHz(); if (f) L.push(vzCents(f, m)); await vzEspera(50); }
    if (run !== VZ.run) return; let r;
    if (L.length < 6) r = ['?', 'No te escuché. Canta un poco más fuerte o acércate al teléfono.'];
    else { L.sort((a, b) => a - b); const c = Math.round(L[L.length >> 1]);
      r = Math.abs(c) <= 50 ? ['✓', '✓ <b>' + notas[j].lab + '</b> afinada (' + (c > 0 ? '+' : '') + c + ' cents).'] : c > 0 ? ['↑', '↑ Un poco <b>alta</b> (+' + c + ' cents). Baja un poquito.'] : ['↓', '↓ Un poco <b>baja</b> (' + c + ' cents). Sube un poquito.'];
      if (r[0] === '✓') ok++; }
    if (ch) ch.setAttribute('data-r', r[0]); out.innerHTML = r[1]; await vzEspera(900); }
  if (run !== VZ.run) return; vzOff(); VZ.card = null; vzNow(card, -1); btn.setAttribute('aria-pressed', 'false'); btn.textContent = '🎤 Canto y compruebo';
  out.innerHTML = 'Afinadas: <b>' + ok + ' de ' + notas.length + '</b>.' + (ok === notas.length ? ' 🏅 ¡Muy bien!' : ' Repite despacio las que tienen ↑, ↓ o ?.') + ' <span class="mute">Se acepta cualquier octava.</span>'; }
/* ---- Afinador en vivo (Laboratorio) ---- */
const vzTunerHtml = () => '<div class="card vz-af"><h3>🎤 Afinador con micrófono</h3><p class="mute" style="font-size:14px;margin:4px 0 8px">Canta o toca una nota larga. El sonido se analiza en tu teléfono: no se graba ni se envía.</p>'
  + '<div class="vz-af-n" aria-live="polite">—</div><div class="vz-af-m" aria-hidden="true"><i></i><b></b></div><p class="vz-af-t">Toca «Activar» y da permiso al micrófono.</p>'
  + '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-vzaf="1" aria-pressed="false">🎤 Activar</button></div></div>';
async function vzTuner(card) { const btn = card.querySelector('[data-vzaf]'), n = card.querySelector('.vz-af-n'), tx = card.querySelector('.vz-af-t'), mk = card.querySelector('.vz-af-m b');
  if (VZ.card === card) { vzOff(); VZ.card = null; btn.textContent = '🎤 Activar'; btn.setAttribute('aria-pressed', 'false'); tx.textContent = 'Afinador apagado.'; n.textContent = '—'; return; }
  if (VZ.card) vzOff(); tx.textContent = 'Pidiendo permiso para el micrófono…';
  if (!(await vzMic())) { tx.textContent = 'No se pudo usar el micrófono. Revisa el permiso del navegador. Puedes afinar de oído con los sonidos de referencia.'; return; }
  const run = ++VZ.run; VZ.card = card; btn.textContent = '⏹ Apagar'; btn.setAttribute('aria-pressed', 'true'); let last = 0;
  const paso = () => { if (run !== VZ.run) return; if (!card.isConnected) { vzOff(); VZ.card = null; return; } const f = vzHz(), now = performance.now();
    if (f) { const m = Math.round(vzMid(f)), c = Math.round((vzMid(f) - m) * 100), nm = VZN[((m % 12) + 12) % 12];
      n.textContent = nm + (Math.floor(m / 12) - 1); mk.style.left = (50 + c) + '%';
      tx.innerHTML = (Math.abs(c) <= 10 ? '✓ <b>Justa</b>' : c > 0 ? '↑ Un poco <b>alta</b>: baja' : '↓ Un poco <b>baja</b>: sube') + ' · ' + (c > 0 ? '+' : '') + c + ' cents · ' + f.toFixed(1).replace('.', ',') + ' Hz'; last = now; }
    else if (now - last > 1500) tx.textContent = 'Escuchando… canta o toca una nota larga.';
    VZ.T.push(setTimeout(paso, 60)); };
  paso(); }
{ const _lbA = lbAfinar; lbAfinar = function () { const h = _lbA.apply(this, arguments), k = '<div class="card"><h3>Sonidos de referencia';
    return h.includes(k) ? h.replace(k, vzTunerHtml() + k) : h + vzTunerHtml(); }; }
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; const c = t.closest('.vz'); if (c) VZlast = c; let b;
  if (b = t.closest('[data-vzc]')) return vzCheck(b.closest('.vz')); if (b = t.closest('[data-vzaf]')) return vzTuner(b.closest('.vz-af'));
  if (VZ.card && t.closest('[data-go],[data-m4],nav button,[data-lecgo]')) { vzOff(); VZ.card = null; } }, true);
document.addEventListener('visibilitychange', () => { if (document.hidden && VZ.card) { vzOff(); VZ.card = null; } });
{ const css = document.createElement('style');
  css.textContent = '.vz-tira{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}.vz-n{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:3em;min-height:44px;padding:2px 8px;border-radius:10px;font-weight:700;position:relative;border:2px solid transparent}'
    + '.vz-n small{font-size:10px;font-weight:600;opacity:.85}.vz-n.now{border-color:var(--gold2);box-shadow:0 0 0 3px var(--gold2)}.vz-sep{align-self:center;color:var(--mute);font-weight:700}'
    + '.vz-n[data-r]::after{content:attr(data-r);position:absolute;top:-9px;right:-7px;min-width:20px;height:20px;line-height:20px;text-align:center;font-size:13px;border-radius:50%;background:var(--card);color:var(--ink,inherit);border:1px solid var(--line)}'
    + '.vz-r{margin:10px 0 0;font-size:16px;min-height:2.4em}.vz-priv{font-size:12px;margin:6px 0 0}.vz [data-vzc]{min-height:44px}'
    + '.vz-af-n{font-size:40px;font-weight:800;text-align:center;margin:6px 0}.vz-af-m{position:relative;height:14px;border-radius:7px;background:var(--line);margin:4px 8px}'
    + '.vz-af-m i{position:absolute;left:calc(50% - 1px);top:-4px;width:2px;height:22px;background:var(--gold2)}.vz-af-m b{position:absolute;left:50%;top:-3px;width:20px;height:20px;margin-left:-10px;border-radius:50%;background:var(--gold2);transition:left .08s}'
    + '.vz-af-t{text-align:center;margin:8px 0 10px;min-height:1.5em}@media (prefers-reduced-motion:reduce){.vz-af-m b{transition:none}}';
  document.head.append(css); }
