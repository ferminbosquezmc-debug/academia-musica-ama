/* ===== El mástil del bajo en foto (2026-11-29, pedido del director) =====
   Las láminas de bajo muestran las notas sobre el mástil REAL de la foto del bajo de 5 cuerdas (la de la clase 2),
   en vez de una cuadrícula. La foto está girada para que se lea como las láminas AMA: cejuela a la izquierda,
   1.ª cuerda (SOL) arriba y 5.ª (SI) abajo, y enderezada (en la foto el mástil sube 3,4°).
   Medidas tomadas de la foto original (1672 × 941): trastes (cejuela = 0) y altura de cada cuerda en dos puntos.
   img_ia/web/J_mastil_foto.jpg = foto (con los marcadores corregidos) girada 180° y recortada (x 251–1251, y 400–630).
   · mastilReal(...) dibuja el mástil con la misma interfaz que mastil() de tecnicas_bajo1.js (que la usa).
   · mastilFoto(...) es la versión simple para una lámina suelta. */
const fs = require('fs'), path = require('path');
const { C, chip, txt, f1 } = require('./tecnicas_motor.js');
const FOTO = fs.readFileSync(path.join(__dirname, 'img_ia', 'web', 'J_mastil_foto.jpg')).toString('base64'), RW = 1000, RH = 230;
const FX = [1397, 1327, 1264, 1204, 1147, 1093, 1042, 993, 946, 902, 860, 823, 785, 750, 715, 682, 651, 621, 593, 566, 540, 515, 492];   /* x de cada traste (cejuela = 0) */
const Y1 = [355, 373, 392, 412, 432], Y2 = [382, 408, 433, 461, 488], XA = 1362, XB = 760;   /* cuerdas 5.ª→1.ª en la original */
const CUERDA = { 1: 'SOL', 2: 'RE', 3: 'LA', 4: 'MI', 5: 'SI' };
const yCuerda = (c, x) => { const i = 5 - c; return Y1[i] + (Y2[i] - Y1[i]) * (XA - x) / (XA - XB); };
const ANG = 3.37, PX = 23, PY = 146, CO = Math.cos(ANG * Math.PI / 180), SE = Math.sin(ANG * Math.PI / 180);
/* original → recorte girado 180° y enderezado (giro de ANG alrededor de la cejuela) */
const aRec = (x, y) => { const cx = 1420 - x - PX, cy = 540 - y - PY; return [PX + cx * CO - cy * SE, PY + cx * SE + cy * CO]; };
/* x original de una posición fraccionaria de traste (0 = cejuela); fuera de la tabla se extrapola */
const fxAt = u => { if (u <= 0) return FX[0] + (FX[0] - FX[1]) * -u; const i = Math.min(Math.floor(u), FX.length - 2); return FX[i] + (FX[i + 1] - FX[i]) * (u - i); };
let nClip = 0;
const imagen = (X, Y, s, id, win) => `<defs><clipPath id="${id}"><rect x="${f1(win[0])}" y="${f1(win[1])}" width="${f1(win[2])}" height="${f1(win[3])}" rx="14"/></clipPath></defs>`
  + `<g clip-path="url(#${id})"><rect x="${f1(win[0])}" y="${f1(win[1])}" width="${f1(win[2])}" height="${f1(win[3])}" fill="#0b0907"/><image x="0" y="0" width="${RW}" height="${RH}" preserveAspectRatio="none" transform="translate(${f1(X.ox)} ${f1(X.oy)}) scale(${X.sx.toFixed(4)} ${X.sy.toFixed(4)}) rotate(${ANG} ${PX} ${PY})" href="data:image/jpeg;base64,${FOTO}"/></g>`
  + `<rect x="${f1(win[0])}" y="${f1(win[1])}" width="${f1(win[2])}" height="${f1(win[3])}" rx="14" fill="none" stroke="#3a2f22" stroke-width="2"/>`;

