/* ===== Entreno mi oído: un ejercicio corto de oído en el paso «Practicar» de cada clase (auditoría 2026-11-28, M4) =====
   · 5 preguntas con sonido generado en el teléfono (Web Audio), una nueva cada vez.
   · El tipo de ejercicio sube mes a mes (9 meses = 3 niveles × 3 meses); las 4 clases de un mes repiten el tipo con sonidos nuevos.
   · Guitarra, piano, bajo y canto entrenan la altura y la armonía; batería entrena el ritmo.
   · Se guarda el mejor resultado de cada clase en S.oc[clave]. */
const OD_P = [
  ['altura', '¿Más aguda o más grave?', 'Escucha dos notas. ¿La segunda es más aguda (más fina) o más grave (más gruesa)?', ['Más aguda', 'Más grave']],
  ['direccion', '¿Sube, baja o se queda?', 'Escucha tres notas. ¿La melodía sube, baja o se queda en la misma nota?', ['Sube', 'Baja', 'Se queda igual']],
  ['acorde', '¿Una nota o un acorde?', '¿Suena una sola nota o varias notas juntas (un acorde)?', ['Una sola nota', 'Un acorde']],
  ['semitono', '¿Tono o semitono?', 'Escucha dos notas vecinas. ¿Están a un semitono (pegaditas) o a un tono (un poco más lejos)?', ['Semitono', 'Tono']],
  ['modo', '¿Mayor o menor?', 'Escucha el acorde, primero nota por nota y luego junto. ¿Suena mayor (brillante) o menor (más oscuro)?', ['Mayor', 'Menor']],
  ['reposo', '¿Reposo o suspenso?', 'Escucha dos acordes. ¿El último suena a llegar a casa (reposo) o queda pidiendo más (suspenso)?', ['Reposo', 'Suspenso']],
  ['intervalo', '¿Qué intervalo es?', 'Escucha dos notas, una después de la otra. ¿Qué distancia hay entre ellas?', ['Tercera', 'Quinta', 'Octava']],
  ['septima', '¿Mayor, menor o séptima?', 'Escucha el acorde. ¿Es mayor, menor o de séptima (el que pide resolver)?', ['Mayor', 'Menor', 'Séptima (7)']],
  ['grado', '¿Qué grado es?', 'Primero suena el acorde de la tonalidad y después una nota. ¿Esa nota es el grado 1, el 3 o el 5?', ['1', '3', '5']]];
const OD_B = [
  ['tom', '¿Más agudo o más grave?', 'Escucha dos toms. ¿El segundo suena más agudo o más grave que el primero?', ['Más agudo', 'Más grave']],
  ['figura', '¿Negras o corcheas?', 'Escucha el hi-hat sobre el pulso. ¿Toca un golpe por pulso (negras) o dos (corcheas)?', ['Negras', 'Corcheas']],
  ['compas', '¿En 3 o en 4?', 'El bombo marca el primer tiempo de cada compás. ¿Cuentas 1-2-3 o 1-2-3-4?', ['En 3', 'En 4']],
  ['subdiv', '¿Corcheas o semicorcheas?', '¿Cuántos golpes caben en cada pulso: dos (corcheas) o cuatro (semicorcheas)?', ['Corcheas', 'Semicorcheas']],
  ['tresillo', '¿Corcheas o tresillos?', '¿Cuántos golpes caben en cada pulso: dos (corcheas) o tres (tresillos)?', ['Corcheas', 'Tresillos']],
  ['tempo', '¿Se mantiene, se apura o se atrasa?', 'Escucha los golpes. ¿El tempo se mantiene parejo, se apura o se atrasa?', ['Se mantiene', 'Se apura', 'Se atrasa']],
  ['fantasma', '¿Hay notas fantasma?', 'Escucha el redoblante. ¿Todos los golpes son igual de fuertes o hay notas suaves (fantasma) entre los fuertes?', ['Todos iguales', 'Con notas fantasma']],
  ['sincopa', '¿En el pulso o a contratiempo?', 'El bombo marca el pulso. ¿El redoblante cae junto con el pulso o entre pulso y pulso (a contratiempo)?', ['En el pulso', 'A contratiempo']],
  ['doble', '¿Igual, a la mitad o al doble?', 'Escucha el ritmo dos veces. La segunda vez, ¿va igual, a la mitad (más lento) o al doble (más rápido)?', ['Igual', 'A la mitad', 'Al doble']]];
