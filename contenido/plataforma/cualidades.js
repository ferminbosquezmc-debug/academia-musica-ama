/* ===== G1-29 (bloque G-1, 2026-12-02): las 4 cualidades del sonido se escuchan · Guitarra N1 clase 3. Marcador: [[cualidades]].
   · Complementa la lámina N1_cualidades_sonido (sin cambios) con los ejemplos de la tabla de la clase:
       Altura: 1.ª cuerda al aire (MI4, aguda) frente a 6.ª al aire (MI2, grave).
       Duración: dejo sonar (largo) frente a apago con la mano (corto, 0,3 s).
       Intensidad: pulso fuerte frente a suave (la misma nota).
       Timbre: la misma nota (DO4) en guitarra y en piano.
   · «¿Cuál fue?»: 10 preguntas; suenan los dos sonidos de una cualidad en orden al azar y el estudiante elige el 1.º o el 2.º.
     Cuenta el primer intento; logro con 8 de 10 (S.cq3.best). Reutiliza AC(), viPluck(), viKS() y viPiano(). ===== */
const CQ = [
  { k: 'alt', nom: 'Altura', p: '¿Agudo o grave?', v: [['Agudo', '1.ª cuerda'], ['Grave', '6.ª cuerda']], q: '¿Cuál sonido fue más agudo?', nota: '«Alto» en música es agudo, no fuerte.' },
  { k: 'dur', nom: 'Duración', p: '¿Largo o corto?', v: [['Largo', 'lo dejo sonar'], ['Corto', 'lo apago con la mano']], q: '¿Cuál sonido fue más largo?' },
  { k: 'int', nom: 'Intensidad', p: '¿Fuerte o suave?', v: [['Fuerte', 'pulso con fuerza'], ['Suave', 'pulso suave']], q: '¿Cuál sonido fue más fuerte?' },
  { k: 'tim', nom: 'Timbre', p: '¿Quién suena?', v: [['Guitarra', 'DO4'], ['Piano', 'el mismo DO4']], q: '¿Cuál sonido fue el piano?' } ];
const cqSt = () => (S.cq3 = S.cq3 || {});
/* Suena el valor v (0 o 1) de la cualidad c en el tiempo t */
function cqSuena(c, v, t) { const a = AC(); if (a.state === 'suspended') a.resume(); t = t || a.currentTime + .05;
  if (c === 'alt') return viPluck(v ? 40 : 64, t, !!v);
  if (c === 'int') return viPluck(52, t, false, v ? .2 : 1.3);
  if (c === 'tim') return v ? viPiano(60, t) : viPluck(60, t, false);
  if (c === 'dur') { if (!v) return viPluck(52, t, false); const s = a.createBufferSource(), g = a.createGain(); s.buffer = viKS(52, 2.8, true);
    g.gain.setValueAtTime(1, t); g.gain.setValueAtTime(1, t + .25); g.gain.exponentialRampToValueAtTime(.0001, t + .32); s.connect(g).connect(a.destination); s.start(t); s.stop(t + .35); } }
function cqHtml() { const st = cqSt(), e = st.e;
  return '<div class="card cq" id="cq-c3"><h3>🔊 Las 4 cualidades que se escuchan</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">Toca cada par y compara. Después, demuestra en «¿Cuál fue?» que reconoces cada cualidad.</p>'
    + CQ.map(c => '<div class="cq-f"><b>' + c.nom + '</b> <span class="mute">' + c.p + '</span><div class="pl-op">' + c.v.map(([n, d], v) => '<button class="btn ghost" data-cqp="' + c.k + ',' + v + '" aria-label="Escuchar: ' + n + ', ' + d + '">▶ ' + n + '<small> · ' + d + '</small></button>').join('') + '</div>' + (c.nota ? '<p class="mute" style="font-size:14px;margin:4px 0 0">' + c.nota + '</p>' : '') + '</div>').join('')
    + '<h4 class="m4h4">¿Cuál fue?</h4><p class="cq-q" aria-live="polite">' + (e ? 'Pregunta ' + (e.n + 1) + ' de 10 · ' + CQ.find(c => c.k === e.c).q : 'Suenan dos sonidos; elige el 1.º o el 2.º. Son 10 preguntas.') + '</p>'
    + '<div class="pl-op"><button class="btn" data-cqx="go">' + (e ? '↺ Empezar de nuevo' : '▶ Empezar (10 preguntas)') + '</button>' + (e ? '<button class="btn ghost" data-cqx="oir">▶ Escuchar otra vez</button>' : '') + '</div>'
    + (e ? '<div class="pl-op cq-r" role="group" aria-label="Respuesta"><button class="btn ghost" data-cqr="0">1.º sonido</button><button class="btn ghost" data-cqr="1">2.º sonido</button></div>' : '')
    + '<p class="ml-info cq-info" aria-live="polite"></p><p class="ml-r mute">' + (st.best ? 'Tu mejor ronda: ' + st.best + ' de 10' + (st.best >= 8 ? ' · 🏅 ¡Logrado!' : ' · la meta es 8 de 10') : 'Meta: 8 de 10 al primer intento.') + '</p></div>'; }
