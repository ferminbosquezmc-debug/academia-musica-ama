/* Láminas de Canto Nivel 1 (clases 1 a 12), estilo nuevo, 1000 px. Mismos nombres que en la plataforma (canto/img/C1_*.svg).
   Uso: node tecnicas_canto1.js → img_canto/C1_*.svg · C1_postura (dibujo de la figura) queda hasta tener foto. */
const fs = require('fs'), path = require('path');
const { C, NOTA, W, chip, txt, svg, f1 } = require('./tecnicas_motor.js');
const OUT = path.join(__dirname, 'img_canto'); fs.mkdirSync(OUT, { recursive: true });
const out = (n, h, label, b) => fs.writeFileSync(path.join(OUT, n + '.svg'), svg(h, label, b));
const K = { azul: '#2F6FD8', rojo: '#E5312B', naranja: '#F57C00', verde: '#2E9E4F', morado: '#8E3BB8', oro: C.GOLD }, GOLDTX = '#1b1206';
const cab = (t, sub) => txt(W / 2, 58, t, { serif: 1, size: 46, w: 700 }) + (sub ? txt(W / 2, 100, sub, { size: 25, w: 600, fill: C.MUTE }) : '');
const caja = (x, y, w, h, o = {}) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${o.r || 16}" fill="${o.fill || C.PANEL}" stroke="${o.stroke || '#2c241a'}" stroke-width="2"/>`;
const nota = (y, t, o = {}) => txt(o.x || W / 2, y, t, { a: o.a || 'middle', size: o.size || 25, w: o.w || 600, fill: o.fill || C.MUTE });
const num = (x, y, n, col, r = 28) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${C.IV}" stroke-width="3"/>` + txt(x, y + r * .38, n, { size: f1(r * 1.05), w: 700, fill: '#fff' });

/* 2 · Mi voz en 4 partes */
(() => { let b = cab('Mi voz en 4 partes', 'El aire sube, vibra, crece y forma las palabras'); let y = 130;
  [['1', 'Respiración', 'pulmones y diafragma', 'el aire es la «gasolina» de la voz', K.azul], ['2', 'Vibración', 'pliegues vocales (en la laringe)', 'vibran muy rápido y crean el sonido', K.rojo],
   ['3', 'Resonancia', 'garganta, boca y nariz', 'agrandan y dan color al sonido', K.naranja], ['4', 'Articulación', 'lengua, labios, dientes y paladar', 'forman las vocales y las consonantes', K.verde]].forEach(([n, t, d, e], k) => {
    const col = arguments, c = [K.azul, K.rojo, K.naranja, K.verde][k], yy = y + k * 150;
    b += caja(30, yy, W - 60, 118) + `<rect x="30" y="${yy}" width="12" height="118" rx="6" fill="${c}"/>` + num(100, yy + 59, n, c, 34);
    b += txt(160, yy + 44, t, { a: 'start', size: 32, w: 700, fill: C.IV }) + txt(160, yy + 78, d, { a: 'start', size: 24, w: 700, fill: C.GOLD }) + txt(160, yy + 106, e, { a: 'start', size: 22, w: 600, fill: C.MUTE });
    if (k < 3) b += txt(W - 70, yy + 140, '↓', { size: 30, w: 700, fill: C.MUTE }); });
  y += 4 * 150 + 10; b += nota(y, 'Los pliegues vocales son delicados: no grito, no fuerzo y descanso la voz.', { fill: C.IV, size: 24 });
  b += nota(y + 38, 'Si hay dolor o ronquera que no se va, paro y consulto a un especialista.', { fill: C.GOLD, size: 23 });
  out('C1_voz', y + 70, 'Cómo se produce la voz: cuatro partes', b); })();