const ODR = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), ODpick = a => a[Math.floor(Math.random() * a.length)];
let ODac = null, ODnz = null, OD = null;
function odCtx() { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; if (!ODac) ODac = new C(); if (ODac.state === 'suspended') ODac.resume(); return ODac; }
const odF = m => 440 * Math.pow(2, (m - 69) / 12);
function odNota(ac, m, t, d, v) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = odF(m);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v || .22, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .05); }
function odRuido(ac) { if (ODnz) return ODnz; const n = ac.sampleRate * .5, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return (ODnz = b); }
function odGolpe(ac, t, k, v, m) { v = v || .7; const g = ac.createGain(); g.connect(ac.destination);
  if (k === 'bombo' || k === 'tom') { const o = ac.createOscillator(), f0 = k === 'bombo' ? 110 : odF(m || 50); o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * (k === 'bombo' ? .45 : .7), t + .18);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + (k === 'bombo' ? .25 : .35)); o.connect(g); o.start(t); o.stop(t + .4); return; }
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = odRuido(ac); f.type = k === 'hh' ? 'highpass' : 'bandpass'; f.frequency.value = k === 'hh' ? 7000 : 1800;
  const d = k === 'hh' ? .05 : .16; g.gain.setValueAtTime(v * (k === 'hh' ? .5 : 1), t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(f); f.connect(g); s.start(t); s.stop(t + d + .02);
  if (k === 'caja') { const o = ac.createOscillator(), g2 = ac.createGain(); o.frequency.value = 190; g2.gain.setValueAtTime(v * .4, t); g2.gain.exponentialRampToValueAtTime(.001, t + .08); o.connect(g2); g2.connect(ac.destination); o.start(t); o.stop(t + .1); } }
