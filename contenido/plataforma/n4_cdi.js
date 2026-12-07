/* SMI-13 · Control B (2026-12-07, autorizado por el director con alcance reducido): Centro de Desarrollo Integral AMA.
   Ocho herramientas H01–H08 (diseño aprobado SMI-13.12.03) y la práctica H05 con el banco completo (SMI-13.12.04).
   Reglas que este módulo cumple (acta SMI-13.12.07 y CLAUDE.md §5.8):
   - Nada se guarda ni se envía: ni localStorage, ni base de datos, ni red. Lo escrito vive en la pantalla y se borra al salir.
   - Sin nota, sin puntaje, sin diagnóstico. H05 es práctica libre y repetible; la evaluación formal (.05) NO está aquí.
   - Los métodos de las clases (PAUSA, ESCUCHAR, los cuatro pasos) se leen del texto original de la clase (el que publica la dirección), no se copian.
   - Solo descarga los campos que la persona elige; si la descarga no está disponible, muestra el texto para copiar.
   Se inserta con subir_n4_cdi.js. Va dentro de una función para no chocar con nombres de la plataforma. */
(function () {
'use strict';
const CTX = ['Empresarial', 'Comercial', 'Ministerial', 'Educativo', 'Familiar', 'Comunitario']; /* mismo orden que CDI_H05.X */
const H = [
  ['H01', 'Mapa de Dones y Talentos', [2, 11, 24], 'Reconoce tus capacidades y piensa en alternativas para desarrollarlas. No asigna dones ni puestos.'],
  ['H02', 'Radar del Servidor', [4, 8, 12, 16, 19, 24], 'Observa tus conductas de las últimas cuatro semanas. No mide tu valor ni da nota.'],
  ['H03', 'Radar de Salud del Equipo', [15, 17, 20, 23], 'Revisa cómo funcionan los procesos de un equipo, no a las personas.'],
  ['H04', 'Diario de Crecimiento', [1, 3, 5, 6, 7, 8], 'Practica la reflexión con plantillas guiadas y los métodos de tus clases.'],
  ['H05', 'Laboratorio de Situaciones', null, 'Ensaya respuestas a situaciones de la vida real y comprende sus consecuencias.'],
  ['H06', 'Biblioteca de Manuales y Protocolos', [12, 14, 15, 16, 18, 19, 20, 23], 'Explora plantillas formativas. No son normas vigentes de ninguna institución.'],
  ['H07', 'Gestor de Planificación y Servicio', [18, 19, 20, 23], 'Planifica una actividad: recursos, roles, descanso y seguimiento.'],
  ['H08', 'Plan de Desarrollo y Legado', [11, 22, 23, 24], 'Diseña un plan viable y prepara el borrador de tu Trabajo Final Integrador. No es una entrega.']
];
const OPEN = 'También puede justificarse una alternativa segura que cumpla el objetivo, respete la dignidad y sea viable. Revisión humana si se convierte en evidencia.'; /* texto común del banco H05 (openResponse) */
const st = { t: null, from: null, cls: null, ctx: 0, h5: { cls: 1, i: 0, pick: -1 } };
const tool = id => H.find(x => x[0] === id);
const uOf = n => { try { for (const a of plan4().as) for (const u of a.u) if (u.num === n) return u } catch (e) {} return null };
const tOf = n => { const u = uOf(n); return u ? u.t : '' };
const el = (tag, txt, at) => { const n = document.createElement(tag); if (txt != null) n.textContent = txt; for (const k in (at || {})) n.setAttribute(k, at[k]); return n };
let ser = 0;
function field(p, label, opts, ph) { const id = 'cdi-f' + (++ser), l = el('label', label, { for: id, class: 'fl' });
  const x = opts ? el('select', null, { id, class: 'fi' }) : el('textarea', null, { id, class: 'fi', rows: '3', placeholder: ph || '' });
  if (opts) opts.forEach(o => x.append(el('option', o, { value: o }))); p.append(l, x); return x }
function add(p, label, opts, ph) { const x = field(p, label, opts, ph), l = el('label', null, { class: 'chk', style: 'margin-top:6px;font-size:14px;color:var(--mute)' }), c = el('input', null, { type: 'checkbox' });
  l.append(c, el('span', 'Incluir en mi descarga')); p.append(l); p._f.push({ label, x, c }); return x }
function btn(p, label, fn, ghost) { const b = el('button', label, { type: 'button', class: 'btn' + (ghost ? ' ghost' : ''), style: 'margin-top:10px' }); b.addEventListener('click', fn); p.append(b); return b }
function card(p, title) { const c = el('div', null, { class: 'card m4card' }); if (title) c.append(el('h3', title)); p.append(c); c._f = p._f; return c }
async function bajar(txt, name, out) {
  if (typeof DLD !== 'undefined' && DLD) { try { await DLD.save({ filename: name + '.txt', data: new Blob([txt], { type: 'text/plain;charset=utf-8' }) }); out.textContent = 'Archivo guardado en tu dispositivo.'; return } catch (e) { if (e && e.code === 'declined') { out.textContent = 'Descarga cancelada.'; return } } }
  out.textContent = 'La descarga no está disponible en esta vista. Copia el texto:\n\n' + txt }
function acciones(p, H0) { const a = el('div', null, { class: 'row', style: 'flex-wrap:wrap;gap:8px;margin-top:16px' }), out = el('p', '', { role: 'status', 'aria-live': 'polite', style: 'white-space:pre-wrap;overflow-wrap:anywhere;margin-top:10px' });
  btn(a, 'Descargar los campos elegidos', () => { const ch = p._f.filter(z => z.c.checked);
    if (!ch.length) { out.textContent = 'Marca «Incluir en mi descarga» en los campos que quieras guardar.'; return }
    bajar('AMA · Centro de Desarrollo Integral · ' + H0[0] + ' · ' + H0[1] + '\nPráctica personal: no es una entrega ni una nota.\nÁmbito: ' + CTX[st.ctx] + '\n\n' + ch.map(z => z.label + ':\n' + z.x.value).join('\n\n'), 'ama-' + H0[0].toLowerCase(), out) });
  let arm = 0; const lim = btn(a, 'Limpiar la herramienta', () => { if (!arm) { arm = 1; lim.textContent = '¿Seguro? Toca otra vez para limpiar'; setTimeout(() => { arm = 0; lim.textContent = 'Limpiar la herramienta' }, 4000); return }
    arm = 0; lim.textContent = 'Limpiar la herramienta'; p.querySelectorAll('textarea,input,select').forEach(x => { if (x.id === 'cdi-ctx') return; if (x.type === 'checkbox') x.checked = false; else if (x.tagName === 'SELECT') x.selectedIndex = 0; else x.value = ''; x.dispatchEvent(new Event('change')) });
    out.textContent = 'Herramienta limpia.' }, true);
  p.append(a, out) }
/* Texto original de la herramienta de una clase (se lee de la plataforma; no se copia) */
function metodo(p, n, clave) { const u = uOf(n), d = el('details', null, { class: 'card sub m4card' }), s = el('summary', null, { style: 'min-height:44px;cursor:pointer' });
  s.append(el('b', 'Clase ' + n + ' · ' + clave)); d.append(s); const b = el('div');
  const sec = u && u.md ? md4(u.md).find(x => /herramienta práctica/i.test(x[0])) : null;
  if (sec) { b.append(el('p', sec[0], { class: 'mute', style: 'font-size:14px;margin-top:8px' })); const h = el('div'); h.innerHTML = fmt4(sec[1]); b.append(h) }
  else b.append(el('p', 'Abre la clase ' + n + ' para leer este método tal como aparece en la clase.', { class: 'mute', style: 'margin-top:8px' }));
  d.append(b); p.append(d) }

function H01(p) { p.append(el('p', 'Ejemplo: una colaboradora sabe explicar procedimientos y quiere preparar una guía de bienvenida para personas nuevas.', { class: 'mute' }));
  add(p, 'Fase', ['C02 · Reconocer', 'C11 · Profundizar', 'C24 · Transmitir']);
  ['Aptitudes que percibo', 'Habilidades que he adquirido', 'Experiencias y evidencia observable', 'Intereses', 'Oportunidades y necesidades del entorno', 'Capacidad por desarrollar', 'Valores y propósito', 'Dos alternativas para contribuir', 'Recursos y apoyo', 'Límites y fecha de revisión', 'Reflexión espiritual (opcional y privada; puedes omitirla)', 'Capacidad que podría transmitir'].forEach(t => add(p, t)) }
function H02(p) { const ax = ['Autoconocimiento', 'Gestión emocional', 'Ética e integridad', 'Comunicación', 'Trabajo en equipo', 'Liderazgo', 'Cultura de servicio', 'Disciplina y preparación'];
  const q = ['Distinguí hechos de interpretaciones sobre mi conducta', 'Me detuve antes de responder impulsivamente cuando fue posible', 'Reconocí errores y propuse corregirlos', 'Escuché sin interrumpir y pedí aclaraciones', 'Reconocí aportes de otras personas', 'Facilité que otros participaran en decisiones apropiadas a mi función', 'Pregunté qué ayuda necesitaban antes de actuar', 'Cumplí acuerdos o avisé oportunamente si no podía'];
  const op = ['Sin responder', '1 · Rara vez', '2 · Algunas veces', '3 · Con frecuencia', '4 · Casi siempre', 'N/A · No tuve oportunidad'];
  p.append(el('p', 'Piensa en las últimas cuatro semanas. N/A no es cero: significa que no hubo oportunidad.', { class: 'mute' }));
  const per = add(p, 'Clase en la que lo aplicas', ['C04', 'C08', 'C12', 'C16', 'C19', 'C24']);
  const v = q.map((s, i) => add(p, ax[i] + ': ' + s, op));
  const cp = el('details', null, { class: 'card sub m4card' }), sm = el('summary', null, { style: 'min-height:44px;cursor:pointer' }); sm.append(el('b', 'Comparar con una aplicación anterior (opcional)')); cp.append(sm);
  const pv = q.map((s, i) => field(cp, 'Antes · ' + ax[i], op)); p.append(cp);
  const vis = el('div', null, { role: 'status', 'aria-live': 'polite', style: 'margin-top:12px' }); p.append(vis);
  const ok = x => x.selectedIndex >= 1 && x.selectedIndex <= 4;
  function svg() { const ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'); s.setAttribute('viewBox', '0 0 240 240'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Perfil de las ocho respuestas. La tabla de abajo tiene los mismos datos.'); s.setAttribute('style', 'width:100%;max-width:300px;display:block;margin:auto');
    const pol = (vs, stroke, fill) => { const n = document.createElementNS(ns, 'polygon'); n.setAttribute('points', vs.map((x, i) => [120 + Math.sin(i * Math.PI / 4) * 25 * x, 120 - Math.cos(i * Math.PI / 4) * 25 * x].join(',')).join(' ')); n.setAttribute('stroke', stroke); n.setAttribute('fill', fill); s.append(n) };
    for (let i = 1; i <= 4; i++) pol(Array(8).fill(i), '#6b6152', 'none'); pol(v.map(x => x.selectedIndex), '#f2a31b', 'rgba(242,163,27,.25)');
    ax.forEach((a, i) => { const t = document.createElementNS(ns, 'text'); t.setAttribute('x', 120 + Math.sin(i * Math.PI / 4) * 108); t.setAttribute('y', 124 - Math.cos(i * Math.PI / 4) * 108); t.setAttribute('text-anchor', 'middle'); t.setAttribute('fill', '#a79f8e'); t.setAttribute('font-size', '11'); t.textContent = i + 1; s.append(t) }); return s }
  function ver() { vis.replaceChildren(); if (v.every(ok)) vis.append(svg()); else vis.append(el('p', 'El gráfico aparece cuando los ocho ejes tienen una respuesta del 1 al 4. Nunca se rellenan los faltantes.', { class: 'mute', style: 'font-size:14px' }));
    const tb = el('table', null, { style: 'width:100%;border-collapse:collapse;margin-top:8px;font-size:14px' }), hr = el('tr'); ['Eje', 'Ahora', 'Cambio'].forEach(t => hr.append(el('th', t, { scope: 'col', style: 'text-align:left;padding:6px;border-bottom:1px solid var(--line)' }))); tb.append(hr);
    ax.forEach((a, i) => { const tr = el('tr'), d = ok(v[i]) && ok(pv[i]) ? v[i].selectedIndex - pv[i].selectedIndex : null;
      [(i + 1) + '. ' + a, v[i].value, d === null ? 'No comparable' : (d > 0 ? '+' : '') + d + ' categoría(s)'].forEach(t => tr.append(el('td', t, { style: 'padding:6px;border-bottom:1px solid var(--line);overflow-wrap:anywhere' }))); tb.append(tr) });
    vis.append(tb) }
  [...v, ...pv, per].forEach(x => x.addEventListener('change', ver)); ver(); add(p, 'Prioridad y próxima acción') }
function H03(p) { const op = ['Sin responder', 'Evidencia suficiente', 'Parcial', 'No observada', 'N/A'];
  p.append(el('p', 'Usa un equipo de ejemplo. Se revisan procesos, no personas. No hay promedio ni ranking.', { class: 'mute' }));
  ['Confianza: se puede pedir ayuda o expresar desacuerdo sin temor', 'Comunicación: la información necesaria llega a tiempo', 'Cooperación: hay apoyo y relevos coordinados', 'Organización: roles, dependencias y recursos claros', 'Liderazgo: se escuchan propuestas y se explican decisiones', 'Sostenibilidad: se respetan la carga y el descanso'].forEach(t => add(p, t, op));
  const r = field(p, 'En el caso, ¿hay maltrato, amenazas o represalias?', ['Sin evaluar', 'No', 'Sí']), m = el('p', '', { role: 'status', 'aria-live': 'polite', style: 'margin-top:10px' });
  r.addEventListener('change', () => { m.textContent = r.value === 'Sí' ? '⚠️ Primero la protección: busca un canal seguro e independiente y ayuda competente. No se exige confrontar ni reconciliarse. Esta herramienta no recibe denuncias.' : r.value === 'No' ? 'Elige una acción concreta para mejorar un proceso. Aquí no hay diagnóstico ni conclusión general.' : '' });
  p.append(m); add(p, 'Prioridad de mejora'); add(p, 'Acción, responsable (por rol), indicador y fecha de revisión') }
function H04(p) { p.append(el('p', 'Responde solo lo que quieras. No escribas nombres de otras personas ni hechos privados que no quieras que nadie lea.', { class: 'mute' }));
  p.append(el('h3', 'Métodos de tus clases', { style: 'margin-top:14px' }));
  metodo(p, 5, 'PAUSA'); metodo(p, 7, 'ESCUCHAR'); metodo(p, 8, 'Los cuatro pasos para recuperarme');
  add(p, 'Plantilla', ['Identidad fuera de la función', 'Examen de motivaciones', 'Mapa emocional', 'Comparación y defensas', 'Detonantes de frustración', 'Red de apoyo y resiliencia']);
  add(p, 'Hechos'); add(p, 'Emoción', ['Sin identificar', 'Alegría', 'Tristeza', 'Miedo', 'Ira', 'Sorpresa', 'Otra', 'Prefiero omitir']); add(p, 'Intensidad (opcional)', ['N/A', '1', '2', '3', '4', '5']);
  ['Pensamientos', 'Sensaciones o impulsos', 'Necesidad o circunstancia', 'Alternativas de respuesta', 'Acción de crecimiento'].forEach(t => add(p, t));
  p.append(el('h3', 'Siete días de conciencia personal', { style: 'margin-top:16px' }));
  ['Reconocer', 'Comprender', 'Identificar necesidades', 'Observar reacciones', 'Prepararme', 'Responder', 'Integrar'].forEach((t, i) => { const l = el('label', null, { class: 'chk' }), c = el('input', null, { type: 'checkbox' }); l.append(c, el('span', 'Día ' + (i + 1) + ': ' + t)); p.append(l) });
  p.append(el('p', 'Si en algún momento te sientes en riesgo o muy mal, busca ayuda de una persona de confianza o de un profesional. Esta herramienta no reemplaza esa ayuda.', { class: 'mute', style: 'font-size:14px;margin-top:14px' })) }
function H05(p) { const B = typeof CDI_H05 !== 'undefined' ? CDI_H05 : null; if (!B) { p.append(el('p', 'El banco de casos no está disponible.')); return } const TX = B.S, h = st.h5;
  p.append(el('p', 'Práctica libre: puedes repetir cuantas veces quieras. No lleva nota. Los casos son de ejemplo.', { class: 'mute' }));
  const cs = field(p, 'Clase', Array.from({ length: 24 }, (_, i) => 'Clase ' + (i + 1) + (tOf(i + 1) ? ' · ' + tOf(i + 1) : '')));
  cs.selectedIndex = h.cls - 1; const box = el('div'); p.append(box);
  function lista() { return B.C.filter(c => c[1] === h.cls && c[2] === st.ctx).concat(B.C.filter(c => c[1] === h.cls && c[3] && c[2] !== st.ctx)) }
  function ver() { box.replaceChildren(); const L = lista(); if (h.i >= L.length) h.i = 0;
    if (!L.length) { box.append(el('p', 'No hay un caso para esta clase en este ámbito. Elige otro ámbito arriba.', { role: 'status' })); return }
    if (L.length > 1) { const sel = field(box, 'Caso', L.map((c, j) => (j + 1) + '. ' + TX[c[4]] + (c[3] ? ' (avanzado · ' + CTX[c[2]].toLowerCase() + ')' : ''))); sel.selectedIndex = h.i; sel.addEventListener('change', () => { h.i = sel.selectedIndex; h.pick = -1; ver(); const q = $('#cdi-sel'); if (q) q.focus() }); sel.id = 'cdi-sel'; sel.previousElementSibling.htmlFor = 'cdi-sel' }
    const c = L[h.i], k = card(box, TX[c[4]]);
    k.append(el('p', (c[3] ? 'Caso avanzado · ' : '') + 'Ámbito ' + CTX[c[2]].toLowerCase() + ' · Objetivo: ' + TX[c[11]], { class: 'mute', style: 'font-size:14px;margin-top:4px' }));
    const esc_ = el('p', TX[c[5]], { style: 'margin-top:10px;font-size:17px' }), pr = el('p', TX[c[6]], { style: 'margin-top:8px;font-weight:600' }); k.append(esc_, pr);
    btn(k, '🔊 Escuchar el caso', () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(TX[c[5]] + ' ' + TX[c[6]] + ' ' + c[7].map((o, j) => 'Opción ' + 'ABCD'[j] + ': ' + TX[o[0]]).join('. ')); u.lang = 'es'; speechSynthesis.speak(u) } catch (e) { toast('El lector de voz no está disponible en este teléfono.') } }, true);
    const ops = el('div', null, { role: 'group', 'aria-label': 'Opciones', style: 'display:flex;flex-direction:column;gap:8px;margin-top:12px' }); k.append(ops);
    c[7].forEach((o, j) => { const b = el('button', 'ABCD'[j] + ') ' + TX[o[0]], { type: 'button', class: 'btn ghost', 'aria-pressed': String(h.pick === j), style: 'text-align:left;border-radius:12px;font-weight:' + (h.pick === j ? '700' : '400') + (h.pick === j ? ';background:rgba(242,163,27,.18)' : '') });
      b.addEventListener('click', () => { h.pick = j; ver(); const f = $('#cdi-fb'); if (f) f.focus() }); ops.append(b) });
    if (h.pick >= 0) { const o = c[7][h.pick], rec = h.pick === c[8], f = el('div', null, { id: 'cdi-fb', tabindex: '-1', role: 'status', class: 'card', style: 'border-color:' + (rec ? 'var(--gold)' : 'var(--line)') });
      f.append(el('p', (rec ? '✓ Respuesta recomendada. ' : 'Elegiste ' + 'ABCD'[h.pick] + '. ') + TX[o[1]], { style: 'font-weight:600' }));
      if (!rec) f.append(el('p', 'Hay una respuesta más recomendada. Puedes intentarlo de nuevo.', { class: 'mute', style: 'margin-top:6px' }));
      const d = el('details', null, { style: 'margin-top:10px' }), sm = el('summary', 'Ver la explicación de todas las opciones', { style: 'min-height:44px;cursor:pointer;color:var(--gold)' }); d.append(sm);
      c[7].forEach((x, j) => d.append(el('p', 'ABCD'[j] + ') ' + (j === c[8] ? '[Recomendada] ' : '') + TX[x[1]], { style: 'margin-top:6px' }))); d.append(el('p', OPEN, { class: 'mute', style: 'margin-top:8px;font-size:14px' })); f.append(d);
      btn(f, 'Intentar de nuevo', () => { h.pick = -1; ver(); const b = ops.querySelector('button'); if (b) b.focus() }, true); k.append(f) }
    const tr = field(k, 'Para pensar: ' + TX[c[9]], null, 'Respuesta opcional; no se guarda'); tr.addEventListener('input', () => { st.h5tr = tr.value }); tr.value = st.h5tr || '';
    k.append(el('p', '🛡️ ' + TX[c[10]], { class: 'mute', style: 'font-size:13px;margin-top:10px' })) }
  cs.addEventListener('change', () => { h.cls = cs.selectedIndex + 1; h.i = 0; h.pick = -1; st.h5tr = ''; ver() });
  p._ctx = () => { h.i = 0; h.pick = -1; ver() }; ver() }
