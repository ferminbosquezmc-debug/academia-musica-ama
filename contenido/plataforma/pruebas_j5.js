/* AMA-EXP-10.4.5 · Pruebas del mástil de bajo en N1–N3. Servir en localhost:8766 la candidata (j5.html) y la anterior (m.html). */
const { chromium } = require('playwright');
const NUEVOS = ['j9', 'j17', 'j20', 'j20b', 'j22', 'j23', 'j25a', 'j25', 'j27', 'j28', 'j28b', 'j32', 'j32b', 'j34'].map(k => 'mastil-' + k);
const CLASES = { 9: ['j9'], 17: ['j17'], 20: ['j20', 'j20b'], 22: ['j22'], 23: ['j23'], 25: ['j25a', 'j25'], 27: ['j27'], 28: ['j28', 'j28b'], 32: ['j32', 'j32b'], 34: ['j34'] };
let fallas = 0, ok = 0; const chk = (c, m) => { if (c) ok++; else { fallas++; console.log('✗', m); } };
async function pagina(b, f, w) {
  const p = await (await b.newContext({ viewport: { width: w || 375, height: 740 } })).newPage(), errs = [];
  await p.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '[hidden]:not([hidden=until-found i]){display:none!important}'; document.head.appendChild(s); }));
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8766/' + f);
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('arp', JSON.stringify({ name: 'Ana', prof: { nombre: 'Ana' }, inst: ['bajo'], lvl: {} })); });
  await p.reload(); await p.waitForTimeout(900); return { p, errs };
}
(async () => {
  const b = await chromium.launch();
  /* 1 · Regresión: los 32 mástiles anteriores y el diapasón de siempre, igual que antes */
  const viejo = await pagina(b, 'm.html'), nuevo = await pagina(b, 'j5.html');
  const dump = p => p.evaluate(() => { const r = {}; for (const k of Object.keys(MLCFG)) { localStorage.removeItem('ml'); r[k] = mlMastil(k); }
    for (const b5 of [0, 1]) { VIb5 = !!b5; for (const car of ['guitarra', 'bajo']) for (const show of [undefined, 'nat', 'all']) for (const F of [undefined, 3, 5, 8, 12]) r['fb' + b5 + car + show + F] = viFB(car, Object.assign(show ? { show } : {}, F ? { F } : {})); }
    return r; });
  const A = await dump(viejo.p), B = await dump(nuevo.p);
  const viejas = Object.keys(A);
  chk(viejas.filter(k => k.startsWith('mastil') || k.startsWith('teclado')).length === 32, 'esperaba 32 mástiles anteriores, hay ' + viejas.length);
  for (const k of viejas) chk(A[k] === B[k], 'regresión en ' + k);
  chk(NUEVOS.every(k => B[k] && !A[k]), 'faltan mástiles nuevos');
  /* 2 · Exactitud musical: afinación, cada cuerda y traste usado, frecuencia, nombre, color, escrita/sonora */
  const r = await nuevo.p.evaluate(NUEVOS => {
    const out = [], I = AMA.mus.instrumento('bajo5');
    out.push(['afinación B0 E1 A1 D2 G2', JSON.stringify(MLBJ) === JSON.stringify([43, 38, 33, 28, 23]) && JSON.stringify(I.cuerdas) === JSON.stringify(MLBJ)
      && [23, 28, 33, 38, 43].map(m => AMA.mus.nombre(m, { grafia: 'cifrado' }) + (Math.floor(m / 12) - 1)).join(' ') === 'B0 E1 A1 D2 G2']);
    MLINST = 'b'; let n = 0, bad = [];
    for (let s = 1; s <= 5; s++) for (let f = 0; f <= 15; f++) { const p = mlPos(s, f), m = AMA.mus.traste('bajo5', s, f); n++;
      if (p.m !== m || Math.abs(p.hz - AMA.mus.frec(m)) > 1e-9 || p.n !== AMA.mus.nombre(m).toLowerCase() && p.n.toUpperCase() !== AMA.mus.nombre(m).toUpperCase() || AMA.mus.escritaDe('bajo5', m) !== m + 12) bad.push(s + ',' + f); }
    out.push(['80 posiciones (5 cuerdas × trastes 0–15) = núcleo', !bad.length, bad.join(' ')]);
    for (const k of NUEVOS) { const c = MLCFG[k], d = document.createElement('div'); localStorage.removeItem('ml'); d.innerHTML = mlMastil(k); document.body.appendChild(d);
      const svg = d.querySelector('svg'), act = [...svg.querySelectorAll('rect[data-vf]')].map(x => x.dataset.vf);
      out.push([k + ' posiciones = only', JSON.stringify(act.slice().sort()) === JSON.stringify(c.only.slice().sort()), act.length + '/' + c.only.length]);
      out.push([k + ' trastes dentro de F', c.only.every(x => +x.split(',')[1] <= c.F) && (c.seq || []).every(([s, f]) => c.only.includes(s + ',' + f))]);
      /* sonido = imagen: tocar cada posición llama a viPluck con su altura sonora */
      const orig = viPluck, oidas = []; viPluck = (m, t, bass) => { oidas.push([m, bass]); };
      for (const x of act) { const el = svg.querySelector('[data-vf="' + x + '"]'); const [s, f] = x.split(',').map(Number); oidas.length = 0;
        try { mlToca(svg, s, f); } catch (e) { out.push([k + ' toca ' + x, false, e.message]); }
        if (!(oidas.length === 1 && oidas[0][0] === AMA.mus.traste('bajo5', s, f) && oidas[0][1] !== false || oidas.length === 1 && MLINST === 'b' && oidas[0][0] === AMA.mus.traste('bajo5', s, f))) out.push([k + ' sonido ' + x, false, JSON.stringify(oidas)]);
        const txt = d.querySelector('.ml-info').innerHTML, m = AMA.mus.traste('bajo5', s, f), N = AMA.mus.nombre(m).toUpperCase();
        if (c.escr && !txt.includes('Se escribe ' + N + (Math.floor((m + 12) / 12) - 1) + ' · suena ' + N + (Math.floor(m / 12) - 1))) out.push([k + ' escrita/sonora ' + x, false, txt]); }
      viPluck = orig;
      /* nombres en la vista con nombres (el botón de la clase): cada posición muestra su nombre; los sostenidos, si el botón los incluye */
      const st = mlSt(k), on = c.dedo ? (c.verOn || 'nat') : 'nat'; st.ver = on; d.innerHTML = mlMastil(k); const vis = d.querySelector('svg').textContent.toUpperCase();
      const malos = c.only.filter(x => { const [s, f] = x.split(',').map(Number), nm = AMA.mus.nombre(AMA.mus.traste('bajo5', s, f)).toUpperCase(); return (!/[♯♭]/.test(nm) || on === 'all') && !vis.includes(nm); });
      out.push([k + ' nombres visibles (' + on + ')', !malos.length, malos.join(' ')]);
      delete st.ver; d.innerHTML = mlMastil(k);
      if (c.ver0 === 'none') out.push([k + ' N3 empieza sin nombres', !/>(DO|RE|MI|FA|SOL|LA|SI)</.test(d.querySelector('svg').outerHTML.replace(/<text[^>]*class="vi-sl[^>]*>[^<]*</g, ''))]);
      d.remove(); }
    return out; }, NUEVOS);
  for (const [m, c, x] of r) chk(c, m + (x ? ' · ' + x : ''));
  /* 3 · Colores oficiales: el diapasón pinta cada posición con AMA.mus.COLOR de su nota */
  const col = await nuevo.p.evaluate(() => { MLINST = 'b'; const d = document.createElement('div'); localStorage.removeItem('ml'); d.innerHTML = mlMastil('mastil-j22'); document.body.appendChild(d);
    const svg = d.querySelector('svg'), fills = new Set([...svg.querySelectorAll('circle,rect')].map(x => (x.getAttribute('fill') || '').toLowerCase()));
    const esper = [...new Set(MLCFG['mastil-j22'].only.map(x => { const [s, f] = x.split(',').map(Number); return (AMA.mus.COLOR[mlPos(s, f).n] || '').toLowerCase(); }))];
    d.remove(); return esper.filter(c => c && !fills.has(c)); });
  chk(!col.length, 'colores oficiales ausentes en j22: ' + col.join(' '));
  /* 4 · Secuencias de patrones y escalas: suben nota a nota */
  const sube = await nuevo.p.evaluate(() => ['j17', 'j20', 'j20b', 'j25', 'j25a', 'j27', 'j28b', 'j32', 'j32b'].filter(k => { const s = MLCFG['mastil-' + k].seq.map(([a, f]) => MLBJ[a - 1] + f); return !s.every((m, i) => !i || m > s[i - 1]); }));
  chk(!sube.length, 'secuencias que no suben: ' + sube);
  /* 5 · «Encuentra la nota» con cualquier posición (j22) y con posición exacta (j9) */
  const enc = await nuevo.p.evaluate(() => { const res = [], d = document.createElement('div'); document.body.appendChild(d);
    for (const k of ['mastil-j22', 'mastil-j9']) { localStorage.removeItem('ml'); const st = mlSt(k); st.modo = 'enc'; st.e = { n: 0, ok: 0, obj: null }; mlNueva(k); d.innerHTML = mlMastil(k);
      const root = d.querySelector('.ml'), o = mlPk(st.e.obj), otra = MLCFG[k].only.find(x => x !== st.e.obj && mlPk(x).n === o.n), dist = MLCFG[k].only.find(x => mlPk(x).n !== o.n);
      const orig = viPluck; viPluck = () => {};
      if (otra) { const n0 = st.e.n; mlResp(root, k, mlPk(otra), root.querySelector('.ml-info')); res.push([k + ' otra posición de la misma nota', k === 'mastil-j22' ? mlSt(k).e.n === n0 + 1 : true]); }
      const e = mlSt(k).e, n1 = e.n, obj = e.obj; mlResp(root, k, mlPk(dist === obj ? MLCFG[k].only[0] : dist), root.querySelector('.ml-info')); res.push([k + ' nota equivocada no cuenta', mlSt(k).e.n === n1]);
      viPluck = orig; }
    d.remove(); return res; });
  for (const [m, c] of enc) chk(c, m);
  /* 6 · Clases: cada marcador se muestra, 375 px sin desborde, botones de 44 px, A++, teclado, desplazamiento */
  for (const z of [1, 1.3]) for (const [n, ks] of Object.entries(CLASES)) {
    const q = await nuevo.p.evaluate(([n, ks, z]) => { document.documentElement.style.zoom = z === 1 ? '' : z; localStorage.removeItem('ml'); go('practica');
      const v = document.getElementById('v-practica'), d = document.createElement('div'); d.innerHTML = mdR(JNC.find(x => x.n === +n).raw); v.prepend(d);
      const r = { ids: ks.every(k => d.querySelector('#ml-fb-' + k)), marcas: (d.innerHTML.match(/\[\[mastil/g) || []).length,
        desborde: document.documentElement.scrollWidth - innerWidth, chicos: [...d.querySelectorAll('.ml button')].filter(x => x.getBoundingClientRect().height < 43.5 && x.offsetParent).map(x => x.textContent) };
      return new Promise(res => setTimeout(() => { r.desde = ks.map(k => { const c = MLCFG['mastil-' + k], sc = d.querySelector('#ml-fb-' + k + ' .ml-sc'); return !c.desde || sc.scrollLeft > 0 && sc.scrollWidth > sc.clientWidth; }).every(Boolean); d.remove(); document.documentElement.style.zoom = ''; res(r); }, 120)); }, [n, ks, z]);
    chk(q.ids && q.marcas === 0, 'clase ' + n + ' marcadores ' + JSON.stringify(q));
    chk(q.desborde <= 0, 'clase ' + n + ' zoom ' + z + ' desborde ' + q.desborde);
    chk(!q.chicos.length, 'clase ' + n + ' botones < 44 px: ' + q.chicos);
    chk(q.desde, 'clase ' + n + ' zoom ' + z + ' no se desplazó a la zona');
  }
  /* teclado: Tab llega a una posición, foco visible, Enter suena */
  const kb = await nuevo.p.evaluate(() => { go('practica'); const v = document.getElementById('v-practica'), d = document.createElement('div'); localStorage.removeItem('ml'); d.innerHTML = mlMastil('mastil-j20'); v.prepend(d);
    const r = d.querySelector('rect[data-vf]'); return { tab: r.getAttribute('tabindex'), role: r.getAttribute('role'), aria: r.getAttribute('aria-label') }; });
  chk(kb.tab === '0' && kb.aria, 'posiciones con teclado y etiqueta: ' + JSON.stringify(kb));
  await nuevo.p.focus('#ml-fb-j20 rect[data-vf]'); const enfoc = await nuevo.p.evaluate(() => { window.__n = 0; const o = viPluck; viPluck = (...a) => { window.__n++; return o(...a); }; return getComputedStyle(document.activeElement).stroke; });
  await nuevo.p.keyboard.press('Enter'); await nuevo.p.waitForTimeout(100);
  chk(await nuevo.p.evaluate(() => window.__n === 1), 'Enter en una posición suena');
  chk(enfoc && enfoc !== 'none', 'foco visible: ' + enfoc);
  chk(!nuevo.errs.length && !viejo.errs.length, 'errores de consola: ' + nuevo.errs.concat(viejo.errs).join(' | '));
  console.log(ok + ' correctas, ' + fallas + ' fallas'); await b.close(); process.exit(fallas ? 1 : 0);
})();
