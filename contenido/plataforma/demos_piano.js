/* ===== P01-DEMOS (AMA-PRE-PROD-P01 · P-PRE-04, 2026-12-14): demostraciones sonoras de Piano, clases 13, 15, 17, 18, 21, 23, 25, 27, 30, 32 y 33.
   · Solo Piano. Marcadores en una línea propia: [[demo-p13]] … [[demo-p33]].
   · Cada demostración usa SOLO las notas, ritmos y dedos escritos en su propia clase (contenido/piano/nivel-N/clase-N.md).
     Excepción documentada: el bajo del Minueto (c33) toma la octava de la fuente (Mutopia, BWV Anh. 114, Bach-Gesellschaft, CC0).
   · Nada suena sin un toque del estudiante. «Detener» corta todo. Nombre de cada nota siempre visible (nunca solo color):
     Nivel 2 con el color AMA; Nivel 3 sin color (retiro progresivo del color).
   · Reutiliza viPiano() y AC() de la plataforma. Sin dependencias externas. No guarda datos. ===== */
const DPN = { DO: 0, RE: 2, MI: 4, FA: 5, SOL: 7, LA: 9, SI: 11 };
/* Ficha: «NOTA[+NOTA…]:tiempos[banderas][=rótulo]» · NOTA = DO4, FA#4, SIb3 · «-» = silencio · «|» separa compases (no suena)
   banderas: ! acento · ' staccato · ^ caída (fuerte) · v elevación (suave y corta) */