function H06(p) { const docs = { 'Código de Ética': 'C12 · v0.1 · Dignidad, integridad, recursos, transparencia, confidencialidad sin encubrimiento y revisión.', 'Comunicación segura y protección': 'C12/C15 · v0.1 · Canal independiente, alternativas externas, accesibilidad, no represalias. No es un buzón real.', 'Matriz de responsabilidades y acuerdos': 'C16 · v0.1 · Tarea, alcance, responsable, recursos, límites, plazo y revisión.', 'Bienvenida y hospitalidad': 'C14/C18 · v0.1 · Recibir, preguntar necesidades, orientar, coordinar, verificar y dar seguimiento con consentimiento.', 'Preparación integral': 'C19 · v0.1 · Preparación antes, durante y después; recursos, imprevistos, descanso y evaluación.', 'Manual de funciones': 'C20 · v0.1 · Finalidad, tareas, dependencias, requisitos, límites, apoyo, reemplazo y revisión.', 'Manual de inducción': 'C20 · v0.1 · Bienvenida, información, demostración, práctica, retroalimentación y seguimiento.' };
  const pk = field(p, 'Elige una plantilla', Object.keys(docs)), pv = el('p', '', { role: 'status', style: 'white-space:pre-wrap;margin-top:10px;border-left:3px solid var(--gold);padding-left:12px' });
  const show = () => { pv.textContent = 'PLANTILLA FORMATIVA AMA · NO ES UNA NORMA VIGENTE\n' + pk.value + '\n' + docs[pk.value] }; pk.addEventListener('change', show); p.append(pv); show();
  const o = el('p', '', { role: 'status', style: 'white-space:pre-wrap' }); btn(p, 'Descargar esta plantilla', () => bajar(pv.textContent, 'ama-h06-plantilla', o), true); p.append(o);
  add(p, 'Mi adaptación: finalidad y alcance'); add(p, 'Responsabilidades, pasos, excepciones y revisión') }
