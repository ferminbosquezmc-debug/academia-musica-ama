/* ===== AMA Music Journey · J1 (AMA-EXP-10.3.3, autorizado por el director el 2026-12-14; SOLO copia privada de prueba) =====
   Acompaña al estudiante desde donde comienza: perfil musical, exploración voluntaria, AMA Music Compass y recomendaciones.
   · No mide talento, no clasifica, no es examen, no cambia nivel, clase de inicio, promociones ni notas. La convalidación decide dónde empieza.
   · Datos descriptivos SOLO en este teléfono y FUERA del expediente académico (S): localStorage 'amaMJ' → { <id del estudiante>: { p:perfil, e:exploración } }.
     La exploración guarda un estado cualitativo elegido por el estudiante y la fecha. Nunca puntajes ni aciertos.
   · Las herramientas que abre (Laboratorio, instrumento virtual) corren en el modo sin efectos de Music Start (msOn/msOff): lo que guarden se deshace.
   · Reutiliza: piloto (plPregunta, plExplorador), Laboratorio (pulso, afinador), vinst, «Tu ruta de hoy» (ruCalc), rtClase, myCarr, MSI.
   · J2 (plan, evolución, logros por competencia, EV-01..05) y J3 quedan pendientes. Profesores, tutores, menores y sincronización: pendiente SMI-15. */
const MJE = [['nunca', 'Nunca he tocado ni cantado'], ['oido', 'Toco o canto un poco de oído'], ['lee', 'Leo algo de partitura o cifrado'], ['estudio', 'Estudié música antes']];
const MJO = [['gusto', 'Tocar o cantar por gusto'], ['acomp', 'Acompañar canciones'], ['grupo', 'Tocar en grupo o banda'], ['servir', 'Servir en mi comunidad o iglesia'], ['estudios', 'Prepararme para estudios de música']];
const MJT = [['t1', 'Menos de 15 minutos al día'], ['t2', 'De 15 a 30 minutos al día'], ['t3', 'Más de 30 minutos al día']];
const MJA = [['oido', '👂', 'Oído', 'Escucha dos sonidos y di cuál es más agudo.'], ['ritmo', '🥁', 'Ritmo', 'Sigue el pulso con un toque.'],
  ['notas', '🔎', 'Notas', 'Busca las notas y escucha cómo suenan.'], ['coord', '🤲', 'Coordinación', 'Toca o canta unas notas en tu pantalla.']];
/* Estados de la brújula (cualitativos, nunca número). El estudiante elige cómo se sintió; sin elección = «Por explorar». */
const MJS = [['por', '○', 'Por explorar'], ['des', '🔍', 'Descubriendo'], ['dev', '🌱', 'Desarrollando'], ['con', '🌳', 'Consolidando'], ['apl', '🎶', 'Aplicando']];
const MJQ = [['des', 'Es nuevo para mí'], ['dev', 'Lo voy entendiendo'], ['con', 'Me sale con seguridad'], ['apl', 'Ya lo uso al tocar o cantar']];
const MJ = { act: false, p: 0, a: null };
const mjReg = () => { try { return JSON.parse(localStorage.getItem('amaMJ') || '{}') || {}; } catch (e) { return {}; } };
const mjMine = () => { const m = mjReg()[msId()] || {}; m.p = m.p || {}; m.e = m.e || {}; return m; };
function mjSave(m) { try { const R = mjReg(); R[msId()] = m; localStorage.setItem('amaMJ', JSON.stringify(R)); return true; } catch (e) { return false; } }
function mjBorra() { try { const R = mjReg(); delete R[msId()]; localStorage.setItem('amaMJ', JSON.stringify(R)); } catch (e) {} }
const mjSt = k => MJS.find(s => s[0] === k) || MJS[0];
const mjIns = m => (m.p.ins && MSI[m.p.ins]) ? m.p.ins : ((typeof myCarr === 'function' && myCarr()) || null);
const mjLbl = (L, k) => (L.find(x => x[0] === k) || [0, ''])[1];

