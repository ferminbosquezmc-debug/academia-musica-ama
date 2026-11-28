/* Lámina «El cifrado sobre la letra» (guitarra y piano, Nivel 1). Uso: node tecnicas_cifrado.js → img_tec/AMA_cifrado_letra.svg */
const fs = require('fs'), path = require('path');
const { C, W, chip, txt, svg, f1 } = require('./tecnicas_motor.js');
const OUT = path.join(__dirname, 'img_tec');
const caja = (x, y, w, h, o = {}) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${o.r || 16}" fill="${o.fill || C.PANEL}" stroke="${o.stroke || '#2c241a'}" stroke-width="2"/>`;
const GOLDTX = '#1b1206';
let b = txt(W / 2, 60, 'El cifrado sobre la letra', { serif: 1, size: 48, w: 700 }) + txt(W / 2, 102, 'El acorde va encima de la sílaba donde cambia', { size: 25, w: 600, fill: C.MUTE });
/* Ejemplo: dos renglones con el acorde sobre la sílaba */
/* La primera parte termina (text-anchor end) justo donde empieza la segunda: la línea se lee seguida, sin huecos. */
const marca = (x, y, ac, sub = true) => `<rect x="${f1(x - 6)}" y="${y - 58}" width="${ac.length * 20 + 22}" height="40" rx="10" fill="${C.GOLD}"/>` + txt(x + 5, y - 29, ac, { a: 'start', size: 28, w: 800, fill: GOLDTX })
  + (sub ? `<path d="M${f1(x + 6)} ${y - 16} v10" stroke="${C.GOLD}" stroke-width="3"/><line x1="${f1(x)}" y1="${y + 32}" x2="${f1(x + 30)}" y2="${y + 32}" stroke="${C.GOLD}" stroke-width="4"/>` : '');
const renglon = (y, [[a1, t1], [a2, t2]]) => { const X = 70 + t1.length * 15.2;
  return marca(66, y, a1, false) + txt(X, y + 22, t1.replace(/ $/, '&#160;'), { a: 'end', size: 30, w: 600 }) + marca(X, y, a2) + txt(X, y + 22, t2, { a: 'start', size: 30, w: 600 }); };
b += caja(30, 140, W - 60, 260) + renglon(230, [['Em', 'Paso a paso voy, des'], ['Am', 'pacio aprendo,']]) + renglon(340, [['E', 'Mi mayor y La mayor '], ['A', 'suenan con alegría,']]);
/* Reglas */
let y = 450;
[['1', 'El acorde dura hasta que aparece otro.'], ['2', 'Cambio justo en la sílaba subrayada.'], ['3', 'Miro un acorde por delante: así llego a tiempo.']].forEach(([n, t], k) => {
  const yy = y + k * 86; b += `<circle cx="70" cy="${yy}" r="26" fill="${C.GOLD}"/>` + txt(70, yy + 10, n, { size: 28, w: 700, fill: GOLDTX }) + txt(116, yy + 10, t, { a: 'start', size: 29, w: 600 }); });
/* Las letras de los acordes */
y = 700; b += caja(30, y, W - 60, 230) + txt(W / 2, y + 50, 'Las letras de los acordes', { size: 28, w: 700, fill: C.GOLD });
[['C', 'DO'], ['D', 'RE'], ['E', 'MI'], ['F', 'FA'], ['G', 'SOL'], ['A', 'LA'], ['B', 'SI']].forEach(([l, n], k) => { const x = 100 + k * 133;
  b += txt(x, y + 110, l, { serif: 1, size: 40, w: 700 }) + chip(x, y + 150, n, 86, 40); });
b += txt(W / 2, y + 208, 'm = menor: Am es LA menor · sin m es mayor: A es LA mayor', { size: 24, w: 600, fill: C.MUTE });
fs.writeFileSync(path.join(OUT, 'AMA_cifrado_letra.svg'), svg(y + 250, 'Cómo se lee el cifrado sobre la letra', b)); console.log('ok');
