/* AMA-EXP-10.4.4 · Rango y paso de BPM, pulsos medidos, puntos visuales, un solo metrónomo a la vez y detención al salir, en la v190 y en la candidata. */
const { chromium } = require('playwright');
async function run(b, f) {
  const p = await (await b.newContext({ viewport: { width: 375, height: 740 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(() => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '[hidden]:not([hidden=until-found i]){display:none!important}'; document.head.appendChild(s); }); });
  await p.goto('http://localhost:8766/' + f); await p.waitForTimeout(700); await p.mouse.click(2, 2);
  const r = await p.evaluate(async () => {
    const z = ms => new Promise(r => setTimeout(r, ms)), o = {};
    // Práctica: rango y paso
    go('practica'); setBpm(250); o.max = bpm; setBpm(10); o.min = bpm; setBpm(80); document.querySelector('#m\\+').click(); o.mas5 = bpm; document.querySelector('#m-').click(); document.querySelector('#m-').click(); o.menos5 = bpm;
    o.rng = [document.querySelector('#rng').min, document.querySelector('#rng').max, document.querySelector('#rng').step];
    // Práctica: pulsos medidos y puntos visuales
    const T = [], D = []; const ot = window.tone; window.tone = function (f) { T.push([performance.now(), f]); D.push([...document.querySelectorAll('#dots i')].findIndex(d => d.classList.contains('on'))); return ot.apply(this, arguments); };
    setBpm(120); document.querySelector('#mgo').click(); await z(2100); setBpm(240); await z(1100); document.querySelector('#mgo').click();
    window.tone = ot; const iv = T.slice(1).map((x, i) => Math.round(x[0] - T[i][0]));
    o.prac = { pulsos: T.length, frec: T.map(x => x[1]).join(), int120: iv.slice(1, 4), int200: iv.slice(-3), boton: document.querySelector('#mgo').textContent, puntos: [...document.querySelectorAll('#dots i.on')].length };
    o.puntosAntes = D.slice(0, 6).join();
    // Clase: rango
    MM.bpm = 60; mmSet(300); o.mmMax = MM.bpm; mmSet(5); o.mmMin = MM.bpm;
    // Exclusividad
    const est = () => ({ practica: !!mt, clase: !!MM.t, bateria: !!document.querySelector('.drp-go[aria-pressed="true"]') });
    document.querySelector('#v-practica').insertAdjacentHTML('beforeend', '<div class="mm"><b id="mm-v">60</b><div class="mm-dots"><i></i><i></i><i></i><i></i></div><button data-mm="go">x</button></div>');
    document.querySelector('#mgo').click(); mmStart(); o.ex1 = est(); mmStop();
    const d = document.createElement('div'); d.innerHTML = DRP.player('b1'); document.querySelector('#v-practica').appendChild(d); DRP.mount(d);
    document.querySelector('#mgo').click(); d.querySelector('.drp-go').click(); await z(200); o.ex2 = est();
    document.querySelector('#mgo').click(); await z(100); o.ex3 = est();
    go('home'); await z(100); o.salir = est();
    return o;
  });
  await p.close(); return { r, errs };
}
(async () => { const b = await chromium.launch(); for (const f of ['plataforma.html', 'm.html']) { const x = await run(b, f); console.log(f, JSON.stringify(x.r), 'errores', x.errs.length, x.errs.slice(0, 2)); } await b.close(); })();