/* Una pregunta: cualidad al azar y el orden de los dos sonidos al azar; «bien» = posición del sonido que se pregunta (agudo, largo, fuerte o piano) */
function cqNueva(e) { let c; do { c = CQ[Math.floor(Math.random() * 4)].k; } while (e.c === c && Math.random() < .7); e.c = c; e.orden = Math.random() < .5 ? [0, 1] : [1, 0];
  const buscado = c === 'tim' ? 1 : 0; e.bien = e.orden.indexOf(buscado); e.primero = true; }
function cqOir(e) { if (!e || !e.orden) return; const a = AC(), t = a.currentTime + .1; cqSuena(e.c, e.orden[0], t); cqSuena(e.c, e.orden[1], t + 1.6); }
function cqRe(sel) { const r = document.getElementById('cq-c3'); if (!r) return; r.outerHTML = cqHtml(); const n = document.querySelector('#cq-c3 ' + sel); if (n) n.focus(); }
{ const _mdR = mdR; mdR = function (t) { return _mdR(t).replace(/<p style="margin-top:8px">\[\[cualidades\]\]<\/p>/g, () => { try { return cqHtml(); } catch (e) { return ''; } }); }; }
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; let b; const st = cqSt();
  if (b = t.closest('.cq [data-cqp]')) { const [c, v] = b.dataset.cqp.split(','); cqSuena(c, +v); const C = CQ.find(x => x.k === c), i = document.querySelector('#cq-c3 .cq-info'); if (i) i.textContent = C.nom + ': ' + C.v[+v][0].toLowerCase() + ' (' + C.v[+v][1] + ').'; return; }
  if (b = t.closest('.cq [data-cqx="go"]')) { st.e = { n: 0, ok: 0 }; cqNueva(st.e); try { save(); } catch (x) {} cqRe('[data-cqx="oir"]'); setTimeout(() => cqOir(st.e), 150); return; }
  if (b = t.closest('.cq [data-cqx="oir"]')) { if (st.e) cqOir(st.e); return; }
  if (b = t.closest('.cq [data-cqr]')) { const E = st.e; if (!E) return; const i = document.querySelector('#cq-c3 .cq-info'), C = CQ.find(x => x.k === E.c);
    if (+b.dataset.cqr !== E.bien) { E.primero = false; i.textContent = '✗ No fue ese. Escucha otra vez y compara: ' + C.p.toLowerCase(); return; }
    if (E.primero) E.ok++; E.n++; const fin = E.n >= 10;
    if (fin) { st.best = Math.max(st.best || 0, E.ok); st.e = null; } else cqNueva(E); try { save(); } catch (x) {}
    cqRe(fin ? '[data-cqx="go"]' : '[data-cqx="oir"]'); const ni = document.querySelector('#cq-c3 .cq-info');
    if (ni) ni.textContent = '✓ ¡Bien! ' + C.nom + '.' + (fin ? ' Ronda terminada: ' + E.ok + ' de 10 al primer intento.' + (E.ok >= 8 ? ' 🏅 ¡Logrado!' : ' La meta es 8: ¡otra ronda!') : '');
    if (!fin) setTimeout(() => cqOir(st.e), 700); } });
{ const css = document.createElement('style'); css.textContent = '.cq{margin:16px 0}.cq h3{margin:0}.cq-f{border-top:1px solid var(--line);padding:10px 0 4px}.cq-f .btn small{font-weight:400;font-size:13px}.cq-q{font-size:17px;margin:6px 0 0}.cq-info{min-height:2.5em}'; document.head.append(css); }
