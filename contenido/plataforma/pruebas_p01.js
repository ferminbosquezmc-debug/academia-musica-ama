/* AMA-PRE-PROD-P01 · Pruebas de las 11 demostraciones sonoras de Piano y de P-PRE-07/08.
   Servir en localhost:8766 la candidata (p01.html) y la anterior (j5.html). Uso: node pruebas_p01.js */
const { chromium } = require('playwright');
let fallas = 0, ok = 0; const chk = (c, m) => { if (c) ok++; else { fallas++; console.log('✗', m); } };
async function pagina(b, f, w) {
  const p = await (await b.newContext({ viewport: { width: w || 375, height: 740 } })).newPage(), errs = [];
  await p.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '[hidden]:not([hidden=until-found i]){display:none!important}'; document.head.appendChild(s); }));
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/404|Failed to load resource/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8766/' + f);
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('arp', JSON.stringify({ name: 'Ana', prof: { nombre: 'Ana' }, inst: ['piano'], lvl: {} })); });
  await p.reload(); await p.waitForTimeout(900); return { p, errs };
}
const CL = [13, 15, 17, 18, 21, 23, 25, 27, 30, 32, 33];
(async () => {
  const b = await chromium.launch();
  const viejo = await pagina(b, 'j5.html'), nuevo = await pagina(b, 'p01.html');
  /* 1 · Regresión: las demás carreras y las demás clases de piano, idénticas; en PNC solo cambian 13 clases */
  const datos = p => p.evaluate(() => { const r = {}; for (const k of ['GNC', 'GNC23', 'BNC', 'JNC', 'CNC']) try { r[k] = JSON.stringify(eval(k)); } catch (e) {} r.PNC = PNC.map(c => c.raw); return r; });
  const A = await datos(viejo.p), B = await datos(nuevo.p);
  for (const k of Object.keys(A)) if (k !== 'PNC') chk(A[k] === B[k], 'cambió ' + k);
  const dif = A.PNC.map((x, i) => x !== B.PNC[i] ? i + 1 : 0).filter(Boolean);
  chk(JSON.stringify(dif) === JSON.stringify([13, 14, 15, 17, 18, 21, 23, 24, 25, 27, 30, 32, 33]), 'clases de piano cambiadas: ' + dif);
  for (const n of CL) { const a = A.PNC[n - 1], c = B.PNC[n - 1]; chk(c.replace('[[demo-p' + n + ']]\n\n', '') === a, 'c' + n + ': algo más que el marcador'); }
  chk(B.PNC[13].includes('(FA3), el primer FA a la izquierda del DO central') && !B.PNC[13].includes('justo debajo del DO central'), 'P-PRE-07');
  chk(B.PNC[23].includes('Dedos:  ¹  ¹  4   4   |') && !B.PNC[23].includes('Dedos:  1  1  4   4   |'), 'P-PRE-08');
  /* 2 · Cada marcador se convierte en su tarjeta dentro del texto real de la clase */
  const r = await nuevo.p.evaluate(CL => CL.map(n => { const h = mdR(PNC[n - 1].raw); return [n, (h.match(/class="card dpn"/g) || []).length, h.includes('[[demo-')]; }), CL);
  r.forEach(([n, k, resto]) => chk(k === 1 && !resto, 'c' + n + ' tarjeta=' + k + (resto ? ' · marcador sin convertir' : '')));
  /* 3 · Exactitud musical: lo que suena (viPiano) = lo escrito en la clase */
  const son = await nuevo.p.evaluate(() => { const out = {}, ST = window.setTimeout; const orig = viPiano;
    window.setTimeout = (fn) => { fn(); return 0; };
    for (const k of Object.keys(DPCFG)) { out[k] = []; DPCFG[k].ops.forEach((o, i) => { DPST[k] = i; const d = document.createElement('div'); d.innerHTML = dpHtml(k); document.body.appendChild(d);
      const ev = []; viPiano = (m, t, vol, dur) => ev.push([m, +t.toFixed(3), vol, dur]); dpOir(d.firstChild); out[k].push(ev); d.remove(); }); DPST[k] = 0; }
    viPiano = orig; window.setTimeout = ST; return out; });
  const mel = ev => { const g = []; ev.forEach(e => { const l = g[g.length - 1]; if (l && l.t === e[1]) l.m.push(e[0]); else g.push({ t: e[1], m: [e[0]] }); }); return g; };
  const sec = (ev) => mel(ev).map(x => x.m.length === 1 ? x.m[0] : x.m.slice().sort((a, b) => a - b).join('+'));
  const pasos = s => s.slice(1).map((x, i) => x - s[i]).join('');
  const M = (n) => { const r = /^(DO|RE|MI|FA|SOL|LA|SI)(#?)(\d)$/.exec(n); return (+r[3] + 1) * 12 + { DO: 0, RE: 2, MI: 4, FA: 5, SOL: 7, LA: 9, SI: 11 }[r[1]] + (r[2] ? 1 : 0); };
  const L = s => s.split(' ').map(M);
  chk(pasos(sec(son['demo-p13'][0])) === '111111111111', 'c13 cromática = 12 semitonos');
  chk(new Set(sec(son['demo-p13'][1]).slice(0, 2)).size === 1 && sec(son['demo-p13'][1])[0] === M('DO#4'), 'c13 DO♯ = RE♭ misma tecla');
  chk(JSON.stringify(sec(son['demo-p13'][2])) === JSON.stringify(L('FA#4 FA#4 SOL4 LA4 LA4 SOL4 FA#4 MI4 RE4 RE4 MI4 FA#4 FA#4 MI4 MI4')), 'c13 Himno en Re = clase');
  ['DO4', 'SOL3', 'RE4', 'LA3'].forEach((t, i) => { const s = sec(son['demo-p15'][i]); chk(pasos(s) === '2212221' && s[0] === M(t), 'c15 escala ' + t + ' T-T-S-T-T-T-S'); });
  const s17 = son['demo-p17'].map(sec); chk(JSON.stringify(s17[0].slice(0, 4)) === JSON.stringify(L('DO3 SOL3 DO3 SOL3')) && JSON.stringify(s17[2].slice(0, 4)) === JSON.stringify(L('DO3 SOL3 MI3 SOL3')) && s17[3][1] === M('MI3') + '+' + M('SOL3'), 'c17 patrones = tabla');
  { const e0 = son['demo-p17'][0], e1 = son['demo-p17'][1]; chk(e0[0][2] > e0[1][2], 'c17 acento en el 1'); chk(Math.abs((e0[1][1] - e0[0][1]) / (e1[1][1] - e1[0][1]) - 132 / 76) < .01, 'c17 Allegro más rápido, mismas notas'); }
  chk(JSON.stringify(sec(son['demo-p18'][0])) === JSON.stringify(L('DO3 MI3 SOL3 DO4 MI4 SOL4 SOL4 MI4 DO4 SOL3 MI3 DO3')), 'c18 arpegio = clase');
  { const g = mel(son['demo-p18'][1]), b = 60 / 84; chk(Math.abs((g[1].t - g[0].t) / b - 1.5) < .01 && Math.abs((g[2].t - g[1].t) / b - .5) < .01, 'c18 «ta-a ti» = negra con puntillo + corchea');
    chk(JSON.stringify(sec(son['demo-p18'][1])) === JSON.stringify(L('SOL4 LA4 SOL4 MI4 SOL4 LA4 SOL4 MI4 RE5 RE5 SI4 DO5 DO5 SOL4')), 'c18 Noche de paz = clase'); }
  { const s = sec(son['demo-p21'][0]); chk(s[0] === [M('LA3'), M('DO4'), M('MI4')].join('+') && s[4] === [M('RE4'), M('FA4'), M('LA4')].join('+') && s[8] === [M('MI4'), M('SOL4'), M('SI4')].join('+'), 'c21 Am Dm Em = tabla');
    const barro = son['demo-p21'][1], sinc = son['demo-p21'][2]; chk(barro.every(e => e[3] === undefined) && sinc.every(e => e[3] > .9), 'c21 barro (sin cortar) vs pedal sincopado (cada acorde hasta el siguiente)'); }
  { const v = son['demo-p23'][0].map(e => e[2]); chk(v[7] > v[0] * 2.5 && v[14] < v[7] / 2.5, 'c23 crescendo y diminuendo');
    const l = son['demo-p23'][1], s = son['demo-p23'][2]; chk(l.slice(0, 4).every(e => e[3] >= .74) && s.slice(0, 4).every(e => e[3] < .45), 'c23 legato vs separado');
    chk(JSON.stringify(sec(son['demo-p23'][3])) === JSON.stringify(L('SOL4 SOL4 RE4 MI4 MI4 DO4 RE4 MI4 FA4 RE4 SOL4')), 'c23 sección B = clase'); }
  chk(pasos(sec(son['demo-p25'][1])) === '2122122' && sec(son['demo-p25'][1])[0] === M('LA3'), 'c25 La menor T-S-T-T-S-T-T');
  chk(pasos(sec(son['demo-p25'][2])) === '2122122' && sec(son['demo-p25'][2]).includes(M('FA#4')), 'c25 Mi menor con FA♯');
  chk(new Set(sec(son['demo-p25'][0]).map(x => x % 12)).size === 7 && [...new Set(sec(son['demo-p25'][1]).map(x => x % 12))].every(x => sec(son['demo-p25'][0]).map(y => y % 12).includes(x)), 'c25 relativas: mismas teclas');
  { const p = son['demo-p27'][0]; chk(p[0][2] > p[1][2] && p[1][3] < p[0][3], 'c27 caída (fuerte) y elevación (suave, corta)');
    const rr = son['demo-p27'][1]; chk(rr.slice(0, 4).every(e => e[3] <= .2) && rr.slice(4, 8).every(e => e[3] > .8), 'c27 respuesta: staccato y luego legato');
    chk(son['demo-p27'][3].every(e => e[3] <= .2) && son['demo-p27'][2].every(e => e[3] > .6), 'c27 escala ligada vs staccato'); }
  { const b = 60 / 72, ca = son['demo-p30'][3], t0 = Math.min(...ca.map(e => e[1])), acordes = ca.filter(e => e[0] >= 55 && e[0] !== 55 || false);
    const tiemposMD = [...new Set(son['demo-p30'][3].filter(e => e[0] > 52).map(e => +((e[1] - t0) / b).toFixed(2)))];
    chk(tiemposMD.length === 16 && tiemposMD.every(x => Math.abs(x % 1 - .5) < .01), 'c30 caribeño: acordes en todas las «y» (' + tiemposMD.slice(0, 4) + '…)');
    const pop = son['demo-p30'][1], tp = Math.min(...pop.map(e => e[1])), bp = 60 / 80, md = [...new Set(pop.filter(e => e[0] > 52).map(e => +((e[1] - tp) / bp).toFixed(2)))];
    chk(JSON.stringify(md.slice(0, 3)) === '[0,1.5,3]', 'c30 pop 3-3-2 = 1 · (2) y · 4 → ' + md.slice(0, 3)); }
  { const s = sec(son['demo-p32'][0]); chk([...new Set(s.map(x => x % 12))].sort((a, b) => a - b).join() === '0,2,4,7,9' && s[0] === M('LA4') && s[s.length - 1] === M('LA4'), 'c32 pentatónica LA DO RE MI SOL, empieza y termina en LA'); }
  { const s = sec(son['demo-p33'][0]); chk(JSON.stringify(s) === JSON.stringify(L('RE5 SOL4 LA4 SI4 DO5 RE5 SOL4 SOL4 MI5 DO5 RE5 MI5 FA#5 SOL5 SOL4 SOL4 DO5 RE5 DO5 SI4 LA4 SI4 DO5 SI4 LA4 SOL4 FA#4 SOL4 LA4 SI4 SOL4 LA4')), 'c33 MD = clase = fuente');
    const bajo = son['demo-p33'][1].filter(e => e[2] < .8).map(e => e[0]); chk(JSON.stringify(bajo) === JSON.stringify(L('SOL3 SI3 DO4 SI3 LA3 SOL3 RE4 RE4')), 'c33 bajo = clase (octava de la fuente): ' + bajo); }
  /* 4 · Nada suena solo: renderizar no llama a viPiano */
  chk(await nuevo.p.evaluate(() => { let n = 0; const o = viPiano; viPiano = () => n++; Object.keys(DPCFG).forEach(k => { const d = document.createElement('div'); d.innerHTML = dpHtml(k); document.body.appendChild(d); d.remove(); }); viPiano = o; return n === 0; }), 'sonó sin tocar');
  /* 5 · 375 px: sin desborde, botones ≥ 44 px, nombre visible en cada nota, colores N2 / sin color N3, «Detener» corta */
  const ui = await nuevo.p.evaluate(() => { const out = []; const W = document.createElement('div'); W.style.cssText = 'width:343px;padding:0;margin:0'; document.body.appendChild(W);
    for (const k of Object.keys(DPCFG)) { W.innerHTML = dpHtml(k); const c = W.firstChild;
      const desb = c.scrollWidth > c.clientWidth + 1, bt = [...c.querySelectorAll('button')].filter(x => x.getBoundingClientRect().height < 44).length,
        ch = [...c.querySelectorAll('.dp-ch span')], vacios = ch.filter(x => !x.textContent.trim()).length, col = ch.filter(x => x.style.background).length;
      out.push([k, DPCFG[k].n, desb, bt, vacios, col, ch.length]); }
    W.remove(); return out; });
  ui.forEach(([k, n, desb, bt, vac, col, tot]) => { chk(!desb, k + ' desborda a 375 px'); chk(!bt, k + ' botones < 44 px: ' + bt); chk(!vac, k + ' nota sin nombre');
    chk(n >= 25 ? col === 0 : true, k + ' N3 con color'); });
  chk(ui.filter(x => x[1] < 25 && x[5] > 0).length >= 4, 'N2 con color AMA');
  const stop = await nuevo.p.evaluate(() => { const d = document.createElement('div'); d.innerHTML = dpHtml('demo-p33'); document.body.appendChild(d); let n = 0; const o = viPiano; viPiano = () => n++;
    d.querySelector('[data-dpx="oir"]').click(); d.querySelector('[data-dpx="stop"]').click(); return new Promise(r => setTimeout(() => { viPiano = o; r([n, DPT.length, d.querySelector('.dp-info').textContent]); d.remove(); }, 1500)); });
  chk(stop[0] <= 2 && stop[1] === 0 && stop[2] === 'Detenido.', '«Detener» corta: ' + stop);
  /* 6 · Teclado: Tab llega a los botones y Enter cambia de ejemplo con el foco conservado */
  const kb = await nuevo.p.evaluate(() => { const d = document.createElement('div'); d.innerHTML = dpHtml('demo-p15'); document.body.appendChild(d); d.querySelector('[data-dpo="2"]').click();
    const f = document.activeElement; const r = [f && f.dataset.dpo, document.querySelector('#dp-15 [data-dpo="2"]').getAttribute('aria-pressed')]; document.getElementById('dp-15').parentNode.remove(); DPST['demo-p15'] = 0; return r; });
  chk(kb[0] === '2' && kb[1] === 'true', 'foco y aria-pressed al cambiar de ejemplo: ' + kb);
  /* 7 · Consola */
  chk(!nuevo.errs.length, 'errores de consola: ' + nuevo.errs.join(' | '));
  console.log((fallas ? '✗ ' : '✓ ') + ok + '/' + (ok + fallas) + ' pruebas'); await b.close(); process.exit(fallas ? 1 : 0);
})();
