/* ===== G1-RETOS (SMI-09, 2026-12-02): Desafíos AMA de Guitarra N1 (clases 5, 7 y 9; bloque G-1: 2 y 4) y su evidencia en la entrega.
   · Las piezas y los desafíos están en la clase («🎵 Interpreto · Desafío AMA»): [[reto-c5]] (ritmo.js), [[mastil-c7i]] (mastil.js)
     y [[rasgueo-c9]] (rasgueo.js). Cada uno guarda su mejor tempo logrado en S (S.rt5r, S.ml7i, S.rg9).
   · En el paso «Entregar» de esas tres clases se muestra el resultado del desafío y se pide una grabación breve tocándolo con el
     metrónomo (evidencia de ejecución, hallazgo G1-21). El resultado se agrega al texto de la entrega que ya existe: no cambia la base,
     sus reglas ni las evaluaciones. ===== */
const RETEV = {
  '0-0guitarra-c2': () => (S.rt2 || {}).best_silabas2,
  '0-0guitarra-c4': () => (S.ml4i || {}).intBest,
  '0-0guitarra-c5': () => (S.rt5r || {}).best_figuras,
  '0-0guitarra-c7': () => (S.ml7i || {}).intBest,
  '0-0guitarra-c9': () => (S.rg9 || {}).best4,
  /* G-2 y P-1 (2026-12-02) */
  '1-0guitarra-c19': () => (S.ml19 || {}).intBest,
  '1-0guitarra-c20': () => (S.rg20 || {}).best9,
  '0-0piano-1': () => (S.rtp2 || {}).best_silabas2,
  '0-0piano-4': () => (S.rtp5r || {}).best_figuras,
  '0-0piano-6': () => (S.rtp7 || {}).best_corcheas,
  /* G-3 y P-2 (2026-12-02) */
  '1-0piano-6': () => (S.kbp19 || {}).intBest };
const retEv = K => { const f = RETEV[K]; return f ? (f() || 0) : null; };
{ const _t = entText; entText = function (D, L) { const x = _t(D, L), b = retEv(S.cur); return b == null ? x : x + (x ? '. ' : '') + (b ? 'Desafío AMA logrado a ' + b + ' BPM' : 'Desafío AMA todavía sin lograr'); }; }
{ const _c = entCard; entCard = function (D, L) { const h = _c(D, L), b = retEv(S.cur); if (b == null) return h;
  const box = '<p class="atnext" style="margin-top:10px">🏆 <b>Desafío AMA:</b> ' + (b ? '✅ logrado a ' + b + ' BPM.' : 'todavía sin lograr. Vuelve al paso Practicar, sección «Interpreto».')
    + '<br>🎥 Evidencia: graba de 20 a 30 segundos tocando el desafío en tu ' + (/piano/.test(S.cur) ? 'piano' : 'guitarra') + ' con el metrónomo' + (b ? ' a ' + b + ' BPM' : '') + ' y mándalo en el chat del paso 3.</p>';
  const i = h.indexOf('</ul>'); return i < 0 ? h : h.slice(0, i + 5) + box + h.slice(i + 5); }; }
