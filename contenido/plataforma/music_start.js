/* ===== AMA Music Start (AMA-EXP-10.2.3, autorizado por el director el 2026-12-14) =====
   Puerta de entrada opcional con 6 espacios, navegación libre, unos 25 minutos (sin contar la prueba de ubicación).
   · REUTILIZA lo que ya existe: [[descubre]], [[pregunta-sonido]] y [[explorador]] (piloto.js), el Diccionario (GLOSS),
     las láminas y sus textos (gImg/IMGTX), Mi instrumento virtual (vinst), el afinador del Laboratorio (lab) y la prueba de ubicación (ubic).
   · NO es un Nivel 0: no califica, no entrega, no cambia el avance. Mientras el estudiante está en Music Start (y en las
     herramientas que abre desde aquí), lo que esas herramientas guarden se DESHACE al salir y no se sincroniza con la base (prog).
   · Registro local de visitas aparte, por estudiante: localStorage 'amaMSv' → { <id del estudiante>: { <espacio>: fecha } }.
   · La ubicación y la convalidación las decide AMA Music Journey: aquí solo se orienta. No toca la vista infantil. */
const MST = [3, 5, 6, 7, 2, 2]; /* minutos orientativos por espacio: 25 en total */
const MSNOM = ['Conoce tu academia', 'Descubre la música', 'Explora el lenguaje musical', 'Conoce tu instrumento', 'Encuentra tu punto de partida', 'Comienza tu aventura'];
const MSE = ['🏛️', '🎧', '🔎', '🎻', '🧭', '🚀'];
const MSI = { guitarra: ['Guitarra', 'guitarra/img/N1_partes_guitarra.svg'], piano: ['Piano', 'piano/img/P1_partes_piano.svg'], bajo: ['Bajo', 'bajo/img/J1_partes.svg'], bateria: ['Batería', 'bateria/img/B1_partes.svg'], canto: ['Canto', 'canto/img/C1_voz.svg'] };
const MS = { on: false, snap: null, pre: false, sp: 0, ins: null, q: '', wr: false, ok: new Set(['start', 'vinst', 'lab']) };

/* ---- Registro local de visitas, separado por estudiante ---- */
const msId = () => { try { if (typeof UIDS !== 'undefined' && UIDS) return 'u:' + UIDS; } catch (e) {} const n = (S.prof && S.prof.nombre) || S.name || ''; return 'local:' + (n ? nrm(n).trim() : 'sin-nombre'); };
const msReg = () => { try { return JSON.parse(localStorage.getItem('amaMSv') || '{}') || {}; } catch (e) { return {}; } };
const msMine = () => msReg()[msId()] || {};
function msVisita(n) { if (!n) return; try { const R = msReg(), id = msId(); R[id] = R[id] || {}; if (!R[id][n]) { R[id][n] = new Date().toISOString(); localStorage.setItem('amaMSv', JSON.stringify(R)); } } catch (e) {} }

/* ---- Modo sin efectos: nada de lo que se haga aquí cuenta como avance, prueba ni entrega ---- */
function msOn() { if (MS.on) return; MS.on = true; MS.snap = JSON.stringify(S);
  try { if (SEGt) { clearTimeout(SEGt); SEGt = null; MS.pre = true; } } catch (e) {}
  if (!MS.wr && typeof window.SEGsync === 'function') { const o = window.SEGsync; window.SEGsync = function () { if (MS.on) return; return o.apply(this, arguments); }; MS.wr = true; } }
function msRestaura() { if (!MS.snap) return; if (JSON.stringify(S) !== MS.snap) { Object.keys(S).forEach(k => delete S[k]); Object.assign(S, JSON.parse(MS.snap));
    try { if (PREV) sessionStorage.setItem('arpPrevS', MS.snap); else localStorage.setItem('arp', MS.snap); } catch (e) {} } }