function H07(p) { ['Propósito y resultado', 'Antes: recursos y preparación', 'Llegada: accesibilidad y orientación', 'Durante: tareas, roles y dependencias', 'Plazo, disponibilidad y descanso', 'Relevo e imprevistos', 'Cierre: evaluación y seguimiento', 'Indicador, periodo, fuente y meta'].forEach(t => add(p, t));
  p.append(el('h3', 'Lista de verificación', { style: 'margin-top:16px' }));
  ['Preparación confirmada', 'Responsables y suplencia acordados', 'Accesibilidad revisada', 'Recursos disponibles', 'Seguimiento y revisión acordados'].forEach(t => add(p, t, ['Pendiente', 'Comprobado', 'N/A (anota el motivo abajo)']));
  add(p, 'Motivos de N/A o ajustes del plan') }
function H08(p) { ['Propósito, necesidad y capacidades', 'Metas y evidencias observables', 'Recursos, límites y riesgos', 'Mapa de influencias y formación continua', 'Mentoría y transmisión', 'Meses 1–3: identificar y planificar', 'Meses 4–6: desarrollar y aplicar', 'Meses 7–9: compartir y transmitir', 'Meses 10–12: evaluar y proyectar'].forEach(t => add(p, t));
  p.append(el('h3', 'Trabajo Final Integrador', { style: 'margin-top:16px' }));
  p.append(el('p', 'Proyecto de Investigación Aplicada, Desarrollo Integral y Legado. Aquí preparas un borrador personal: no es la entrega oficial. No hace falta haber ejecutado los doce meses para graduarse.', { class: 'mute' }));
  ['M1: tema, propósito, pregunta y viabilidad', 'M2: antecedentes, fuentes y problema', 'M3: marco conceptual, metodología y protección', 'M4: diagnóstico y análisis', 'M5: propuesta, recursos, indicadores y cronograma', 'M6: integración, conclusiones y sustentación'].forEach(t => add(p, t));
  add(p, 'Resultados', ['Esperados (propuesta)', 'Observados (solo si hay evidencia autorizada)']) }
