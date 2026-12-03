// AMA · Modo de Revisión del Director (Protocolo Permanente de Revisión Directa)
// SOLO para la copia privada de prueba. Lo agrega preparar_revision.js; NUNCA va en la plataforma oficial
// ni en publicada/plataforma.html. Necesita la constante REVDIR (lista de puntos de la candidata).
// No toca S.done, las notas, las evaluaciones ni la base de datos: solo abre clases sin candado en esta copia.
(function () {
  if (typeof REVDIR === 'undefined' || !REVDIR || !REVDIR.puntos || !REVDIR.puntos.length) return;
  const R = REVDIR, P = R.puntos, KEY = 'amaRevision_' + R.version;
  /* Estado por punto: { e: 'ok' (aprobado) | 'obs' (con observación), t: texto } · SMI-09: aprobaciones y observaciones */
  let hecho = {}; try { hecho = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { hecho = {}; }
  Object.keys(hecho).forEach(k => { if (hecho[k] === 1) hecho[k] = { e: 'ok' }; });
  const guarda = () => { try { localStorage.setItem(KEY, JSON.stringify(hecho)); } catch (e) {} };
  let i = 0;
  // 1. Navegación libre: en esta copia ninguna clase queda bloqueada (no marca nada como hecho)
  try { clsLock = function () { return false; }; } catch (e) {}
  // Niveles 2 y 3: el candado de nivel tampoco aplica en esta copia (solo navegación; no cambia el progreso)
  try { lvOpen = function () { return true; }; } catch (e) {}
  // Audio Técnica (SMI-12): semanas y niveles abiertos solo en esta copia, para revisar sin completar las anteriores
  try { atLocked = function () { return false; }; } catch (e) {}
  try { atLvlLocked = function () { return false; }; } catch (e) {}
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const css = document.createElement('style');
  css.textContent =
    '#rv-ban{background:#7a1f2b;color:#fff;font:600 14px/1.35 system-ui,sans-serif;padding:10px 16px;text-align:center}' +
    '#rv-pill{position:fixed;right:14px;bottom:146px;z-index:46;display:flex;gap:4px;background:#7a1f2b;border:2px solid #d4a63a;border-radius:26px;padding:3px;box-shadow:0 2px 10px rgba(0,0,0,.5)}' +
    '#rv-pill button,#rv-pan button{min-width:44px;min-height:44px;border-radius:22px;border:0;font:600 15px system-ui,sans-serif;cursor:pointer}' +
    '#rv-pill button{background:transparent;color:#fff}#rv-pill button:disabled{opacity:.35}' +
    '#rv-pan{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.82);display:flex;align-items:flex-end;justify-content:center}' +
    '#rv-pan[hidden]{display:none}' +
    '#rv-box{background:#fff;color:#1b1b1b;width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:16px 16px 0 0;padding:16px;font:15px/1.45 system-ui,sans-serif}' +
    '#rv-box h2{font-size:18px;margin:0 0 4px;color:#7a1f2b}#rv-box .rv-sub{font-size:13px;color:#444;margin:0 0 12px}' +
    '.rv-it{border:2px solid #ddd;border-radius:12px;padding:10px;margin:0 0 10px}.rv-it.ok{border-color:#2e7d32;background:#f1f8f1}' +
    '.rv-it.obs{border-color:#b26a00;background:#fff7ea}.rv-it textarea{width:100%;min-height:70px;margin:6px 0 0;font:15px system-ui,sans-serif;border:1px solid #999;border-radius:8px;padding:8px;box-sizing:border-box}'
    + '.rv-g{font-size:15px;color:#7a1f2b;margin:14px 0 6px;border-bottom:2px solid #d4a63a}.rv-ob{background:#eee;color:#1b1b1b;padding:0 14px}.rv-it.obs .rv-ob{background:#b26a00;color:#fff}'
    + '#rv-inf{width:100%;min-height:140px;font:13px monospace;margin-top:8px;box-sizing:border-box}' +
    '.rv-it .rv-r{font-size:12px;color:#555}.rv-it b{display:block;margin:2px 0}.rv-it ul{margin:4px 0 8px 18px;padding:0}' +
    '.rv-bt{display:flex;gap:8px;flex-wrap:wrap}.rv-go{background:#7a1f2b;color:#fff;padding:0 16px}.rv-ok{background:#eee;color:#1b1b1b;padding:0 14px}' +
    '.rv-it.ok .rv-ok{background:#2e7d32;color:#fff}.rv-cl{background:#eee;color:#1b1b1b;padding:0 16px;width:100%;margin-top:4px}' +
    '.rv-link{font-size:12px;color:#555;word-break:break-all}' +
    '#rv-pill button:focus-visible,#rv-pan button:focus-visible{outline:3px solid #d4a63a;outline-offset:2px}' +
    '.rv-luz{outline:4px solid #d4a63a!important;outline-offset:4px;border-radius:8px}';
  document.head.appendChild(css);
  const ban = document.createElement('div'); ban.id = 'rv-ban'; ban.setAttribute('role', 'note');
  ban.textContent = '🧪 COPIA DE PRUEBA · Modo de Revisión del Director · ' + R.version + ' · No es la plataforma oficial';
  document.body.insertBefore(ban, document.body.firstChild);
  const pill = document.createElement('div'); pill.id = 'rv-pill'; pill.setAttribute('role', 'navigation'); pill.setAttribute('aria-label', 'Revisión del director');
  document.body.appendChild(pill);
  const pan = document.createElement('div'); pan.id = 'rv-pan'; pan.hidden = true; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-modal', 'true'); pan.setAttribute('aria-label', 'Puntos de revisión');
  document.body.appendChild(pan);
  const pend = () => P.filter(p => !hecho[p.id]).length;
  const aprob = () => P.filter(p => (hecho[p.id] || {}).e === 'ok').length, obsv = () => P.filter(p => (hecho[p.id] || {}).e === 'obs').length;
  function pinta() {
    pill.innerHTML = '<button data-rv="prev" aria-label="Punto anterior"' + (i <= 0 ? ' disabled' : '') + '>◀</button>' +
      '<button data-rv="panel" aria-label="Abrir la lista de puntos de revisión">🧪 ' + (i + 1) + '/' + P.length + '</button>' +
      '<button data-rv="next" aria-label="Punto siguiente"' + (i >= P.length - 1 ? ' disabled' : '') + '>▶</button>';
    const base = location.href.split('#')[0];
    pan.innerHTML = '<div id="rv-box"><h2>🧪 Revisión del director · ' + esc(R.version) + '</h2>' +
      '<p class="rv-sub">' + esc(R.orden || '') + ' · Pendientes: ' + pend() + ' de ' + P.length + ' · aprobados: ' + aprob() + ' · con observación: ' + obsv() + '. Un toque en «Ir» abre el punto exacto, sin completar clases anteriores.</p>' +
      P.map((p, n) => { const h = hecho[p.id] || {}, g = p.grupo && (n === 0 || P[n - 1].grupo !== p.grupo) ? '<h3 class="rv-g">' + esc(p.grupo) + '</h3>' : '';
        return g + '<div class="rv-it' + (h.e === 'ok' ? ' ok' : h.e === 'obs' ? ' obs' : '') + '"><span class="rv-r">' + (n + 1) + ' · ' + esc(p.ruta) + '</span><b>' + esc(p.titulo) + '</b>' +
        (p.revisar && p.revisar.length ? '<ul>' + p.revisar.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
        '<div class="rv-bt"><button class="rv-go" data-rv="ir" data-n="' + n + '">Ir ▶</button>' +
        '<button class="rv-ok" data-rv="ok" data-n="' + n + '" aria-pressed="' + (h.e === 'ok') + '">' + (h.e === 'ok' ? '✅ Aprobado' : 'Aprobar') + '</button>' +
        '<button class="rv-ob" data-rv="obs" data-n="' + n + '" aria-pressed="' + (h.e === 'obs') + '">📝 Observación</button></div>' +
        (h.e === 'obs' ? '<textarea data-rvt="' + n + '" aria-label="Observación del punto ' + (n + 1) + '" placeholder="Escriba aquí su observación">' + esc(h.t || '') + '</textarea>' : '') +
        '<div class="rv-link">Enlace directo: ' + esc(base) + '#rev-' + (n + 1) + '</div></div>'; }).join('') +
      '<div class="rv-bt" style="margin-top:6px"><button class="rv-go" data-rv="informe">📋 Copiar mi informe de revisión</button></div><div id="rv-infw"></div>' +
      '<button class="rv-cl" data-rv="cerrar">Cerrar</button></div>';
  }
  const espera = ms => new Promise(r => setTimeout(r, ms));
  async function ir(n) {
    if (n < 0 || n >= P.length) return;
    i = n; const p = P[n]; pan.hidden = true; pinta();
    try {
      if (typeof S === 'object' && S) { const fz = p.fz || 0; if ((S.fz || 0) !== fz) { S.fz = fz; if (typeof plFz === 'function') plFz(); } }
      if (p.clase) { S.cur = p.clase; go('leccion'); await espera(200);
        if (p.paso !== undefined) { const st = document.querySelector('#steps [data-st="' + p.paso + '"]'); if (st) { st.click(); await espera(300); } } }
      else if (p.vista) { go(p.vista); await espera(200); }
      if (p.vertodo) { const v = [...document.querySelectorAll('#v-leccion button')].find(y => /Ver todo en una página/.test(y.innerText)); if (v) { v.click(); await espera(200); } }
      /* La entrega se abre después de la prueba: en esta copia se muestra una vista previa, sin marcar la prueba como hecha */
      if (p.entrega && !document.getElementById('ent') && typeof entCard === 'function') { const lb = document.getElementById('lec-body'), D = LD[p.clase], L = (S.ls[p.clase] = S.ls[p.clase] || {});
        if (lb) lb.insertAdjacentHTML('beforeend', '<p class="rv-sub" style="color:#fff;margin-top:14px">🧪 Vista previa de la entrega (solo en la copia de prueba; en la plataforma se abre al terminar la prueba):</p>' + (D.fin ? D.fin() : '') + entCard(D, L)); }
      if (p.modo) { const m = document.querySelector(p.modo); if (m) { m.click(); await espera(250); } }
      const el = p.sel && document.querySelector(p.sel);
      if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 70; window.scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        el.classList.add('rv-luz'); setTimeout(() => el.classList.remove('rv-luz'), 2500); }
      else window.scrollTo(0, 0);
    } catch (e) { console.warn('Revisión: no se pudo abrir el punto', n + 1, e); }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-rv]'); if (!b) { if (e.target === pan) pan.hidden = true; return; }
    const a = b.dataset.rv, n = +b.dataset.n;
    if (a === 'prev') ir(i - 1); else if (a === 'next') ir(i + 1);
    else if (a === 'panel') { pinta(); pan.hidden = false; const f = pan.querySelector('.rv-go'); if (f) f.focus(); }
    else if (a === 'cerrar') { pan.hidden = true; }
    else if (a === 'ir') ir(n);
    else if (a === 'ok' || a === 'obs') { const id = P[n].id, h = hecho[id] || {}; if (h.e === a) delete hecho[id]; else hecho[id] = { e: a, t: h.t || '' }; guarda(); pinta();
      const f = pan.querySelector(a === 'obs' && hecho[id] ? '[data-rvt="' + n + '"]' : '[data-rv="' + a + '"][data-n="' + n + '"]'); if (f) f.focus(); }
    else if (a === 'informe') { const L = ['Revisión del director · ' + R.version + ' · ' + new Date().toLocaleDateString('es'), R.orden || ''].concat(P.map((p, i) => { const h = hecho[p.id] || {};
        return (i + 1) + '. ' + (h.e === 'ok' ? '✅ Aprobado' : h.e === 'obs' ? '📝 Observación' : '⏳ Pendiente') + ' · ' + p.titulo + (h.e === 'obs' && h.t ? ' — ' + h.t : ''); })).join('\n');
      const w = document.getElementById('rv-infw'); w.innerHTML = '<textarea id="rv-inf" readonly aria-label="Informe de revisión"></textarea><p class="rv-sub">Si no se copió solo, mantenga presionado el texto y elija «Copiar». Péguelo en el chat.</p>';
      const ta = document.getElementById('rv-inf'); ta.value = L; ta.focus(); ta.select();
      try { navigator.clipboard.writeText(L).then(() => { b.textContent = '✓ Informe copiado'; }, () => {}); } catch (e) {} }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pan.hidden) pan.hidden = true; });
  document.addEventListener('input', e => { const n = e.target.dataset && e.target.dataset.rvt; if (n == null) return; const id = P[+n].id; hecho[id] = { e: 'obs', t: e.target.value.slice(0, 500) }; guarda(); });
  // 2. Enlaces directos #rev-N (si el entorno conserva el #); si no, el panel abre solo
  const delHash = () => { const m = /^#rev-(\d+)$/.exec(location.hash || ''); return m ? +m[1] - 1 : -1; };
  window.addEventListener('hashchange', () => { const n = delHash(); if (n >= 0) ir(n); });
  pinta();
  (async function inicio() {
    for (let t = 0; t < 50 && !(typeof LD === 'object' && LD && Object.keys(LD).length && typeof go === 'function'); t++) await espera(200);
    await espera(400);
    const n = delHash(); if (n >= 0) ir(n); else pan.hidden = false;
  })();
})();