/* ---- Navegación: vista 'journey' dentro del modo sin efectos; barra «Volver a Music Journey» en las herramientas que abre ---- */
MS.ok.add('journey');
{ const _go = go; go = function (v) {
    if (v === 'journey') { MJ.act = true; msOn(); const s = document.getElementById('v-start'); if (s) s.innerHTML = ''; }
    else if (v === 'start' || !MS.ok.has(v)) { MJ.act = false; const j = document.getElementById('v-journey'); if (j) j.innerHTML = ''; }
    _go(v); if (v === 'journey') mjView(); mjBar(v); }; }
{ const _home = home; home = function () { const r = _home.apply(this, arguments); mjCard(); return r; }; }
{ const _pf = perfil; perfil = function () { const r = _pf.apply(this, arguments); const v = document.getElementById('v-perfil');
    if (v && !kid() && !document.getElementById('mj-pf')) { const d = document.createElement('div'); d.id = 'mj-pf';
      d.innerHTML = '<button class="card ms-hc" data-go="journey"><span class="ms-hi" aria-hidden="true">🧭</span><span class="grow"><b>Mi Music Journey</b><span class="mute">Perfil musical, exploración y brújula · solo en este teléfono</span></span><span aria-hidden="true">›</span></button>';
      const h = v.querySelector('h2'); h ? h.after(d) : v.prepend(d); } return r; }; }
function mjBar(v) { const b = document.getElementById('mj-bar'), s = document.getElementById('ms-bar');
  if (b) b.hidden = !(MJ.act && MS.on && v !== 'journey'); if (s && MJ.act) s.hidden = true; }
function mjCard() { const v = document.getElementById('v-home'); if (!v) return; let c = document.getElementById('mj-card');
  if (kid() || (typeof obNeed === 'function' && obNeed())) { if (c) c.remove(); return; } /* solo después de «desde cero» o «convalidar» */
  if (!c) { c = document.createElement('div'); c.id = 'mj-card'; const a = document.getElementById('ms-card') || v.querySelector('.hero'); a ? a.after(c) : v.prepend(c); }
  const m = mjMine(), n = MJA.filter(a => m.e[a[0]]).length;
  c.innerHTML = '<button class="card ms-hc" data-go="journey"><span class="ms-hi" aria-hidden="true">🧭</span><span class="grow"><b>Mi Music Journey</b><span class="mute">Tu perfil musical y tu brújula · no es un examen'
    + (n ? ' · exploraste ' + n + ' de 4' : '') + '</span></span><span aria-hidden="true">›</span></button>'; }

