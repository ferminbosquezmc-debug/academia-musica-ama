/* Láminas de bajo en el mástil real para las clases que no mostraban el instrumento (2026-11-29, pedido del director:
   «que las clases casi siempre tengan el instrumento para mostrar gráficamente lo que dice la clase»).
   Cada lámina usa solo notas que la clase ya enseña. Uso: node tecnicas_bajo4.js → img_bajo/J*_mastil*.svg */
const fs = require('fs'), path = require('path');
const { C, NOTA, W, txt, svg } = require('./tecnicas_motor.js');
const { tit, nota, caja } = require('./tecnicas_bajo1.js');
const { cab, leyenda, G, M } = require('./tecnicas_bajo2.js');
const { mastilReal } = require('./tecnicas_bajo_foto.js');
const OUT = path.join(__dirname, 'img_bajo');
const out = (n, h, label, b) => fs.writeFileSync(path.join(OUT, n + '.svg'), svg(h, label, b));
const N = (c, t, n, lab) => [c, t, lab || n, NOTA[n][0], lab ? n : null, NOTA[n][1]];   /* nota con su color AMA */
let k = 0;

/* 5 · El pulso en las cuerdas al aire */
(() => { let b = cab('El pulso en las cuerdas al aire', 'Sin pisar: la mano izquierda descansa'); k++;
  const m = mastilReal({ y0: 160, trastes: 4, fw: 170, notas: [[4, 0, 'MI'], [3, 0, 'LA'], [2, 0, 'RE'], [1, 0, 'SOL']] }); b += m.b;
  let y = m.h + 10; [['MI', '4.ª', 'redondas: 1 nota cada 4 tiempos'], ['LA', '3.ª', 'blancas: en el 1 y en el 3'], ['RE', '2.ª', 'negras: los 4 tiempos, i – m'], ['SOL', '1.ª', 'cambio de cuerda: 4 negras en cada una']].forEach(([n, c, d], i) => {
    const yy = y + i * 62; b += caja(30, yy, W - 60, 52, { r: 12 }) + `<rect x="50" y="${yy + 10}" width="90" height="32" rx="16" fill="${NOTA[n][0]}"/>` + txt(95, yy + 33, n, { size: 20, w: 700, fill: NOTA[n][1] }) + txt(160, yy + 34, c + ' cuerda al aire · ' + d, { a: 'start', size: 23, w: 600 }); });
  out('J1_pulso_mastil', y + 4 * 62 + 10, 'Las cuerdas al aire para tocar el pulso', b); })();

/* 8 · Dónde están las notas del himno */
(() => { let b = cab('Las notas del himno en mi bajo', '«Himno de la alegría» · cinco notas'); k++;
  const m = mastilReal({ y0: 160, trastes: 4, fw: 170, notas: [[3, 3, 'DO', 3], [2, 0, 'RE'], [2, 2, 'MI', 2], [2, 3, 'FA', 3], [1, 0, 'SOL']] }); b += m.b;
  let y = m.h + 14; b += nota(y, 'DO: cuerda LA, traste 3 · RE: cuerda RE al aire · MI y FA: cuerda RE, trastes 2 y 3', { size: 23, fill: C.IV }) + nota(y + 36, 'SOL es nueva: la 1.ª cuerda al aire. El número dorado es el dedo.', { size: 23, fill: C.GOLD });
  out('J1_himno_mastil', y + 64, 'Las notas del Himno de la alegría en el bajo', b); })();

/* 12 · Raíces al aire */
(() => { let b = cab('Mis raíces al aire: A · D · E', 'Tres acordes, tres cuerdas sin pisar'); k++;
  const m = mastilReal({ y0: 160, trastes: 4, fw: 170, marcas: [N(3, 0, 'LA', 'A'), N(2, 0, 'RE', 'D'), N(4, 0, 'MI', 'E')], apagadas: [1, 5] }); b += m.b;
  let y = m.h + 14; b += nota(y, 'A = cuerda LA (3.ª) · D = cuerda RE (2.ª) · E = cuerda MI (4.ª)', { size: 24, fill: C.IV }) + nota(y + 36, 'Cuando cambia el acorde, cambio de cuerda en el 1.', { size: 24, fill: C.GOLD });
  out('J1_raices_mastil', y + 64, 'Raíces al aire A, D y E en el bajo', b); })();

