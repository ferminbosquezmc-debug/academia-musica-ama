/* Láminas de Canto Nivel 3 (clases 25 a 36), estilo nuevo, 1000 px. Mismos nombres que en la plataforma (canto/img/C3_*.svg).
   Uso: node tecnicas_canto3.js → img_canto/C3_*.svg · las demás láminas del nivel son de piano (ya redibujadas). */
const fs = require('fs'), path = require('path');
const { C, W, chip, txt, svg, f1 } = require('./tecnicas_motor.js');
const OUT = path.join(__dirname, 'img_canto'); fs.mkdirSync(OUT, { recursive: true });
const out = (n, h, label, b) => fs.writeFileSync(path.join(OUT, n + '.svg'), svg(h, label, b));
const K = { azul: '#2F6FD8', rojo: '#E5312B', naranja: '#F57C00', verde: '#2E9E4F', morado: '#8E3BB8', celeste: '#2AA7E8' };
const cab = (t, sub) => txt(W / 2, 58, t, { serif: 1, size: 44, w: 700 }) + (sub ? txt(W / 2, 100, sub, { size: 25, w: 600, fill: C.MUTE }) : '');
const caja = (x, y, w, h, o = {}) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${o.r || 16}" fill="${o.fill || C.PANEL}" stroke="${o.stroke || '#2c241a'}" stroke-width="2"/>`;
const nota = (y, t, o = {}) => txt(o.x || W / 2, y, t, { a: o.a || 'middle', size: o.size || 24, w: o.w || 600, fill: o.fill || C.MUTE });

/* 27 · Los registros de la voz */
(() => { let b = cab('Los registros de la voz', 'Una sola voz pareja, sin «quiebres» ni gritos');
  b += txt(110, 150, 'agudo', { size: 22, w: 700, fill: C.MUTE }) + `<rect x="70" y="166" width="80" height="560" rx="16" fill="${C.PANEL}" stroke="#2c241a" stroke-width="2"/>`;
  [['Voz de cabeza', 'notas agudas', 'vibra en la cabeza y la cara', K.azul], ['Zona de paso', 'donde la voz quiere «quebrarse»', 'se canta más liviano', K.naranja], ['Voz de pecho', 'notas graves y medias', 'vibra en el pecho', K.rojo]].forEach(([t, d, e, c], k) => {
    const y = 172 + k * 184; b += `<rect x="76" y="${y}" width="68" height="172" rx="12" fill="${c}"/>`;
    b += caja(180, y, W - 210, 172) + txt(210, y + 56, t, { a: 'start', size: 32, w: 700, fill: c }) + txt(210, y + 100, d, { a: 'start', size: 24, w: 600 }) + txt(210, y + 136, e, { a: 'start', size: 23, w: 600, fill: C.MUTE }); });
  b += txt(110, 760, 'grave', { size: 22, w: 700, fill: C.MUTE });
  let y = 800; b += caja(30, y, W - 60, 310, { stroke: K.morado }) + txt(60, y + 52, 'Voz mixta: une los registros', { a: 'start', size: 30, w: 700, fill: '#c98ae8' });
  ['mezcla de pecho y cabeza, sin quiebre', 'sirena con «u» de abajo hacia arriba', 'labios «brrr» subiendo y bajando', 'escalas de 5 notas con «ng-a»', 'siempre suave, nunca forzado'].forEach((t, k) => { b += txt(60, y + 104 + k * 44, '• ' + t, { a: 'start', size: 25, w: 600 }); });
  out('C3_registros', y + 340, 'Los registros de la voz', b); })();

/* 28 · Armonía a tres voces */
(() => { let b = cab('Tres voces: C – F – G7 – C', 'Cada voz canta una nota del acorde y se mueve poco');
  const CH = [['C', 'SOL', 'MI', 'DO'], ['F', 'LA', 'FA', 'DO'], ['G7', 'SOL', 'FA', 'SI'], ['C', 'SOL', 'MI', 'DO']];
  CH.forEach(([c, a, m, z], k) => { const x = 220 + k * 200, y = 130; b += caja(x - 90, y, 180, 520, k === 2 ? { stroke: C.GOLD } : {}) + txt(x, y + 66, c, { serif: 1, size: 50, w: 700, fill: k === 2 ? C.GOLD : C.IV });
    [a, m, z].forEach((n, j) => { b += chip(x, y + 190 + j * 130, n, 110, 52); }); });
  [['alta', K.azul], ['media', K.verde], ['baja', K.naranja]].forEach(([t, c], j) => { b += txt(30, 330 + j * 130, t, { a: 'start', size: 24, w: 700, fill: c }); });
  /* flechas de resolución G7 → C */
  b += `<path d="M${620 + 60} 450 L${820 - 58} 450" stroke="${C.GOLD}" stroke-width="4" marker-end="url(#fl)"/>`;
  b = `<defs><marker id="fl" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" refX="14" refY="8" orient="auto"><path d="M0 0 L16 8 L0 16 z" fill="${C.GOLD}"/></marker></defs>` + b + `<path d="M${620 + 60} 580 L${820 - 58} 580" stroke="${C.GOLD}" stroke-width="4" marker-end="url(#fl)"/>`;
  b += nota(700, 'En G7 → C: FA baja a MI y SI sube a DO.', { fill: C.IV, size: 26 }) + nota(740, 'Así se resuelve la tensión de la séptima.', { fill: C.GOLD, size: 24 });
  out('C3_tres_voces', 770, 'Armonía a tres voces', b); })();

