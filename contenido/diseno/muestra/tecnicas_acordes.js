/* Lámina «Mis acordes abiertos» con identidad AMA: cada punto lleva el color de la nota que suena y dentro el número del dedo.
   Formato pedido por el director (2026-11-28): cuadrícula de 3 × 3 diagramas verticales, nombre arriba, ✕ / ○ sobre las cuerdas.
   Uso: node tecnicas_acordes.js → img_tec/AMA_acordes_abiertos.svg */
const fs = require('fs'), path = require('path');
const { C, NOTA, W, txt, svg, f1 } = require('./tecnicas_motor.js');
const OUT = path.join(__dirname, 'img_tec');
const ABIERTA = [4, 9, 2, 7, 11, 4]; /* cuerdas 6 a 1: MI LA RE SOL SI MI */
const NOM = ['DO', 'DO♯', 'RE', 'RE♯', 'MI', 'FA', 'FA♯', 'SOL', 'SOL♯', 'LA', 'LA♯', 'SI'];
const base = n => n.replace('♯', '');
/* traste por cuerda (6 → 1): -1 = no se toca, 0 = al aire · dedos por cuerda */
const ACORDES = [
  ['G', 'Sol', [3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3]],
  ['Em', 'Mi menor', [0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]],
  ['Am', 'La menor', [-1, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0]],
  ['C', 'Do', [-1, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0]],
  ['E', 'Mi', [0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0]],
  ['A', 'La', [-1, 0, 2, 2, 2, 0], [0, 0, 1, 2, 3, 0]],
  ['Dm', 'Re menor', [-1, -1, 0, 2, 3, 1], [0, 0, 0, 2, 3, 1]],
  ['D', 'Re', [-1, -1, 0, 2, 3, 2], [0, 0, 0, 1, 3, 2]],
  ['A7', 'La siete', [-1, 0, 2, 0, 2, 0], [0, 0, 2, 0, 3, 0]]];
const GOLDTX = '#1b1206';
function diagrama(x0, y0, [cif, nombre, tr, de]) {
  const cw = 46, fh = 52, NF = 4, gw = cw * 5, xs = i => x0 + i * cw, fy = f => y0 + f * fh; let b = '';
  b += txt(x0 + gw / 2, y0 - 92, cif, { serif: 1, size: 46, w: 700 }) + txt(x0 + gw / 2, y0 - 62, nombre, { size: 20, w: 600, fill: C.MUTE });
  b += `<rect x="${x0 - 3}" y="${y0 - 9}" width="${gw + 6}" height="10" rx="3" fill="#f4ecd8"/>`;
  for (let f = 1; f <= NF; f++) b += `<line x1="${x0}" y1="${fy(f)}" x2="${x0 + gw}" y2="${fy(f)}" stroke="#8d8f93" stroke-width="3"/>`;
  for (let i = 0; i < 6; i++) b += `<line x1="${xs(i)}" y1="${y0}" x2="${xs(i)}" y2="${fy(NF)}" stroke="${i < 3 ? '#d8c9a6' : '#eee7da'}" stroke-width="${[4, 3.5, 3, 2.4, 2, 1.6][i]}"/>`;
  tr.forEach((t, i) => { const x = xs(i);
    if (t < 0) { b += `<path d="M${x - 9} ${y0 - 39} l18 18 M${x + 9} ${y0 - 39} l-18 18" stroke="${C.MUTE}" stroke-width="3.5" stroke-linecap="round"/>`; return; }
    const n = NOM[(ABIERTA[i] + t) % 12], col = NOTA[base(n)][0];
    if (t === 0) { b += `<circle cx="${x}" cy="${y0 - 30}" r="13" fill="none" stroke="${C.IV}" stroke-opacity=".5" stroke-width="1.5"/><circle cx="${x}" cy="${y0 - 30}" r="10" fill="none" stroke="${col}" stroke-width="5"/>`; }
    else { const y = fy(t - 1) + fh / 2, sost = n.includes('♯');
      b += `<circle cx="${x}" cy="${f1(y)}" r="19" fill="${col}" stroke="${C.IV}" stroke-width="${sost ? 3.5 : 2}"${sost ? ' stroke-dasharray="5 3"' : ''}/>`
        + txt(x, f1(y + 7.5), de[i], { size: 21, w: 800, fill: NOTA[base(n)][1] }); }
    b += txt(x, fy(NF) + 28, 6 - i, { size: 16, w: 600, fill: C.MUTE });
    b += txt(x, fy(NF) + 56, n, { size: n.length > 3 ? 14 : n.length > 2 ? 16 : 18, w: 800, fill: col === '#283593' || col === '#8E3BB8' ? '#a9b4ff' : col }); });
  tr.forEach((t, i) => { if (t < 0) b += txt(xs(i), fy(NF) + 28, 6 - i, { size: 16, w: 600, fill: '#5d564b' }); });
  return b;
}
let b = txt(W / 2, 62, 'Mis acordes abiertos', { serif: 1, size: 50, w: 700 }) + txt(W / 2, 102, 'El color de cada punto es la nota que suena · el número es el dedo', { size: 23, w: 600, fill: C.MUTE });
const colX = [W / 2 - 330 - 115, W / 2 - 115, W / 2 + 330 - 115], filaY = [290, 710, 1130];
ACORDES.forEach((a, k) => { b += diagrama(colX[k % 3], filaY[Math.floor(k / 3)], a); });
/* Leyenda: colores de las notas y símbolos */
const yL = 1490; b += `<rect x="30" y="${yL - 50}" width="${W - 60}" height="170" rx="16" fill="${C.PANEL}" stroke="#2c241a" stroke-width="2"/>`;
['DO', 'RE', 'MI', 'FA', 'SOL', 'LA', 'SI'].forEach((n, k) => { const x = 110 + k * 130;
  b += `<circle cx="${x}" cy="${yL}" r="17" fill="${NOTA[n][0]}" stroke="#0b0907" stroke-width="2"/>` + txt(x, yL + 44, n, { size: 20, w: 800, fill: C.IV }); });
b += `<circle cx="80" cy="${yL + 88}" r="9" fill="none" stroke="${C.IV}" stroke-width="3.5"/>` + txt(100, yL + 95, 'al aire', { a: 'start', size: 20, w: 600, fill: C.MUTE });
b += `<path d="M262 ${yL + 79} l16 16 M278 ${yL + 79} l-16 16" stroke="${C.MUTE}" stroke-width="3.5" stroke-linecap="round"/>` + txt(292, yL + 95, 'no se toca', { a: 'start', size: 20, w: 600, fill: C.MUTE });
b += `<circle cx="470" cy="${yL + 88}" r="12" fill="#FFD21F" stroke="${C.IV}" stroke-width="3" stroke-dasharray="5 3"/>` + txt(492, yL + 95, 'borde punteado = nota con ♯', { a: 'start', size: 20, w: 600, fill: C.MUTE });
fs.writeFileSync(path.join(OUT, 'AMA_acordes_abiertos.svg'), svg(yL + 140, 'Mis acordes abiertos con los colores de las notas', b)); console.log('ok');
