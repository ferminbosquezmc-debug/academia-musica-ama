/* G-15 · «La cejilla» (clase 21 de guitarra): el acorde de Fa mayor (F) con cejilla en el traste 1, en el formato de diagrama
   que pidió el director, con identidad AMA: cada punto lleva el color de la nota que suena y dentro el número del dedo.
   Uso: node tecnicas_cejilla.js → img_tec/G15_cejilla_F.svg */
const fs = require('fs'), path = require('path');
const { C, NOTA, W, txt, svg, f1 } = require('./tecnicas_motor.js');
const OUT = path.join(__dirname, 'img_tec'), GOLDTX = '#1b1206';
const ABIERTA = [4, 9, 2, 7, 11, 4], NOM = ['DO', 'DO♯', 'RE', 'RE♯', 'MI', 'FA', 'FA♯', 'SOL', 'SOL♯', 'LA', 'LA♯', 'SI'];
/* F con cejilla: 1 3 3 2 1 1 (cuerdas 6 → 1) · dedos: cejilla con el 1, 3.ª traste 2 dedo 2, 4.ª traste 3 dedo 4, 5.ª traste 3 dedo 3 */
const TR = [1, 3, 3, 2, 1, 1], DE = [1, 3, 4, 2, 1, 1];
const x0 = 290, y0 = 250, cw = 84, fh = 96, NF = 4, gw = cw * 5, xs = i => x0 + i * cw, fy = f => y0 + f * fh;
let b = txt(W / 2, 74, 'F · Fa mayor con cejilla', { serif: 1, size: 52, w: 700 }) + txt(W / 2, 118, 'El dedo 1 pisa las 6 cuerdas en el traste 1', { size: 25, w: 600, fill: C.MUTE });
b += `<rect x="${x0 - 5}" y="${y0 - 16}" width="${gw + 10}" height="16" rx="4" fill="#f4ecd8"/>`;
for (let f = 1; f <= NF; f++) b += `<line x1="${x0}" y1="${fy(f)}" x2="${x0 + gw}" y2="${fy(f)}" stroke="#8d8f93" stroke-width="4"/>`;
for (let f = 0; f < NF; f++) b += txt(x0 - 44, fy(f) + fh / 2 + 9, f + 1, { size: 24, w: 700, fill: C.MUTE });
for (let i = 0; i < 6; i++) b += `<line x1="${xs(i)}" y1="${y0}" x2="${xs(i)}" y2="${fy(NF)}" stroke="${i < 3 ? '#d8c9a6' : '#eee7da'}" stroke-width="${[6, 5, 4.4, 3.4, 2.8, 2.2][i]}"/>`;
/* La cejilla: una barra sobre las 6 cuerdas en el traste 1 */
const yc = fy(0) + fh / 2; b += `<rect x="${xs(0) - 30}" y="${yc - 24}" width="${gw + 60}" height="48" rx="24" fill="#3a3024" stroke="${C.GOLD}" stroke-width="3"/>`;
TR.forEach((t, i) => { const n = NOM[(ABIERTA[i] + t) % 12], col = NOTA[n.replace('♯', '')][0], tx = NOTA[n.replace('♯', '')][1], x = xs(i), y = fy(t - 1) + fh / 2;
  /* en la cejilla, las cuerdas que pisan otros dedos más arriba no suenan en el traste 1: allí solo va la barra */
  b += `<circle cx="${x}" cy="${f1(y)}" r="30" fill="${col}" stroke="${C.IV}" stroke-width="3"/>` + txt(x, f1(y + 11), DE[i], { size: 32, w: 800, fill: tx });
  b += txt(x, fy(NF) + 42, 6 - i, { size: 24, w: 700, fill: C.MUTE });
  const w = n.length > 2 ? 78 : 66; b += `<rect x="${x - w / 2}" y="${fy(NF) + 64}" width="${w}" height="40" rx="20" fill="${col}" stroke="${C.IV}" stroke-width="2"/>` + txt(x, fy(NF) + 92, n, { size: 21, w: 800, fill: tx }); });
b += txt(xs(0) - 70, fy(NF) + 92, 'suena', { a: 'end', size: 20, w: 600, fill: C.MUTE });
/* Explicación */
let y = fy(NF) + 170;
[['1', 'El dedo 1 acostado y recto sobre las 6 cuerdas, justo detrás del traste 1.'], ['2', 'Los dedos 2, 3 y 4 forman la figura de Mi mayor (E), un traste más arriba.'], ['3', 'El pulgar detrás del mástil, a la altura del dedo 2. Aprieto parejo, sin dolor.']].forEach(([n, t], k) => {
  const yy = y + k * 74; b += `<circle cx="70" cy="${yy}" r="24" fill="${C.GOLD}"/>` + txt(70, yy + 9, n, { size: 26, w: 700, fill: GOLDTX }) + txt(110, yy + 9, t, { a: 'start', size: 24, w: 600 }); });
y += 3 * 74 + 10; b += txt(W / 2, y, 'Suenan FA – DO – FA – LA – DO – FA: las tres notas de Fa mayor.', { size: 24, w: 700, fill: C.GOLD });
fs.writeFileSync(path.join(OUT, 'G15_cejilla_F.svg'), svg(y + 40, 'Fa mayor (F) con cejilla en el traste 1', b)); console.log('ok');
