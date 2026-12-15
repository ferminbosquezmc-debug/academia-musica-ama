/* AMA-EXP-10.5.2 · Pruebas del diccionario musical único. Servir en localhost:8766 la v191 (d0.html) y la candidata (d1.html),
   con las carpetas de láminas publicadas. Uso: node pruebas_diccionario.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
let fallas = 0, ok = 0; const chk = (c, m) => { if (c) ok++; else { fallas++; console.log('✗', m); } };
const textos = []; for (const car of ['guitarra', 'piano', 'bajo', 'bateria', 'canto', 'audio-tecnica']) for (const n of [1, 2, 3]) {
  const d = path.join(R, car, 'nivel-' + n); if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) if (f.endsWith('.md')) textos.push(fs.readFileSync(path.join(d, f), 'utf8')); }
async function pagina(b, f, w) {
  const ctx = await b.newContext({ viewport: { width: w || 375, height: 740 } }), p = await ctx.newPage(), errs = [];
  await p.addInitScript(() => {
    window.__osc = 0; window.__ctx = 0; const AC = window.AudioContext;
    window.AudioContext = function () { window.__ctx++; return new AC(); };
    const o = AC.prototype.createOscillator; AC.prototype.createOscillator = function () { window.__osc++; return o.call(this); };
    document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '[hidden]:not([hidden=until-found i]){display:none!important}'; document.head.appendChild(s); });
  });
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8766/' + f);
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('arp', JSON.stringify({ name: 'Ana', prof: { nombre: 'Ana' }, inst: ['guitarra'], lvl: {} })); });
  await p.reload(); await p.waitForTimeout(900); return { p, errs };
}
(async () => {
  const b = await chromium.launch();
  const viejo = await pagina(b, 'd0.html'), nuevo = await pagina(b, 'd1.html'), p = nuevo.p;
  /* 1 · Los 40 términos íntegros y el Vocabulario de la lección igual */
  const G0 = await viejo.p.evaluate(() => JSON.stringify(GLOSS)), G1 = await p.evaluate(() => JSON.stringify(GLOSS));
  chk(G0 === G1, 'GLOSS cambió'); chk(JSON.parse(G1).length === 40, 'no son 40 términos');
  const voc = pg => pg.evaluate(T => T.map(t => JSON.stringify(glossIn(t)) + glossCard({ t: t.slice(0, 80), o: '', g: t })), textos);
  const V0 = await voc(viejo.p), V1 = await voc(p);
  chk(V0.length === textos.length && V0.every((x, i) => x === V1[i]), 'Vocabulario de la lección distinto');
  console.log('· vocabulario comparado en', textos.length, 'clases');
  /* 2 · Estructura ampliable */
  const E = await p.evaluate(() => {
    const T = AMA.dic.terminos(), K = ['id', 'termino', 'sinonimos', 'categoria', 'carreras', 'nivel', 'definicion', 'clases', 'visual', 'sonoro', 'interactivo', 'relacionados', 'estado', 'pendiente'];
    return { n: T.length, ids: new Set(T.map(x => x.id)).size, campos: T.every(x => K.every(k => k in x) && Object.keys(x).length === K.length),
      vacios: T.every(x => !x.sinonimos.length && !x.clases.length && !x.relacionados.length && x.nivel === ''),
      cats: T.every(x => AMA.dic.CATEGORIAS.includes(x.categoria)), car: T.every(x => x.carreras.every(c => c in AMA.dic.CARRERAS)),
      ids_ok: T.every(x => /^[a-z0-9-]+$/.test(x.id)), estado: T.every(x => x.estado === 'publicada'),
      congelado: Object.isFrozen(AMA.dic), gloss: JSON.stringify(T.map(x => [x.termino, x.definicion])) === JSON.stringify(GLOSS) };
  });
  chk(E.n === 40 && E.ids === 40 && E.ids_ok, 'ids no únicos o no estables'); chk(E.campos, 'faltan campos'); chk(E.vacios, 'campo sin verificar lleno');
  chk(E.cats && E.car && E.estado && E.congelado && E.gloss, 'estructura: ' + JSON.stringify(E));
  chk(await p.evaluate(() => AMA.dic.NOMBRE === 'AMA Music Glossary — Glosario Musical AMA' && [...document.querySelectorAll('#gld summary .grow')].map(x => x.textContent).join() === 'Glosario Musical AMA' && Object.keys(AMA.dic.CARRERAS).join() === 'guitarra,piano,bajo,bateria,canto,audio-tecnica,ia,nivel-4'), 'denominación o clasificación');
  /* 3 · Búsqueda: mismo resultado que la de v191, sin distinción de tildes ni mayúsculas */
  const Q = ['', 'metronomo', 'METRÓNOMO', 'acorde', 'Armonia', 'nota', 'voz', 'gúitarra', 'ritmica', 'pulso', 'zzz', 'la', 'consola'];
  const busq = await p.evaluate(Q => Q.map(q => { const n = nrm(q); return [GLOSS.filter(g => !n || nrm(g[0] + ' ' + g[1]).includes(n)).map(g => g[0]).join('|'), AMA.dic.buscar(q).map(x => x.termino).join('|')]; }), Q);
  busq.forEach((r, i) => chk(r[0] === r[1], 'búsqueda distinta para «' + Q[i] + '»'));
  chk(busq[1][1] === busq[2][1] && busq[1][1].includes('metrónomo'), 'tildes en la búsqueda');
  /* 4 · Filtros */
  const fl = await p.evaluate(() => ({ voz: AMA.dic.buscar('', 'Voz').map(x => x.termino).join(','), at: AMA.dic.buscar('', '', 'audio-tecnica').length,
    gen: AMA.dic.buscar('', '', 'general').length, comb: AMA.dic.buscar('do', 'Armonía', 'general').map(x => x.termino),
    cats: AMA.dic.categorias().length, cars: AMA.dic.carreras() }));
  chk(fl.voz === 'diafragma,registro,resonancia', 'filtro Voz'); chk(fl.at === 5, 'filtro Audio Técnica'); chk(fl.gen === 29, 'filtro generales: ' + fl.gen);
  chk(fl.comb.length > 0 && fl.comb.every(x => x), 'filtro combinado'); chk(fl.cats === 9, 'categorías'); chk(fl.cars.join() === 'guitarra,canto,audio-tecnica,ia', 'carreras del filtro: ' + fl.cars);
  /* 5 · Recursos: láminas publicadas y pertinentes, sonidos y vistas existentes */
  const rec = await p.evaluate(() => AMA.dic.terminos().map(x => ({ id: x.id, v: x.visual.map(s => [s, !!IMGTX[s], gImg('x', s) !== '']), s: x.sonoro.every(k => AMA.dic.sonidos().includes(k)), i: x.interactivo.every(k => AMA.dic.practicas().includes(k)) })));
  for (const x of rec) { chk(x.s && x.i, 'recurso sin motor: ' + x.id); for (const [s, tx, ok2] of x.v) { chk(tx && ok2, 'lámina no publicada: ' + s); chk(fs.existsSync(path.join(R, 'plataforma', s.replace('/img/', '_img/'))) || fs.existsSync(path.join(R, 'plataforma', 'publicada', s)), 'falta archivo ' + s); } }
  const PROT = ['N1_ritmo_silencios', 'N1_ritmo_corcheas', 'AMA_cifrado_letra'];
  chk(!rec.some(x => x.v.some(v => PROT.some(k => v[0].includes(k)))), 'usa una lámina protegida');
  const cuenta = rec.reduce((a, x) => (a.v += x.v.length > 0, a), { v: 0 });
  console.log('· términos con Ver:', cuenta.v, '· con Escuchar:', await p.evaluate(() => AMA.dic.terminos().filter(x => x.sonoro.length).length), '· con Practicar:', await p.evaluate(() => AMA.dic.terminos().filter(x => x.interactivo.length).length));
  /* 6 · Sin reproducción automática */
  await p.evaluate(() => go('biblioteca')); await p.waitForTimeout(300);
  chk(await p.evaluate(() => window.__osc === 0 && !AMA.son.creado()), 'sonó o creó audio sin un toque');
  /* 7 · Biblioteca: búsqueda, filtros y botones */
  await p.fill('#q', 'metronomo'); await p.waitForTimeout(200);
  let bi = await p.evaluate(() => ({ n: $('#gl').querySelectorAll('.gl').length, c: $('#gln').textContent, open: $('#gld').open, sel: document.querySelectorAll('#gld select').length }));
  chk(bi.n === 1 && bi.c === '1 palabras' && bi.open && bi.sel === 2, 'Biblioteca búsqueda ' + JSON.stringify(bi));
  await p.fill('#q', ''); await p.selectOption('#gld select[data-dic-f=cat]', 'Sonido en vivo'); await p.waitForTimeout(200);
  bi = await p.evaluate(() => $('#gl').querySelectorAll('.gl').length); chk(bi === 5, 'Biblioteca filtro categoría: ' + bi);
  await p.selectOption('#gld select[data-dic-f=cat]', ''); await p.selectOption('#gld select[data-dic-f=car]', 'canto'); await p.waitForTimeout(200);
  bi = await p.evaluate(() => $('#gl').querySelectorAll('.gl').length); chk(bi === 3, 'Biblioteca filtro carrera: ' + bi);
  await p.selectOption('#gld select[data-dic-f=car]', ''); await p.evaluate(() => { $('#gld').open = true; }); await p.waitForTimeout(200);
  const tam = await p.evaluate(() => { const r = [...document.querySelectorAll('#gld select, #gld .dic-b')].map(e => e.getBoundingClientRect()); return { n: r.length, min: Math.min(...r.map(x => Math.min(x.height, x.width))) }; });
  chk(tam.n > 40 && tam.min >= 44, 'controles menores de 44 px: ' + JSON.stringify(tam));
  // Ver
  await p.click('[data-dic-ver=acorde]'); await p.waitForTimeout(300);
  const vi = await p.evaluate(() => { const v = document.querySelector('[data-dic=acorde] .dic-v'), i = v.querySelector('img'); return { vis: !v.hidden, alt: i && i.alt, src: i && i.getAttribute('src'), w: i && i.getBoundingClientRect().width, ok: i && i.complete && i.naturalWidth > 0, exp: document.querySelector('[data-dic-ver=acorde]').getAttribute('aria-expanded') }; });
  chk(vi.vis && vi.alt && vi.src === 'piano/img/P1_acorde_C.svg' && vi.ok && vi.w <= 375 && vi.exp === 'true', 'Ver ' + JSON.stringify(vi));
  await p.click('[data-dic-ver=acorde]'); chk(await p.evaluate(() => document.querySelector('[data-dic=acorde] .dic-v').hidden), 'Ver no se cierra');
  // Escuchar: un solo sonido a la vez, segundo toque detiene
  await p.click('[data-dic-son=escala]'); await p.waitForTimeout(150);
  const s1 = await p.evaluate(() => ({ osc: window.__osc, act: AMA.metro.activo() }));
  chk(s1.osc === 8 && s1.act === 'diccionario', 'Escuchar escala ' + JSON.stringify(s1));
  await p.evaluate(() => { window.__des = 0; const d = GainNode.prototype.disconnect; GainNode.prototype.disconnect = function () { window.__des++; return d.apply(this, arguments); }; });
  await p.click('[data-dic-son=acorde]'); await p.waitForTimeout(150);
  const s2 = await p.evaluate(() => ({ osc: window.__osc, des: window.__des }));
  chk(s2.osc === 11 && s2.des >= 1, 'el sonido anterior no se cortó ' + JSON.stringify(s2));
  await p.click('[data-dic-son=acorde]'); await p.waitForTimeout(150);
  chk(await p.evaluate(() => window.__osc === 11), 'el segundo toque no detuvo');
  // Con el metrónomo de Practicar sonando, Escuchar lo detiene
  await p.evaluate(() => { window.__met = 0; AMA.metro.empieza('practica', () => { window.__met++; }); });
  await p.click('[data-dic-son=pulso]'); await p.waitForTimeout(150);
  chk(await p.evaluate(() => window.__met === 1 && window.__osc === 15), 'sonidos simultáneos con otra herramienta');
  // Practicar
  await p.click('[data-dic-go=practica]'); await p.waitForTimeout(300);
  chk(await p.evaluate(() => !$('#v-practica').hidden && $('#v-biblioteca').hidden && AMA.metro.activo() === null), 'Practicar no abre el metrónomo');
  /* 8 · Music Start usa la misma búsqueda y filtros */
  await p.evaluate(() => { MS.sp = 3; go('start'); }); await p.waitForTimeout(400);
  const ms0 = await p.evaluate(() => !!document.getElementById('ms-q'));
  if (ms0) {
    await p.fill('#ms-q', 'ACORDE'); await p.waitForTimeout(200);
    const ms = await p.evaluate(() => ({ t: [...document.querySelectorAll('#ms-gl .gl b')].map(x => x.textContent).join('|'), c: document.getElementById('ms-gln').textContent, sel: document.querySelectorAll('.ms-gl select').length, ref: AMA.dic.buscar('acorde').map(x => x.termino).join('|') }));
    chk(ms.t === ms.ref && ms.c === ms.ref.split('|').length + ' palabras' && ms.sel === 2, 'Music Start búsqueda ' + JSON.stringify(ms));
    await p.selectOption('.ms-gl select[data-dic-f=cat]', 'Armonía'); await p.waitForTimeout(200);
    const m2 = await p.evaluate(() => [...document.querySelectorAll('#ms-gl .gl b')].map(x => x.textContent).join('|'));
    chk(m2 === await p.evaluate(() => AMA.dic.buscar('acorde', 'Armonía').map(x => x.termino).join('|')), 'Music Start filtro');
    chk(await p.evaluate(() => document.documentElement.scrollWidth <= 375), 'Music Start desborda 375 px');
  } else chk(false, 'Music Start sin buscador');
  /* 9 · 375 px y A / A+ / A++ */
  for (const fz of [0, 1, 2]) {
    await p.evaluate(fz => { S.fz = fz; plFz(); go('biblioteca'); $('#gld').open = true; document.querySelectorAll('[data-dic-ver]').forEach(b => { if (b.getAttribute('aria-expanded') !== 'true') b.click(); }); }, fz);
    await p.waitForTimeout(500);
    const o = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, corte: [...document.querySelectorAll('#gld .gl, #gld select, #gld .dic-b, #gld img')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible').length }));
    chk(o.sw <= o.cw + 1 && o.corte === 0, 'desborde con A' + '+'.repeat(fz) + ' ' + JSON.stringify(o));
  }
  await p.evaluate(() => { S.fz = 0; plFz(); });
  /* 10 · Teclado: los controles se alcanzan con Tab */
  chk(await p.evaluate(() => [...document.querySelectorAll('#gld select, #gld .dic-b')].every(e => e.tabIndex >= 0)), 'controles fuera del orden de Tab');
  /* 11 · Consola */
  chk(nuevo.errs.length === 0, 'errores de consola: ' + nuevo.errs.join(' | '));
  await b.close();
  console.log((fallas ? '✗ ' : '✓ ') + ok + '/' + (ok + fallas) + ' pruebas');
  process.exit(fallas ? 1 : 0);
})();