function msOff() { if (!MS.on) return; msRestaura(); MS.on = false; MS.snap = null; if (typeof plCalla === 'function') plCalla();
  if (MS.pre) { MS.pre = false; try { window.SEGsync(); } catch (e) {} } } /* solo reanuda un guardado que ya estaba pendiente ANTES de entrar */
window.addEventListener('pagehide', () => { if (MS.on) msRestaura(); });

/* ---- Navegación: la vista 'start' y la barra «Volver a Music Start» en las herramientas que se abren desde aquí ---- */
{ const _go = go; go = function (v) { if (MS.on && !MS.ok.has(v)) msOff(); if (v === 'start') msOn(); _go(v); if (v === 'start') msView(); msBar(v); }; }
{ const _home = home; home = function () { const r = _home.apply(this, arguments); msCard(); return r; }; }
function msBar(v) { const b = document.getElementById('ms-bar'); if (b) b.hidden = !(MS.on && v !== 'start'); }
function msCard() { const v = document.getElementById('v-home'); if (!v) return; let c = document.getElementById('ms-card');
  if (kid()) { if (c) c.remove(); return; }
  if (!c) { c = document.createElement('div'); c.id = 'ms-card'; const h = v.querySelector('.hero'); h ? h.after(c) : v.prepend(c); }
  const m = msMine(), n = MSNOM.filter((_, i) => m[i + 1]).length;
  c.innerHTML = '<button class="card ms-hc" data-go="start"><span class="ms-hi" aria-hidden="true">🎵</span><span class="grow"><b>AMA Music Start</b><span class="mute">6 espacios cortos · unos 25 minutos · sin notas'
    + (n ? ' · visitaste ' + n + ' de 6' : '') + '</span></span><span aria-hidden="true">›</span></button>'; }

/* ---- Vistas ---- */
const msSec = (ic, t, body) => '<div class="ms-sec"><h4><span aria-hidden="true">' + ic + '</span> ' + t + '</h4>' + body + '</div>';
const msNA = why => '<p class="mute">No aplica: ' + why + '</p>';
function msView() { const v = document.getElementById('v-start'); if (!v) return; const n = MS.sp;
  if (n) msVisita(n);
  v.innerHTML = n ? msEspacio(n) : msPuerta(); try { v.querySelector('h2').focus({ preventScroll: true }); } catch (e) {} window.scrollTo(0, 0);
  if (n === 3) msGl(); }
function msPuerta() { const m = msMine();
  return '<button class="link" data-go="home" style="font-size:16px;min-height:44px">⬅ Volver</button>'
    + '<h2 tabindex="-1">🎵 AMA Music Start</h2>'
    + '<p>Bienvenido a AMA Music Start. Son 6 espacios cortos, unos 25 minutos en total. Ve en el orden que quieras, sin notas ni prisa.</p>'
    + '<ol class="ms-list">' + MSNOM.map((t, i) => '<li><button class="card ms-it" data-ms="' + (i + 1) + '"><span class="ms-n" aria-hidden="true">' + (i + 1) + '</span>'
      + '<span class="grow"><b>' + MSE[i] + ' ' + t + '</b><span class="mute">Unos ' + MST[i] + ' min' + (m[i + 1] ? ' · <span class="ms-ok">✓ Visitado</span>' : '') + '</span></span><span aria-hidden="true">›</span></button></li>').join('') + '</ol>'
    + '<p class="mute" style="font-size:14px">La prueba de ubicación es opcional y no cuenta en estos 25 minutos. Nada de lo que hagas aquí cambia tu avance ni tus notas.</p>'; }
function msNav(n) { return '<div class="ms-nav">' + (n > 1 ? '<button class="btn ghost" data-ms="' + (n - 1) + '">◀ Anterior</button>' : '<span></span>')
  + (n < 6 ? '<button class="btn ghost" data-ms="' + (n + 1) + '">Siguiente ▶</button>' : '<button class="btn ghost" data-ms="0">Todos los espacios</button>') + '</div>'; }
