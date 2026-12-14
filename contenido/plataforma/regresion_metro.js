/* AMA-EXP-10.4.4 · Cada metrónomo, v190 frente a candidata: mismos sonidos y tiempos, y señal de audio real después de salir de la pantalla. Servir en localhost:8766 como plataforma.html y m.html. */
// Para cada metrónomo: lo inicia, sale con go('home') y cuenta los sonidos programados después de salir.
const { chromium } = require('playwright');
const FS = ['plataforma.html', process.argv[2] || 'm.html'];
const PRE = () => {
  window.__st = []; const o = AudioScheduledSourceNode.prototype.start;
  AudioScheduledSourceNode.prototype.start = function (w) { const n = this.context.currentTime; window.__st.push({ w: w || n, n, f: this.frequency ? this.frequency.value : 'buf' }); return o.apply(this, arguments); };
  const oc = AudioNode.prototype.connect; window.__taps = [];
  AudioNode.prototype.connect = function (d, ...r) { if (d instanceof AudioDestinationNode) { const c = d.context; if (!c.__tap) { const a = c.createAnalyser(); a.fftSize = 2048; oc.call(a, d); c.__tap = a; window.__taps.push(a); } return oc.call(this, c.__tap, ...r); } return oc.call(this, d, ...r); };
  window.__nivel = () => { let m = 0; const b = new Float32Array(2048); for (const a of window.__taps) { a.getFloatTimeDomainData(b); for (const x of b) m = Math.max(m, Math.abs(x)); } return m; };
  document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '[hidden]:not([hidden=until-found i]){display:none!important}'; document.head.appendChild(s); });
};
const CASOS = {
  practica: async p => { await p.evaluate(() => go('practica')); await p.click('#mgo'); },
  leccion: async p => { await p.evaluate(() => { document.querySelector('#v-practica').insertAdjacentHTML('beforeend', '<div class="mm" id="mmx"><b id="mm-v">60</b><div class="mm-dots"><i></i><i></i><i></i><i></i></div></div>'); MM.bpm = 60; mmStart(); }); },
  mastil: async p => { await p.evaluate(() => { go('practica'); const k = Object.keys(MLCFG).find(k => MLCFG[k].lee); const d = document.createElement('div'); d.innerHTML = mlMastil(k); document.querySelector('#v-practica').appendChild(d); mlIntGo(d.querySelector('.ml')); }); },
  rasgueo: async p => { await p.evaluate(() => { go('practica'); const d = document.createElement('div'); d.innerHTML = rgHtml(Object.keys(RGCFG)[0]); document.querySelector('#v-practica').appendChild(d); }); await p.click('[data-rgx="obs"]'); },
  ritmo: async p => { await p.evaluate(() => { go('practica'); const d = document.createElement('div'); d.innerHTML = rtHtml(Object.keys(RTCFG)[0]); document.querySelector('#v-practica').appendChild(d); }); await p.click('[data-rtx="obs"]'); },
  laboratorio: async p => { await p.evaluate(() => { go('lab'); lbPStart(); }); },
  bateria: async p => { await p.evaluate(() => { go('practica'); const d = document.createElement('div'); d.innerHTML = DRP.player('b1'); document.querySelector('#v-practica').appendChild(d); DRP.mount(d); }); await p.click('.drp-go'); }
};
(async () => {
  const b = await chromium.launch(), R = {};
  for (const F of FS) { const out = R[F] = {};
  for (const [n, fn] of Object.entries(CASOS)) {
    const p = await (await b.newContext({ viewport: { width: 375, height: 740 } })).newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(PRE);
    await p.goto('http://localhost:8766/' + F); await p.waitForTimeout(700); await p.mouse.click(2, 2);
    try { await fn(p); } catch (e) { errs.push('inicio: ' + e.message.split('\n')[0]); }
    await p.waitForTimeout(1500);
    const seq = await p.evaluate(() => { const s = window.__st, w0 = s.length ? s[0].w : 0; return s.map(x => (typeof x.f === 'number' ? Math.round(x.f) : x.f) + '@' + (x.w - w0).toFixed(3)); });
    const t = await p.evaluate(() => { const a = window.__st.length; go('home'); const c = typeof AC === 'function' ? AC() : null; return { a, nav: c ? c.currentTime : 0 }; });
    await p.waitForTimeout(300);
    const niv = await p.evaluate(async () => { const v = []; for (let i = 0; i < 60; i++) { v.push(window.__nivel()); await new Promise(r => setTimeout(r, 45)); } return v; });
    const r = await p.evaluate(nav => ({ total: window.__st.length, despues: window.__st.filter(x => x.w > nav + .05).length }), t.nav);
    out[n] = { antes: t.a, despuesDeSalir: r.despues, errs, seq, niv }; await p.close();
  } }
  const [A, B] = FS.map(f => R[f]);
  for (const n of Object.keys(CASOS)) {
    const sa = A[n].seq, sb = B[n].seq, fa = sa.map(x => x.split('@')[0]).join(), fb = sb.map(x => x.split('@')[0]).join();
    const exact = JSON.stringify(sa) === JSON.stringify(sb);
    const dt = sa.length === sb.length ? Math.max(0, ...sa.map((x, i) => Math.abs(+x.split('@')[1] - +sb[i].split('@')[1]))) : NaN;
    console.log(n.padEnd(12), 'sonidos', sa.length, '/', sb.length, '· mismos sonidos', fa === fb, '· tiempos idénticos', exact, '· desfase máx', isNaN(dt) ? '—' : dt.toFixed(3) + ' s', '· señal tras salir v190', [0,15,30,45,59].map(i=>A[n].niv[i].toFixed(2)).join(' '), '→ nueva', [0,15,30,45,59].map(i=>B[n].niv[i].toFixed(2)).join(' '), '· errores', A[n].errs.length + B[n].errs.length);
  }
  await b.close();
})();