/* 13 · Las cinco cuerdas al aire */
(() => { let b = cab('Mis 5 cuerdas al aire', 'De la más aguda (arriba) a la más grave (abajo)'); k++;
  const m = mastilReal({ y0: 160, trastes: 4, fw: 170, marcas: [N(1, 0, 'SOL', '1'), N(2, 0, 'RE', '2'), N(3, 0, 'LA', '3'), N(4, 0, 'MI', '4'), N(5, 0, 'SI', '5')] }); b += m.b;
  let y = m.h + 14; b += nota(y, 'SOL · RE · LA · MI · SI: la misma lista que leo en la clave de fa', { size: 24, fill: C.IV }) + nota(y + 36, 'Bajo de 4 cuerdas: igual, sin la cuerda SI.', { size: 24, fill: C.GOLD });
  out('J2_cuerdas_mastil', y + 64, 'Las cinco cuerdas al aire del bajo', b); })();

/* 24 · Las raíces de mis canciones */
(() => { let b = cab('Las raíces de mis canciones', 'Dónde está cada acorde en el bajo'); k++; let y = 140;
  b += tit(y, 'En DO: C · F · G  («Sublime gracia» y «Los santos»)', { size: 28 });
  let m = mastilReal({ y0: y + 60, trastes: 4, fw: 170, marcas: [N(3, 3, 'DO', 'C'), N(4, 1, 'FA', 'F'), N(4, 3, 'SOL', 'G')] }); b += m.b; y = m.h + 30;
  b += tit(y, 'Blues en LA: A · D · E  (todas al aire)', { size: 28 });
  m = mastilReal({ y0: y + 60, trastes: 4, fw: 170, marcas: [N(3, 0, 'LA', 'A'), N(2, 0, 'RE', 'D'), N(4, 0, 'MI', 'E')], apagadas: [1, 5] }); b += m.b; y = m.h + 14;
  b += nota(y, 'Desde cada raíz armo mi herramienta: quinta, octava o arpegio.', { size: 24, fill: C.GOLD });
  out('J2_raices_mastil', y + 30, 'Las raíces de las canciones del Nivel 2 en el bajo', b); })();

/* 29 · 30 · Slap: dónde va el pulgar y dónde el pop */
(() => { let b = cab('Slap en el mástil', 'Pulgar (T) en la cuerda grave · pop (P) en la aguda'); k++;
  const m = mastilReal({ y0: 160, trastes: 4, fw: 170, marcas: [[4, 0, 'T', '#E5312B', 'MI'], [2, 2, 'P', '#2F6FD8', 'MI']], resalta: 4 }); b += m.b;
  let y = m.h + 14; b += nota(y, 'T: cuerda MI al aire · P: cuerda RE, traste 2', { size: 24, fill: C.IV }) + nota(y + 36, 'Las dos son MI: el pop suena una octava más arriba.', { size: 24, fill: C.GOLD });
  out('J3_slap_mastil', y + 64, 'Dónde tocar el pulgar y el pop del slap', b); })();

/* 31 · Transportar: la misma forma dos trastes más arriba */
(() => { let b = cab('Transportar = mover la forma', 'Arpegio 1 – 3 – 5 de «Los santos»'); k++; let y = 140;
  b += tit(y, 'En DO · raíz en la cuerda LA, traste 3', { size: 28 });
  let m = mastilReal({ y0: y + 60, desde: 2, trastes: 6, fw: 120, marcas: [M(3, 3, 1, 'DO'), M(2, 2, 3, 'MI'), M(2, 5, 5, 'SOL')] }); b += m.b; y = m.h + 30;
  b += tit(y, 'En RE · todo dos trastes más arriba', { size: 28 });
  m = mastilReal({ y0: y + 60, desde: 2, trastes: 6, fw: 120, marcas: [M(3, 5, 1, 'RE'), M(2, 4, 3, 'FA♯'), M(2, 7, 5, 'LA')] }); b += m.b; y = m.h + 10;
  b += leyenda(y, [[1, 'raíz'], [3, 'tercera'], [5, 'quinta']]);
  out('J3_transporte_mastil', y + 40, 'Transportar una línea moviendo la forma en el bajo', b); })();

