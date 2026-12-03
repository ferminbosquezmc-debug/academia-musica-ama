/* ===== SMI-10 · Laboratorio › Afinador (2026-12-03) =====
   · El bajo principal AMA es de 5 cuerdas (CLAUDE.md §5.3): los sonidos de referencia del bajo agregan la 5.ª cuerda, SI (Si0, 30,87 Hz).
   · Desde la v185 el Laboratorio tiene afinador con micrófono (voz.js): el texto que decía que no lo había ahora invita a usarlo,
     y VibraVoice 12D sigue enlazado para entrenar la voz. */
if (typeof LBS !== 'undefined' && LBS.bajo && LBS.bajo[0][0] !== 23) LBS.bajo.unshift([23, '5ª']);
{ const _lbA2 = lbAfinar; lbAfinar = function () { let h = _lbA2.apply(this, arguments);
    h = h.replace(/¿Afinador en vivo con el micrófono\? Usa (<a [^>]*>.*?<\/a>)\. Aquí afinas de oído con los sonidos de referencia\./,
      (_, a) => 'Afina con el micrófono (abajo) o de oído con los sonidos de referencia. Para entrenar tu voz a fondo, usa ' + a + '.');
    if (LBins === 'bajo') h = h.replace('Gira la clavija despacio', 'Si tu bajo es de 4 cuerdas, omite la cuerda SI. Gira la clavija despacio');
    return h; }; }
/* · Micrófono (Fase 5): si el permiso se retira o otra app toma el micrófono, la pista termina: se apaga todo y se avisa.
     Al cambiar de vista con go() (también desde «Volver» o desde código) el micrófono se apaga siempre. Nada se graba ni se envía. */
function vzCorte(msg) { if (!VZ.st && !VZ.card) return; vzOff(); VZ.card = null;
  document.querySelectorAll('.vz-af [data-vzaf]').forEach(b => { b.textContent = '🎤 Activar'; b.setAttribute('aria-pressed', 'false'); });
  document.querySelectorAll('.vz-af .vz-af-n').forEach(x => x.textContent = '—');
  if (msg) document.querySelectorAll('.vz-af .vz-af-t').forEach(x => x.textContent = msg);
  document.querySelectorAll('.vz [data-vzc][aria-pressed="true"]').forEach(b => { b.textContent = '🎤 Canto y compruebo'; b.setAttribute('aria-pressed', 'false'); const r = b.closest('.vz').querySelector('.vz-r'); if (r && msg) r.textContent = msg; }); }
{ const _vm = vzMic; vzMic = async function () { const ok = await _vm.apply(this, arguments);
    if (ok && VZ.st && !VZ.st.vzEnd) { VZ.st.vzEnd = 1; const st = VZ.st;
      st.getTracks().forEach(k => k.addEventListener('ended', () => { if (VZ.st === st) vzCorte('El micrófono se apagó (se retiró el permiso o lo usa otra app). Toca «Activar» para intentarlo de nuevo.'); })); }
    return ok; }; }
{ const _go = go; go = function () { if (VZ.st || VZ.card) vzCorte(''); return _go.apply(this, arguments); }; }