/* Cada generador devuelve { ok: índice de la respuesta, toca(ac, t0) } */
const ODQ = {
  altura: b => { const a = b + ODR(0, 7), d = ODR(2, 7) * ODpick([1, -1]); return { ok: d > 0 ? 0 : 1, toca: (ac, t) => { odNota(ac, a, t, .8); odNota(ac, a + d, t + .9, .9); } }; },
  direccion: b => { const a = b + ODR(2, 7), k = ODR(0, 2), p = k === 0 ? [0, 2, 4] : k === 1 ? [0, -2, -4] : [0, 0, 0]; return { ok: k, toca: (ac, t) => p.forEach((x, i) => odNota(ac, a + x, t + i * .6, .55)) }; },
  acorde: b => { const r = b + ODR(0, 7), k = ODR(0, 1); return { ok: k, toca: (ac, t) => (k ? [0, 4, 7] : [0]).forEach(x => odNota(ac, r + x, t, 1.4, .18)) }; },
  semitono: b => { const a = b + ODR(0, 9), k = ODR(0, 1), d = (k ? 2 : 1) * ODpick([1, -1]); return { ok: k, toca: (ac, t) => { odNota(ac, a, t, .7); odNota(ac, a + d, t + .8, .8); } }; },
  modo: b => { const r = b + ODR(0, 7), k = ODR(0, 1), c = [0, k ? 3 : 4, 7]; return { ok: k, toca: (ac, t) => { c.forEach((x, i) => odNota(ac, r + x, t + i * .4, .5)); c.forEach(x => odNota(ac, r + x, t + 1.4, 1.4, .17)); } }; },
  reposo: b => { const r = b + ODR(0, 5), k = ODR(0, 1), I = [0, 4, 7], V = [-5, -1, 2], c = k ? [I, V] : [V, I];
    return { ok: k, toca: (ac, t) => c.forEach((ch, i) => ch.forEach(x => odNota(ac, r + x, t + i * 1.1, 1.1, .16))) }; },
  intervalo: b => { const a = b + ODR(0, 4), k = ODR(0, 2), d = [ODpick([3, 4]), 7, 12][k]; return { ok: k, toca: (ac, t) => { odNota(ac, a, t, .8); odNota(ac, a + d, t + .9, .9); odNota(ac, a, t + 2, 1.2, .14); odNota(ac, a + d, t + 2, 1.2, .14); } }; },
  septima: b => { const r = b + ODR(0, 5), k = ODR(0, 2), c = [[0, 4, 7], [0, 3, 7], [0, 4, 7, 10]][k]; return { ok: k, toca: (ac, t) => { c.forEach((x, i) => odNota(ac, r + x, t + i * .35, .45)); c.forEach(x => odNota(ac, r + x, t + 1.6, 1.4, .15)); } }; },
  grado: b => { const r = b + ODR(0, 5), k = ODR(0, 2), n = r + [0, 4, 7][k] + ODpick([0, 12]); return { ok: k, toca: (ac, t) => { [0, 4, 7].forEach(x => odNota(ac, r + x, t, 1.2, .15)); odNota(ac, n, t + 1.6, 1.1); } }; },
  /* Batería: pulso de 0,75 s (80 por minuto) */
  tom: () => { const a = ODR(45, 55), d = ODR(4, 8) * ODpick([1, -1]); return { ok: d > 0 ? 0 : 1, toca: (ac, t) => { odGolpe(ac, t, 'tom', .8, a); odGolpe(ac, t + .8, 'tom', .8, a + d); } }; },
  figura: () => { const k = ODR(0, 1), P = .75; return { ok: k, toca: (ac, t) => { for (let i = 0; i < 4; i++) { odGolpe(ac, t + i * P, 'bombo', .5); for (let j = 0; j <= k; j++) odGolpe(ac, t + i * P + j * P / 2, 'hh', .9); } } }; },
  compas: () => { const k = ODR(0, 1), n = k ? 4 : 3, P = .6; return { ok: k, toca: (ac, t) => { for (let i = 0; i < n * 3; i++) odGolpe(ac, t + i * P, i % n ? 'hh' : 'bombo', i % n ? .8 : .9); } }; },
  subdiv: () => { const k = ODR(0, 1), d = k ? 4 : 2, P = .8; return { ok: k, toca: (ac, t) => { for (let i = 0; i < 4; i++) { odGolpe(ac, t + i * P, 'bombo', .5); for (let j = 0; j < d; j++) odGolpe(ac, t + i * P + j * P / d, 'hh', .9); } } }; },
  tresillo: () => { const k = ODR(0, 1), d = k ? 3 : 2, P = .8; return { ok: k, toca: (ac, t) => { for (let i = 0; i < 4; i++) { odGolpe(ac, t + i * P, 'bombo', .5); for (let j = 0; j < d; j++) odGolpe(ac, t + i * P + j * P / d, 'caja', j ? .4 : .7); } } }; },
  tempo: () => { const k = ODR(0, 2), f = [1, .91, 1.09][k]; return { ok: k, toca: (ac, t) => { let x = t, p = .6; for (let i = 0; i < 10; i++) { odGolpe(ac, x, 'caja', .7); if (i >= 2) p *= f; x += p; } } }; },
  fantasma: () => { const k = ODR(0, 1), P = .7; return { ok: k, toca: (ac, t) => { for (let i = 0; i < 8; i++) { if (i % 2 === 0) odGolpe(ac, t + i * P / 2, 'bombo', .4); odGolpe(ac, t + i * P / 2, 'caja', k ? (i % 4 === 2 ? .9 : .18) : .8); } } }; },
  sincopa: () => { const k = ODR(0, 1), P = .75; return { ok: k, toca: (ac, t) => { for (let i = 0; i < 4; i++) { odGolpe(ac, t + i * P, 'bombo', .7); odGolpe(ac, t + i * P + (k ? P / 2 : 0), 'caja', .6); } } }; },
  doble: () => { const k = ODR(0, 2), f = [1, 2, .5][k], P = .55;
    const gr = (ac, t, p) => { for (let i = 0; i < 8; i++) { odGolpe(ac, t + i * p / 2, 'hh', .7); if (i % 4 === 0) odGolpe(ac, t + i * p / 2, 'bombo', .8); if (i % 4 === 2) odGolpe(ac, t + i * p / 2, 'caja', .7); } return t + 4 * p; };
    return { ok: k, toca: (ac, t) => { const t2 = gr(ac, t, P) + .5; gr(ac, t2, P * f); } }; } };

/* G1-OIDO (2026-12-02, SMI-08.1): también reconoce las claves del Método Integral de guitarra «<nivel>-0guitarra-c<N>»,
   con N corrido de 1 a 36 (Nivel 1: c1–c12, Nivel 2: c13–c24, Nivel 3: c25–c36). Las claves «<nivel>-0<carrera>-<índice 0–11>» siguen igual. */
function odTipo(K) { const m = /^(\d)-0([a-z]+)-(c?)(\d+)$/.exec(K); if (!m || !['guitarra', 'piano', 'bajo', 'canto', 'bateria'].includes(m[2])) return null;
  const l = +m[1], i = m[3] ? +m[4] - 1 - 12 * l : +m[4]; if (l > 2 || i < 0 || i > 11) return null; const mes = 3 * l + Math.floor(i / 4), T = (m[2] === 'bateria' ? OD_B : OD_P)[mes];
  return { car: m[2], mes, k: T[0], titulo: T[1], instr: T[2], op: T[3], base: m[2] === 'bajo' ? 45 : m[2] === 'canto' ? 57 : 60 }; }