/* 33 · Las herramientas del chart sobre el mástil */
(() => { let b = cab('Del chart al mástil', 'Raíz, quinta y octava desde cualquier nota'); k++;
  const m = mastilReal({ y0: 160, desde: 2, trastes: 5, fw: 150, marcas: [M(3, 3, 1, 'DO'), M(2, 5, 5, 'SOL'), M(1, 5, 8, 'DO')] }); b += m.b;
  let y = m.h + 10; b += leyenda(y, [[1, 'raíz (intro)'], [5, 'quinta (estrofa)'], [8, 'octava (coro)']]);
  b += nota(y + 50, 'Quinta: una cuerda arriba, dos trastes más · octava: dos cuerdas arriba, dos trastes más.', { size: 22, fill: C.IV });
  out('J3_chart_mastil', y + 80, 'Raíz, quinta y octava para leer un chart', b); })();

/* 34 · 36 · Los 5 patrones de SOL mayor en todo el mástil */
(() => { let b = cab('Los 5 patrones en todo el mástil', 'SOL mayor · del traste 2 al 15'); k++;
  const m = mastilReal({ y0: 230, desde: 1, trastes: 15, fw: 52, minS: 2.2, x0: 170 }); b += m.b;
  const P = [[1, 2, 5, '#E5312B'], [2, 4, 7, '#F57C00'], [3, 7, 10, '#2E9E4F'], [4, 9, 12, '#2F6FD8'], [5, 12, 15, '#8E3BB8']];
  const yT = m.cy(1) - 26, yB = m.cy(5) + 26;
  P.forEach(([n, a, z, col], i) => { const x1 = m.nx(a) - 22, x2 = m.nx(z) + 22, yl = 160 - (i % 2) * 40;
    b += `<rect x="${x1}" y="${yT}" width="${x2 - x1}" height="${yB - yT}" rx="10" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="4"/>`
      + `<line x1="${(x1 + x2) / 2}" y1="${yl + 8}" x2="${(x1 + x2) / 2}" y2="${yT}" stroke="${col}" stroke-width="2"/>` + `<circle cx="${(x1 + x2) / 2}" cy="${yl}" r="17" fill="${col}"/>` + txt((x1 + x2) / 2, yl + 7, n, { size: 20, w: 700, fill: '#fff' }); });
  [[1, 0], [1, 12], [2, 5], [3, 10], [4, 3], [4, 15], [5, 8]].forEach(([c, t]) => { const [x, y] = m.pt(c, t || .5); b += `<circle cx="${x}" cy="${y}" r="9" fill="${G.R}" stroke="${C.IV}" stroke-width="2"/>`; });
  let y = m.h + 6; b += nota(y, 'Cada caja de color es un patrón de 4 trastes; se enciman y forman un camino.', { size: 23, fill: C.IV }) + nota(y + 34, 'Los puntos rojos son SOL, la raíz.', { size: 23, fill: C.GOLD });
  out('J3_patrones_mastil', y + 60, 'Los cinco patrones de SOL mayor en todo el mástil', b); })();

/* 35 · Afinar antes del ensayo */
(() => { let b = cab('Antes del ensayo: afino mi bajo', 'El traste 5 suena igual que la cuerda siguiente al aire'); k++;
  const m = mastilReal({ y0: 160, trastes: 5, fw: 150, marcas: [N(5, 5, 'MI', '5'), N(4, 0, 'MI', '0'), N(4, 5, 'LA', '5'), N(3, 0, 'LA', '0'), N(3, 5, 'RE', '5'), N(2, 0, 'RE', '0'), N(2, 5, 'SOL', '5'), N(1, 0, 'SOL', '0')] }); b += m.b;
  let y = m.h + 14; b += nota(y, 'Pulso el traste 5 y luego la cuerda de arriba al aire: deben sonar igual.', { size: 23, fill: C.IV }) + nota(y + 34, 'Primero afino la 4.ª (MI) con el afinador; las demás, así.', { size: 23, fill: C.GOLD });
  out('J3_afinar_mastil', y + 62, 'Afinar el bajo con el traste 5', b); })();
console.log('ok', k, 'láminas de bajo en el mástil');