const F = { H01, H02, H03, H04, H05, H06, H07, H08 };

function vista() { const v = $('#v-cdi'); if (!v) return; if (typeof acc4 === 'function' && acc4() === 'no') { go('n4'); return }
  v.replaceChildren(); ser = 0; st.h5tr = ''; const T = st.t && tool(st.t);
  const top = el('div', null, { class: 'row', style: 'flex-wrap:wrap;gap:8px' });
  const back = el('button', st.from ? '⬅ Volver a la clase ' + st.cls : '⬅ Volver a Formación Ministerial', { type: 'button', class: 'link', style: 'font-size:16px;min-height:44px' });
  back.addEventListener('click', () => { if (st.from) { S.n4.cur = st.from; go('u4') } else go('n4') }); top.append(back);
  if (T) { const all = el('button', 'Todas las herramientas', { type: 'button', class: 'link', style: 'font-size:16px;min-height:44px' }); all.addEventListener('click', () => { st.t = null; vista(); }); top.append(all) }
  v.append(top);
  const hero = el('div', null, { class: 'm4hero', style: 'text-align:left' }); hero.append(el('p', 'CENTRO DE DESARROLLO INTEGRAL AMA', { class: 'm4kick' }), el('h2', T ? T[1] : 'Herramientas de práctica'));
  hero.append(el('p', T ? T[0] + ' · ' + (T[2] ? 'Clases ' + T[2].join(', ') : 'Las 24 clases') : 'Ocho herramientas para practicar lo que aprendes en las clases.', { class: 'mute', style: 'font-size:15px' })); v.append(hero);
  const pv = el('div', null, { class: 'card', style: 'border-color:var(--wine2)' }); pv.append(el('p', '🔒 Lo que escribes aquí no se guarda ni se envía a nadie: se borra al salir de esta pantalla. No lleva nota. Si quieres conservar algo, descarga solo los campos que elijas.', { style: 'font-size:14px' })); v.append(pv);
  if (!T) { const c = card(v, 'Elige una herramienta');
    H.forEach(x => { const b = el('button', null, { type: 'button', class: 'lesson' }); b.append(el('span', x[0].slice(1), { class: 'tick', style: 'border-color:var(--wine2);color:var(--wine2);font-size:12px;width:34px;height:34px' }));
      const s = el('span', null, { class: 'lt' }); s.append(el('b', x[1]), el('small', x[3], { class: 'mute', style: 'display:block;font-size:13px' })); b.append(s);
      b.addEventListener('click', () => { st.t = x[0]; vista(); window.scrollTo(0, 0); const h2 = v.querySelector('h2'); if (h2) { h2.tabIndex = -1; h2.focus() } }); c.append(b) });
    return }
  const p = el('div', null, { class: 'card m4card' }); p._f = []; v.append(p);
  p.append(el('p', T[3]));
  const cx = field(p, 'Ámbito de aplicación', CTX); cx.id = 'cdi-ctx'; cx.previousElementSibling.htmlFor = 'cdi-ctx'; cx.selectedIndex = st.ctx; cx.addEventListener('change', () => { st.ctx = cx.selectedIndex; if (p._ctx) p._ctx() });
  F[T[0]](p); if (T[0] !== 'H05') acciones(p, T); }

