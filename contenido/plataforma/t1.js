/* ===== T-1 (bloque transversal, 2026-12-02): botones de al menos 44 px y evidencia de ejecución en la entrega =====
   · T-01: las diapositivas (puntos, ←, «Siguiente», «Ver todo»), los números de las fotos, el reproductor de batería y
     «Ver respuestas» tenían botones de 36 a 42 px (los puntos, 10 px). Aquí solo se agrega CSS al final: los puntos conservan
     su dibujo pequeño, pero cada uno tiene un área de 44 px de alto y van en su propia fila. No se toca diseno_n1.js.
   · G1-21 (todas las carreras de instrumento): la entrega pide una grabación breve con el metrónomo, ofrece «Mi portafolio»
     (que ya existe) y el estudiante marca «Ya grabé mi evidencia»; esa marca se agrega al texto de la entrega que ya se envía.
     No cambia la base, sus reglas ni las evaluaciones. Nivel 4 y Audio Técnica no cambian. ===== */
{ const css = document.createElement('style'); css.id = 'ama-t1';
  css.textContent = '.dzbar{flex-wrap:wrap}.dzpts{order:-1;flex:1 1 100%!important;gap:0!important}'
    + '.dzpts button{width:28px!important;height:44px!important;background:transparent!important;position:relative;border-radius:8px!important}'
    + '.dzpts button::before{content:"";position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:99px;background:#4a3f2c}'
    + '.dzpts button.on{width:36px!important}.dzpts button.on::before{width:22px;margin-left:-11px;background:var(--gold)}'
    + '.dzpts button:focus-visible{outline:2px solid var(--gold2);outline-offset:-2px}'
    + '.dzbar .btn,.dzpnav .btn,.dztop .link,.dznums button,.drp button,.drk-pads button{min-height:44px!important}'
    + '#v-leccion details:not(.sub)>summary{min-height:44px;padding-top:10px;padding-bottom:10px;box-sizing:border-box;cursor:pointer}'
    + '#ent [data-entev]{margin-top:8px}';
  document.head.append(css); }
const T1INS = K => /^\d-0(guitarra|piano|bajo|bateria|canto)-/.test(K || '');
{ const _t = entText; entText = function (D, L) { const x = _t(D, L); return T1INS(S.cur) && L && L.ev ? x + (x ? '. ' : '') + 'Evidencia de ejecución grabada' : x; }; }
{ const _c = entCard; entCard = function (D, L) { const h = _c(D, L); if (!T1INS(S.cur)) return h;
  const canto = /canto/.test(S.cur), reto = h.indexOf('Desafío AMA:</b>');
  const box = (reto >= 0 ? '' : '<p class="atnext" style="margin-top:10px">🎥 <b>Evidencia de ejecución:</b> graba de 20 a 30 segundos ' + (canto ? 'cantando el ejercicio' : 'tocando lo que practicaste') + ' en esta clase, con el metrónomo (desde 60 BPM). Súbela a «Mi portafolio» o mándala en el chat del paso 3.</p>')
    + '<button class="opt" data-entev aria-pressed="' + !!L.ev + '">' + (L.ev ? '✅ Ya grabé mi evidencia' : '☐ Ya grabé mi evidencia') + '</button>'
    + '<button class="btn ghost" data-go="port" style="margin-top:8px">📁 Abrir Mi portafolio</button>';
  let i = reto >= 0 ? h.indexOf('</p>', reto) + 4 : h.indexOf('</ul>') + 5; if (i < 5) return h;
  return h.slice(0, i) + box + h.slice(i); }; }
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#ent [data-entev]'); if (!b) return; const K = S.cur, L = S.ls[K] = S.ls[K] || {};
  L.ev = !L.ev; L.text = entText(LD[K], L); try { save(); } catch (x) {} lec(); const g = document.getElementById('ent'); if (g) g.scrollIntoView({ block: 'center' }); });