/* 36 · Recital final */
(() => { let b = cab('¡Recital final! · Canto', 'El programa de mi recital · Nivel 3');
  [['1', 'Vocalización', 'escalas, arpegios y registros', K.celeste, '#1A1A1A'], ['2', 'Canción solista', 'con micrófono y acompañamiento', K.verde, '#fff'], ['3', 'Canción a voces', 'a dos o tres voces, en coro', K.naranja, '#1A1A1A'], ['4', 'Improvisación', 'pregunta y respuesta con la banda', K.rojo, '#fff']].forEach(([n, t, d, col, tx], k) => {
    const x = 30 + (k % 2) * 480, y = 140 + Math.floor(k / 2) * 300; b += `<rect x="${x}" y="${y}" width="460" height="280" rx="22" fill="${col}"/><circle cx="${x + 230}" cy="${y + 70}" r="42" fill="#fff"/>` + txt(x + 230, y + 88, n, { size: 46, w: 700, fill: '#1A1A1A' });
    b += txt(x + 230, y + 170, t, { size: 34, w: 700, fill: tx }) + txt(x + 230, y + 220, d, { size: 22, w: 600, fill: tx }); });
  b += nota(770, 'Antes: caliento, tomo agua y respiro.', { fill: C.IV }) + nota(806, 'Después: enfrío la voz, saludo y agradezco.', { fill: C.IV });
  out('C3_recital', 840, 'Programa del recital final de canto', b); })();
console.log('ok', fs.readdirSync(OUT).filter(f => f.startsWith('C3_')).length, 'láminas C3');

/* 30 · Contratiempo y síncopa en la rejilla «1 y 2 y 3 y 4 y» (2026-11-29) */
(() => { const K2 = { azul: '#2F6FD8', rojo: '#E5312B', verde: '#2E9E4F' };
  let b = txt(W / 2, 58, 'Contratiempo y síncopa', { serif: 1, size: 44, w: 700 }) + txt(W / 2, 100, 'Dónde empieza cada nota dentro del pulso', { size: 25, w: 600, fill: C.MUTE }); let y = 150;
  const cnt = ['1', 'y', '2', 'y', '3', 'y', '4', 'y'], X = k => 262 + k * 88, cw = 88;
  cnt.forEach((c, k) => { b += txt(X(k) + cw / 2, y, c, { size: c === 'y' ? 24 : 30, w: 700, fill: c === 'y' ? C.MUTE : C.GOLD }); });
  const filas = [['A tiempo', 'empieza en el número', K2.verde, [[0, 2], [2, 2], [4, 2], [6, 2]]], ['Contratiempo', 'empieza en la «y»', K2.azul, [[1, 1], [3, 1], [5, 1], [7, 1]]], ['Síncopa', 'en la «y» y se alarga', K2.rojo, [[0, 1], [1, 3], [4, 1], [5, 3]]]];
  filas.forEach(([t, d, col, notas], i) => { const yy = y + 30 + i * 130;
    b += `<rect x="30" y="${yy}" width="${W - 60}" height="112" rx="16" fill="${C.PANEL}" stroke="#2c241a" stroke-width="2"/>` + txt(48, yy + 48, t, { a: 'start', size: 25, w: 700, fill: col }) + txt(48, yy + 80, d, { a: 'start', size: 16, w: 600, fill: C.MUTE });
    for (let k = 0; k < 8; k++) b += `<rect x="${X(k) + 2}" y="${yy + 22}" width="${cw - 4}" height="68" rx="8" fill="none" stroke="${k % 2 ? '#2c241a' : '#4a3d29'}" stroke-width="2"/>`;
    notas.forEach(([a, n]) => { b += `<rect x="${X(a) + 8}" y="${yy + 34}" width="${n * cw - 16}" height="44" rx="12" fill="${col}"/>`; }); });
  y += 30 + 3 * 130 + 20; b += txt(W / 2, y, 'En la síncopa, la nota «adelantada» se queda sonando sobre el tiempo fuerte.', { size: 23, w: 600, fill: C.IV });
  b += txt(W / 2, y + 36, 'Canto la consonante justo a tiempo y alargo la vocal.', { size: 23, w: 600, fill: C.GOLD });
  out('C3_sincopa', y + 64, 'Contratiempo y síncopa en el canto', b); })();
