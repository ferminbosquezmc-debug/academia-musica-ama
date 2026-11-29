/* Láminas de Canto Nivel 2 (clases 13 a 24), estilo nuevo, 1000 px. Mismos nombres que en la plataforma (canto/img/C2_*.svg).
   Uso: node tecnicas_canto2.js → img_canto/C2_*.svg · las demás láminas del nivel son de piano (ya redibujadas). */
const fs = require('fs'), path = require('path');
const { C, W, chip, txt, svg, f1 } = require('./tecnicas_motor.js');
const OUT = path.join(__dirname, 'img_canto'); fs.mkdirSync(OUT, { recursive: true });
const out = (n, h, label, b) => fs.writeFileSync(path.join(OUT, n + '.svg'), svg(h, label, b));
const K = { azul: '#2F6FD8', rojo: '#E5312B', naranja: '#F57C00', verde: '#2E9E4F', morado: '#8E3BB8' };
const cab = (t, sub) => txt(W / 2, 58, t, { serif: 1, size: 44, w: 700 }) + (sub ? txt(W / 2, 100, sub, { size: 25, w: 600, fill: C.MUTE }) : '');
const caja = (x, y, w, h, o = {}) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${o.r || 16}" fill="${o.fill || C.PANEL}" stroke="${o.stroke || '#2c241a'}" stroke-width="2"/>`;
const nota = (y, t, o = {}) => txt(o.x || W / 2, y, t, { a: o.a || 'middle', size: o.size || 24, w: o.w || 600, fill: o.fill || C.MUTE });
const ch = (x, y, n, w = 96, h = 46) => { const base = n.replace('↑', ''); return chip(x, y, base, w, h).replace(new RegExp('>' + base + '<'), '>' + n + '<'); };

/* 14 · Intervalos con canciones de referencia */
(() => { let b = cab('3.ª, 5.ª y 8.ª con canciones', 'Si recuerdo cómo empieza la canción, recuerdo el intervalo'); let y = 130;
  [['3.ª mayor', 'DO', 'MI', 50, '«Mi voz» (clase 12): «Ca-da dí-a…»', K.verde], ['5.ª justa', 'DO', 'SOL', 95, '«Estrellita»: «Bri-lla, bri-lla…»', K.azul], ['8.ª justa', 'DO', 'DO↑', 140, 'la escala de Do: del primero al último', K.morado]].forEach(([t, a, c, h, ref, col], k) => {
    const hh = 230, yy = y + k * (hh + 16); b += caja(30, yy, W - 60, hh) + txt(60, yy + 48, t, { a: 'start', size: 32, w: 700, fill: col }) + txt(60, yy + 88, ref, { a: 'start', size: 23, w: 600, fill: C.MUTE });
    const x1 = 620, x2 = 860, y1 = yy + hh - 46, y2 = y1 - h; b += `<path d="M${x1 + 30} ${y1 - 26} Q${x1 + 70} ${y2 + 10} ${x2 - 50} ${y2}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round"/>` + ch(x1, y1, a) + ch(x2, y2, c, 110); });
  y += 3 * 246 + 10; b += nota(y, '↑ = la misma nota, una octava más arriba');
  out('C2_intervalos', y + 30, 'Intervalos con melodías de referencia', b); })();

/* 20 · La segunda voz en terceras */
(() => { let b = cab('La segunda voz: una 3.ª abajo', '«Estrellita»: la voz 2 canta 3 notas más abajo');
  const V1 = ['DO', 'DO', 'SOL', 'SOL', 'LA', 'LA', 'SOL', 'FA', 'FA', 'MI', 'MI', 'RE', 'RE', 'DO'], V2 = ['LA', 'LA', 'MI', 'MI', 'FA', 'FA', 'MI', 'RE', 'RE', 'DO', 'DO', 'SI', 'SI', 'DO'];
  [0, 7].forEach((s0, r) => { const y = 150 + r * 250; b += caja(30, y, W - 60, 220) + txt(50, y + 74, 'Voz 1', { a: 'start', size: 26, w: 700, fill: K.azul }) + txt(50, y + 174, 'Voz 2', { a: 'start', size: 26, w: 700, fill: K.naranja });
    for (let k = 0; k < 7; k++) { const i = s0 + k, x = 200 + k * 112; b += chip(x, y + 64, V1[i], 92, 44) + chip(x, y + 164, V2[i], 92, 44);
      b += i < 13 ? `<line x1="${x}" y1="${y + 92}" x2="${x}" y2="${y + 136}" stroke="${C.MUTE}" stroke-width="3" stroke-dasharray="5 5"/>` : txt(x, y + 120, 'unísono', { size: 20, w: 700, fill: C.GOLD }); } });
  let y = 660; b += nota(y, 'LA está 3 notas debajo de DO, MI debajo de SOL, FA debajo de LA…', { fill: C.IV });
  b += nota(y + 38, 'Cada voz aprende su parte sola; después se juntan, despacio y escuchándose.', { fill: C.GOLD, size: 23 });
  out('C2_terceras', y + 70, 'Segunda voz en terceras', b); })();

