/* ===== AMA Music Journey · J1 (AMA-EXP-10.3.3, autorizado por el director el 2026-12-14; SOLO copia privada de prueba) =====
   Acompaña al estudiante desde donde comienza: perfil musical, exploración voluntaria, AMA Music Compass y recomendaciones.
   · No mide talento, no clasifica, no es examen, no cambia nivel, clase de inicio, promociones ni notas. La convalidación decide dónde empieza.
   · Datos descriptivos SOLO en este teléfono y FUERA del expediente académico (S): localStorage 'amaMJ' → { <id del estudiante>: { p:perfil, e:exploración } }.
     La exploración guarda un estado cualitativo elegido por el estudiante y la fecha. Nunca puntajes ni aciertos.
   · Las herramientas que abre (Laboratorio, instrumento virtual) corren en el modo sin efectos de Music Start (msOn/msOff): lo que guarden se deshace.
   · Reutiliza: piloto (plPregunta, plExplorador), Laboratorio (pulso, afinador), vinst, «Tu ruta de hoy» (ruCalc), rtClase, myCarr, MSI.
   · J2 (AMA-EXP-10.3.4): Mi plan (se guarda en 'amaMJ', junto al perfil), Mis logros por competencia, Mis evidencias EV-01..EV-05 y Mi evolución.
     Logros, evidencias y evolución NO guardan nada: se calculan al abrirlos con datos que ya existen (clases, casillas, entregas, Laboratorio,
     portafolio, revisiones, verificaciones y evaluaciones del docente). Nada se inventa: lo que no tiene fecha no entra en la evolución.
   · «Demostrada» solo con una evaluación validada del docente vinculada a ESA competencia (campo cm con el id carrera:nivel:índice) y con nivel Logrado o más.
   · J3 queda pendiente. Profesores, tutores, menores y sincronización: pendiente SMI-15. */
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
const mjFe = s => { try { return new Date(s).toLocaleDateString('es'); } catch (e) { return ''; } };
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
      ['4', '✨', 'Recomendaciones para ti', 'Experiencias que puedes sumar, si quieres.', ''],
      ['5', '🗓️', 'Mi plan', 'Tus metas, tus días y tu tiempo para practicar.', m.plan && m.plan.d && m.plan.d.length ? m.plan.d.length + ' días' : ''],
      ['6', '🏅', 'Mis logros', 'Tus competencias y lo que ya muestras de cada una.', ''],
      ['7', '📁', 'Mis evidencias', 'Lo que ya hiciste, ordenado de EV-01 a EV-05.', ''],
      ['8', '📈', 'Mi evolución', 'Tu recorrido musical, fecha por fecha.', '']]
      .map(x => '<li><button class="card ms-it" data-mjp="' + x[0] + '"><span class="ms-hi" aria-hidden="true">' + x[1] + '</span><span class="grow"><b>' + x[2] + '</b><span class="mute">' + x[3] + '</span>'
        + (x[4] ? '<span class="ms-ok">' + x[4] + '</span>' : '') + '</span><span aria-hidden="true">›</span></button></li>').join('') + '</ul>'
    + '<div class="ms-sec"><h4><span aria-hidden="true">⏳</span> Próximamente</h4><ul class="ms-ul"><li>Otras funciones de Music Journey (siguiente etapa).</li>'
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
      + '<div class="ms-sec"><h4>Mis competencias de clase</h4><p>Son otra cosa: se ven en «Mis logros» como <b>Aún sin evidencia</b>, <b>En camino</b> o <b>Demostrada</b>, y solo son Demostrada con una evaluación validada de esa competencia. Tu exploración de la brújula no cuenta como validación. Los criterios de la rúbrica de tus clases complementan, pero no reemplazan tu brújula.</p>'
      + '<button class="btn ghost" data-mjp="6">Ver Mis logros</button></div>'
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
/* ---- J2 · Mi plan, Mis logros, Mis evidencias y Mi evolución (AMA-EXP-10.3.4) ---- */
const MJD = [['1', 'L', 'Lunes'], ['2', 'M', 'Martes'], ['3', 'X', 'Miércoles'], ['4', 'J', 'Jueves'], ['5', 'V', 'Viernes'], ['6', 'S', 'Sábado'], ['0', 'D', 'Domingo']];
const MJM = [10, 15, 20, 30, 45, 60];
const MJV5 = [['sin', '○', 'Aún sin evidencia'], ['cam', '◐', 'En camino'], ['dem', '●', 'Demostrada']];
const MJEV = [['EV-01', 'Declarada', 'Lo que tú marcaste o escribiste: casillas de práctica y entregas de clase.'],
  ['EV-02', 'Interactiva', 'Lo que hiciste en la plataforma: clases terminadas y rondas del Laboratorio.'],
  ['EV-03', 'Ejecución musical', 'Tus grabaciones de audio o video del portafolio.'],
  ['EV-04', 'Observación del profesor', 'Revisiones de tu docente a tus grabaciones y prácticas que verificó.'],
  ['EV-05', 'Evaluación validada', 'Evaluaciones registradas por tu docente.']];
