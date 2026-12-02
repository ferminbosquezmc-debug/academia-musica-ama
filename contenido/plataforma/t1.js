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