/* 21 · Cantar con micrófono */
(() => { let b = cab('Cantar con micrófono', 'Distancias aproximadas: el técnico de sonido ajusta el resto'); let y = 130;
  const mic = (x, y0) => `<rect x="${x}" y="${y0 - 14}" width="150" height="28" rx="14" fill="#6b6153"/><circle cx="${x}" cy="${y0}" r="26" fill="#a7a9ad" stroke="${C.IV}" stroke-width="2"/>`;
  [['Normal', 'a unos 3 a 5 cm, frente a la boca', 70, K.verde], ['Notas fuertes o agudas', 'me alejo un poco: 10 a 15 cm', 210, K.naranja], ['Muy cerca', 'sonido grave y «pegado»: lo evito', 14, K.rojo]].forEach(([t, d, dist, col], k) => {
    const yy = y + k * 170, cx = 100, cy = yy + 80; b += caja(30, yy, W - 60, 150);
    b += `<circle cx="${cx}" cy="${cy}" r="46" fill="#3a2f24" stroke="${C.IV}" stroke-width="3"/><path d="M${cx + 30} ${cy + 8} q 12 6 0 16" fill="none" stroke="${C.IV}" stroke-width="3"/>`;
    const mx = cx + 70 + dist; b += mic(mx, cy) + `<line x1="${cx + 48}" y1="${cy + 46}" x2="${mx - 26}" y2="${cy + 46}" stroke="${col}" stroke-width="4"/>`;
    b += txt(560, yy + 64, t, { a: 'start', size: 28, w: 700, fill: col }) + txt(560, yy + 100, d, { a: 'start', size: 22, w: 600 }); });
  y += 3 * 170 + 10; b += caja(30, y, W - 60, 200);
  ['Apunto el micrófono a la boca, no al pecho ni a la nariz.', 'Lo tomo del cuerpo, no de la rejilla, y no lo golpeo.', 'No lo apunto a los altavoces: produce acople (pitido).'].forEach((t, k) => { b += txt(60, y + 54 + k * 56, '• ' + t, { a: 'start', size: 24, w: 600 }); });
  out('C2_microfono', y + 230, 'Cómo cantar con micrófono', b); })();

/* 22 · Voces de coro sobre I – IV – V – I */
(() => { let b = cab('Voces de coro', 'Cada voz canta una nota del acorde: C – F – G – C');
  [['C', 'I', 'MI', 'DO'], ['F', 'IV', 'FA', 'DO'], ['G', 'V', 'RE', 'SI'], ['C', 'I', 'MI', 'DO']].forEach(([c, g, a, z], k) => { const x = 160 + k * 210, y = 140;
    b += caja(x - 95, y, 190, 400) + txt(x, y + 62, c, { serif: 1, size: 50, w: 700 }) + txt(x, y + 102, g, { size: 26, w: 700, fill: C.MUTE }) + chip(x, y + 190, a, 110, 52) + chip(x, y + 320, z, 110, 52); });
  b += txt(30, 340, 'alta', { a: 'start', size: 22, w: 700, fill: K.azul }) + txt(30, 470, 'baja', { a: 'start', size: 22, w: 700, fill: K.naranja });
  b += nota(600, 'La voz baja canta DO – DO – SI – DO: casi no se mueve,', { fill: C.IV }) + nota(636, 'y por eso las voces suenan unidas.', { fill: C.IV });
  b += nota(680, 'I – IV – V – I: los acordes más usados en las canciones.', { fill: C.GOLD, size: 23 });
  out('C2_coro', 710, 'Voces de coro sobre I, IV y V', b); })();