function msEspacio(n) {
  return '<button class="link" data-ms="0" style="font-size:16px;min-height:44px">⬅ Todos los espacios</button>'
    + '<p class="mute ms-k">Espacio ' + n + ' de 6 · unos ' + MST[n - 1] + ' min</p><h2 tabindex="-1">' + MSE[n - 1] + ' ' + MSNOM[n - 1] + '</h2>'
    + MSB[n]() + msNav(n); }
const msInsAct = () => MS.ins || (typeof myCarr === 'function' && myCarr()) || null;
const msChips = (attr, sel) => '<div class="chips ms-ch" role="group" aria-label="Instrumento">' + Object.keys(MSI).map(k => '<button class="chip" ' + attr + '="' + k + '" aria-pressed="' + (sel === k) + '">' + MSI[k][0] + '</button>').join('') + '</div>';
const MSB = {
  1: () => { const lg = document.querySelector('#v-home .hero .logo');
    return msSec('👀', 'Mostrar', '<div class="ms-row">' + (lg ? '<img class="ms-logo" src="' + lg.src + '" alt="Academia de Música ARPA (AMA)">' : '') + '<div class="ms-arpi">' + arpiSvg('') + '</div></div>'
      + '<ul class="ms-ul"><li><b>Nivel 1</b> · Fundamentos</li><li><b>Nivel 2</b> · Desarrollo</li><li><b>Nivel 3</b> · Dominio y liderazgo</li><li><b>Nivel 4</b> · ARPA | Formación Ministerial</li></ul>')
    + msSec('👂', 'Escuchar', msNA('es un espacio de presentación; los sonidos empiezan en el espacio 2.'))
    + msSec('💡', 'Comprender', '<p>En AMA aprendes paso a paso. Cada clase tiene 5 pasos: <b>Ver, Leer, Practicar, Prueba y Entregar</b>. Hay tres niveles por instrumento y una formación superior. Nuestro lema: <b>«Aprende, practica, disfruta y vive la música»</b>.</p>')
    + msSec('✋', 'Practicar', '<p>¿Qué carrera te interesa? Tócala: la verás en el espacio 4.</p>' + msChips('data-msi', MS.ins)); },
  2: () => msSec('👀', 'Mostrar y 👂 escuchar', (typeof plDescubre === 'function' ? plDescubre() : ''))
    + msSec('💡', 'Comprender', '<p><b>Música</b> = sonidos + silencios + tiempo.</p><ul class="ms-ul">' + (typeof PLQ !== 'undefined' ? PLQ.map(q => '<li><b>' + q[1] + ':</b> ' + q[2] + '.</li>').join('') : '') + '</ul>')
    + msSec('✋', 'Practicar', (typeof plPregunta === 'function' ? plPregunta() : '')),
  3: () => msSec('👀', 'Mostrar, 👂 escuchar y ✋ practicar', (typeof plExplorador === 'function' ? plExplorador() : ''))
    + msSec('💡', 'Comprender', '<p>Toda la música se escribe con <b>7 sonidos principales</b>, las <b>notas musicales</b>. Después de SI vuelve DO, más agudo.</p>'
      + '<details class="card sub ms-gl" open><summary><span class="grow">Diccionario musical</span><span class="mute" id="ms-gln"></span></summary>'
      + '<label class="ms-lb" for="ms-q">Busca una palabra</label><input id="ms-q" class="ms-in" type="search" autocomplete="off" value="' + esc(MS.q) + '"><div id="ms-gl"></div></details>'),
  4: () => { const c = msInsAct(), cur = c && MSI[c] ? c : null;
    let h = '<p>Elige un instrumento para conocerlo:</p>' + msChips('data-msi', cur);
    if (!cur) return h + '<p class="mute">Cuando elijas uno, aquí verás sus partes y podrás probarlo.</p>';
    if (cur === 'canto') return h
      + msSec('👀', 'Mostrar', gImg('Mi voz en 4 partes: respiración, vibración, resonancia y articulación', MSI.canto[1]))
      + msSec('💡', 'Comprender', '<p>Tu voz es un instrumento dentro de tu cuerpo. Primero la postura y la respiración; después, el sonido.</p>')
      + msSec('✋', 'Practicar', '<ol class="ms-pasos"><li><b>Respiro.</b>' + gImg('La respiración baja', 'canto/img/C1_respiracion.svg') + '</li>'
        + '<li><b>Exploro mi voz:</b> caliento suave y canto las vocales.' + gImg('Mi calentamiento de 5 minutos', 'canto/img/C1_calentamiento.svg') + gImg('Las 5 vocales del canto', 'canto/img/C1_vocales.svg')
        + '<details class="ms-det"><summary>¿Qué tipo de voz tengo?</summary>' + gImg('Tipos de voz y rangos aproximados', 'canto/img/C1_extension.svg') + '</details></li>'
        + '<li><b>Canto una nota con el afinador.</b></li></ol>')
      + msSec('👂', 'Escuchar', '<p>El afinador da la nota de referencia y, si lo permites, escucha tu voz con el micrófono. El sonido no sale de tu teléfono.</p><button class="btn" data-msafi>🎤 Abrir el afinador</button>')
      + '<p class="ms-salud" role="note"><b>Cuida tu voz:</b> toma agua, no grites ni fuerces. Si sientes dolor o ronquera que no se va, detente y consulta a un especialista.</p>';
    return h + msSec('👀', 'Mostrar y 💡 comprender', gImg('Las partes de: ' + MSI[cur][0], MSI[cur][1]))
      + msSec('👂', 'Escuchar y ✋ practicar', '<p>Tócalo en tu pantalla: cada nota suena y muestra su nombre.</p><button class="btn" data-msvi="' + cur + '">' + MSI[cur][0] + ' virtual ▶</button>'
        + (typeof myCarr === 'function' && myCarr() && myCarr() !== cur ? '<p class="mute" style="font-size:14px">El instrumento virtual abre el de tu carrera.</p>' : '')); },
  5: () => msSec('👀', 'Mostrar', '<div class="ms-dos"><div class="card sub"><b>Empezar desde cero</b><p class="mute">Si es tu primera vez.</p></div><div class="card sub"><b>Prueba de ubicación</b><p class="mute">Si ya tocas o cantas. Opcional, unos 10 minutos.</p></div></div>')
    + msSec('💡', 'Comprender', '<p>Si es tu primera vez, empieza desde cero. Si ya tocas o cantas, puedes hacer la prueba de ubicación. Es opcional y la decisión final la toma tu orientación académica (AMA Music Journey).</p>')
    + msSec('👂', 'Escuchar', msNA('este espacio es de orientación.'))
    + msSec('✋', 'Practicar', '<div class="ms-dos"><button class="btn ghost" data-ms="6">Empiezo desde cero ▶</button><button class="btn ghost" data-msubic>Hacer la prueba de ubicación</button></div>'
      + '<p class="mute" style="font-size:14px">La prueba de ubicación no cuenta en los 25 minutos de Music Start.</p>'),
  6: () => msSec('👀', 'Mostrar', '<div class="ms-arpi">' + arpiSvg('wow') + '</div>')
    + msSec('💡', 'Comprender', '<p>¡Listo! Elige tu instrumento y entra a tu primera clase. Arpi te acompaña.</p>')
    + msSec('👂', 'Escuchar', msNA('tu primera clase empieza con el paso «Ver».'))
    + msSec('✋', 'Practicar', (typeof myCarr === 'function' && myCarr() ? '<button class="btn" data-go="clases">Ir a mi primera clase ▶</button>' : '<button class="btn" data-go="home">Elegir mi instrumento ▶</button>'))
};
function msGl() { const q = nrm(MS.q), gs = GLOSS.filter(g => !q || nrm(g[0] + ' ' + g[1]).includes(q)), l = document.getElementById('ms-gl'), c = document.getElementById('ms-gln'); if (!l) return;
  if (c) c.textContent = gs.length + ' palabras'; l.innerHTML = gs.map(g => '<div class="gl"><b>' + esc(g[0]) + '</b>: ' + esc(g[1]) + '</div>').join('') || '<p class="mute">Sin resultados.</p>'; }

