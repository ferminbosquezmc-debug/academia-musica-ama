/* SMI-13 · Control B (2026-12-07). CAPA DE REVISIÓN del Nivel 4: SOLO para la copia privada de revisión del director.
   La inserta subir_capa_revision_n4.js; nunca va en la candidata oficial ni en publicada/.
   Muestra, dentro de cada clase, la ficha de enriquecimiento vigente, su aplicación empresarial y el estado de sus
   referencias bíblicas (solo referencias: no reproduce textos bíblicos nuevos). En la portada: modalidades y TFI.
   Solo lee los datos de N4REV; no guarda ni envía nada. */
(function () {
'use strict';
if (typeof N4REV === 'undefined') return;
const D = N4REV;
const det = (t, h) => '<details class="card sub m4card"><summary style="min-height:44px;cursor:pointer"><b>' + esc(t) + '</b></summary><div class="m4rdz" style="overflow-x:auto;max-width:100%">' + h + '</div></details>';
const caja = (t, sub, h) => '<div class="card" style="border:2px dashed var(--wine2);min-width:0;max-width:100%;overflow:hidden"><p class="m4kick" style="color:var(--wine2)">CAPA DE REVISIÓN SMI-13 · SOLO COPIA PRIVADA</p><h3>' + esc(t) + '</h3><p class="mute" style="font-size:14px;margin-top:4px">' + sub + '</p>' + h + '</div>';
const EST = { c: 'Cita literal publicada · revisar con fuente autorizada y permiso RVR1960', e: 'Explicación propia', r: '⚠️ Rótulo por revisar: dice RVR1960 sobre una explicación' };
function clase(n) { const x = D.c[n]; if (!x) return '';
  return caja('Ampliación de la clase ' + n, 'No la ven los estudiantes. Material institucional autorizado (SMI-13.12); la enseñanza original de arriba no cambia.',
    det('Ficha de enriquecimiento · ' + x.v, fmt4(x.f))
    + (x.e ? det('Aplicación empresarial y comercial (.02.A)', fmt4(x.e)) : '')
    + (x.b.length ? det('Referencias bíblicas de la clase (' + x.b.length + ')', '<ul class="m4ul">' + x.b.map(r => '<li><b>' + esc(r[0]) + '</b> · línea ' + r[1] + ' · ' + EST[r[2]] + '</li>').join('') + '</ul>') : '')) }
const L0 = window.cdiLinks, C0 = window.cdiCard;
window.cdiLinks = (n, k) => (L0 ? L0(n, k) : '') + clase(n);
window.cdiCard = A => (C0 ? C0(A) : '') + caja('Diplomado en Formación Integral y Cultura de Servicio AMA', 'Parámetros aprobados como diseño (acta SMI-13.12.07). La configuración publicada de la portada (n4plan/config) no cambia hasta que usted lo autorice.',
  '<ul class="m4ul"><li>Seis módulos y 24 clases; seis ámbitos: empresarial, comercial, ministerial, educativo, familiar y comunitario.</li><li>Modalidad principal virtual asincrónica a ritmo propio y presencial corporativa equivalente.</li><li>Seis meses recomendados; 150 horas reloj provisionales (48 enseñanza + 48 práctica + 24 integradoras + 30 TFI), pendientes de piloto.</li><li>Evaluación formal, notas y certificación: fuera de esta versión hasta SMI-15.</li></ul>'
  + det('Modelo virtual y presencial (.02.A)', fmt4(D.modelo)) + det('Manual del Trabajo Final Integrador (.02.A)', fmt4(D.tfi)));
})();
