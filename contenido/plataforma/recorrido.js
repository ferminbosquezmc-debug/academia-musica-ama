/* ===== Ajustes del recorrido como estudiante nuevo (2026-11-28) =====
   · Los botones «Toca cómo te fue» de la entrega se veían rotos (heredaban la grilla de .go3 button).
   · Botones flotantes: el 💬 sale de la pantalla mientras el piloto está detenido (sigue en Perfil → Mis comentarios);
     el ⬅ flotante solo aparece donde la pantalla no tiene su propio «⬅ Volver» arriba; el ? queda más pequeño
     y la página deja espacio abajo para que no tape el último botón. */
/* Subtítulo corto de la clase: «Guitarra · Nivel 1 · Clase 1» (antes: «Guitarra I · Mes 1 · Clase 1 · Nivel 1 · Semana 1») */
function sCorto(s) { const m = String(s || ''), car = (m.match(/^(\S+)/) || [])[1] || '', niv = (m.match(/Nivel \d/) || [])[0], cl = (m.match(/Clase \d+/) || [])[0];
  return niv || cl ? [car, niv, cl].filter(Boolean).join(' · ') : m; }
/* Biblioteca: temas generales + los de mi carrera (en modo revisión, todo) */
function rcVerRecurso(cat) { if (typeof atRev === 'function' && atRev()) return true;
  if (['Teoría', 'Entrenamiento auditivo', 'Historia'].includes(cat)) return true;
  const c = typeof myCarr === 'function' ? myCarr() : null; if (c && INSN[c] === cat) return true;
  return (S.esp === 'n4' && cat === 'Ministerial') || (S.esp === 'at' && /Audio/.test(cat)); }
(function () {
  const css = document.createElement('style');
  css.textContent = '.go3 button.opt{display:block;min-height:0}'
    + '#opi-fab{display:none!important}'
    + '#help-fab{width:44px;height:44px;font-size:22px;right:10px}'
    + 'body.rc-volver #back-fab{display:none!important}'
    + 'main{padding-bottom:110px}'
    /* La barra «Escuchar la clase» queda en su lugar (no tapa el texto al bajar); la casilla ☐ tiene más área para tocar */
    + '#r4-bar{position:static!important}'
    + '.gbx{display:inline-block;padding:6px;margin:-6px -2px -6px -6px;cursor:pointer}li:has(> .gbx){cursor:pointer}';
  document.head.appendChild(css);
  /* Tocar la frase de una tarea con ☐ también la marca */
  document.addEventListener('click', e => { if (e.target.closest('.gbx,a,button,input,textarea,select,label,summary')) return;
    const li = e.target.closest('li'); if (!li) return; const bx = li.querySelectorAll('.gbx'); if (bx.length === 1) bx[0].click(); });
  let t = null;
  const revisa = () => { t = null;
    const hay = [...document.querySelectorAll('main button, main a')].some(e => /^⬅\s*Volver/.test(e.textContent.trim()) && e.offsetParent !== null);
    document.body.classList.toggle('rc-volver', hay);
    /* VibraVoice (tutor de canto) solo en Práctica de canto */
    const vv = [...document.querySelectorAll('#v-practica > .card')].find(c => /VibraVoice/.test(c.textContent));
    if (vv) vv.style.display = (typeof myCarr === 'function' && myCarr() === 'canto') || (typeof atRev === 'function' && atRev()) ? '' : 'none'; };
  const pronto = () => { if (!t) t = setTimeout(revisa, 120); };
  new MutationObserver(pronto).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  revisa();
})();
