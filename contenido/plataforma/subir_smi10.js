/* SMI-10 · Fase 2 (decisiones del director, 2026-12-03). Uso: node subir_smi10.js IN OUT [--repo]
   Se aplica DESPUÉS de subir_mastil.js sobre la v185 (que vuelve a insertar mastil.js con la configuración [[mastil-c10p]]). Idempotente.
   1) G1-30, opción B: la clase 10 de guitarra adelanta, en «🎸 Practico», las seis notas nuevas de la clase 11 con el mástil existente
      ([[mastil-c10p]], copia de [[mastil-c11n]] con estado propio) y una línea en «🏠 Mi tarea». La clase 11 y su video no cambian.
   2) Canto N2 y N3: ejemplos sonoros con notas visibles ([[escuchar:…]]) y una explicación breve de qué escuchar, en clases que no tenían
      demostración sonora (13, 18, 22, 29 y 31). Solo amplían lo que la clase ya enseña: no cambian el currículo ni contradicen los videos.
   3) Laboratorio › Afinador (smi10.js): el bajo agrega la 5.ª cuerda (SI) y el texto ya no dice que falta el afinador con micrófono.
   Con --repo también actualiza los .md. No toca láminas, videos ni la base. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..'), REPO = process.argv.includes('--repo');
if (!IN || !OUT) { console.error('Uso: node subir_smi10.js IN OUT [--repo]'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
if (!t.includes("'mastil-c10p'")) throw new Error('Falta [[mastil-c10p]] en el mástil: corre antes subir_mastil.js');
const lee = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\r\n/g, '\n');
{ const INI = '/* ===== SMI-10 (2026-12-03): módulos ===== */', FIN = '/* ===== /SMI-10 ===== */', ANC = '/* ===== /J-1 B-1 C-1 ===== */', MOD = INI + '\n' + lee('smi10.js');
  const a = t.indexOf(INI); if (a >= 0) { const b = t.indexOf(FIN, a); t = t.slice(0, a) + MOD + FIN + t.slice(b + FIN.length); }
  else { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo final de J-1 B-1 C-1'); t = t.replace(ANC, ANC + '\n' + MOD + FIN); } }
function clase(arr, n) { const g0 = t.indexOf('const ' + arr + '=['); if (g0 < 0) throw new Error('No encuentro ' + arr);
  const re = new RegExp('\\{"n": ?' + n + ',', 'g'); re.lastIndex = g0; const m = re.exec(t); if (!m) throw new Error('No encuentro la clase ' + n + ' en ' + arr);
  const re2 = new RegExp('\\{"n": ?' + (n + 1) + ',', 'g'); re2.lastIndex = m.index + 5; const m2 = re2.exec(t), lim = t.indexOf('}]', m.index);
  return [m.index, m2 && m2.index < lim ? t.lastIndexOf('}', m2.index) + 1 : lim + 1]; }
const CAR = { GNC1: 'guitarra', CNC: 'canto' };
const MDF = (car, n) => car + '/nivel-' + (n <= 12 ? 1 : n <= 24 ? 2 : 3) + '/clase-' + n + '.md';
const P = '### 🎤 Practico\n', ESC = (tit, notas, oir) => '[[escuchar:' + tit + '|' + notas + ']]\n\n> 👂 **Escucha:** ' + oir + '\n\n';
/* [arreglo, clase, ancla, texto, 'despues'?]  (sin 'despues', el texto va antes del ancla) */
const INS = [
  ['GNC1', 10, '### 🎵 Canción con cifrado · «Paso a paso» (canción AMA)\n',
    '- ☐ **Preparo la clase 11:** toco en el mástil las seis notas nuevas, sin prisa (todavía no hace falta memorizarlas).\n\n[[mastil-c10p]]\n\n'],
  ['GNC1', 10, '- ☐ 15 minutos: cambios Em–Am y E–A. Meta: cambiar cada 2 tiempos.\n',
    '- ☐ 5 minutos: exploro las seis notas nuevas (DO, RE, MI, FA, SOL y LA) para la clase 11.\n', 'despues'],
  ['CNC', 13, P, ESC('Pasos cromáticos, subiendo y bajando', 'DO4 DO#4 RE4 DO#4 DO4:2 - MI4 MIb4 RE4 MIb4 MI4:2',
    'DO♯ suena justo entre DO y RE, y MI♭ justo entre MI y RE. Son los pasos más pequeños de la música: un semitono. Escúchalos primero y cántalos después, pensando cada paso.'), 'despues'],
  ['CNC', 18, P, ESC('Blanca con puntillo · negra con puntillo y corchea', 'DO4:3 RE4 - MI4:1.5 RE4:0.5 DO4:2',
    'el primer DO dura 3 tiempos (blanca con puntillo) y RE, 1. En el segundo compás, MI dura 1½ (negra con puntillo) y RE solo ½ (corchea): el puntillo alarga la primera nota y la corchea llega rápido a la siguiente. Cuenta en voz alta mientras suena.'), 'despues'],
  ['CNC', 22, P, ESC('Voz alta de la progresión C – F – G – C', 'MI4 FA4 RE4 MI4:2', 'cada nota pertenece a su acorde: MI en C, FA en F, RE en G y MI de nuevo en C. La voz casi no se mueve: así se canta en coro.')
    + ESC('Voz baja de la progresión C – F – G – C', 'DO4 DO4 SI3 DO4:2', 'DO se queda quieto en C y en F, baja a SI en G y vuelve a DO. Cuando las dos voces suenen juntas, escucha que formen un solo sonido (empaste).'), 'despues'],
  ['CNC', 29, P, ESC('Frase abierta y frase cerrada', 'MI4 FA4 RE4:2 - MI4 FA4 RE4 DO4:2',
    'la primera frase termina en RE, nota del acorde V: queda abierta, como una pregunta. La segunda termina en DO, la nota de casa (acorde I): se cierra. Canta la segunda y sostén el DO final con aire parejo.')
    + ESC('La séptima resuelve: FA → MI y SI → DO', 'FA4 MI4:2 - SI3 DO4:2', 'en G7 → C, la séptima (FA) baja a MI y SI sube a DO. Son las dos notas que «quieren» volver a casa.'), 'despues'],
  ['CNC', 31, P, ESC('«Estrellita» en DO y en RE', 'DO4 DO4 SOL4 SOL4 LA4 LA4 SOL4:2 - RE4 RE4 LA4 LA4 SI4 SI4 LA4:2',
    'es la misma melodía. En RE empieza un tono más arriba y todas las notas suben lo mismo: eso es transportar. Elige la versión que te quede más cómoda.'), 'despues'],
];
const aplica = (s, A, X, donde, json) => { const a = json ? JSON.stringify(A).slice(1, -1) : A, x = json ? JSON.stringify(X).slice(1, -1) : X;
  if (s.includes(x.trim())) return s; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + A.slice(0, 70));
  return s.replace(a, () => donde === 'despues' ? a + x : x + a); };
for (const [arr, n, A, X, donde] of INS) { const [i0, i1] = clase(arr, n);
  t = t.slice(0, i0) + aplica(t.slice(i0, i1), A, X, donde, true) + t.slice(i1);
  if (REPO) { const f = path.join(R, MDF(CAR[arr], n)); let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n');
    s = aplica(s.replace(/\r\n/g, '\n'), A, X, donde, false); fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); } }
fs.writeFileSync(OUT, t); console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB', INS.length, 'inserciones');