console.log('ok', fs.readdirSync(OUT).filter(f => f.startsWith('C2_')).length, 'láminas C2');

/* 17 · Dicción y fraseo: la sílaba fuerte cae en el tiempo fuerte; frase con respiración y punto importante (2026-11-29) */
(() => { let b = cab('Las palabras y la música', 'La sílaba fuerte cae en el tiempo fuerte'); let y = 130;
  const cols = ['4', '1', '2', '3', '4'], X = k => 260 + k * 150;
  b += txt(60, y + 40, 'Tiempo', { a: 'start', size: 24, w: 700, fill: C.MUTE });
  cols.forEach((c, k) => { const fuerte = c === '1', medio = c === '3'; b += caja(X(k) - 60, y, 120, 64, { fill: fuerte ? '#3a2a0c' : medio ? '#241c10' : C.PANEL, stroke: fuerte ? C.GOLD : '#2c241a' }) + txt(X(k), y + 44, c, { size: fuerte ? 36 : medio ? 30 : 26, w: 700, fill: fuerte ? C.GOLD : medio ? C.IV : C.MUTE }); });
  b += txt(X(0), y + 92, 'antes del 1', { size: 18, w: 600, fill: C.MUTE });
  y += 130; [['can-CIÓN', [['can', 0], ['CIÓN', 1]]], ['co-ra-ZÓN', [['co', -1], ['ra', 0], ['ZÓN', 1]]], ['MÚ-si-ca', [['MÚ', 1], ['si', 2], ['ca', 3]]]].forEach(([w, sil], i) => {
    const yy = y + i * 96; b += caja(30, yy, W - 60, 80) + txt(60, yy + 50, w, { a: 'start', size: 28, w: 700 });
    sil.forEach(([s, k]) => { if (k < 0) return; const f = s === s.toUpperCase(); b += txt(X(k), yy + 52, s, { size: f ? 34 : 26, w: 700, fill: f ? C.GOLD : C.IV }); }); });
  b += nota(y + 3 * 96 + 14, 'co-ra-ZÓN: «co» va antes, en el 3; «ra» en el 4; «ZÓN» llega en el 1.', { size: 22 });
  y += 3 * 96 + 70; b += txt(30, y, 'Frasear = cantar como si hablara', { a: 'start', size: 30, w: 700, fill: C.GOLD });
  const pal = ['La', 'can-', 'ción', 'na-', 'ce en', 'el', 'co-', 'ra-', 'ZÓN'], x0 = 90, dx = 100, yb = y + 120;
  b += `<path d="M${x0 - 20} ${yb - 50} Q ${x0 + 4 * dx} ${yb - 120} ${x0 + 8 * dx + 20} ${yb - 50}" fill="none" stroke="${K.azul}" stroke-width="5" stroke-linecap="round"/>`;
  pal.forEach((p, k) => { const imp = k === 8; b += txt(x0 + k * dx, yb, p, { size: imp ? 32 : 26, w: 700, fill: imp ? C.GOLD : C.IV }); });
  b += txt(x0 + 8 * dx + 52, yb - 4, '’', { size: 54, w: 700, fill: K.rojo }) + txt(x0 + 8 * dx, yb + 46, '↑ lo más importante', { size: 20, w: 600, fill: C.GOLD });
  b += `<path d="M${x0 + 6 * dx - 30} ${yb + 62} L${x0 + 8 * dx + 30} ${yb + 74} M${x0 + 6 * dx - 30} ${yb + 86} L${x0 + 8 * dx + 30} ${yb + 74}" stroke="${C.MUTE}" stroke-width="3" fill="none"/>` + txt(x0 + 5 * dx - 10, yb + 82, 'termino suave', { a: 'end', size: 20, w: 600, fill: C.MUTE });
  y = yb + 130; b += nota(y, 'Arco azul = una sola frase, sin cortar · ’ = respiro', { size: 23, fill: C.IV });
  out('C2_fraseo', y + 30, 'Acento de las palabras y fraseo', b); })();