/* ---- Vistas (una idea por pantalla) ---- */
const mjChips = (L, attr, on, lbl) => '<div class="chips ms-ch" role="group" aria-label="' + lbl + '">' + L.map(x => '<button class="chip" ' + attr + '="' + x[0] + '" aria-pressed="' + !!on(x[0]) + '">' + x[1] + '</button>').join('') + '</div>';
const mjNav = () => '<div class="ms-nav"><button class="btn ghost" data-mjp="0">⬅ Mi Music Journey</button></div>';
const mjEst = (k, big) => { const s = mjSt(k); return '<span class="mj-est' + (big ? ' mj-big' : '') + '"><span aria-hidden="true">' + s[1] + '</span> ' + s[2] + '</span>'; };
const MJV = {
  0: m => '<h2 tabindex="-1">🧭 AMA Music Journey</h2>'
    + '<p class="mj-bien">Cada viaje musical tiene su propio punto de partida. AMA Music Journey te acompaña desde el tuyo, ayudándote a descubrir tus habilidades, organizar tus metas y reconocer tu crecimiento musical. No es un examen y no cambia tu nivel académico.</p>'
    + '<ul class="ms-list">' + [['1', '🎼', 'Mi perfil musical', 'Tu instrumento, tu experiencia, tus metas y tu tiempo.', m.p.exp ? 'Listo' : ''],
      ['2', '🧪', 'Exploración voluntaria', 'Unos 5 minutos. No es una prueba.', MJA.filter(a => m.e[a[0]]).length + ' de 4'],
      ['3', '🧭', 'AMA Music Compass', 'Tu brújula: dónde estás y hacia dónde vas.', ''],
      ['4', '✨', 'Recomendaciones para ti', 'Experiencias que puedes sumar, si quieres.', '']]
      .map(x => '<li><button class="card ms-it" data-mjp="' + x[0] + '"><span class="ms-hi" aria-hidden="true">' + x[1] + '</span><span class="grow"><b>' + x[2] + '</b><span class="mute">' + x[3] + '</span>'
        + (x[4] ? '<span class="ms-ok">' + x[4] + '</span>' : '') + '</span><span aria-hidden="true">›</span></button></li>').join('') + '</ul>'
    + '<div class="ms-sec"><h4><span aria-hidden="true">⏳</span> Próximamente</h4><ul class="ms-ul"><li>Mi plan, mi evolución y mis logros por competencia (siguiente etapa).</li>'
    + '<li>Acompañamiento de profesores y tutores, cuentas de menores y uso en varios teléfonos: pendiente de las pruebas de cuentas (SMI-15).</li></ul></div>'
    + '<p class="ms-salud" role="note"><b>Tu privacidad:</b> Tu perfil musical y tu plan se guardan solo en este teléfono. Tu avance y tus entregas siguen como siempre.</p>',
  1: m => { const p = m.p, ins = mjIns(m);
    return '<h2 tabindex="-1">🎼 Mi perfil musical</h2><p class="mute">Todo es opcional. Puedes cambiarlo cuando quieras.</p>'
      + '<div class="ms-sec"><h4>Instrumento de interés</h4>' + mjChips(Object.keys(MSI).map(k => [k, MSI[k][0]]), 'data-mjins', k => k === ins, 'Instrumento de interés') + '</div>'
      + '<div class="ms-sec"><h4>Mi experiencia</h4>' + mjChips(MJE, 'data-mjexp', k => k === p.exp, 'Mi experiencia') + '</div>'
      + '<div class="ms-sec"><h4>Mis metas <span class="mute" style="font-size:14px">(puedes elegir varias)</span></h4>' + mjChips(MJO, 'data-mjobj', k => (p.obj || []).includes(k), 'Mis metas')
      + '<label class="ms-lb" for="mj-otra">Otra meta (opcional)</label><input id="mj-otra" class="ms-in" maxlength="80" autocomplete="off" value="' + esc(p.otra || '') + '"></div>'
      + '<div class="ms-sec"><h4>Tiempo disponible</h4>' + mjChips(MJT, 'data-mjt', k => k === p.t, 'Tiempo disponible') + '</div>'
      + '<div class="ms-nav"><button class="btn" data-mjguarda>Guardar mi perfil</button><button class="btn ghost" data-mjborra>Borrar mis datos de este teléfono</button></div>' + mjNav(); },
  2: m => { if (MJ.a) { const a = MJA.find(x => x[0] === MJ.a), ins = mjIns(m); let body = '';
      if (a[0] === 'oido') body = (typeof plPregunta === 'function' ? plPregunta() : '');
      else if (a[0] === 'notas') body = (typeof plExplorador === 'function' ? plExplorador() : '');
      else if (a[0] === 'ritmo') body = '<p>Se abre el evaluador de pulso del Laboratorio. Lo que hagas allí no cuenta para tu avance.</p><button class="btn" data-mjlab="pulso">🥁 Abrir el pulso</button>';
      else body = ins === 'canto'
        ? '<p>Canta una nota junto al afinador. Si lo permites, escucha tu voz con el micrófono; el sonido no sale de tu teléfono.</p><button class="btn" data-mjlab="afinar">🎤 Abrir el afinador</button>'
          + '<p class="ms-salud" role="note"><b>Cuida tu voz:</b> toma agua, no grites ni fuerces. Si sientes dolor o ronquera que no se va, detente y consulta a un especialista.</p>'
        : '<p>Toca unas notas en tu instrumento virtual: cada una suena y muestra su nombre.</p><button class="btn" data-mjvi="' + (ins || 'guitarra') + '">' + (ins ? MSI[ins][0] : 'Instrumento') + ' virtual ▶</button>';
      return '<h2 tabindex="-1"><span aria-hidden="true">' + a[1] + '</span> ' + a[2] + '</h2><p>' + a[3] + ' Unos 75 segundos.</p>' + body
        + '<div class="ms-sec"><h4>¿Cómo te sentiste? <span class="mute" style="font-size:14px">(opcional)</span></h4>' + mjChips(MJQ, 'data-mjq', k => m.e[a[0]] && m.e[a[0]].s === k, '¿Cómo te sentiste?')
        + '<p class="mute" style="font-size:14px">Solo se guarda lo que tú elijas y la fecha. No hay aciertos ni puntaje.</p></div>'
        + '<div class="ms-nav"><button class="btn ghost" data-mja="">⬅ Volver a la exploración</button></div>'; }
    return '<h2 tabindex="-1">🧪 Exploración voluntaria</h2><p>Son unos 5 minutos y es voluntaria. No es una prueba: solo te ayuda a conocerte. Nada cambia tu nivel ni tu avance.</p>'
      + '<ul class="ms-list">' + MJA.map(a => '<li><button class="card ms-it" data-mja="' + a[0] + '"><span class="ms-hi" aria-hidden="true">' + a[1] + '</span><span class="grow"><b>' + a[2] + '</b><span class="mute">' + a[3] + '</span>'
        + mjEst(m.e[a[0]] && m.e[a[0]].s) + '</span><span aria-hidden="true">›</span></button></li>').join('') + '</ul>' + mjNav(); },
  3: m => { const p = m.p, ins = mjIns(m), rc = (typeof rtClase === 'function' && rtClase()) || null;
    const obj = (p.obj || []).map(k => mjLbl(MJO, k)).concat(p.otra ? [p.otra] : []);
    return '<h2 tabindex="-1">🧭 AMA Music Compass</h2><p>Tu brújula te orienta y acompaña. No es una nota, no mide talento y no cambia tu nivel.</p>'
      + '<div class="ms-sec"><h4>Mis datos de orientación</h4><dl class="mj-dl">'
      + '<dt>Instrumento de interés</dt><dd>' + (ins ? MSI[ins][0] : 'Sin elegir') + '</dd>'
      + '<dt>Objetivo musical</dt><dd>' + (obj.length ? esc(obj.join(' · ')) : 'Sin elegir') + '</dd>'
      + '<dt>Tiempo disponible</dt><dd>' + (p.t ? mjLbl(MJT, p.t) : 'Sin elegir') + '</dd>'
      + '<dt>Dónde comienzas</dt><dd>' + (rc ? 'Clase ' + rc.n + ': ' + esc(rc.t) : 'Lo indica tu ubicación académica') + ' <span class="mute">(lo decide la convalidación, no la brújula)</span></dd></dl>'
      + (p.exp ? '' : '<button class="btn ghost" data-mjp="1">Completar mi perfil</button>') + '</div>'
      + '<div class="ms-sec"><h4>Mi historial de exploración</h4><ul class="mj-hist">' + MJA.map(a => { const e = m.e[a[0]];
        return '<li><span><span aria-hidden="true">' + a[1] + '</span> ' + a[2] + '</span>' + mjEst(e && e.s, 1) + (e && e.f ? '<span class="mute mj-f">' + new Date(e.f).toLocaleDateString('es') + '</span>' : '') + '</li>'; }).join('') + '</ul>'
      + '<p class="mute" style="font-size:14px">Estados de la brújula: Por explorar · Descubriendo · Desarrollando · Consolidando · Aplicando. Lo que aún no exploras queda «Por explorar», nunca en cero.</p></div>'
      + '<div class="ms-sec"><h4>Mis competencias de clase</h4><p>Son otra cosa y siguen en Mi perfil, como siempre. En la siguiente etapa mostrarán su evidencia como <b>Aún sin evidencia</b>, <b>En camino</b> o <b>Demostrada</b>, y solo serán Demostrada con una evaluación validada de esa competencia. Los criterios de la rúbrica de tus clases complementan, pero no reemplazan tu brújula.</p>'
      + '<button class="btn ghost" data-go="perfil">Ver Mi perfil</button></div>'
      + '<div class="ms-nav"><button class="btn" data-mjp="4">Ver recomendaciones ▶</button></div>' + mjNav(); },
  4: m => { const p = m.p, ins = mjIns(m), P = (typeof ruCalc === 'function' && ruCalc()) || [], st = k => (m.e[k] && m.e[k].s) || 'por';
    const R = [], add = (ic, t, why, at) => { if (!R.some(r => r[1] === t)) R.push([ic, t, why, at]); }, baja = k => ['por', 'des'].includes(st(k));
    if (baja('oido')) add('👂', 'Alto o bajo', 'Para seguir descubriendo tu oído.', 'data-mjlab="alto"'); else add('🎹', 'Mayor o menor', 'Tu oído ya va en camino: prueba un paso más.', 'data-mjlab="acor"');
    if (baja('ritmo')) add('🥁', 'Evaluador de pulso', 'Para afianzar el pulso.', 'data-mjlab="pulso"');
    if (baja('notas')) add('🔎', 'Explorador de notas', 'Para conocer las notas jugando.', 'data-mjms="3"');
    if (baja('coord')) add('🤲', ins === 'canto' ? 'Canta con el afinador' : 'Mi instrumento virtual', 'Para coordinar sin presión.', ins === 'canto' ? 'data-mjlab="afinar"' : 'data-mjvi="' + (ins || 'guitarra') + '"');
    if ((p.obj || []).some(k => ['acomp', 'grupo', 'servir'].includes(k))) add('🎶', 'Pistas de acompañamiento', 'Para tocar o cantar con una banda virtual, como en tus metas.', 'data-go="pistas"');
    if (!baja('oido')) add('🎼', 'Intervalos', 'Para seguir afinando tu oído.', 'data-mjlab="int"');
    const n = p.t === 't3' ? 3 : p.t === 't2' ? 2 : 1;
    return '<h2 tabindex="-1">✨ Recomendaciones para ti</h2>'
      + '<div class="ms-sec"><h4>Primero, tu ruta de hoy</h4>' + (P.length ? '<ol class="ms-pasos">' + P.map(x => '<li><b><span aria-hidden="true">' + x.ic + '</span> ' + esc(x.t) + '</b><br><span class="mute">' + esc(x.why || '') + '</span></li>').join('') + '</ol>'
        : '<p>Tu ruta de hoy aparece en Inicio.</p>') + '<button class="btn" data-go="home">Seguir mi ruta en Inicio ▶</button>'
      + '<p class="mute" style="font-size:14px">Tu ruta sigue tus clases y tu ubicación. La brújula no la cambia.</p></div>'
      + '<div class="ms-sec"><h4>Además, si quieres</h4><p class="mute" style="font-size:14px">Según tu brújula' + (p.t ? ' y tu tiempo (' + mjLbl(MJT, p.t).toLowerCase() + ')' : '') + '. Son opcionales y no cuentan como avance.</p>'
      + '<ul class="ms-list">' + R.slice(0, n).map(r => '<li><button class="card ms-it" ' + r[3] + '><span class="ms-hi" aria-hidden="true">' + r[0] + '</span><span class="grow"><b>' + r[1] + '</b><span class="mute">' + r[2] + '</span></span><span aria-hidden="true">›</span></button></li>').join('') + '</ul>'
      + (R.length > n ? '<details class="ms-det"><summary>Ver más ideas (' + (R.length - n) + ')</summary><ul class="ms-list">' + R.slice(n).map(r => '<li><button class="card ms-it" ' + r[3] + '><span class="ms-hi" aria-hidden="true">' + r[0] + '</span><span class="grow"><b>' + r[1] + '</b><span class="mute">' + r[2] + '</span></span></button></li>').join('') + '</ul></details>' : '')
      + '</div>' + mjNav(); }
};
function mjView(f) { const v = document.getElementById('v-journey'); if (!v) return; v.innerHTML = MJV[MJ.p](mjMine());
  if (f !== false) { const h = v.querySelector('h2'); if (h) try { h.focus({ preventScroll: true }); } catch (e) {} } }
