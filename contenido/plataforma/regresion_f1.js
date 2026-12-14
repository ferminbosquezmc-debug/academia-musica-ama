/* AMA-EXP-10.4.3-F1 · Regresión en navegador v190 frente a candidata (13 vistas, instrumento virtual, viFB, todos los mástiles, tablas). Servir ambas en localhost:8766 como plataforma.html y f1.html. */
const { chromium } = require('playwright'), crypto = require('crypto');
const h = s => crypto.createHash('sha256').update(String(s)).digest('hex').slice(0, 10);
async function run(b, f) {
  const p = await (await b.newContext({ viewport: { width: 375, height: 740 } })).newPage(), errs = [];
  await p.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '[hidden]:not([hidden=until-found i]){display:none!important}'; document.head.appendChild(s); }));
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8766/' + f);
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('arp', JSON.stringify({ name: 'Ana', prof: { nombre: 'Ana' }, inst: ['guitarra'], lvl: {} })); });
  await p.reload(); await p.waitForTimeout(900); const out = {};
  for (const v of ['home', 'clases', 'practica', 'biblioteca', 'perfil', 'lab', 'pistas', 'vinst', 'start', 'port', 'score', 'alab']) {
    await p.evaluate(v => { try { go(v) } catch (e) {} }, v); await p.waitForTimeout(250);
    out['vista ' + v] = await p.evaluate(v => { const e = document.getElementById('v-' + v); return e ? e.innerHTML : 'X'; }, v);
  }
  for (const car of ['guitarra', 'bajo', 'piano']) for (const b5 of [false, true]) {
    out['vinst ' + car + b5] = await p.evaluate(([car, b5]) => { VIb5 = b5; VIsel = car; ADMS = true; viView(); return document.getElementById('v-vinst').innerHTML; }, [car, b5]);
  }
  out.fb = await p.evaluate(() => { const r = []; for (const b5 of [0, 1]) { VIb5 = !!b5; for (const car of ['guitarra', 'bajo']) for (const show of [undefined, 'nat', 'all']) r.push(viFB(car, show ? { show } : null)); } return JSON.stringify(r); });
  out.mastiles = await p.evaluate(() => JSON.stringify(Object.keys(MLCFG).map(k => { try { return k + ':' + mlMastil(k) } catch (e) { return k + ' ERROR ' + e.message } })));
  out.funciones = await p.evaluate(() => { const r = []; for (let m = -24; m <= 140; m++) r.push(lbF(m), viName(m).join('/'), lbNm(m)); return JSON.stringify([r, NCOL, NTXT, typeof nc === 'function' ? ['Do', 'Fa♯', 'Si♭', 'X'].map(nc) : 0]); });
  await p.close(); return { out, errs };
}
(async () => { const b = await chromium.launch(); const a = await run(b, 'plataforma.html'), c = await run(b, 'f1.html');
  const ks = Object.keys(a.out), dif = ks.filter(k => a.out[k] !== c.out[k]);
  console.log('comparaciones:', ks.length, '· diferencias:', dif.length ? dif : 0, '· errores v190:', a.errs.length, '· errores F1:', c.errs.length);
  console.log('mástiles:', JSON.parse(a.out.mastiles).length, '· con error:', JSON.parse(c.out.mastiles).filter(x => x.includes(' ERROR ')).length, '· tamaño svg viFB', a.out.fb.length);
  dif.forEach(k => { let i = 0; while (a.out[k][i] === c.out[k][i]) i++; console.log(k, '\nA:', a.out[k].slice(i - 80, i + 120), '\nB:', c.out[k].slice(i - 80, i + 120)); });
  [...new Set(a.errs.concat(c.errs))].slice(0, 5).forEach(e => console.log('ERR', e.slice(0, 200)));
  await b.close(); })();