/* Misma interfaz que el mastil() dibujado: { b, h, cy, nx }. Los trastes desde..desde+trastes-1 ocupan x0 … x0 + trastes·fw. */
function mastilReal({ y0 = 60, trastes = 4, desde = 1, notas = [], marcas = [], x0 = 200, fw = 190, solo = [1, 2, 3, 4, 5], resalta, apagadas = [], minS = 2.6 }) {
  const id = 'mr' + (++nClip), xa = fxAt(desde - 1), xb = fxAt(desde - 1 + trastes);
  const c3 = xo => aRec(xo, yCuerda(3, xo)), ca = c3(xa)[0], cb = c3(xb)[0], s0 = trastes * fw / (cb - ca);
  /* tamaño: ni gigante en los trastes altos (la foto se vería borrosa) ni diminuto con muchos trastes */
  const sx = Math.min(s0, 3.3), sy = Math.max(Math.min(s0, 3.3), minS), s = sy;
  /* alto: de la 1.ª a la 5.ª cuerda en el tramo visible, con margen */
  let ymin = 1e9, ymax = -1e9; for (let xo = xb; xo <= xa + 25; xo += 4) { ymin = Math.min(ymin, aRec(xo, yCuerda(1, xo))[1]); ymax = Math.max(ymax, aRec(xo, yCuerda(5, xo))[1]); }
  const mg = (ymax - ymin) / 4 * .75, top = ymin - mg;
  const X = cx => x0 + (cx - ca) * sx; X.y = cy => y0 - 30 + (cy - top) * sy; X.sx = sx; X.sy = sy; X.ox = x0 - ca * sx; X.oy = y0 - 30 - top * sy;
  const win = [x0 - 92, y0 - 30, (cb - ca) * sx + 100, (ymax - ymin + 2 * mg) * sy], bot = win[1] + win[3];
  const P = (xo, c) => { const [cx, cy] = aRec(xo, yCuerda(c, xo)); return [X(cx), X.y(cy)]; };
  const xoT = t => fxAt(t - .5), xNut = P(FX[0], 3)[0];
  const nx = t => t === 0 ? xNut - 62 : P(xoT(t), 3)[0];
  const pt = (c, t) => t === 0 ? [xNut - 62, P(FX[0], c)[1]] : P(xoT(t), c);
  const xmid = (xa + xb) / 2, cy = c => P(xmid, c)[1];
  const sep = (P(xmid, 5)[1] - P(xmid, 1)[1]) / 4, k = Math.min(1, sep / 54);
  let b = imagen(X, X.y, s, id, win);
  /* cuerdas apagadas o fuera de la lámina: se oscurecen; la resaltada va en dorado */
  const linea = (c, st) => { let d = ''; for (let xo = xb - 6; xo <= xa + 30; xo += 6) { const [x, y] = P(xo, c); if (x < win[0] || x > win[0] + win[2]) continue; d += (d ? ' L' : 'M') + f1(x) + ' ' + f1(y); } return `<path d="${d}" fill="none" ${st}/>`; };
  for (let c = 1; c <= 5; c++) { if (!solo.includes(c) || apagadas.includes(c)) b += `<g clip-path="url(#${id})">${linea(c, `stroke="#0b0907" stroke-opacity=".62" stroke-width="${f1(sep * .62)}" stroke-linecap="round"`)}</g>`;
    else if (c === resalta) b += `<g clip-path="url(#${id})">${linea(c, `stroke="${C.GOLD}" stroke-opacity=".9" stroke-width="5"`)}</g>`; }
  /* números de traste y nombres de cuerda */
  for (let kk = 1; kk <= trastes; kk++) { const f = desde + kk - 1; b += txt(nx(f), bot + 40, f, { size: 30, w: 700, fill: C.MUTE }); }
  b += txt(xNut - 62 > win[0] ? xNut - 62 : x0 - 62, bot + 40, desde === 1 ? 'aire' : 'traste', { size: 24, w: 600, fill: C.MUTE });
  marcas.forEach(([c, t, lab, col, nm, tx]) => { notas.push([c, t, null, null, null, lab, col, nm, tx]); });
  solo.forEach(c => { const off = apagadas.includes(c), y = P(xa, c)[1];
    b += txt(26, y + 10, c + '.ª', { a: 'start', size: 28, w: 700, fill: off ? '#6b6153' : C.IV });
    if (!notas.some(([cc, t]) => cc === c && t === 0)) b += `<g opacity="${off ? .45 : .9}">${chip(x0 - 62, y, CUERDA[c], 70, f1(Math.min(34, sep * .8)))}</g>`; });
  notas.forEach(([c, t, nm, dedo, ab, lab, col, nb, tx]) => { const [x, y] = pt(c, t);
    if (lab !== undefined) { const r = Math.min(30, sep * .47); b += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${col}" stroke="${C.IV}" stroke-width="3"/>` + txt(x, y + r * .34, lab, { size: f1(String(lab).length > 1 ? r * .8 : r), w: 700, fill: tx || '#fff' })
      + (nb ? `<text x="${f1(x + r + 4)}" y="${f1(y - r * .45)}" font-family="Jost,Segoe UI,Arial,sans-serif" font-size="20" font-weight="700" fill="${C.IV}" stroke="#0b0907" stroke-width="4" paint-order="stroke">${nb}</text>` : ''); return; }
    b += chip(x, y, nm, f1(84 * k), f1(44 * k));
    if (dedo) b += `<circle cx="${f1(x - 48 * k)}" cy="${f1(y - 30 * k)}" r="${f1(18 * k)}" fill="${C.GOLD}" stroke="#1b1206" stroke-width="3"/>` + txt(x - 48 * k, y - 30 * k + 7 * k, dedo, { size: f1(20 * k), w: 700, fill: '#1b1206' });
    if (ab) b += txt(x, y + 46 * k + 8, ab, { size: 22, w: 700, fill: C.IV }); });
  return { b, h: bot + 64, cy, nx, pt };
}

/* Versión simple: mástil desde la cejuela hasta el traste «hasta», notas = [[cuerda, traste, texto, color, nombre, colorTexto]] */
function mastilFoto({ x = 150, y = 120, w = 820, hasta = 7, notas = [] }) {
  return mastilReal({ y0: y + 30, x0: x + 70, fw: (w - 70) / hasta, trastes: hasta, desde: 1, marcas: notas.map(n => n.slice()) });
}
module.exports = { mastilReal, mastilFoto, CUERDA, FX, aRec, yCuerda };