function mjPerfilLee() { const v = document.getElementById('v-journey'), q = s => [...v.querySelectorAll(s + '[aria-pressed="true"]')];
  const one = s => (q(s)[0] || {}).dataset; const m = mjMine();
  m.p = { ins: (one('[data-mjins]') || {}).mjins || null, exp: (one('[data-mjexp]') || {}).mjexp || null, obj: q('[data-mjobj]').map(b => b.dataset.mjobj),
    otra: ((v.querySelector('#mj-otra') || {}).value || '').trim().slice(0, 80), t: (one('[data-mjt]') || {}).mjt || null };
  return m; }

/* ---- Eventos ---- */
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; let b;
  if (b = t.closest('#mj-bar button')) { return go('journey'); }
  if (!t.closest('#v-journey')) return;
  if (b = t.closest('[data-mjp]')) { MJ.p = +b.dataset.mjp; MJ.a = null; return mjView(); }
  if (b = t.closest('[data-mja]')) { MJ.a = b.dataset.mja || null; return mjView(); }
  if (b = t.closest('[data-mjins],[data-mjexp],[data-mjt]')) { b.parentNode.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b && x.getAttribute('aria-pressed') !== 'true')); return; }
  if (b = t.closest('[data-mjobj]')) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); return; }
  if (t.closest('[data-mjguarda]')) { const ok = mjSave(mjPerfilLee()); if (typeof toast === 'function') toast(ok ? 'Perfil guardado en este teléfono' : 'No se pudo guardar en este teléfono'); MJ.p = 0; return mjView(); }
  if (t.closest('[data-mjborra]')) { if (confirm('¿Borrar tu perfil musical y tu exploración de este teléfono? Tu avance y tus entregas no cambian.')) { mjBorra(); if (typeof toast === 'function') toast('Datos de Music Journey borrados'); mjView(); } return; }
  if (b = t.closest('[data-mjq]')) { const m = mjMine(), k = MJ.a, was = m.e[k] && m.e[k].s === b.dataset.mjq;
    if (was) delete m.e[k]; else m.e[k] = { s: b.dataset.mjq, f: new Date().toISOString() }; mjSave(m);
    b.parentNode.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', !was && x === b)); return; }
  if (b = t.closest('[data-mjlab]')) { if (typeof LBt !== 'undefined') { LBt = b.dataset.mjlab; try { LBq = null; LBr = { ok: 0, n: 0 }; } catch (e) {} } return go('lab'); }
  if (b = t.closest('[data-mjvi]')) { if (typeof VIsel !== 'undefined') VIsel = b.dataset.mjvi; return go('vinst'); }
  if (b = t.closest('[data-mjms]')) { MS.sp = +b.dataset.mjms; return go('start'); } });
{ const m = document.querySelector('main'); if (m && !document.getElementById('mj-bar')) { const d = document.createElement('div'); d.id = 'mj-bar'; d.hidden = true;
  d.innerHTML = '<button class="btn ghost">⬅ Volver a Music Journey</button>'; m.prepend(d); } }
{ const st = document.createElement('style'); st.textContent =
  '#mj-bar{padding:8px 0 4px}#mj-bar[hidden]{display:none}.mj-bien{font-size:17px;line-height:1.55}'
  + '.mj-est{display:inline-block;margin-top:4px;font-size:14px;color:var(--gold2);border:1px solid var(--line);border-radius:999px;padding:2px 10px}.mj-big{font-size:15px}'
  + '.mj-dl{display:grid;grid-template-columns:1fr;gap:2px 12px;margin:6px 0}.mj-dl dt{color:var(--gold);font-size:14px;margin-top:8px}.mj-dl dd{margin:0}'
  + '.mj-hist{list-style:none;padding:0;margin:6px 0;display:grid;gap:8px}.mj-hist li{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0}.mj-f{font-size:13px}'
  + '#v-journey .ms-it .grow,#mj-card .grow,#mj-pf .grow{min-width:0;overflow-wrap:anywhere}#v-journey h2:focus{outline:none}';
  document.head.appendChild(st); }