function dpMidi(n) { const r = /^(DO|RE|MI|FA|SOL|LA|SI)([#b]?)(\d)$/.exec(n); if (!r) throw new Error('Nota: ' + n); return (+r[3] + 1) * 12 + DPN[r[1]] + (r[2] === '#' ? 1 : r[2] === 'b' ? -1 : 0); }
function dpNom(n) { return n.replace(/\d$/, '').replace('#', '♯').replace(/^(DO|RE|MI|FA|SOL|LA|SI)b$/, '$1♭'); }
function dpVoz(s) { let t = 0; const out = [];
  s.trim().split(/\s+/).forEach(k => { if (k === '|') return; const r = /^([^:]+):([\d.]+)([!'^v]*)(?:=(.+))?$/.exec(k); if (!r) throw new Error('Ficha: ' + k); const d = +r[2];
    if (r[1] !== '-') { const ns = r[1].split('+'); out.push({ t: t, d: d, m: ns.map(dpMidi), lab: r[4] ? r[4].replace(/_/g, ' ') : ns.map(dpNom).join('+'), rot: !!r[4], n0: ns[0], f: r[3] }); }
    else if (r[4]) out.push({ t: t, d: d, m: [], lab: r[4].replace(/_/g, ' '), rot: true, n0: '', f: '' });
    t += d; }); return out; }
const dpRep = (s, n) => Array(n).fill(s).join(' | ');
/* Estilos de la clase 30 sobre C – G – Am – F (acordes en estado fundamental, como DO-MI-SOL de la clase) */
const DP30 = [['C', 'DO4', 'MI4', 'SOL4', 'DO3'], ['G', 'SOL3', 'SI3', 'RE4', 'SOL2'], ['Am', 'LA3', 'DO4', 'MI4', 'LA2'], ['F', 'FA3', 'LA3', 'DO4', 'FA2']];
const dp30 = e => DP30.map(([c, a, b, d, B]) => { const T = a + '+' + b + '+' + d;
  if (e === 'balada') return [a + ':0.5=' + c + ' ' + b + ':0.5 ' + d + ':0.5 ' + b + ':0.5 ' + a + ':0.5 ' + b + ':0.5 ' + d + ':0.5 ' + b + ':0.5', B + ':4'];
  if (e === 'pop') return [T + ':1.5=' + c + ' ' + T + ':1.5 ' + T + ':1', B + ':1 ' + B + ':1 ' + B + ':1 ' + B + ':1'];
  if (e === 'vals') return ['-:1=' + c + ' ' + T + ':1 ' + T + ':1', B + ':1 -:2'];
  return ['-:0.5=' + c + ' ' + T + ":0.5' -:0.5 " + T + ":0.5' -:0.5 " + T + ":0.5' -:0.5 " + T + ":0.5'", B + ':2 ' + B + ':2']; })
  .reduce((x, y) => [x[0] + ' | ' + y[0], x[1] + ' | ' + y[1]], ['', '']).map(s => s.replace(/^ \| /, ''));
const DPCFG = {
  'demo-p13': { n: 13, titulo: '🔊 Escucho · Las teclas negras', txt: 'Las teclas negras tienen dos nombres: DO♯ y RE♭ son la misma tecla y el mismo sonido.', ops: [
    { nom: 'Escala cromática (MD)', bpm: 100, info: 'Dedos: 1 3 1 3 1 2 3 1 3 1 3 1 2', v: ['DO4:1 DO#4:1 RE4:1 RE#4:1 MI4:1 FA4:1 FA#4:1 SOL4:1 SOL#4:1 LA4:1 LA#4:1 SI4:1 DO5:2'] },
    { nom: 'Una tecla, dos nombres', bpm: 60, info: 'Suena la misma tecla dos veces: primero con su nombre en sostenido y luego en bemol.', v: ['DO#4:2=DO♯ DO#4:2=RE♭ | FA#4:2=FA♯ FA#4:2=SOL♭'] },
    { nom: '«Himno de la alegría» en Re · frase 1', bpm: 96, info: 'Posición de RE: el FA♯ es una tecla negra (dedo 3).', v: ['FA#4:1 FA#4:1 SOL4:1 LA4:1 | LA4:1 SOL4:1 FA#4:1 MI4:1 | RE4:1 RE4:1 MI4:1 FA#4:1 | FA#4:1 MI4:1 MI4:2'] } ] },
  'demo-p15': { n: 15, titulo: '🔊 Escucho · La fórmula de la escala mayor', txt: 'Las cuatro escalas siguen T – T – S – T – T – T – S. Suenan igual de «mayores» aunque empiecen en otra nota.', ops: [
    { nom: 'Do mayor', bpm: 92, v: ['DO4:1 RE4:1 MI4:1 FA4:1 SOL4:1 LA4:1 SI4:1 DO5:2'] },
    { nom: 'Sol mayor', bpm: 92, info: 'Aparece FA♯.', v: ['SOL3:1 LA3:1 SI3:1 DO4:1 RE4:1 MI4:1 FA#4:1 SOL4:2'] },
    { nom: 'Re mayor', bpm: 92, info: 'Aparecen FA♯ y DO♯.', v: ['RE4:1 MI4:1 FA#4:1 SOL4:1 LA4:1 SI4:1 DO#5:1 RE5:2'] },
    { nom: 'La mayor', bpm: 92, info: 'Aparecen FA♯, DO♯ y SOL♯.', v: ['LA3:1 SI3:1 DO#4:1 RE4:1 MI4:1 FA#4:1 SOL#4:1 LA4:2'] } ] },
  'demo-p17': { n: 17, titulo: '🔊 Escucho · Tempo, acento y patrones', txt: 'La mano izquierda sobre C. El tiempo 1 lleva acento (más fuerte). Compara el mismo patrón en Andante y en Allegro.', ops: [
    { nom: '1 · Bajo alterno (Andante)', bpm: 76, info: 'DO – SOL – DO – SOL · dedos 5 – 1 – 5 – 1', v: [dpRep('DO3:1! SOL3:1 DO3:1 SOL3:1', 2)] },
    { nom: '1 · Bajo alterno (Allegro)', bpm: 132, info: 'El mismo patrón, más rápido: cambia el tempo, no las notas.', v: [dpRep('DO3:1! SOL3:1 DO3:1 SOL3:1', 2)] },
    { nom: '2 · Acorde quebrado', bpm: 76, info: 'DO – SOL – MI – SOL en corcheas · dedos 5 – 1 – 3 – 1', v: [dpRep('DO3:0.5! SOL3:0.5 MI3:0.5 SOL3:0.5 DO3:0.5 SOL3:0.5 MI3:0.5 SOL3:0.5', 2)] },
    { nom: '3 · Vals (3/4)', bpm: 96, info: 'DO · MI+SOL · MI+SOL · dedos 5 · 3+1 · 3+1', v: [dpRep('DO3:1! MI3+SOL3:1 MI3+SOL3:1', 4)] } ] },
  'demo-p18': { n: 18, titulo: '🔊 Escucho · Arpegio y puntillo', txt: 'El arpegio pasa de una mano a la otra. En «Noche de paz», «ta-a ti» es la negra con puntillo y la corchea.', ops: [
    { nom: 'Arpegio de DO a dos manos', bpm: 88, info: 'MI: DO3 – MI3 – SOL3 (5 – 3 – 1) · MD: DO4 – MI4 – SOL4 (1 – 3 – 5) … y de vuelta.', v: ['DO3:1 MI3:1 SOL3:1 DO4:1 MI4:1 SOL4:1 | SOL4:1 MI4:1 DO4:1 SOL3:1 MI3:1 DO3:2'] },
    { nom: '«Noche de paz» · compases 1–8 (MD)', bpm: 84, v: ['SOL4:1.5 LA4:0.5 SOL4:1 | MI4:3 | SOL4:1.5 LA4:0.5 SOL4:1 | MI4:3 | RE5:2 RE5:1 | SI4:3 | DO5:2 DO5:1 | SOL4:3'] },
    { nom: '… con los acordes (C y G)', bpm: 84, v: ['SOL4:1.5 LA4:0.5 SOL4:1 | MI4:3 | SOL4:1.5 LA4:0.5 SOL4:1 | MI4:3 | RE5:2 RE5:1 | SI4:3 | DO5:2 DO5:1 | SOL4:3',
      'DO3+MI3+SOL3:3 | DO3+MI3+SOL3:3 | DO3+MI3+SOL3:3 | DO3+MI3+SOL3:3 | SOL2+SI2+RE3:3 | SOL2+SI2+RE3:3 | DO3+MI3+SOL3:3 | DO3+MI3+SOL3:3'] } ] },
  'demo-p21': { n: 21, titulo: '🔊 Escucho · El pedal y los acordes menores', txt: 'Compara: si el pedal no se cambia, los acordes se mezclan («barro»); con el pedal sincopado se unen sin mezclarse.', ops: [
    { nom: 'Am, Dm y Em (bloque y arpegio)', bpm: 72, info: 'Am = LA – DO – MI · Dm = RE – FA – LA · Em = MI – SOL – SI · dedos 1 – 3 – 5', v: ['LA3+DO4+MI4:2=Am LA3:1 DO4:1 MI4:2 | RE4+FA4+LA4:2=Dm RE4:1 FA4:1 LA4:2 | MI4+SOL4+SI4:2=Em MI4:1 SOL4:1 SI4:2'] },
    { nom: 'C → F → C → G sin cambiar el pedal', bpm: 60, art: 'ped', info: 'Barro: cada acorde sigue sonando encima del siguiente.', v: ['DO4+MI4+SOL4:1=C FA4+LA4+DO5:1=F DO4+MI4+SOL4:1=C SOL4+SI4+RE5:2=G'] },
    { nom: 'C → F → C → G con pedal sincopado', bpm: 60, art: 'leg', info: 'Toco – levanto – bajo: el sonido nunca se corta y no se mezcla.', v: ['DO4+MI4+SOL4:1=C FA4+LA4+DO5:1=F DO4+MI4+SOL4:1=C SOL4+SI4+RE5:2=G'] } ] },
  'demo-p23': { n: 23, titulo: '🔊 Escucho · Dinámicas y legato', txt: 'La fuerza cambia (p, mf, f) y las notas pueden ir unidas (legato) o separadas.', ops: [
    { nom: 'Escalera de dinámicas', bpm: 92, din: 'cresc-dim', info: 'Subo de p a f (crescendo) y bajo de f a p (diminuendo).', v: ['DO4:1 RE4:1 MI4:1 FA4:1 SOL4:1 LA4:1 SI4:1 DO5:1 | SI4:1 LA4:1 SOL4:1 FA4:1 MI4:1 RE4:1 DO4:2'] },
    { nom: 'Cinco dedos en legato', bpm: 80, art: 'leg', v: ['DO4:1 RE4:1 MI4:1 FA4:1 SOL4:2'] },
    { nom: 'Los mismos, separados (para comparar)', bpm: 80, art: 'sep', v: ['DO4:1 RE4:1 MI4:1 FA4:1 SOL4:2'] },
    { nom: 'Sección B · f con crescendo', bpm: 88, din: 'b23', info: 'Dedos 5 5 2 · 3 3 1 · 2 3 4 2 · 5', v: ['SOL4:1 SOL4:1 RE4:2 | MI4:1 MI4:1 DO4:2 | RE4:1 MI4:1 FA4:1 RE4:1 | SOL4:4'] } ] },
  'demo-p25': { n: 25, titulo: '🔊 Escucho · Mayor y menor', txt: 'Do mayor y La menor usan las mismas teclas blancas, pero cada una tiene su «casa». ¿Cuál suena más oscura?', ops: [
    { nom: 'Do mayor', bpm: 92, v: ['DO4:1 RE4:1 MI4:1 FA4:1 SOL4:1 LA4:1 SI4:1 DO5:2'] },
    { nom: 'La menor natural', bpm: 92, info: 'T – S – T – T – S – T – T', v: ['LA3:1 SI3:1 DO4:1 RE4:1 MI4:1 FA4:1 SOL4:1 LA4:2'] },
    { nom: 'Mi menor', bpm: 92, info: 'El FA♯ lo pide la armadura.', v: ['MI4:1 FA#4:1 SOL4:1 LA4:1 SI4:1 DO5:1 RE5:1 MI5:2'] },
    { nom: 'Relativas: C → Am · G → Em', bpm: 60, v: ['DO4+MI4+SOL4:2=C LA3+DO4+MI4:2=Am | SOL3+SI3+RE4:2=G MI4+SOL4+SI4:2=Em'] } ] },
  'demo-p27': { n: 27, titulo: '🔊 Escucho · Ligado, staccato y frase', txt: 'En «Pregunta y respuesta»: la pregunta con caída y elevación (PA-ra); la respuesta con staccato y legato.', ops: [
    { nom: 'La pregunta (caída y elevación)', bpm: 72, info: 'La primera nota de cada par cae (fuerte); la segunda se eleva (suave).', v: ['MI4:1^ RE4:1v MI4:1^ RE4:1v | FA4:1^ MI4:1v RE4:2'] },
    { nom: 'La respuesta (staccato y legato)', bpm: 72, art: 'leg', v: ["DO4:1' MI4:1' SOL4:1' MI4:1' | RE4:1 MI4:1 FA4:1 RE4:1 | DO4:4"] },
    { nom: 'Escala de Do: ligada', bpm: 92, art: 'leg', v: ['DO4:1 RE4:1 MI4:1 FA4:1 SOL4:1 LA4:1 SI4:1 DO5:2'] },
    { nom: 'Escala de Do: staccato', bpm: 92, art: 'stac', v: ['DO4:1 RE4:1 MI4:1 FA4:1 SOL4:1 LA4:1 SI4:1 DO5:2'] } ] },
  'demo-p30': { n: 30, titulo: '🔊 Escucho · Una progresión, cuatro estilos', txt: 'C – G – Am – F con cuatro acompañamientos. Escucha dónde caen los acordes: en el tiempo o en la «y».', ops: [
    { nom: 'Balada', bpm: 72, info: 'MI: bajo en redonda · MD: arpegio en corcheas (1-3-5-3).', v: dp30('balada') },
    { nom: 'Pop · 3-3-2', bpm: 80, art: 'sep', info: 'MD: acorde en 1 · (2) y · 4 · MI: bajo en negras. Seco, sin pedal.', v: dp30('pop') },
    { nom: 'Vals (3/4)', bpm: 96, art: 'sep', info: 'MI: bajo en el 1 · MD: acorde en el 2 y el 3.', v: dp30('vals') },
    { nom: 'Caribeño · contratiempo', bpm: 72, info: 'MI: bajo en 1 y 3 · MD: acorde en todas las «y».', v: dp30('caribe') } ] },
  'demo-p32': { n: 32, titulo: '🔊 Escucho · La pentatónica menor', txt: 'Cinco notas sin semitonos: LA – DO – RE – MI – SOL. Después, una base para improvisar encima.', ops: [
    { nom: 'Pentatónica de La menor', bpm: 92, info: 'LA (1) DO (2) RE (3) MI (4) SOL (5), subiendo y bajando.', v: ['LA4:1 DO5:1 RE5:1 MI5:1 SOL5:1 | MI5:1 RE5:1 DO5:1 LA4:2'] },
    { nom: 'Solo 3 notas: LA, DO, RE', bpm: 92, v: ['LA4:1 DO5:1 RE5:1 DO5:1 LA4:2'] },
    { nom: 'Base Am – F – G – Am (dos vueltas)', bpm: 84, info: 'Acompañamiento en blancas, 8 compases. Toca tu solo encima y termina en LA.', v: [dpRep('LA2+DO3+MI3:2=Am LA2+DO3+MI3:2 | FA2+LA2+DO3:2=F FA2+LA2+DO3:2 | SOL2+SI2+RE3:2=G SOL2+SI2+RE3:2 | LA2+DO3+MI3:2=Am LA2+DO3+MI3:2', 2)] } ] },
  'demo-p33': { n: 33, titulo: '🔊 Escucho · «Minueto en Sol», compases 1–8', txt: 'Christian Petzold (versión simplificada AMA). La negra de cada compás va un poco más marcada: es un baile en 3.', ops: [
    { nom: 'Mano derecha', bpm: 100, v: ['RE5:1! SOL4:0.5 LA4:0.5 SI4:0.5 DO5:0.5 | RE5:1! SOL4:1 SOL4:1 | MI5:1! DO5:0.5 RE5:0.5 MI5:0.5 FA#5:0.5 | SOL5:1! SOL4:1 SOL4:1 | DO5:1! RE5:0.5 DO5:0.5 SI4:0.5 LA4:0.5 | SI4:1! DO5:0.5 SI4:0.5 LA4:0.5 SOL4:0.5 | FA#4:1! SOL4:0.5 LA4:0.5 SI4:0.5 SOL4:0.5 | LA4:3'] },
    { nom: 'Manos juntas (con el bajo)', bpm: 100, v: ['RE5:1! SOL4:0.5 LA4:0.5 SI4:0.5 DO5:0.5 | RE5:1! SOL4:1 SOL4:1 | MI5:1! DO5:0.5 RE5:0.5 MI5:0.5 FA#5:0.5 | SOL5:1! SOL4:1 SOL4:1 | DO5:1! RE5:0.5 DO5:0.5 SI4:0.5 LA4:0.5 | SI4:1! DO5:0.5 SI4:0.5 LA4:0.5 SOL4:0.5 | FA#4:1! SOL4:0.5 LA4:0.5 SI4:0.5 SOL4:0.5 | LA4:3',
      'SOL3:3 | SI3:3 | DO4:3 | SI3:3 | LA3:3 | SOL3:3 | RE4:3 | RE4:3'] } ] } };
let DPT = [], DPST = {};
function dpPara() { DPT.forEach(clearTimeout); DPT = []; document.querySelectorAll('.dpn .now').forEach(x => x.classList.remove('now')); }
const dpN3 = n => n >= 25;
/* Color AMA de la nota; en escalas, las alteradas van en negro (AMA_VISUAL_STANDARD.md, vía AMA.mus.color) */
function dpCol(n) { const r = /^(DO|RE|MI|FA|SOL|LA|SI)([#b]?)/.exec(n); if (!r) return null; return AMA.mus.color(r[1][0] + r[1].slice(1).toLowerCase() + (r[2] === '#' ? '♯' : r[2] === 'b' ? '♭' : ''), { contexto: 'escala' }); }
function dpChips(k, i) { const c = DPCFG[k], o = c.ops[i], V = dpVoz(o.v[0]), rot = V.some(e => e.rot), L = rot ? V.filter(e => e.rot) : V;
  return '<div class="dp-ch" aria-hidden="true">' + L.map((e, j) => { const col = !dpN3(c.n) && !rot && typeof AMA !== 'undefined' && AMA.mus ? dpCol(e.n0) : null;
    return '<span data-dpj="' + (rot ? V.indexOf(e) : j) + '"' + (col ? ' style="background:' + col.fondo + ';color:' + col.texto + ';border-color:' + col.fondo + '"' : '') + '>' + e.lab + '</span>'; }).join('') + '</div>'; }
function dpHtml(k) { const c = DPCFG[k], i = DPST[k] || 0, o = c.ops[i];
  return '<div class="card dpn" id="dp-' + c.n + '" data-dpk="' + k + '"><h3>' + c.titulo + '</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">' + c.txt + '</p>'
    + '<div class="pl-op" role="group" aria-label="Ejemplo">' + c.ops.map((x, j) => '<button class="chip" data-dpo="' + j + '" aria-pressed="' + (j === i) + '">' + x.nom + '</button>').join('') + '</div>'
    + dpChips(k, i) + (o.info ? '<p class="dp-i">' + o.info + '</p>' : '')
    + '<div class="pl-op"><button class="btn" data-dpx="oir">▶ Escuchar · ' + o.bpm + ' BPM</button><button class="btn ghost" data-dpx="stop">⏹ Detener</button></div>'
    + '<p class="ml-info dp-info" aria-live="polite">Elige un ejemplo y toca «Escuchar». Después tócalo tú en el piano.</p></div>'; }
function dpOir(root) { dpPara(); const k = root.dataset.dpk, c = DPCFG[k], o = c.ops[DPST[k] || 0], a = AC(); if (a.state === 'suspended') a.resume();
  const sb = 60 / o.bpm, t0 = a.currentTime + .25, V = o.v.map(dpVoz), info = root.querySelector('.dp-info'), tot = Math.max.apply(null, V.map(v => v.length ? v[v.length - 1].t + v[v.length - 1].d : 0));
  const at = (t, fn) => DPT.push(setTimeout(fn, Math.max(0, (t - a.currentTime - .06) * 1000)));
  info.setAttribute('aria-live', 'off'); info.textContent = 'Suena: ' + o.nom + '…';
  V.forEach((voz, vi) => voz.forEach((e, j) => { const t = t0 + e.t * sb, len = e.d * sb;
    let vol = vi ? .7 : 1; if (e.f.includes('!')) vol *= 1.5; if (e.f.includes('^')) vol *= 1.35; if (e.f.includes('v')) vol *= .55;
    if (o.din === 'cresc-dim') { const p = e.t / (tot - voz[voz.length - 1].d); vol *= .35 + 1.25 * (p <= .5 ? p * 2 : (1 - p) * 2); }
    if (o.din === 'b23') vol *= e.t < 8 ? 1.25 : 1.25 + .45 * (e.t - 8) / 8;
    vol = Math.min(vol, 1.7) / Math.sqrt(e.m.length);
    const art = e.f.includes("'") ? 'stac' : e.f.includes('v') ? 'elev' : (o.art || 'leg');
    const dur = art === 'ped' ? null : art === 'stac' ? Math.min(.18, len * .3) : art === 'sep' ? len * .55 : art === 'elev' ? len * .45 : len * 1.02;
    at(t, () => { e.m.forEach(m => viPiano(m, t, vol, dur || undefined)); if (vi === 0 && root.isConnected) { root.querySelectorAll('.dp-ch .now').forEach(x => x.classList.remove('now')); const s = root.querySelector('[data-dpj="' + j + '"]'); if (s) s.classList.add('now'); } }); }));
  DPT.push(setTimeout(() => { if (!info.isConnected) return; root.querySelectorAll('.dp-ch .now').forEach(x => x.classList.remove('now')); info.setAttribute('aria-live', 'polite'); info.textContent = '✓ Sonó «' + o.nom + '». Ahora tócalo tú en el piano, despacio.'; }, (t0 + tot * sb - a.currentTime + .4) * 1000)); }
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; const root = t.closest('.dpn'); if (!root) return; const k = root.dataset.dpk; let b;
  if (b = t.closest('[data-dpo]')) { dpPara(); DPST[k] = +b.dataset.dpo; root.outerHTML = dpHtml(k); const n = document.querySelector('#dp-' + DPCFG[k].n + ' [data-dpo="' + b.dataset.dpo + '"]'); if (n) n.focus(); return; }
  if (b = t.closest('[data-dpx]')) { if (b.dataset.dpx === 'stop') { dpPara(); const i = root.querySelector('.dp-info'); i.setAttribute('aria-live', 'polite'); i.textContent = 'Detenido.'; return; } dpOir(root); } });
{ const _mdR = mdR; mdR = function (t) { return _mdR(t).replace(/<p style="margin-top:8px">\[\[(demo-p(?:13|15|17|18|21|23|25|27|30|32|33))\]\]<\/p>/g, (_, k) => { try { return dpHtml(k); } catch (e) { return ''; } }); }; }
{ const css = document.createElement('style'); css.textContent = '.dpn{margin:16px 0}.dpn h3{margin:0}.dpn .pl-op{flex-wrap:wrap}.dpn [data-dpo]{flex:1 1 auto;white-space:normal;max-width:100%;text-align:center;min-height:44px}.dpn .btn{min-height:44px}'
  + '.dp-ch{display:flex;flex-wrap:wrap;gap:4px;margin:10px 0 4px;font-weight:700}.dp-ch span{min-width:2.4em;text-align:center;padding:4px 6px;border:1px solid var(--line);border-radius:8px}.dp-ch span.now{box-shadow:0 0 0 3px var(--gold2);text-decoration:underline}'
  + '.dp-i{font-size:15px;margin:4px 0}.dp-info{min-height:2.5em}'; document.head.append(css); }
/* ===== /P01-DEMOS ===== */