/* 3 · La respiración baja */
(() => { let b = cab('La respiración baja', 'Las costillas y la cintura se abren; los hombros no suben');
  [['Inhalo', 'el diafragma baja,', 'la cintura se abre', 150, K.azul, 1], ['Exhalo cantando', 'el aire sale', 'despacio y parejo', 105, K.verde, -1]].forEach(([t, d1, d2, rx, c, dir], k) => {
    const cx = 250 + k * 500, cy = 330; b += caja(cx - 220, 130, 440, 430);
    b += `<line x1="${cx - 110}" y1="180" x2="${cx + 110}" y2="180" stroke="${C.IV}" stroke-width="6" stroke-linecap="round"/>` + txt(cx, 164, 'hombros quietos', { size: 20, w: 600, fill: C.MUTE });
    b += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="120" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="5"/>`;
    [-1, 1].forEach(s => { const x = cx + s * (rx + 34); b += txt(x, cy + 14, (s * dir > 0) ? '→' : '←', { size: 44, w: 700, fill: c }); });
    b += txt(cx, 488, t, { size: 34, w: 700, fill: c }) + txt(cx, 520, d1, { size: 22, w: 600 }) + txt(cx, 546, d2, { size: 22, w: 600 }); });
  let y = 600; b += caja(30, y, W - 60, 250) + txt(60, y + 50, 'Ejercicio', { a: 'start', size: 30, w: 700, fill: C.GOLD });
  ['inhalo en 4', 'sostengo en 4', 'exhalo con «sss» en 8', 'subo a 12 y a 16'].forEach((t, k) => { const x = 60 + (k % 2) * 450, yy = y + 110 + Math.floor(k / 2) * 80;
    b += num(x + 26, yy - 10, k + 1, K.azul, 24) + txt(x + 66, yy, t, { a: 'start', size: 27, w: 600 }); });
  y += 290; b += nota(y, 'Pon una mano en la cintura: al inhalar se mueve hacia afuera.', { fill: C.GOLD, size: 24 });
  out('C1_respiracion', y + 30, 'La respiración baja para cantar', b); })();

/* 3 · Calentamiento de 5 minutos */
(() => { let b = cab('Mi calentamiento de 5 minutos', 'Siempre antes de cantar · suave, sin forzar · en orden'); let y = 130;
  [['Cuerpo', 'estiro el cuello, los hombros y la cara', K.azul], ['Respiración', 'inhalo en 4 y exhalo con «sss» en 8', K.verde], ['Labios', 'vibro los labios «brrr» subiendo y bajando', K.naranja],
   ['Resonancia', 'tarareo con «mmm» en notas cómodas', K.morado], ['Vocales', 'canto «mi-me-ma-mo-mu» en DO-RE-MI-RE-DO', K.rojo]].forEach(([t, d, c], k) => {
    const yy = y + k * 120; b += caja(30, yy, W - 60, 104) + `<rect x="30" y="${yy}" width="150" height="104" rx="16" fill="${c}"/>` + txt(105, yy + 46, k + 1, { size: 34, w: 700, fill: '#fff' }) + txt(105, yy + 82, '1 min', { size: 22, w: 700, fill: '#fff' });
    b += txt(205, yy + 44, t, { a: 'start', size: 30, w: 700 }) + txt(205, yy + 82, d, { a: 'start', size: 23, w: 600, fill: C.MUTE }); });
  y += 5 * 120 + 20; b += nota(y, 'Al terminar, enfrío: tarareo suave bajando y tomo agua.', { fill: C.IV, size: 24 }) + nota(y + 38, 'Si algo duele, paro.', { fill: C.GOLD, size: 24 });
  out('C1_calentamiento', y + 70, 'Calentamiento vocal de cinco minutos', b); })();

/* 6 · ¿Dónde respiro? */
(() => { let b = cab('¿Dónde respiro?', 'En los silencios y al final de cada frase');
  [['Frase 1', 'compases 1 a 4', K.azul], ['Frase 2', 'compases 5 a 8', K.verde]].forEach(([t, d, c], k) => { const x = 40 + k * 470, w = 360;
    b += `<path d="M${x} 330 Q${x + w / 2} 170 ${x + w} 330" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>` + txt(x + w / 2, 300, t, { size: 32, w: 700, fill: c }) + txt(x + w / 2, 340, d, { size: 22, w: 600, fill: C.MUTE });
    b += txt(x + w + 40, 300, '’', { serif: 1, size: 110, w: 700, fill: C.GOLD }) + txt(x + w + 40, 360, 'respiro', { size: 22, w: 700, fill: C.GOLD }); });
  b += nota(420, 'La marca de respiración es una comita ( ’ ) sobre el pentagrama.', { fill: C.IV, size: 24 });
  let y = 470; b += caja(30, y, W - 60, 330);
  [['Respiro antes de empezar,', 'con calma, contando la entrada.'], ['No respiro en medio', 'de una palabra.'], ['En silencios largos tomo aire lleno;', 'en los cortos, «aire rápido» por la boca.']].forEach(([a, c], k) => {
    const yy = y + 60 + k * 95; b += num(80, yy + 4, k + 1, K.azul, 24) + txt(122, yy, a, { a: 'start', size: 26, w: 700 }) + txt(122, yy + 34, c, { a: 'start', size: 24, w: 600, fill: C.MUTE }); });
  out('C1_respiro', y + 360, 'Dónde respirar al cantar', b); })();

/* 7 · Las cinco vocales */
(() => { let b = cab('Las 5 vocales del canto', 'Mandíbula suelta · lengua relajada detrás de los dientes de abajo');
  [['A', 'boca bien', 'abierta', 80, 80, K.rojo], ['E', 'sonrisa', 'suave', 88, 52, K.naranja], ['I', 'sonrisa,', 'sin apretar', 88, 34, K.oro], ['O', 'labios', 'redondos', 62, 76, K.verde], ['U', 'labios hacia', 'adelante', 40, 52, K.azul]].forEach(([v, d1, d2, rx, ry, c], k) => {
    const x = 100 + k * 200, y = 260; b += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="7"/>` + txt(x, y + 26, v, { serif: 1, size: 72, w: 700, fill: c });
    b += txt(x, 400, d1, { size: 23, w: 600 }) + txt(x, 430, d2, { size: 23, w: 600 }); });
  let y = 490; b += caja(30, y, W - 60, 200) + txt(W / 2, y + 50, 'Ejercicio: en una sola nota', { size: 28, w: 700, fill: C.GOLD });
  ['mi', 'me', 'ma', 'mo', 'mu'].forEach((s, k) => { const x = 180 + k * 160; b += `<rect x="${x - 60}" y="${y + 80}" width="120" height="56" rx="28" fill="${[K.oro, K.naranja, K.rojo, K.verde, K.azul][k]}"/>` + txt(x, y + 119, s, { size: 30, w: 700, fill: k === 0 ? GOLDTX : '#fff' }); });
  b += txt(W / 2, y + 178, 'solo cambia la forma de la boca', { size: 23, w: 600, fill: C.MUTE });
  out('C1_vocales', y + 230, 'Las cinco vocales cantadas', b); })();