/* ---- Eventos (solo dentro de Music Start) ---- */
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; let b;
  if (b = t.closest('#ms-bar button')) { return go('start'); }
  if (!t.closest('#v-start')) return;
  if (b = t.closest('[data-ms]')) { MS.sp = +b.dataset.ms; return msView(); }
  if (b = t.closest('[data-msi]')) { MS.ins = b.dataset.msi; if (MS.sp === 1) { b.parentNode.querySelectorAll('[data-msi]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; } return msView(); }
  if (b = t.closest('[data-msvi]')) { if (typeof VIsel !== 'undefined') { VIsel = b.dataset.msvi; } return go('vinst'); }
  if (t.closest('[data-msafi]')) { if (typeof LBt !== 'undefined') LBt = 'afinar'; return go('lab'); }
  if (t.closest('[data-msubic]')) { return go('ubic'); } });
document.addEventListener('input', e => { if (e.target && e.target.id === 'ms-q') { MS.q = e.target.value; msGl(); } });
{ const m = document.querySelector('main'); if (m && !document.getElementById('ms-bar')) { const d = document.createElement('div'); d.id = 'ms-bar'; d.hidden = true;
  d.innerHTML = '<button class="btn ghost">⬅ Volver a AMA Music Start</button>'; m.prepend(d); } }
{ const st = document.createElement('style'); st.textContent =
  '#ms-bar{padding:8px 0 4px}#ms-bar[hidden]{display:none}'
  + '.ms-hc,.ms-it{display:flex;align-items:center;gap:14px;width:100%;text-align:left;min-height:64px;color:var(--ivory)}.ms-hc .mute,.ms-it .mute{display:block;font-size:14px;margin-top:2px}'
  + '.ms-hc{margin:14px 0;border:1px solid var(--gold)}.ms-hi{font-size:28px}'
  + '.ms-list{list-style:none;padding:0;margin:14px 0;display:grid;gap:10px}.ms-n{flex:none;width:36px;height:36px;border-radius:50%;border:2px solid var(--gold);color:var(--gold2);display:grid;place-items:center;font-weight:700}'
  + '.ms-ok{color:var(--gold2);font-weight:600}.ms-k{margin:4px 0 0;font-size:14px}'
  + '.ms-sec{margin:16px 0}.ms-sec h4{color:var(--gold2);font-size:17px;margin:0 0 8px}.ms-ul{margin:8px 0;padding-left:22px;line-height:1.5}'
  + '.ms-row{display:flex;gap:16px;align-items:center;flex-wrap:wrap}.ms-logo{width:88px;height:88px;border-radius:50%;object-fit:cover}.ms-arpi{width:96px}.ms-arpi svg{width:100%;height:auto}'
  + '.ms-ch{flex-wrap:wrap;gap:8px;margin:8px 0}.ms-nav{display:flex;justify-content:space-between;gap:10px;margin:22px 0 8px;flex-wrap:wrap}'
  + '.ms-dos{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}.ms-pasos{padding-left:22px;line-height:1.5}.ms-pasos li{margin-bottom:14px}'
  + '.ms-det summary{min-height:44px;display:flex;align-items:center;color:var(--gold);cursor:pointer}'
  + '.ms-salud{border-left:4px solid var(--gold);padding:8px 12px;background:var(--card);border-radius:8px;margin:14px 0}'
  + '.ms-lb{display:block;margin:10px 0 6px}.ms-in{width:100%;min-height:44px;background:#000;color:var(--ivory);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font-size:16px}'
  + '#v-start h2:focus{outline:none}';
  document.head.appendChild(st); }