/* Clave de clase → {c, l, n} con n = 1–12 dentro del nivel (mismas claves que el marco de competencias) */
function mjClases(c) { const M = {}; if (typeof cmKeys !== 'function') return M; for (let l = 0; l < 3; l++) cmKeys(c, l).forEach((k, i) => { M[k] = { l: l, n: c === 'guitarra' ? i + 1 : (+String(k).split('-').pop() + 1) }; }); return M; }
const mjMesDe = (l, n) => 3 * l + Math.ceil(n / 4); /* mes 1–9 */
const mjEvIt = () => (typeof EVme !== 'undefined' && EVme && EVme.items) || [];
const mjVer = () => (typeof EVme !== 'undefined' && EVme && EVme.ver) || {};
const mjPort = () => (typeof PFme !== 'undefined' && PFme && PFme.items) || [];
const mjPortc = () => (typeof PFfb !== 'undefined' && PFfb) || {};
/* Evidencias reales del estudiante, cada una con su tipo, su vínculo (clase o mes) y su fecha si la tiene. No se guarda nada. */
function mjEvid() { const c = (typeof cmCar === 'function' && cmCar()) || null, K = c ? mjClases(c) : {}, E = [], kc = k => String(k).split('|')[0];
  Object.keys(S.chk || {}).forEach(k => { const v = S.chk[k], q = K[kc(k)]; E.push({ ev: 'EV-01', t: 'Práctica marcada' + (q ? ' · clase ' + q.n + ' del Nivel ' + (q.l + 1) : ''), k: kc(k), f: (v && v.f) || '' }); });
  Object.keys(S.ls || {}).forEach(k => { const v = S.ls[k]; if (v && v.status === 'ok') { const q = K[k]; E.push({ ev: 'EV-01', t: 'Entrega de clase' + (q ? ' · clase ' + q.n + ' del Nivel ' + (q.l + 1) : ''), k: k, f: v.fe || '' }); } });
  Object.keys(S.done || {}).forEach(k => { if (S.done[k]) { const q = K[k]; E.push({ ev: 'EV-02', t: 'Clase terminada' + (q ? ' · clase ' + q.n + ' del Nivel ' + (q.l + 1) : (LD[k] && LD[k].t ? ' · ' + LD[k].t : '')), k: k, f: (S.ls && S.ls[k] && S.ls[k].fe) || '' }); } });
  const LBN2 = { alto: 'Alto o bajo', int: 'Intervalos', acor: 'Mayor o menor', pulso: 'Pulso', voz: 'Voz' };
  Object.keys(S.oido || {}).forEach(k => { const v = S.oido[k]; if (v && v.n) E.push({ ev: 'EV-02', t: 'Laboratorio · ' + (LBN2[k] || k) + ' · ' + v.n + ' rondas', f: '' }); });
  mjPort().forEach(x => { if (!c || !x.car || x.car === c) E.push({ ev: 'EV-03', t: (x.tipo === 'video' ? 'Video' : x.tipo === 'audio' ? 'Audio' : 'Enlace') + ' · ' + (x.tit || 'Grabación'), mes: +x.mes || 0, f: x.fecha || '' }); });
  const fb = mjPortc(); mjPort().forEach(x => { const r = fb[x.id]; if (r && (!c || !x.car || x.car === c)) E.push({ ev: 'EV-04', t: 'Revisión del docente · ' + (x.tit || 'Grabación'), mes: +x.mes || 0, f: r.fecha || '' }); });
  const V = mjVer(); Object.keys(V).forEach(k => { if (S.chk && S.chk[k]) { const q = K[kc(k)]; E.push({ ev: 'EV-04', t: 'Práctica verificada por el docente' + (q ? ' · clase ' + q.n + ' del Nivel ' + (q.l + 1) : ''), k: kc(k), f: V[k] || '' }); } });
  mjEvIt().forEach(e => { if (!c || e.car === c) E.push({ ev: 'EV-05', t: 'Evaluación del docente · mes ' + e.mes, mes: +e.mes || 0, cm: Array.isArray(e.cm) ? e.cm : null, r: e.r || [], f: e.fecha || '' }); });
  return { c: c, K: K, E: E }; }