window.cdiView = vista;
window.cdiCard = A => '<div class="card m4card"><h3>🧭 Centro de Desarrollo Integral AMA</h3><p class="mute" style="font-size:15px;margin-top:4px">Ocho herramientas para practicar lo que aprendes: mapa de talentos, radares, diario, laboratorio de situaciones, manuales, planificación y tu plan de legado. Práctica libre: no lleva nota y no se guarda nada.</p>'
  + (A === 'no' ? '<p class="m4lock">🔒 Se abre cuando solicitas tu ingreso al diplomado.</p>' : '<button class="btn" data-cdi="" style="margin-top:12px;width:100%">Abrir el Centro de Desarrollo Integral</button>') + '</div>';
window.cdiLinks = (n, k) => { const L = H.filter(x => !x[2] || x[2].includes(n));
  return '<div class="card m4card"><h3>🧭 Practica esta clase</h3><p class="mute" style="font-size:14px;margin-top:4px">Centro de Desarrollo Integral AMA · práctica libre, sin nota; no se guarda nada.</p><div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">'
  + L.map(x => '<button class="btn ghost" style="text-align:left;border-radius:12px" data-cdi="' + x[0] + '" data-cdi-c="' + n + '" data-cdi-k="' + esc(k) + '">' + x[0] + ' · ' + esc(x[1]) + '</button>').join('') + '</div></div>' };
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-cdi]'); if (!b) return;
  st.t = b.dataset.cdi || null; st.from = b.dataset.cdiK || null; st.cls = b.dataset.cdiC ? +b.dataset.cdiC : null;
  if (st.cls) { st.h5.cls = st.cls; st.h5.i = 0; st.h5.pick = -1; st.h5tr = '' } go('cdi') });
})();