function odNueva() { OD.q = ODQ[OD.t.k](OD.t.base); OD.resp = false; }
function odPinta() { const d = document.getElementById('oi-lec'); if (!d || !OD) return; const fin = OD.n >= 5;
  d.querySelector('.oi-n').textContent = fin ? 'Ronda terminada' : 'Pregunta ' + (OD.n + 1) + ' de 5 · aciertos: ' + OD.ok;
  d.querySelector('.oi-op').innerHTML = fin ? '' : OD.t.op.map((o, i) => '<button class="btn ghost oi-b" data-oa="' + i + '"' + (OD.resp ? ' disabled' : '') + '>' + o + '</button>').join('');
  d.querySelector('[data-oi="play"]').hidden = fin; d.querySelector('[data-oi="next"]').hidden = !OD.resp || fin; d.querySelector('[data-oi="otra"]').hidden = !fin; }
function odLec(K, st) { if (st !== 2) return; const T = odTipo(K), b = document.getElementById('lec-body'); if (!T || !b || b.querySelector('#oi-lec')) return;
  OD = { K, t: T, n: 0, ok: 0 }; odNueva(); const best = (S.oc || {})[K];
  const d = document.createElement('div'); d.id = 'oi-lec'; d.className = 'oi';
  d.innerHTML = '<h3>👂 Entreno mi oído</h3><p class="oi-t">' + T.titulo + '</p><p class="oi-i">' + T.instr + '</p>'
    + '<div class="oi-row"><button class="btn" data-oi="play">▶ Escuchar</button><button class="btn" data-oi="next" hidden>Siguiente ▶</button><button class="btn" data-oi="otra" hidden>↻ Otra ronda</button><span class="oi-n"></span></div>'
    + '<div class="oi-op"></div><p class="oi-fb" aria-live="polite">' + (best != null ? 'Tu mejor resultado en esta clase: ' + best + ' de 5.' : 'Toca ▶ Escuchar y responde. Son 5 preguntas.') + '</p>';
  const sig = b.querySelector('button[data-st="3"]'); if (sig) sig.before(d); else b.append(d); odPinta(); }
document.addEventListener('click', e => { const d = e.target.closest && e.target.closest('#oi-lec'); if (!d || !OD) return;
  const bt = e.target.closest('[data-oi],[data-oa]'); if (!bt) return; const ac = odCtx(), fb = d.querySelector('.oi-fb');
  const toca = () => { if (!ac) { fb.textContent = 'Este navegador no puede reproducir sonido.'; return; } OD.q.toca(ac, ac.currentTime + .08); };
  if (bt.dataset.oi === 'play') { toca(); return; }
  if (bt.dataset.oi === 'next') { odNueva(); fb.textContent = ''; odPinta(); toca(); return; }
  if (bt.dataset.oi === 'otra') { OD.n = 0; OD.ok = 0; odNueva(); fb.textContent = ''; odPinta(); toca(); return; }
  if (bt.dataset.oa != null && !OD.resp) { const i = +bt.dataset.oa, bien = i === OD.q.ok, r = OD.t.op[OD.q.ok]; OD.resp = true; if (bien) OD.ok++; OD.n++;
    fb.textContent = (bien ? '✓ ¡Bien! Era «' + r + '».' : '✗ Era «' + r + '». Escúchalo otra vez con ▶.') + (OD.t.car === 'canto' && OD.t.k !== 'acorde' ? ' 🎤 Ahora cántalo.' : '');
    if (OD.n >= 5) { S.oc = S.oc || {}; S.oc[OD.K] = Math.max(S.oc[OD.K] || 0, OD.ok); try { save(); } catch (x) {}
      fb.textContent += ' · Lograste ' + OD.ok + ' de 5. ' + (OD.ok >= 4 ? '¡Muy buen oído!' : OD.ok >= 3 ? '¡Vas bien! Otra ronda te ayuda.' : 'Escucha con calma y prueba otra ronda.'); }
    odPinta(); d.querySelector('[data-oi="play"]').hidden = false; } });
/* Se engancha al final del armado de cada paso de la clase (después del botón del instrumento virtual) */
{ const _viLec = viLec; viLec = function (K, st) { _viLec(K, st); try { odLec(K, st); } catch (e) {} }; }
{ const css = document.createElement('style');
  css.textContent = '.oi{margin:22px 0 8px;padding:18px;border:1px solid var(--line);border-radius:18px;background:var(--card)}.oi h3{margin:0 0 4px}'
    + '.oi-t{font-weight:600;color:var(--gold);margin:0 0 4px}.oi-i{color:var(--mute);margin:0 0 12px}.oi-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}'
    + '.oi-n{color:var(--mute);font-size:14px}.oi-op{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.oi-b{min-height:44px}.oi-b[disabled]{opacity:.5}.oi-fb{margin:12px 0 0;min-height:1.4em}';
  document.head.append(css); }