/* 11 · Tipos de voz y rangos aproximados */
(() => { let b = cab('Tipos de voz', 'Rangos aproximados · son una guía, no una regla');
  const NN = ['DO', 'RE', 'MI', 'FA', 'SOL', 'LA', 'SI'], pos = (n, o) => (o - 2) * 7 + NN.indexOf(n), x0 = 46, st = (W - 70) / 29, X = k => x0 + k * st;
  for (let k = 0; k <= 28; k++) { const n = NN[k % 7], o = 2 + Math.floor(k / 7), esDo = n === 'DO';
    b += `<rect x="${f1(X(k) - st / 2 + 1)}" y="130" width="${f1(st - 2)}" height="110" rx="4" fill="${esDo ? '#f4ecd8' : C.IV}" opacity="${esDo ? 1 : .9}"/>`;
    if (esDo) b += txt(X(k), 266, 'DO' + o, { size: 20, w: 700, fill: C.IV }); }
  b += txt(X(pos('DO', 4)), 296, '▲ DO central', { size: 22, w: 700, fill: C.GOLD });
  const VOZ = [['Soprano', ['DO', 4], ['LA', 5], K.rojo], ['Mezzosoprano', ['LA', 3], ['FA', 5], K.naranja], ['Contralto', ['FA', 3], ['RE', 5], K.oro], ['Tenor', ['DO', 3], ['LA', 4], K.verde], ['Barítono', ['LA', 2], ['FA', 4], K.azul], ['Bajo', ['MI', 2], ['RE', 4], K.morado]];
  VOZ.forEach(([v, a, c, col], k) => { const y = 344 + k * 92, xa = X(pos(...a)), xb = X(pos(...c));
    b += txt(xa - 12, y, v, { a: 'start', size: 26, w: 700, fill: C.IV }) + `<rect x="${f1(xa - 12)}" y="${y + 14}" width="${f1(xb - xa + 24)}" height="40" rx="20" fill="${col}"/>` + txt((xa + xb) / 2, y + 42, `${a[0]}${a[1]} – ${c[0]}${c[1]}`, { size: 21, w: 700, fill: col === K.oro ? GOLDTX : '#fff' }); });
  let y = 344 + 6 * 92 + 10; b += nota(y, 'El número es la octava: DO4 es el DO central del piano.', { fill: C.IV, size: 23 });
  b += nota(y + 36, 'Las voces de niños y niñas suelen estar entre DO4 y DO5, y crecen con los años.', { fill: C.GOLD, size: 22 });
  out('C1_extension', y + 66, 'Tipos de voz y sus rangos aproximados', b); })();
console.log('ok', fs.readdirSync(OUT).filter(f => f.startsWith('C1_')).length, 'láminas C1');
