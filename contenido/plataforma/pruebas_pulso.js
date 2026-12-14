/* AMA-EXP-10.4.4.1 · Evaluador de pulso: ronda completa (mismo resultado que la v190), ronda abandonada (cancelada sin registrar), volver y empezar otra, salida y regreso rápido, y Music Start / Music Journey. Servir en localhost:8766 como plataforma.html y m.html. */
const { chromium } = require('playwright');
async function run(b, f) {
  const p = await (await b.newContext({ viewport: { width: 375, height: 740 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.addInitScript(() => { window.__clics = 0; const o = AudioScheduledSourceNode.prototype.start; AudioScheduledSourceNode.prototype.start = function (w) { if (this.frequency && (this.frequency.value === 1500 || this.frequency.value === 1000)) window.__clics++; return o.apply(this, arguments); };
    document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '[hidden]:not([hidden=until-found i]){display:none!important}'; document.head.appendChild(s); }); });
  await p.goto('http://localhost:8766/' + f); await p.waitForTimeout(700); await p.mouse.click(2, 2);
  const r = await p.evaluate(async () => {
    const z = ms => new Promise(r => setTimeout(r, ms)), o = {}, pul = () => JSON.stringify(S.oido && S.oido.pulso ? { ...S.oido.pulso, fecha: 0 } : null);
    const ini = () => { const b = document.querySelector('#lb-pgo'); o.botones = (o.botones || '') + (b ? 'B' : '-'); b ? b.click() : lbPStart(); }; const taps = (n) => { const c = AC(); LBp.B.slice(0, n).forEach(t => setTimeout(lbTap, Math.max(0, (t - c.currentTime) * 1000))); };
    // A · ronda completa con toques a tiempo (8 de 16)
    LBt = 'pulso'; LBbpm = 120; go('lab'); ini(); taps(8); await z(11500);
    o.A = { resultado: pul(), muestra: !!(LBp && LBp.res), corre: !!(LBp && LBp.run) };
    const guardadoA = pul(), arpA = localStorage.getItem('arp');
    // B · empezar otra, tocar 3 y salir a mitad de la ronda
    ini(); taps(3); await z(3500); const c0 = window.__clics;
    go('home'); await z(9000);
    o.B = { igualAlTerminado: pul() === guardadoA, LBp: LBp === null ? 'cancelada' : (LBp.run ? 'sigue' : 'terminada'), clicsTrasSalir: window.__clics - c0, arpSinCambio: localStorage.getItem('arp') === arpA };
    // C · volver y empezar voluntariamente una ronda nueva; no debe cortarla un temporizador viejo
    go('lab'); o.C = { botonInicio: !!document.querySelector('#lb-pgo') };
    ini(); await z(1200); o.C.corre = !!(LBp && LBp.run); go('home');
    // E · salir a los 2 s, volver enseguida y empezar otra: el temporizador viejo no la corta
    go('lab'); ini(); await z(2000); go('home'); go('lab'); ini(); const nueva = LBp; await z(9500);
    o.E = { nuevaSigue: LBp === nueva && LBp.run === true }; await z(1800); o.E.nuevaTermina = LBp === nueva && LBp.run === false; go('home');
    // D · dentro de Music Start y Music Journey (modo sin efectos)
    for (const vista of ['start', 'journey']) {
      const snap = JSON.stringify(S); msOn(); go(vista); LBt = 'pulso'; go('lab'); ini(); taps(2); await z(2500); go(vista); await z(300);
      const can = LBp === null; msOff(); o['D_' + vista] = { cancelada: can, Sigual: JSON.stringify(S) === snap };
    }
    return o;
  });
  await p.close(); return { r, errs };
}
(async () => { const b = await chromium.launch(); for (const f of ['plataforma.html', 'm.html']) { const x = await run(b, f); console.log(f, JSON.stringify(x.r), 'errores', x.errs.length, x.errs.slice(0, 2)); } await b.close(); })();
