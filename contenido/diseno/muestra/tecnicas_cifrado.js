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

/* Lámina «El cifrado por compases» (Nivel 2, clase 16): barras, dos acordes en un compás y repetición */
(() => { const NC = { G: '#2AA7E8', E: '#FFD21F', C: '#E5312B', D: '#F57C00' };
  let b = txt(W / 2, 60, 'El cifrado por compases', { serif: 1, size: 48, w: 700 }) + txt(W / 2, 102, 'Las barras separan los compases · ‖: :‖ = se repite', { size: 25, w: 600, fill: C.MUTE });
  const x0 = 90, bw = 205, fila = (y, bars, rep) => { let r = '';
    bars.forEach((bar, i) => { const x = x0 + i * bw; r += `<line x1="${x}" y1="${y - 40}" x2="${x}" y2="${y + 80}" stroke="${C.IV}" stroke-width="4"/>`;
      bar.forEach((c, j) => { const cx = x + (j + .5) * bw / bar.length; r += txt(cx, y + 12, c, { serif: 1, size: 44, w: 700, fill: C.GOLD });
        const n = 4 / bar.length; for (let k = 0; k < n; k++) { const dx = x + (j * n + k + .5) * bw / 4; r += `<circle cx="${f1(dx)}" cy="${y + 58}" r="9" fill="${NC[c[0]]}"/>`; } }); });
    const xe = x0 + bars.length * bw; r += `<line x1="${xe}" y1="${y - 40}" x2="${xe}" y2="${y + 80}" stroke="${C.IV}" stroke-width="4"/>`;
    if (rep) { r += `<rect x="${x0 - 2}" y="${y - 40}" width="9" height="120" fill="${C.GOLD}"/><circle cx="${x0 + 22}" cy="${y}" r="6" fill="${C.GOLD}"/><circle cx="${x0 + 22}" cy="${y + 34}" r="6" fill="${C.GOLD}"/>`
      + `<rect x="${xe - 7}" y="${y - 40}" width="9" height="120" fill="${C.GOLD}"/><circle cx="${xe - 22}" cy="${y}" r="6" fill="${C.GOLD}"/><circle cx="${xe - 22}" cy="${y + 34}" r="6" fill="${C.GOLD}"/>`
      + `<path d="M${xe - 10} ${y + 100} C ${xe - 60} ${y + 150}, ${x0 + 60} ${y + 150}, ${x0 + 10} ${y + 104}" fill="none" stroke="${C.GOLD}" stroke-width="4" stroke-dasharray="8 6"/><path d="M${x0 + 2} ${y + 94} l 4 18 l 14 -10 z" fill="${C.GOLD}"/>` + txt(W / 2, y + 172, 'vuelvo al principio una vez', { size: 24, w: 700, fill: C.GOLD }); }
    return r; };
  b += caja(30, 140, W - 60, 500) + fila(230, [['G'], ['Em'], ['C'], ['D']], true) + fila(520, [['G'], ['Em'], ['C', 'D'], ['G']], false);
  b += txt(x0 + 2.5 * bw, 626, 'C y D: 2 tiempos cada uno', { size: 22, w: 600, fill: C.MUTE });
  let y = 700; [['1', 'Cada compás dura 4 tiempos (en un vals, 3): los puntos son los tiempos.'], ['2', 'Un acorde llena el compás; dos acordes se reparten los tiempos.'], ['3', 'Entre ‖: y :‖ se toca dos veces.']].forEach(([n, t], k) => {
    const yy = y + k * 80; b += `<circle cx="70" cy="${yy}" r="26" fill="${C.GOLD}"/>` + txt(70, yy + 10, n, { size: 28, w: 700, fill: GOLDTX }) + txt(116, yy + 10, t, { a: 'start', size: 25, w: 600 }); });
  fs.writeFileSync(path.join(OUT, 'AMA_cifrado_compases.svg'), svg(y + 240, 'El cifrado por compases', b)); console.log('ok compases'); })();

/* Lámina «Cómo se lee un acorde del cifrado» (Nivel 3, clase 28) + transportar por grados (clase 31) */
(() => { let b = txt(W / 2, 60, 'Cómo se lee un acorde', { serif: 1, size: 48, w: 700 }) + txt(W / 2, 102, 'La letra es la raíz; lo que sigue dice cómo suena', { size: 25, w: 600, fill: C.MUTE });
  const fila = (y, partes, lectura) => { let x = 80, r = caja(30, y - 62, W - 60, 128);
    partes.forEach(([t, col, nota]) => { const w = Math.max(t.length * 30 + 14, 110); r += `<rect x="${x}" y="${y - 44}" width="${w}" height="62" rx="12" fill="${col}"/>` + txt(x + w / 2, y + 2, t, { serif: 1, size: 46, w: 700, fill: col === C.GOLD ? GOLDTX : '#fff' });
      r += txt(x + w / 2, y + 48, nota, { size: 20, w: 700, fill: C.MUTE }); x += w + 14; });
    return r + txt(W - 60, y + 10, lectura, { a: 'end', size: 27, w: 600 }); };
  const RAIZ = C.GOLD, MOD = '#2F6FD8', BAJO = '#8E3BB8';
  b += fila(200, [['G', RAIZ, 'raíz']], 'SOL mayor');
  b += fila(340, [['A', RAIZ, 'raíz'], ['m', MOD, 'menor']], 'LA menor');
  b += fila(480, [['G', RAIZ, 'raíz'], ['7', MOD, 'séptima']], 'SOL siete');
  b += fila(620, [['C', RAIZ, 'raíz'], ['/E', BAJO, 'bajo']], 'C con bajo en MI');
  let y = 730; b += txt(30, y, 'Transportar: los grados no cambian', { a: 'start', size: 30, w: 700, fill: C.GOLD });
  const T = [['', 'I', 'IV', 'V7'], ['Do', 'C', 'F', 'G7'], ['Sol', 'G', 'C', 'D7'], ['La', 'A', 'D', 'E7']];
  T.forEach((r, i) => r.forEach((c, j) => { const x = 110 + j * 230, yy = y + 60 + i * 62;
    if (i === 0 || j === 0) b += txt(x, yy, c, { size: 26, w: 700, fill: C.MUTE }); else b += txt(x, yy, c, { serif: 1, size: 38, w: 700 }); }));
  b += txt(W / 2, y + 330, 'En guitarra, el capo en el traste 2 lleva las formas de Sol a La.', { size: 24, w: 600, fill: C.MUTE });
  fs.writeFileSync(path.join(OUT, 'AMA_cifrado_avanzado.svg'), svg(y + 360, 'Cómo se lee un acorde del cifrado', b)); console.log('ok avanzado'); })();
