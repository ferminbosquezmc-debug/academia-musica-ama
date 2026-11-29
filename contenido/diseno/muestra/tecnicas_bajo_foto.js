/* ===== El mástil del bajo en foto (2026-11-29, pedido del director) =====
   Las láminas de bajo muestran las notas sobre el mástil REAL de la foto del bajo de 5 cuerdas (la de la clase 2),
   en vez de una cuadrícula. La foto está girada para que se lea como las láminas AMA: cejuela a la izquierda,
   1.ª cuerda (SOL) arriba y 5.ª (SI) abajo, y enderezada (en la foto el mástil sube 3,4°).
   Medidas tomadas de la foto original (1672 × 941): trastes (cejuela = 0) y altura de cada cuerda en dos puntos.
   img_ia/web/J_mastil_foto.jpg = foto girada 180° y recortada (x 251–911, y 400–630 de la girada): «recorte».
   Uso: const { mastilFoto } = require('./tecnicas_bajo_foto.js');
        mastilFoto({ x, y, w, hasta: 7, notas: [[cuerda, traste, texto, color, nombre, colorTexto]] }) → { b, h, punto } */
const fs = require('fs'), path = require('path');
const { C, chip, txt, f1 } = require('./tecnicas_motor.js');
const FOTO = fs.readFileSync(path.join(__dirname, 'img_ia', 'web', 'J_mastil_foto.jpg')).toString('base64');
const FX = [1397, 1327, 1264, 1204, 1147, 1093, 1042, 993, 946, 902, 860, 823, 785];   /* x de cada traste en la foto original */
const Y1 = [355, 373, 392, 412, 432], Y2 = [382, 408, 433, 461, 488], XA = 1362, XB = 760;   /* cuerdas 5.ª→1.ª (arriba→abajo en la original) */
const CUERDA = { 1: 'SOL', 2: 'RE', 3: 'LA', 4: 'MI', 5: 'SI' };
const yCuerda = (c, x) => { const i = 5 - c; return Y1[i] + (Y2[i] - Y1[i]) * (XA - x) / (XA - XB); };
/* original → recorte girado, y luego enderezado: giro de ANG grados alrededor de la cejuela (PX, PY) */
const ANG = 3.37, PX = 23, PY = 146, CO = Math.cos(ANG * Math.PI / 180), SE = Math.sin(ANG * Math.PI / 180);
const aRec = (x, y) => { const cx = 1420 - x - PX, cy = 540 - y - PY; return [PX + cx * CO - cy * SE, PY + cx * SE + cy * CO]; };
const CY0 = 62, CY1 = 228;   /* franja visible del recorte (alto) */
let nClip = 0;
function mastilFoto({ x = 150, y = 120, w = 820, hasta = 7, notas = [], etiquetas = true, numeros = true }) {
  const fin = Math.max(8, Math.round((FX[hasta - 1] - FX[hasta]) * .35)), ancho = 1420 - (FX[hasta] - fin), s = w / ancho, h = (CY1 - CY0) * s, id = 'mf' + (++nClip);
  const P = (xo, yo) => { const [cx, cy] = aRec(xo, yo); return [x + cx * s, y + (cy - CY0) * s]; };
  let b = `<defs><clipPath id="${id}"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="14"/></clipPath></defs>`;
  b += `<g clip-path="url(#${id})"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="#0b0907"/><image x="${f1(x)}" y="${f1(y - CY0 * s)}" width="${f1(660 * s)}" height="${f1(230 * s)}" preserveAspectRatio="none" transform="rotate(${ANG} ${f1(x + PX * s)} ${f1(y + (PY - CY0) * s)})" href="data:image/jpeg;base64,${FOTO}"/></g>`;
  b += `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="14" fill="none" stroke="#3a2f22" stroke-width="2"/>`;
  const xo = t => t === 0 ? FX[0] + 12 : (FX[t - 1] + FX[t]) / 2;
  const punto = (c, t) => P(xo(t), yCuerda(c, xo(t)));
  const sep = t => (punto(5, t)[1] - punto(1, t)[1]) / 4;   /* distancia entre cuerdas en ese traste */
  if (etiquetas) for (let c = 1; c <= 5; c++) { const [, yy] = punto(c, 1); b += txt(x - 108, yy + 8, c + '.ª', { a: 'start', size: 22, w: 700, fill: C.IV }) + chip(x - 40, yy, CUERDA[c], 60, Math.min(30, sep(1) * .9)); }
  if (numeros) { for (let t = 1; t <= hasta; t++) b += txt(punto(3, t)[0], y + h + 32, t, { size: 26, w: 700, fill: C.MUTE }); b += txt(x - 8, y + h + 32, 'traste', { a: 'end', size: 20, w: 600, fill: C.MUTE }); }
  notas.forEach(([c, t, lab, col, nm, tx]) => { const [xx, yy] = punto(c, t), r = Math.min(28, sep(t) * .46);
    b += `<circle cx="${f1(xx)}" cy="${f1(yy)}" r="${f1(r)}" fill="${col}" stroke="${C.IV}" stroke-width="2.5"/>` + txt(xx, yy + r * .36, lab, { size: f1(String(lab).length > 1 ? r * .78 : r * 1.05), w: 700, fill: tx || '#fff' });
    if (nm) b += `<text x="${f1(xx + r + 5)}" y="${f1(yy - r * .35)}" font-family="Jost,Segoe UI,Arial,sans-serif" font-size="17" font-weight="700" fill="#fbf7ef" stroke="#0b0907" stroke-width="4" paint-order="stroke">${nm}</text>`; });
  return { b, h: y + h + 46, punto };
}
module.exports = { mastilFoto, CUERDA };