/* Estado de una competencia: Demostrada solo con una evaluación validada vinculada a ella (cm) y con Logrado o más en su criterio */
function mjCmpSt(D, l, i, x) { const c = D.c, id = c + ':' + l + ':' + i, ks = new Set(x[2].map(n => cmK(c, l, n))), meses = new Set(x[2].map(n => mjMesDe(l, n)));
  const ev = D.E.filter(e => (e.k && ks.has(e.k)) || (e.mes && meses.has(e.mes)));
  const dem = ev.some(e => e.ev === 'EV-05' && e.cm && e.cm.includes(id) && +(e.r[x[0]] || 0) >= 3);
  return { s: dem ? 'dem' : ev.length ? 'cam' : 'sin', ev: ev }; }
const mjCmpEst = k => { const s = MJV5.find(x => x[0] === k); return '<span class="mj-est mj-ev-' + k + '"><span aria-hidden="true">' + s[1] + '</span> ' + s[2] + '</span>'; };
function mjSemana() { const out = []; const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); for (let i = 0; i < 7; i++) { const x = new Date(d); x.setDate(d.getDate() + i); out.push(x); } return out; }
Object.assign(MJV, {
  5: m => { const P = m.plan || {}, mg = P.g || [], dias = P.d || [], sem = mjSemana(), hoy = new Date();
    const hechos = sem.filter(x => x <= hoy && S.min && S.min[typeof dkey === 'function' ? dkey(x) : '']).length;
    return '<h2 tabindex="-1">🗓️ Mi plan</h2><p class="mute">Tu plan es tuyo: lo cambias cuando quieras. No es una tarea ni una nota.</p>'
      + '<div class="ms-sec"><h4>Mis metas personales <span class="mute" style="font-size:14px">(hasta 3)</span></h4>'
      + [0, 1, 2].map(i => '<label class="ms-lb" for="mj-g' + i + '">Meta ' + (i + 1) + '</label><input id="mj-g' + i + '" class="ms-in" maxlength="80" autocomplete="off" value="' + esc(mg[i] || '') + '">').join('')
      + ((m.p.obj || []).length ? '<p class="mute" style="font-size:14px">En tu perfil elegiste: ' + esc((m.p.obj || []).map(k => mjLbl(MJO, k)).join(' · ')) + '.</p>' : '') + '</div>'
      + '<div class="ms-sec"><h4>Días para practicar</h4><div class="chips ms-ch" role="group" aria-label="Días para practicar">' + MJD.map(d => '<button class="chip" data-mjd="' + d[0] + '" aria-pressed="' + dias.includes(d[0]) + '" aria-label="' + d[2] + '">' + d[2].slice(0, 3) + '</button>').join('') + '</div></div>'
      + '<div class="ms-sec"><h4>Minutos por día</h4>' + mjChips(MJM.map(n => [String(n), n + ' min']), 'data-mjmin', k => k === String(P.min || ''), 'Minutos por día')
      + (m.p.t ? '<p class="mute" style="font-size:14px">Tu tiempo disponible: ' + mjLbl(MJT, m.p.t).toLowerCase() + '.</p>' : '') + '</div>'
      + '<div class="ms-nav"><button class="btn" data-mjplan>Guardar mi plan</button></div>'
      + (dias.length ? '<div class="ms-sec"><h4>Esta semana</h4><p>Días con práctica registrada en la plataforma: <b>' + hechos + '</b> · días de tu plan: <b>' + dias.length + '</b>.</p><p class="mute" style="font-size:14px">Es solo para orientarte: no cambia tu avance.</p></div>' : '')
      + mjNav(); },
  6: () => { const D = mjEvid(), c = D.c; if (!c) return '<h2 tabindex="-1">🏅 Mis logros</h2><p>Cuando elijas tu carrera verás aquí tus competencias.</p>' + mjNav();
    const lv = S.lvl || 0; let h = '<h2 tabindex="-1">🏅 Mis logros · ' + esc((typeof CARN !== 'undefined' && CARN[c]) || c) + '</h2>'
      + '<p>Cada competencia muestra lo que ya hay de ella. <b>Demostrada</b> solo aparece con una evaluación validada de tu docente vinculada a esa competencia. Tu autoexploración de la brújula no cuenta como validación.</p>'
      + '<p class="mute" style="font-size:14px">' + MJV5.map(s => '<span aria-hidden="true">' + s[1] + '</span> ' + s[2]).join(' · ') + '</p>';
    for (let l = 0; l < 3; l++) { const L = CMP[c][l].map((x, i) => [x, mjCmpSt(D, l, i, x)]);
      h += '<details class="ms-det mj-lv"' + (l === lv ? ' open' : '') + '><summary>Nivel ' + (l + 1) + ' · ' + CMN[l] + '</summary><ul class="mj-hist">'
        + L.map(([x, r]) => { const tipos = [...new Set(r.ev.map(e => e.ev))].sort();
          return '<li class="mj-cmp"><span>' + esc(x[1]) + ' <span class="mute" style="font-size:13px">· ' + CMA[x[0]] + '</span>'
            + (tipos.length ? '<span class="mute mj-f" style="display:block">Evidencias: ' + tipos.join(', ') + '</span>' : '') + '</span>' + mjCmpEst(r.s) + '</li>'; }).join('') + '</ul></details>'; }
    return h + '<div class="ms-nav"><button class="btn ghost" data-mjp="7">Ver mis evidencias</button></div>' + mjNav(); },
  7: () => { const D = mjEvid();
    return '<h2 tabindex="-1">📁 Mis evidencias</h2><p>Lo que ya hiciste, ordenado por tipo. Solo aparece lo que existe en la plataforma.</p>'
      + MJEV.map(t => { const L = D.E.filter(e => e.ev === t[0]).sort((a, b) => String(b.f).localeCompare(String(a.f)));
        return '<details class="ms-det mj-lv"><summary>' + t[0] + ' · ' + t[1] + ' (' + L.length + ')</summary><p class="mute" style="font-size:14px">' + t[2] + '</p>'
          + (L.length ? '<ul class="mj-hist">' + L.slice(0, 40).map(e => '<li><span>' + esc(e.t) + '</span>' + (e.f ? '<span class="mute mj-f">' + mjFe(e.f) + '</span>' : '') + '</li>').join('') + '</ul>' + (L.length > 40 ? '<p class="mute" style="font-size:13px">Se muestran las 40 más recientes.</p>' : '')
            : '<p class="mute">Todavía no hay evidencias de este tipo.</p>') + '</details>'; }).join('')
      + '<div class="ms-nav"><button class="btn ghost" data-go="port">Abrir mi portafolio</button></div>'
      + '<p class="mute" style="font-size:14px">Tus grabaciones se suben y se revisan en el portafolio, como siempre.</p>' + mjNav(); },
  8: m => { const D = mjEvid(), T = D.E.filter(e => e.f).map(e => ({ f: e.f, t: e.ev + ' · ' + e.t }));
    if (S.ubic && S.ubic.fecha) T.push({ f: S.ubic.fecha, t: 'Punto de partida: clase ' + (S.ubic.clase || 1) });
    Object.values(S.cert || {}).forEach(x => { if (x && x.fecha) T.push({ f: x.fecha, t: '🎓 Certificado del Nivel ' + x.nivel }); });
    MJA.forEach(a => { const e = m.e[a[0]]; if (e && e.f) T.push({ f: e.f, t: 'Autoexploración (brújula) · ' + a[2] + ': ' + mjSt(e.s)[2] }); });
    T.sort((a, b) => String(b.f).localeCompare(String(a.f))); const G = {};
    T.forEach(x => { const d = new Date(x.f), k = isNaN(d) ? '' : d.toLocaleDateString('es', { month: 'long', year: 'numeric' }); (G[k] = G[k] || []).push(x); });
    return '<h2 tabindex="-1">📈 Mi evolución</h2><p>Tu recorrido, del más reciente al más antiguo. Solo aparece lo que tiene fecha; nada se inventa.</p>'
      + (T.length ? Object.keys(G).slice(0, 12).map(k => '<div class="ms-sec"><h4>' + esc(k) + '</h4><ol class="mj-tl">' + G[k].slice(0, 30).map(x => '<li><span class="mute mj-f">' + mjFe(x.f) + '</span> ' + esc(x.t) + '</li>').join('') + '</ol></div>').join('')
        : '<p class="mute">Aquí aparecerá tu recorrido cuando entregues clases, marques prácticas o subas grabaciones.</p>') + mjNav(); }
});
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
  if (t.closest('[data-mjborra]')) { if (confirm('¿Borrar tu perfil musical, tu exploración y tu plan de este teléfono? Tu avance y tus entregas no cambian.')) { mjBorra(); if (typeof toast === 'function') toast('Datos de Music Journey borrados'); mjView(); } return; }
  if (b = t.closest('[data-mjq]')) { const m = mjMine(), k = MJ.a, was = m.e[k] && m.e[k].s === b.dataset.mjq;
    if (was) delete m.e[k]; else m.e[k] = { s: b.dataset.mjq, f: new Date().toISOString() }; mjSave(m);
    b.parentNode.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', !was && x === b)); return; }
  if (b = t.closest('[data-mjlab]')) { if (typeof LBt !== 'undefined') { LBt = b.dataset.mjlab; try { LBq = null; LBr = { ok: 0, n: 0 }; } catch (e) {} } return go('lab'); }
  if (b = t.closest('[data-mjvi]')) { if (typeof VIsel !== 'undefined') VIsel = b.dataset.mjvi; return go('vinst'); }
  if (b = t.closest('[data-mjd]')) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); return; }
  if (b = t.closest('[data-mjmin]')) { b.parentNode.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === b && x.getAttribute('aria-pressed') !== 'true')); return; }
  if (t.closest('[data-mjplan]')) { const v = document.getElementById('v-journey'), m = mjMine();
    m.plan = { g: [0, 1, 2].map(i => ((v.querySelector('#mj-g' + i) || {}).value || '').trim().slice(0, 80)).filter(Boolean), d: [...v.querySelectorAll('[data-mjd][aria-pressed="true"]')].map(x => x.dataset.mjd),
      min: +((v.querySelector('[data-mjmin][aria-pressed="true"]') || { dataset: {} }).dataset.mjmin || 0) || null, f: new Date().toISOString() };
    const ok = mjSave(m); if (typeof toast === 'function') toast(ok ? 'Plan guardado en este teléfono' : 'No se pudo guardar en este teléfono'); return mjView(); }
  if (b = t.closest('[data-mjms]')) { MS.sp = +b.dataset.mjms; return go('start'); } });
{ const m = document.querySelector('main'); if (m && !document.getElementById('mj-bar')) { const d = document.createElement('div'); d.id = 'mj-bar'; d.hidden = true;
  d.innerHTML = '<button class="btn ghost">⬅ Volver a Music Journey</button>'; m.prepend(d); } }
{ const st = document.createElement('style'); st.textContent =
  '#mj-bar{padding:8px 0 4px}#mj-bar[hidden]{display:none}.mj-bien{font-size:17px;line-height:1.55}'
  + '.mj-est{display:inline-block;margin-top:4px;font-size:14px;color:var(--gold2);border:1px solid var(--line);border-radius:999px;padding:2px 10px}.mj-big{font-size:15px}'
  + '.mj-dl{display:grid;grid-template-columns:1fr;gap:2px 12px;margin:6px 0}.mj-dl dt{color:var(--gold);font-size:14px;margin-top:8px}.mj-dl dd{margin:0}'
  + '.mj-hist{list-style:none;padding:0;margin:6px 0;display:grid;gap:8px}.mj-hist li{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0}.mj-f{font-size:13px}'
  + '.mj-tl{list-style:none;padding:0;margin:6px 0;border-left:2px solid var(--gold);padding-left:12px}.mj-tl li{margin:8px 0;line-height:1.45}.mj-cmp>span:first-child{flex:1 1 200px}.mj-ev-dem{border-color:var(--gold);font-weight:700}.mj-lv{margin:10px 0}'
  + '#v-journey .ms-it .grow,#mj-card .grow,#mj-pf .grow{min-width:0;overflow-wrap:anywhere}#v-journey h2:focus{outline:none}';
  document.head.appendChild(st); }
