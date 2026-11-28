/* ===== Ajustes del recorrido como estudiante nuevo (2026-11-28) =====
   · Los botones «Toca cómo te fue» de la entrega se veían rotos (heredaban la grilla de .go3 button).
   · Botones flotantes: el 💬 sale de la pantalla mientras el piloto está detenido (sigue en Perfil → Mis comentarios);
     el ⬅ flotante solo aparece donde la pantalla no tiene su propio «⬅ Volver» arriba; el ? queda más pequeño
     y la página deja espacio abajo para que no tape el último botón. */
(function () {
  const css = document.createElement('style');
  css.textContent = '.go3 button.opt{display:block;min-height:0}'
    + '#opi-fab{display:none!important}'
    + '#help-fab{width:44px;height:44px;font-size:22px;right:10px}'
    + 'body.rc-volver #back-fab{display:none!important}'
    + 'main{padding-bottom:110px}';
  document.head.appendChild(css);
  let t = null;
  const revisa = () => { t = null;
    const hay = [...document.querySelectorAll('main button, main a')].some(e => /^⬅\s*Volver/.test(e.textContent.trim()) && e.offsetParent !== null);
    document.body.classList.toggle('rc-volver', hay); };
  const pronto = () => { if (!t) t = setTimeout(revisa, 120); };
  new MutationObserver(pronto).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  revisa();
})();
