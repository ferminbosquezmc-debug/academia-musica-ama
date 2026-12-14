/* AMA-EXP-10.4.3-F2 · Sonido v190 frente a candidata: contextos creados, AC() = núcleo y secuencia de valores sonoros (tono, Laboratorio, cuerda pulsada, piano). Servir en localhost:8766 como plataforma.html y f2.html. La regresión visual es regresion_f1.js con f2.html. */
const { chromium } = require('playwright');
async function run(b, f) {
  const p = await (await b.newContext({ viewport: { width: 375, height: 740 } })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.addInitScript(() => {
    window.__s = { ctx: 0, log: [] };
    const C = window.AudioContext; window.AudioContext = window.webkitAudioContext = new Proxy(C, { construct(t, a) { window.__s.ctx++; return Reflect.construct(t, a); } });
    const d = Object.getOwnPropertyDescriptor(AudioParam.prototype, 'value');
    Object.defineProperty(AudioParam.prototype, 'value', { get: d.get, set(v) { window.__s.log.push(+(+v).toPrecision(12)); d.set.call(this, v); } });
    const o = Object.getOwnPropertyDescriptor(OscillatorNode.prototype, 'type');
    Object.defineProperty(OscillatorNode.prototype, 'type', { get: o.get, set(v) { window.__s.log.push(v); o.set.call(this, v); } });
  });
  await p.goto('http://localhost:8766/' + f); await p.waitForTimeout(800);
  const antes = await p.evaluate(() => window.__s.ctx);
  await p.mouse.click(5, 5);                               // gesto real del estudiante
  const r = await p.evaluate(async () => {
    tone(440, .2, 'sine', .1); tone(261.63, .2, 'triangle', .1);
    for (const m of [40, 45, 52, 60, 64, 69]) lbNote(m, 0, .3);
    for (const m of [23, 28, 40, 64]) viPluck(m, 0, m < 30, .5);
    viPiano(60); await new Promise(r => setTimeout(r, 300));
    const c = AC();
    return { ctx: window.__s.ctx, mismo: AC() === c, nucleo: window.AMA && AMA.son ? AMA.son.contexto() === c : 'sin núcleo', sr: c.sampleRate, estado: c.state, log: window.__s.log };
  });
  await p.close(); return { antes, ...r, errs };
}
(async () => { const b = await chromium.launch(); const a = await run(b, 'plataforma.html'), c = await run(b, 'f2.html');
  for (const [n, x] of [['v190', a], ['F2', c]]) console.log(n, '· contextos al cargar', x.antes, '· tras tocar', x.ctx, '· AC estable', x.mismo, '· AC = núcleo', x.nucleo, '·', x.sr, 'Hz', x.estado, '· valores sonoros', x.log.length, '· errores', x.errs.length);
  console.log('secuencia de valores sonoros idéntica:', JSON.stringify(a.log) === JSON.stringify(c.log));
  await b.close(); })();
