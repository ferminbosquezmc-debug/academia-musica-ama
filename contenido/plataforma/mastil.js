/* ===== G1-MASTIL (2026-11-30, órdenes AMA-ML-01 y AMA-ML-09, autorizadas por el director): mástil interactivo · Guitarra Nivel 1.
   Primer incremento de AMA Music Lab (docs/AMA_FRETBOARD_SPEC.md y docs/AMA_MUSIC_ENGINE.md).
   · Un solo componente, configurado por clase (MLCFG). Marcadores en una línea propia:
       [[mastil]]     clase 3 · 6 cuerdas, trastes 0–5, Explorar, «Las 6 cuerdas al aire».
       [[mastil-c4]]  clase 4 · 1.ª cuerda, trastes 0, 1 y 3 (MI, FA, SOL), Explorar + Encuentra la nota + secuencia MI–FA–SOL–FA–MI.
       [[mastil-c6]]  clase 6 · 2.ª cuerda, trastes 0, 1 y 3 (SI, DO, RE), lo mismo con la secuencia SI–DO–RE–DO–SI (orden AMA-ML-10).
       [[mastil-c7]]  clase 7 · cuerdas 1 y 2 (SI, DO, RE, MI, FA, SOL): Explorar, Encuentra la nota, Escucha y encuentra (con nota de referencia)
                      y Lee y toca la lectura de N1_cuerdas_1y2 (12 notas, en orden; logro: completa sin errores) (orden AMA-ML-11).
       [[mastil-c8]]  clase 8 · «Himno de la alegría» (SMI-08.7, G1-HIMNO): Explorar, 1 Escucha y observa, 2 Lee y toca (30 notas, en orden)
                      y 3 Interpreta (con metrónomo y tempo desde 60 BPM; logro: 27 de 30 a tiempo).
       [[mastil-c11n]] clase 11 · notas de las cuerdas 3, 4 y 5 que usa la escala de Do (DO, RE, MI, FA, SOL, LA): Explorar con el sonido
                      real y su octava, Encuentra la nota (8 de 10) y la secuencia DO–RE–MI–FA–SOL–LA (SMI-08.9, G1-C11-PREP).
       [[mastil-c11]] clase 11 · escala de Do mayor de la lámina N1_escala_do (subiendo y bajando, 16 negras): Explorar, 1 Escucha y observa
                      (con tonos y semitonos que se escuchan), 2 Lee y toca y 3 Interpreta (desde 60 BPM; logro: 15 de 16) (SMI-08.9).
   · Reutiliza viFB/viMark/viPluck/viName de instrumento.js y los colores de nota NCOL/NTXT. No hay un mástil nuevo.
   · Afinación estándar, cuerda 1 = MI agudo (arriba). Frecuencia real: f = 440 × 2^((m−69)/12).
   · Clase 4: nombres sin número de octava (la guitarra suena una octava más grave de lo escrito); la frecuencia es la real.
   · Encuentra la nota: práctica de 10 preguntas, cuenta el primer intento; logro con 8 de 10 (S.ml4.best, S.ml6.best). Sin bloqueos ni cambios en las evaluaciones.
     Mientras se pregunta no se muestran nombres, colores ni números de dedo.
   · Teclado: Tab llega al mástil; Enter o Espacio tocan; las flechas recorren las posiciones activas. Sin dependencias externas. ===== */
const MLCU = { 1: '1.ª, la más aguda', 2: '2.ª', 3: '3.ª', 4: '4.ª', 5: '5.ª', 6: '6.ª, la más grave' };
/* Bloque J-1 (2026-12-03): el mismo mástil sirve para el bajo de 5 cuerdas (c.bajo). Cuerdas SOL–RE–LA–MI–SI (1.ª a 5.ª), sonido real.
   c.dedoP da el dedo por posición ('cuerda,traste'), porque en el bajo el dedo depende de la forma y no solo del traste. */
const MLCUB = { 1: '1.ª (SOL), la más aguda', 2: '2.ª (RE)', 3: '3.ª (LA)', 4: '4.ª (MI)', 5: '5.ª (SI), la más grave' };
const MLBJ = [43, 38, 33, 28, 23], MLB4 = 'Si tu bajo es de 4 cuerdas, omite la cuerda SI.';
const mlCU = c => c && c.bajo ? MLCUB : MLCU;
const mlDd = (c, s, f) => (c.dedoP && c.dedoP[s + ',' + f]) || (c.dedo && c.dedo[f]) || '';
function mlB5(fn) { const b = VIb5; VIb5 = true; try { return fn(); } finally { VIb5 = b; } }
const MLCFG = {
  mastil: { id: 'ml-fb', F: 5, oct: true, aire: true, titulo: '🎸 Mástil interactivo',
    txt: 'Toca una cuerda al aire o en los trastes 1 a 5: suena y ves su nota, cuerda, traste y octava. La 1.ª cuerda (la más aguda) está arriba.' },
  'mastil-c4': { id: 'ml-fb-c4', F: 3, oct: false, only: ['1,0', '1,1', '1,3'], dedo: { 0: 'aire', 1: '1', 3: '3' }, encuentra: true,
    seq: [[1, 0], [1, 1], [1, 3], [1, 1], [1, 0]], titulo: '🎸 Mis primeras notas pisadas',
    txt: 'Solo la 1.ª cuerda: MI al aire, FA con el dedo 1 en el traste 1 y SOL con el dedo 3 en el traste 3. Tócalas y escúchalas.', st: 'ml4', cu: '1.ª' },
  'mastil-c6': { id: 'ml-fb-c6', F: 3, oct: false, only: ['2,0', '2,1', '2,3'], dedo: { 0: 'aire', 1: '1', 3: '3' }, encuentra: true,
    seq: [[2, 0], [2, 1], [2, 3], [2, 1], [2, 0]], titulo: '🎸 Las notas de la 2.ª cuerda',
    txt: 'Solo la 2.ª cuerda: SI al aire, DO con el dedo 1 en el traste 1 y RE con el dedo 3 en el traste 3. Tócalas y escúchalas.', st: 'ml6', cu: '2.ª' },
  /* Lectura de N1_cuerdas_1y2.svg (4/4, verificada en la orden AMA-ML-11A): | MI RE DO SI | DO RE MI(blanca) | SOL FA MI RE | DO(redonda) |.
     [cuerda, traste, tiempos]. Lee y toca evalúa la identificación y el orden de las notas, no la precisión rítmica. */
  'mastil-c7': { id: 'ml-fb-c7', F: 3, oct: false, only: ['1,0', '1,1', '1,3', '2,0', '2,1', '2,3'], dedo: { 0: 'aire', 1: '1', 3: '3' }, encuentra: true, escucha: true, ref: [1, 0],
    lee: [[1, 0, 1], [2, 3, 1], [2, 1, 1], [2, 0, 1], [2, 1, 1], [2, 3, 1], [1, 0, 2], [1, 3, 1], [1, 1, 1], [1, 0, 1], [2, 3, 1], [2, 1, 4]], barras: [4, 7, 11],
    titulo: '🎸 Dos cuerdas: SI, DO, RE, MI, FA y SOL', st: 'ml7', cu: '1.ª o la 2.ª',
    txt: 'Las cuerdas 1 y 2 en los trastes 0, 1 y 3: las seis notas que ya conoces. Explora, encuentra, escucha y lee.' },
  /* G1-28 (bloque G-1): Desafío AMA de la clase 4 · MI–FA–SOL–FA–MI de N1_cuerda1 (|MI FA SOL FA|MI redonda|), dos veces seguidas.
     Logro: 9 de 10 a tiempo. */
  'mastil-c4i': { id: 'ml-fb-c4i', F: 3, oct: false, only: ['1,0', '1,1', '1,3'], dedo: { 0: 'aire', 1: '1', 3: '3' }, st: 'ml4i', modo0: 'int',
    modos: [['int', '1 · Interpreta'], ['obs', '2 · Escucha y observa']],
    lee: [[1, 0, 1], [1, 1, 1], [1, 3, 1], [1, 1, 1], [1, 0, 4], [1, 0, 1], [1, 1, 1], [1, 3, 1], [1, 1, 1], [1, 0, 4]],
    barras: [4, 5, 9], cmp: [0, 4, 5, 9], frases: [[0, 4], [5, 9]], frNom: ['1.ª vez', '2.ª vez'], leeB: 1, obra: 'la lectura',
    ley: 'Debajo de cada nota, sus tiempos: 1 = negra, 4 = redonda (deja sonar el MI los 4 tiempos).',
    titulo: '🏆 Desafío AMA · MI–FA–SOL–FA–MI',
    txt: 'La lectura de la lámina, dos veces: MI al aire, FA con el dedo 1, SOL con el dedo 3, FA y MI, que dura 4 tiempos (redonda). Suenan 4 clics y entras; toca cada nota en el mástil a su tiempo. Meta: 9 de 10, a 60 BPM.' },
  /* G1-RETOS (SMI-09): Desafío AMA de la clase 7 · la misma lectura de N1_cuerdas_1y2, ahora con su ritmo y el metrónomo.
     Compases: |MI RE DO SI|DO RE MI(blanca)|SOL FA MI RE|DO(redonda)|; frases de 2 compases. Logro: 11 de 12 a tiempo. */
  'mastil-c7i': { id: 'ml-fb-c7i', F: 3, oct: false, only: ['1,0', '1,1', '1,3', '2,0', '2,1', '2,3'], dedo: { 0: 'aire', 1: '1', 3: '3' }, st: 'ml7i', modo0: 'int',
    modos: [['int', '1 · Interpreta'], ['obs', '2 · Escucha y observa']],
    lee: [[1, 0, 1], [2, 3, 1], [2, 1, 1], [2, 0, 1], [2, 1, 1], [2, 3, 1], [1, 0, 2], [1, 3, 1], [1, 1, 1], [1, 0, 1], [2, 3, 1], [2, 1, 4]],
    barras: [4, 7, 11], cmp: [0, 4, 7, 11], frases: [[0, 6], [7, 11]], leeB: 1, obra: 'la lectura',
    ley: 'Debajo de cada nota, sus tiempos: 1 = negra, 2 = blanca, 4 = redonda.',
    titulo: '🏆 Desafío AMA · Lectura en dos cuerdas',
    txt: 'La lectura que ya tocaste nota por nota, ahora con su ritmo: negras de 1 tiempo, el MI blanca (2) y el DO final redonda (4). Suenan 4 clics y entras; toca cada nota en el mástil a su tiempo. Meta: 11 de 12, a 60 BPM.' },
  /* G1-HIMNO (SMI-08.7): «Himno de la alegría» tal como lo escribe la lámina institucional N1_oda_alegria.svg (4/4, 8 compases,
     30 notas; verificado contra el pentagrama y la tablatura de la lámina): |MI MI FA SOL|SOL FA MI RE|DO DO RE MI|MI RE RE(blanca)|
     |MI MI FA SOL|SOL FA MI RE|DO DO RE MI|RE DO DO(blanca)|. Frase 1 = compases 1–4 (termina en RE); frase 2 = compases 5–8 (termina en DO). */
  'mastil-c8': { id: 'ml-fb-c8', F: 3, oct: false, only: ['1,0', '1,1', '1,3', '2,1', '2,3'], dedo: { 0: 'aire', 1: '1', 3: '3' }, st: 'ml8', modo0: 'obs',
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[1, 0, 1], [1, 0, 1], [1, 1, 1], [1, 3, 1], [1, 3, 1], [1, 1, 1], [1, 0, 1], [2, 3, 1], [2, 1, 1], [2, 1, 1], [2, 3, 1], [1, 0, 1], [1, 0, 1], [2, 3, 1], [2, 3, 2],
      [1, 0, 1], [1, 0, 1], [1, 1, 1], [1, 3, 1], [1, 3, 1], [1, 1, 1], [1, 0, 1], [2, 3, 1], [2, 1, 1], [2, 1, 1], [2, 3, 1], [1, 0, 1], [2, 3, 1], [2, 1, 1], [2, 1, 2]],
    barras: [4, 8, 12, 15, 19, 23, 27], cmp: [0, 4, 8, 12, 15, 19, 23, 27], frases: [[0, 14], [15, 29]], leeB: 1,
    leeFin: 'Sonó el himno completo.<br><span class="mute">Negras de 1 tiempo; el RE que cierra la frase 1 y el DO del final son blancas de 2 tiempos. Ahora tócalo tú: aquí se evalúa que leas y toques las notas en orden. El ritmo se practica en «Interpreta».</span>',
    titulo: '🎸 El «Himno de la alegría» en el mástil',
    txt: 'Cada nota del pentagrama tiene su lugar en el mástil: <b>MI</b> (1.ª cuerda al aire), <b>FA</b> (1.ª, traste 1, dedo 1), <b>SOL</b> (1.ª, traste 3, dedo 3), <b>DO</b> (2.ª, traste 1, dedo 1) y <b>RE</b> (2.ª, traste 3, dedo 3). La negra dura 1 tiempo y la blanca, 2. La <b>frase 1</b> (compases 1 a 4) termina en RE, como una pregunta; la <b>frase 2</b> (compases 5 a 8) termina en DO, como una respuesta. Practica en tres pasos: escucha y observa, lee y toca, e interpreta.' },
  /* G1-C11-PREP (SMI-08.9): las notas nuevas de las cuerdas 3, 4 y 5 que pide la escala de Do de la lámina N1_escala_do.svg
     (primera posición: DO 5.ª t3 d3 · RE 4.ª aire · MI 4.ª t2 d2 · FA 4.ª t3 d3 · SOL 3.ª aire · LA 3.ª t2 d2). Sonido real: DO3 a LA3. */
  'mastil-c11n': { id: 'ml-fb-c11n', F: 3, oct: false, octR: true, only: ['5,3', '4,0', '4,2', '4,3', '3,0', '3,2'], dedo: { 0: 'aire', 2: '2', 3: '3' }, encuentra: true,
    seq: [[5, 3], [4, 0], [4, 2], [4, 3], [3, 0], [3, 2]], seqFin: 'Cada nota, un paso más aguda: dedo 3, aire, dedo 2, dedo 3, aire, dedo 2.',
    titulo: '🎸 Notas nuevas en las cuerdas 3.ª, 4.ª y 5.ª', st: 'ml11n', cu: '3.ª, 4.ª o 5.ª',
    txt: 'Para la escala de Do necesitas seis notas nuevas: <b>DO</b> (5.ª cuerda, traste 3, dedo 3), <b>RE</b> (4.ª al aire), <b>MI</b> (4.ª, traste 2, dedo 2), <b>FA</b> (4.ª, traste 3, dedo 3), <b>SOL</b> (3.ª al aire) y <b>LA</b> (3.ª, traste 2, dedo 2). Tócalas: verás su nombre, su color, su cuerda, su traste y su dedo, y oirás su sonido real.' },
  /* G1-30 (SMI-10, opción B del director): las mismas seis notas de [[mastil-c11n]] se adelantan en la clase 10 como preparación.
     La clase 11 y su video no cambian. Estado propio (ml10p) para no mezclar el progreso de las dos clases. */
  'mastil-c10p': { id: 'ml-fb-c10p', F: 3, oct: false, octR: true, only: ['5,3', '4,0', '4,2', '4,3', '3,0', '3,2'], dedo: { 0: 'aire', 2: '2', 3: '3' }, encuentra: true,
    seq: [[5, 3], [4, 0], [4, 2], [4, 3], [3, 0], [3, 2]], seqFin: 'Seis notas, cada una un paso más aguda. De MI a FA (4.ª cuerda, trastes 2 y 3) hay 1 traste: un semitono.',
    titulo: '🔭 Preparo la clase 11: seis notas nuevas', st: 'ml10p', cu: '3.ª, 4.ª o 5.ª',
    txt: 'En la próxima clase tocarás la escala de Do. Conoce hoy sus seis notas nuevas: <b>DO</b> (5.ª cuerda, traste 3, dedo 3), <b>RE</b> (4.ª al aire), <b>MI</b> (4.ª, traste 2, dedo 2), <b>FA</b> (4.ª, traste 3, dedo 3), <b>SOL</b> (3.ª al aire) y <b>LA</b> (3.ª, traste 2, dedo 2). Fíjate en lo que aprendiste hoy: de <b>MI a FA</b> hay <b>1 traste</b> (semitono) y de <b>FA a SOL</b>, un tono. Tócalas sin prisa; no hace falta memorizarlas todavía.' },
  /* Escala de Do mayor tal como la escribe N1_escala_do.svg (4/4, 16 negras): |DO RE MI FA|SOL LA SI DO|DO SI LA SOL|FA MI RE DO|.
     Distancias subiendo: T T S T T T S (semitonos MI–FA y SI–DO, como en la clase 10). */
  'mastil-c11': { id: 'ml-fb-c11', F: 3, oct: false, octR: true, only: ['5,3', '4,0', '4,2', '4,3', '3,0', '3,2', '2,0', '2,1'], dedo: { 0: 'aire', 1: '1', 2: '2', 3: '3' }, st: 'ml11', modo0: 'obs',
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[5, 3, 1], [4, 0, 1], [4, 2, 1], [4, 3, 1], [3, 0, 1], [3, 2, 1], [2, 0, 1], [2, 1, 1], [2, 1, 1], [2, 0, 1], [3, 2, 1], [3, 0, 1], [4, 3, 1], [4, 2, 1], [4, 0, 1], [5, 3, 1]],
    barras: [4, 8, 12], cmp: [0, 4, 8, 12], frases: [[0, 7], [8, 15]], frNom: ['Subiendo', 'Bajando'], leeB: 1, ts: true, obra: 'la escala',
    ley: 'Todas son negras: 1 tiempo cada una. Entre dos notas, T = tono y S = semitono: tócalos para escuchar la distancia.',
    leeFin: 'Sonó la escala subiendo y bajando: 16 negras.<br><span class="mute">Ahora tócala tú: aquí se evalúa que leas y toques las notas en orden. El pulso se practica en «Interpreta».</span>',
    titulo: '🎸 La escala de Do mayor en el mástil',
    txt: 'Siete notas y la octava: <b>DO RE MI FA SOL LA SI DO</b>. Empieza en DO (5.ª cuerda, traste 3, dedo 3) y termina en DO agudo (2.ª cuerda, traste 1, dedo 1), que suena igual pero una octava más arriba. Subiendo, las distancias son <b>T T S T T T S</b>: los semitonos están entre MI–FA y SI–DO. Practica en tres pasos: escucha y observa, lee y toca, e interpreta.' },
  /* ===== G-2 (2026-12-02): escalas de Guitarra N2 y N3 en el mástil, copiadas de sus láminas (cuerda, traste y dedo leídos de las
     coordenadas del SVG; las láminas no cambian). Se tocan subiendo y bajando, una negra por tiempo. ===== */
  /* G2_escala_sol: SOL 6/3 d2 · LA 5/0 · SI 5/2 d1 · DO 5/3 d2 · RE 4/0 · MI 4/2 d1 · FA♯ 4/4 d4 · SOL 3/0 (así la escribe la lámina) */
  'mastil-c15': { id: 'ml-fb-c15', F: 4, oct: false, octR: true, only: ['6,3', '5,0', '5,2', '5,3', '4,0', '4,2', '4,4', '3,0'], dedo: { 0: 'aire', 2: '1', 3: '2', 4: '4' }, st: 'ml15', modo0: 'obs',
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[6, 3, 1], [5, 0, 1], [5, 2, 1], [5, 3, 1], [4, 0, 1], [4, 2, 1], [4, 4, 1], [3, 0, 1], [3, 0, 1], [4, 4, 1], [4, 2, 1], [4, 0, 1], [5, 3, 1], [5, 2, 1], [5, 0, 1], [6, 3, 1]],
    barras: [4, 8, 12], cmp: [0, 4, 8, 12], frases: [[0, 7], [8, 15]], frNom: ['Subiendo', 'Bajando'], leeB: 1, ts: true, obra: 'la escala',
    ley: 'Una nota por tiempo. Entre dos notas, T = tono y S = semitono: tócalos para escuchar la distancia.',
    titulo: '🎸 La escala de Sol mayor en el mástil',
    txt: 'Las 8 notas de la lámina: <b>SOL LA SI DO RE MI FA♯ SOL</b>. El FA♯ (4.ª cuerda, traste 4, dedo 4) mantiene la distancia T T S T T T S de la escala mayor. Escucha, lee y toca, e interpreta con el metrónomo.' },
  /* G2_escala_do (con los grados I a VIII): la misma digitación que la escala de Do del Nivel 1 */
  'mastil-c19': { id: 'ml-fb-c19', F: 3, oct: false, octR: true, only: ['5,3', '4,0', '4,2', '4,3', '3,0', '3,2', '2,0', '2,1'], dedo: { 0: 'aire', 1: '1', 2: '2', 3: '3' }, st: 'ml19', modo0: 'int',
    modos: [['int', '1 · Interpreta'], ['obs', '2 · Escucha y observa']],
    lee: [[5, 3, 1], [4, 0, 1], [4, 2, 1], [4, 3, 1], [3, 0, 1], [3, 2, 1], [2, 0, 1], [2, 1, 1], [2, 1, 1], [2, 0, 1], [3, 2, 1], [3, 0, 1], [4, 3, 1], [4, 2, 1], [4, 0, 1], [5, 3, 1]],
    barras: [4, 8, 12], cmp: [0, 4, 8, 12], frases: [[0, 7], [8, 15]], frNom: ['Subiendo (I a VIII)', 'Bajando (VIII a I)'], leeB: 1, obra: 'la escala',
    ley: 'Di el grado de cada nota mientras la tocas: I, II, III, IV, V, VI, VII, VIII.',
    titulo: '🏆 Desafío AMA · La escala de DO con sus grados',
    txt: 'Toca la escala de Do mayor subiendo y bajando con el metrónomo, diciendo el grado de cada nota (DO = I, SOL = V, DO agudo = VIII). Meta: 15 de 16, a 60 BPM.' },
  /* G3_escalas_menores: La menor (LA 5/0 … LA 3/2) y Mi menor (MI 6/0 … MI 4/2), dedos 2 y 3 */
  'mastil-c25a': { id: 'ml-fb-c25a', F: 3, oct: false, octR: true, only: ['5,0', '5,2', '5,3', '4,0', '4,2', '4,3', '3,0', '3,2'], dedo: { 0: 'aire', 2: '2', 3: '3' }, st: 'ml25a', modo0: 'obs',
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[5, 0, 1], [5, 2, 1], [5, 3, 1], [4, 0, 1], [4, 2, 1], [4, 3, 1], [3, 0, 1], [3, 2, 1], [3, 2, 1], [3, 0, 1], [4, 3, 1], [4, 2, 1], [4, 0, 1], [5, 3, 1], [5, 2, 1], [5, 0, 1]],
    barras: [4, 8, 12], cmp: [0, 4, 8, 12], frases: [[0, 7], [8, 15]], frNom: ['Subiendo', 'Bajando'], leeB: 1, ts: true, obra: 'la escala',
    ley: 'Una nota por tiempo. Compara: en la menor, los semitonos están entre SI–DO y MI–FA (T S T T S T T).',
    titulo: '🎸 La escala de La menor en el mástil',
    txt: 'LA SI DO RE MI FA SOL LA, sin alteraciones: es la relativa menor de Do mayor (las mismas notas, empezando en LA).' },
  'mastil-c25b': { id: 'ml-fb-c25b', F: 3, oct: false, octR: true, only: ['6,0', '6,2', '6,3', '5,0', '5,2', '5,3', '4,0', '4,2'], dedo: { 0: 'aire', 2: '2', 3: '3' }, st: 'ml25b', modo0: 'obs',
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[6, 0, 1], [6, 2, 1], [6, 3, 1], [5, 0, 1], [5, 2, 1], [5, 3, 1], [4, 0, 1], [4, 2, 1], [4, 2, 1], [4, 0, 1], [5, 3, 1], [5, 2, 1], [5, 0, 1], [6, 3, 1], [6, 2, 1], [6, 0, 1]],
    barras: [4, 8, 12], cmp: [0, 4, 8, 12], frases: [[0, 7], [8, 15]], frNom: ['Subiendo', 'Bajando'], leeB: 1, ts: true, obra: 'la escala',
    ley: 'Una nota por tiempo. Tiene un FA♯ (6.ª cuerda, traste 2): es la relativa menor de Sol mayor.',
    titulo: '🎸 La escala de Mi menor en el mástil',
    txt: 'MI FA♯ SOL LA SI DO RE MI, con un sostenido (FA♯), igual que Sol mayor.' },
  /* G3_pentatonica: La menor, caja 1 (trastes 5 a 8; dedos 1, 3 y 4) */
  'mastil-c32': { id: 'ml-fb-c32', F: 8, oct: false, octR: true, only: ['6,5', '6,8', '5,5', '5,7', '4,5', '4,7', '3,5', '3,7', '2,5', '2,8', '1,5', '1,8'], dedo: { 5: '1', 7: '3', 8: '4' }, st: 'ml32', modo0: 'obs',
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[6, 5, 1], [6, 8, 1], [5, 5, 1], [5, 7, 1], [4, 5, 1], [4, 7, 1], [3, 5, 1], [3, 7, 1], [2, 5, 1], [2, 8, 1], [1, 5, 1], [1, 8, 1], [1, 8, 1], [1, 5, 1], [2, 8, 1], [2, 5, 1], [3, 7, 1], [3, 5, 1], [4, 7, 1], [4, 5, 1], [5, 7, 1], [5, 5, 1], [6, 8, 1], [6, 5, 1]],
    barras: [4, 8, 12, 16, 20], cmp: [0, 4, 8, 12, 16, 20], frases: [[0, 11], [12, 23]], frNom: ['Subiendo', 'Bajando'], leeB: 1, obra: 'la pentatónica',
    ley: 'Una nota por tiempo. Dos notas por cuerda; dedo 1 en el traste 5.',
    titulo: '🎸 Pentatónica de La menor · caja 1',
    txt: 'LA DO RE MI SOL: cinco notas, sin semitonos que choquen. Empieza en la 6.ª cuerda, traste 5, dedo 1. Es la caja para improvisar sobre Am–F–G–Am y el blues en La.' },
  /* G-3 (2026-12-02), clase 33 (Guitarra N3): «Estudio en Do» (composición AMA al estilo de Sor), leído de la tablatura G3_estudio.svg.
     3/4, cada compás p (bajo) – i (3.ª al aire) – m (melodía): C | C | G7 | C || F | C | G7 | C.
     Bajos: DO 5.ª t3 · SOL 6.ª t3 · FA 4.ª t3. Melodía (texto de la clase): DO – MI – FA – MI · DO – DO – SI – DO. */
  'mastil-c33m': { id: 'ml-fb-c33m', F: 3, oct: false, octR: true, num: 3, only: ['2,1', '1,0', '1,1', '2,0'], dedo: { 0: 'aire', 1: '1' }, st: 'ml33m', modo0: 'obs',
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[2, 1, 3], [1, 0, 3], [1, 1, 3], [1, 0, 3], [2, 1, 3], [2, 1, 3], [2, 0, 3], [2, 1, 3]],
    barras: [1, 2, 3, 4, 5, 6, 7], cmp: [0, 1, 2, 3, 4, 5, 6, 7], frases: [[0, 3], [4, 7]], frNom: ['Frase A · p', 'Frase B · mf → p'], leeB: 1, obra: 'la melodía',
    ley: 'Paso 4 del método: solo la melodía (m), una nota por compás de 3 tiempos. Cántala mientras la tocas.',
    titulo: '🎸 «Estudio en Do» · paso 4: solo la melodía',
    txt: 'La nota aguda de cada compás, la que toca <b>m</b>: DO – MI – FA – MI · DO – DO – SI – DO. Escúchala, cántala y tócala; cada nota dura un compás de 3/4.' },
  'mastil-c33': { id: 'ml-fb-c33', F: 3, oct: false, octR: true, num: 3, only: ['6,3', '5,3', '4,3', '3,0', '3,2', '2,0', '2,1', '1,0', '1,1'], dedo: { 0: 'aire', 1: '1', 2: '2', 3: '3' }, st: 'ml33', modo0: 'obs',
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[5, 3, 1], [3, 0, 1], [2, 1, 1], [5, 3, 1], [3, 0, 1], [1, 0, 1], [6, 3, 1], [3, 0, 1], [1, 1, 1], [5, 3, 1], [3, 0, 1], [1, 0, 1],
      [4, 3, 1], [3, 2, 1], [2, 1, 1], [5, 3, 1], [3, 0, 1], [2, 1, 1], [6, 3, 1], [3, 0, 1], [2, 0, 1], [5, 3, 1], [3, 0, 1], [2, 1, 1]],
    barras: [3, 6, 9, 12, 15, 18, 21], cmp: [0, 3, 6, 9, 12, 15, 18, 21], frases: [[0, 11], [12, 23]], frNom: ['Frase A · C C G7 C · p', 'Frase B · F C G7 C · mf → p'], leeB: 1, obra: 'el estudio',
    ley: 'Paso 5: todo junto, lento. En cada compás: p (bajo), i (3.ª al aire) y m (melodía). Baja a 50 BPM con 🐢 y sube de 5 en 5 cuando salga limpio tres veces.',
    titulo: '🎵 «Estudio en Do» completo, con sonido',
    txt: 'Las 24 notas de la tablatura, en 3/4: <b>p</b> toca el bajo (DO en la 5.ª, SOL en la 6.ª o FA en la 4.ª, traste 3), <b>i</b> la 3.ª al aire y <b>m</b> la melodía. Cadencias G7 → C en los compases 3–4 y 7–8. En el último DO, un pequeño calderón.' },
  /* ===== P-1 (2026-12-02): el mismo componente como teclado de piano (Piano N1, mano derecha en la posición de DO) ===== */
  'teclado-c4': { id: 'ml-kb-c4', piano: true, rango: [0, 7], only: ['0,0', '0,2', '0,4'], fing: { 0: 1, 2: 2, 4: 3 }, st: 'kb4', modo0: 'obs', dedo: {},
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[0, 0, 1, 1], [0, 2, 1, 2], [0, 4, 1, 3], [0, 2, 1, 2], [0, 0, 1, 1], [0, 2, 1, 2], [0, 4, 1, 3], [0, 4, 1, 3], [0, 2, 1, 2], [0, 0, 1, 1], [0, 2, 1, 2], [0, 0, 1, 1]],
    barras: [4, 8], cmp: [0, 4, 8], frases: [[0, 11]], frNom: ['DO, RE y MI'], leeB: 1, obra: 'la lectura',
    ley: 'Todas son negras: 1 tiempo. Dedos de la mano derecha: DO 1, RE 2, MI 3.',
    titulo: '🎹 DO, RE y MI con la mano derecha', txt: 'La lectura de la lámina en el teclado: DO con el dedo 1 (pulgar), RE con el 2 y MI con el 3. Escucha, lee y toca, e interpreta con el metrónomo.' },
  'teclado-c5': { id: 'ml-kb-c5', piano: true, rango: [0, 7], only: ['0,0', '0,2', '0,4', '0,5', '0,7'], fing: { 0: 1, 2: 2, 4: 3, 5: 4, 7: 5 }, st: 'kb5', modo0: 'obs', dedo: {},
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[0, 0, 1, 1], [0, 2, 1, 2], [0, 4, 1, 3], [0, 5, 1, 4], [0, 7, 1, 5], [0, 5, 1, 4], [0, 4, 1, 3], [0, 2, 1, 2], [0, 0, 4, 1]],
    barras: [4, 8], cmp: [0, 4, 8], frases: [[0, 8]], frNom: ['Cinco dedos'], leeB: 1, obra: 'el ejercicio',
    ley: 'Ocho negras y el DO final, redonda (4 tiempos).',
    titulo: '🎹 Cinco dedos: DO RE MI FA SOL', txt: 'Un dedo para cada tecla: DO 1, RE 2, MI 3, FA 4, SOL 5, y vuelta. Mano derecha; la lámina muestra también la izquierda.' },
  'teclado-c8': { id: 'ml-kb-c8', piano: true, rango: [0, 7], only: ['0,0', '0,2', '0,4', '0,5', '0,7'], fing: { 0: 1, 2: 2, 4: 3, 5: 4, 7: 5 }, st: 'kb8', modo0: 'obs', dedo: {},
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[0, 4, 1, 3], [0, 4, 1, 3], [0, 5, 1, 4], [0, 7, 1, 5], [0, 7, 1, 5], [0, 5, 1, 4], [0, 4, 1, 3], [0, 2, 1, 2], [0, 0, 1, 1], [0, 0, 1, 1], [0, 2, 1, 2], [0, 4, 1, 3], [0, 4, 1, 3], [0, 2, 1, 2], [0, 2, 2, 2],
      [0, 4, 1, 3], [0, 4, 1, 3], [0, 5, 1, 4], [0, 7, 1, 5], [0, 7, 1, 5], [0, 5, 1, 4], [0, 4, 1, 3], [0, 2, 1, 2], [0, 0, 1, 1], [0, 0, 1, 1], [0, 2, 1, 2], [0, 4, 1, 3], [0, 2, 1, 2], [0, 0, 1, 1], [0, 0, 2, 1]],
    barras: [4, 8, 12, 15, 19, 23, 27], cmp: [0, 4, 8, 12, 15, 19, 23, 27], frases: [[0, 14], [15, 29]], leeB: 1,
    titulo: '🎹 El «Himno de la alegría» en el teclado',
    txt: 'Mano derecha en la posición de DO (DO 1, RE 2, MI 3, FA 4, SOL 5). La <b>frase 1</b> termina en RE, como una pregunta; la <b>frase 2</b> termina en DO, como una respuesta. Negras de 1 tiempo; el RE y el DO finales son blancas de 2.' },
  'teclado-c11': { id: 'ml-kb-c11', piano: true, rango: [0, 12], only: ['0,0', '0,2', '0,4', '0,5', '0,7', '0,9', '0,11', '0,12'], fing: {}, st: 'kb11', modo0: 'obs', dedo: {},
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Interpreta']],
    lee: [[0, 0, 1, 1], [0, 2, 1, 2], [0, 4, 1, 3], [0, 5, 1, 1], [0, 7, 1, 2], [0, 9, 1, 3], [0, 11, 1, 4], [0, 12, 1, 5], [0, 12, 1, 5], [0, 11, 1, 4], [0, 9, 1, 3], [0, 7, 1, 2], [0, 5, 1, 1], [0, 4, 1, 3], [0, 2, 1, 2], [0, 0, 1, 1]],
    barras: [4, 8, 12], cmp: [0, 4, 8, 12], frases: [[0, 7], [8, 15]], frNom: ['Subiendo', 'Bajando'], leeB: 1, ts: true, obra: 'la escala',
    ley: 'Una nota por tiempo. Subiendo, el pulgar pasa por debajo para tocar FA (dedo 1); bajando, el dedo 3 cruza por encima para tocar MI.',
    titulo: '🎹 La escala de Do mayor con la mano derecha',
    txt: 'Dedos de la lámina: subiendo 1 2 3 · 1 2 3 4 5 (paso del pulgar en FA); bajando 5 4 3 2 1 · 3 2 1. Mira el dedo de cada nota en la tira de «Escucha y observa».' },
  /* ===== P-2 (2026-12-02): Piano N2 clase 19 · escala de Sol mayor con la mano derecha y Desafío AMA (dedos de la tabla de la clase: 1 2 3 · 1 2 3 4 5) ===== */
  'teclado-p19': { id: 'ml-kb-p19', piano: true, rango: [7, 19], only: ['0,7', '0,9', '0,11', '0,12', '0,14', '0,16', '0,18', '0,19'], fing: {}, st: 'kbp19', modo0: 'obs', dedo: {},
    modos: [['exp', 'Explorar'], ['obs', '1 · Escucha y observa'], ['lee', '2 · Lee y toca'], ['int', '3 · Desafío AMA']],
    lee: [[0, 7, 1, 1], [0, 9, 1, 2], [0, 11, 1, 3], [0, 12, 1, 1], [0, 14, 1, 2], [0, 16, 1, 3], [0, 18, 1, 4], [0, 19, 1, 5], [0, 19, 1, 5], [0, 18, 1, 4], [0, 16, 1, 3], [0, 14, 1, 2], [0, 12, 1, 1], [0, 11, 1, 3], [0, 9, 1, 2], [0, 7, 1, 1]],
    barras: [4, 8, 12], cmp: [0, 4, 8, 12], frases: [[0, 7], [8, 15]], frNom: ['Subiendo', 'Bajando'], leeB: 1, ts: true, obra: 'la escala de Sol',
    ley: 'Una nota por tiempo. Subiendo, el pulgar pasa por debajo para tocar DO (dedo 1); bajando, el dedo 3 cruza por encima para tocar SI. ¡No olvides el FA♯ (tecla negra) con el dedo 4!',
    titulo: '🎵 Desafío AMA · La escala de Sol mayor con la mano derecha',
    txt: 'Dedos de la tabla: subiendo 1 2 3 · 1 2 3 4 5 (paso del pulgar en DO); bajando 5 4 3 2 1 · 3 2 1. La 7.ª nota es <b>FA♯</b>, la sensible que quiere volver a SOL. En «Desafío AMA», tócala con el metrónomo y sube el tempo.' },
  /* ===== J-1 · Bajo de 5 cuerdas (2026-12-03): notas y dedos tomados de las láminas y del texto de cada clase ===== */
  'mastil-j3': { id: 'ml-fb-j3', bajo: true, F: 1, oct: false, aire: true, only: ['1,0', '2,0', '3,0', '4,0', '5,0'], encuentra: true, st: 'mlj3',
    encTxt: 'Te diré el nombre de una cuerda y tú la tocas al aire. Sin nombres ni colores: ¡a demostrar!',
    titulo: '🎸 Las 5 cuerdas al aire del bajo', txt: 'De la más grave a la más aguda: SI (5.ª), MI (4.ª), LA (3.ª), RE (2.ª) y SOL (1.ª). Tócalas y escúchalas. Si tu bajo es de 4 cuerdas, omite la cuerda SI.' },
  'mastil-j4': { id: 'ml-fb-j4', bajo: true, F: 3, oct: false, only: ['4,0', '4,1', '4,3'], dedo: { 1: '1', 3: '3' }, encuentra: true, st: 'mlj4', cu: '4.ª (MI)',
    seq: [[4, 0], [4, 1], [4, 3], [4, 1], [4, 0]], seqFin: 'Ahora tócala tú en el bajo: aire, dedo 1, dedo 3, dedo 1, aire.',
    titulo: '🎸 Mis primeras notas · Cuerda MI', txt: 'Solo la cuerda MI (4.ª): MI al aire, FA con el dedo 1 en el traste 1 y SOL con el dedo 3 en el traste 3. Tócalas y escúchalas.' },
  'mastil-j6': { id: 'ml-fb-j6', bajo: true, F: 3, oct: false, only: ['3,0', '3,2', '3,3'], dedo: { 2: '2', 3: '3' }, encuentra: true, st: 'mlj6', cu: '3.ª (LA)',
    seq: [[3, 0], [3, 2], [3, 3], [3, 2], [3, 0]], seqFin: 'Ahora tócala tú en el bajo: aire, dedo 2, dedo 3, dedo 2, aire.',
    titulo: '🎸 Cuerda LA: LA, SI y DO', txt: 'Solo la cuerda LA (3.ª): LA al aire, SI con el dedo 2 en el traste 2 y DO con el dedo 3 en el traste 3. Tócalas y escúchalas.' },
  'mastil-j7': { id: 'ml-fb-j7', bajo: true, F: 3, oct: false, only: ['2,0', '2,2', '2,3'], dedo: { 2: '2', 3: '3' }, encuentra: true, st: 'mlj7', cu: '2.ª (RE)',
    seq: [[2, 0], [2, 2], [2, 3], [2, 2], [2, 0]], seqFin: 'Ahora tócala tú en el bajo: aire, dedo 2, dedo 3, dedo 2, aire.',
    titulo: '🎸 Cuerda RE: RE, MI y FA', txt: 'Solo la cuerda RE (2.ª): RE al aire, MI con el dedo 2 en el traste 2 y FA con el dedo 3 en el traste 3. Tócalas y escúchalas.' },
  'mastil-j10': { id: 'ml-fb-j10', bajo: true, F: 3, oct: false, only: ['5,0', '5,1', '5,3'], dedo: { 1: '1', 3: '3' }, encuentra: true, st: 'mlj10', cu: '5.ª (SI)',
    seq: [[5, 0], [5, 1], [5, 3], [5, 1], [5, 0]], seqFin: 'SI–DO es un semitono (1 traste) y DO–RE es un tono (2 trastes). Si tu bajo es de 4 cuerdas, omite la cuerda SI. DO está en la cuerda LA, traste 3, y RE es la cuerda RE al aire.',
    titulo: '🎸 Cuerda SI: las notas más graves', txt: 'Solo la cuerda SI (5.ª): SI al aire, DO con el dedo 1 en el traste 1 y RE con el dedo 3 en el traste 3. Tócalas y escucha el semitono y el tono.' },
  'mastil-j11': { id: 'ml-fb-j11', bajo: true, F: 3, oct: false, only: ['5,1', '5,3', '4,0', '4,1', '4,3', '3,0', '3,2', '3,3'],
    dedo: {}, dedoP: { '5,1': '1', '5,3': '3', '4,1': '1', '4,3': '3', '3,2': '2', '3,3': '3' }, encuentra: true, st: 'mlj11',
    encTxt: 'Te diré una nota de la escala de Do y tú la tocas en el mástil. Sin nombres, colores ni dedos: ¡a demostrar!',
    seq: [[5, 1], [5, 3], [4, 0], [4, 1], [4, 3], [3, 0], [3, 2], [3, 3], [3, 2], [3, 0], [4, 3], [4, 1], [4, 0], [5, 3], [5, 1, 2]],
    seqFin: 'Sonó la escala de Do, subiendo y bajando. Si tu bajo es de 4 cuerdas, omite la cuerda SI. Empieza en DO de la cuerda LA, traste 3.',
    titulo: '🎸 La escala de Do en el bajo', txt: 'DO y RE en la cuerda SI, MI–FA–SOL en la cuerda MI y LA–SI–DO en la cuerda LA. Tócala nota por nota o escúchala completa.' },
  'mastil-j14': { id: 'ml-fb-j14', bajo: true, F: 5, oct: false, only: ['3,3', '2,5', '4,3', '3,5', '4,1', '3,0', '2,2'],
    dedo: {}, dedoP: { '3,3': '1', '2,5': '3 o 4', '4,3': '1', '3,5': '3 o 4', '4,1': '1' }, st: 'mlj14',
    seq: [[3, 3], [2, 5], [4, 3], [3, 5], [4, 1], [3, 3], [3, 0], [2, 2]], seqFin: 'Raíz y quinta de C, G, F y Am. Quinta arriba: una cuerda más aguda y dos trastes más. En F, DO (cuerda LA, traste 3) es la quinta.',
    titulo: '🎸 Raíz y quinta', txt: 'C: DO (cuerda LA, traste 3) y SOL (cuerda RE, traste 5) · G: SOL (cuerda MI, traste 3) y RE (cuerda LA, traste 5) · F: FA (cuerda MI, traste 1) y DO (cuerda LA, traste 3) · Am: LA (cuerda LA al aire) y MI (cuerda RE, traste 2). Dedo 1 en la raíz; dedo 3 o 4 en la quinta.' },
  'mastil-j16': { id: 'ml-fb-j16', bajo: true, F: 5, oct: false, only: ['4,3', '4,5', '3,2', '3,3', '3,5', '2,2', '2,4', '2,5'],
    dedo: {}, dedoP: { '4,3': '2', '4,5': '4', '3,2': '1', '3,3': '2', '3,5': '4', '2,2': '1', '2,4': '3', '2,5': '4' }, encuentra: true, st: 'mlj16',
    encTxt: 'Te diré una nota de la escala de SOL mayor y tú la tocas en la forma. Sin nombres, colores ni dedos: ¡a demostrar!',
    seq: [[4, 3], [4, 5], [3, 2], [3, 3], [3, 5], [2, 2], [2, 4], [2, 5, 2]], seqFin: 'Sonó la escala de SOL mayor: tiene FA♯. Con la misma forma desde la cuerda LA, traste 3, tocas DO mayor.',
    titulo: '🎸 La escala mayor móvil · SOL mayor', txt: 'Desde SOL (cuerda MI, traste 3) con el dedo 2: 3 cuerdas y un dedo por traste. La misma forma se mueve a cualquier traste.' },
  'mastil-j18': { id: 'ml-fb-j18', bajo: true, F: 5, oct: false, only: ['3,3', '2,2', '2,5', '1,5', '4,3', '3,2', '3,5'],
    dedo: {}, dedoP: { '3,3': '2', '2,2': '1', '2,5': '4', '1,5': '4', '4,3': '2', '3,2': '1', '3,5': '4' }, st: 'mlj18',
    seq: [[3, 3], [2, 2], [2, 5], [1, 5, 2], [4, 3], [3, 2], [3, 5], [2, 5, 2]], seqFin: 'Arpegio de C (DO–MI–SOL–DO) y de G (SOL–SI–RE–SOL): raíz con el dedo 2, el 3 un traste atrás en la cuerda siguiente con el dedo 1, el 5 y el 8 con el dedo 4.',
    titulo: '🎸 El arpegio mayor', txt: 'C desde DO (cuerda LA, traste 3) y G desde SOL (cuerda MI, traste 3): la misma forma 1 – 3 – 5 – 8.' },
  'mastil-j19': { id: 'ml-fb-j19', bajo: true, F: 8, oct: false, only: ['4,5', '4,8', '3,7', '2,7', '3,5', '3,8', '1,7'],
    dedo: {}, dedoP: { '4,5': '1', '4,8': '4', '3,7': '3', '2,7': '3', '3,5': '1', '3,8': '4', '1,7': '3' }, st: 'mlj19',
    seq: [[4, 5], [4, 8], [3, 7], [2, 7, 2], [3, 5], [3, 8], [2, 7], [1, 7, 2]], seqFin: 'Arpegio de Am (LA–DO–MI–LA) y de Dm (RE–FA–LA–RE): raíz con el dedo 1, la ♭3 tres trastes adelante con el dedo 4, el 5 y el 8 con el dedo 3.',
    titulo: '🎸 El arpegio menor', txt: 'Am desde LA (cuerda MI, traste 5) y Dm desde RE (cuerda LA, traste 5): la forma 1 – ♭3 – 5 – 8.' },
  /* ===== 10.4.5 · Bajo de 5 cuerdas en N1–N3 (2026-12-14): solo clases con posiciones explícitas en su texto o en su lámina.
     escr: muestra altura escrita y sonora (el bajo suena una octava más grave). ver0: 'none' = empieza sin nombres ni colores (N3). desde: traste al que se desplaza el mástil. encClase: acepta la nota en cualquier posición. verOn: 'all' = el botón de nombres muestra también los sostenidos (FA♯ en SOL mayor). ===== */
  'mastil-j9': { id: 'ml-fb-j9', bajo: true, F: 3, oct: false, only: ['3,3', '2,0', '4,0', '4,1', '4,3', '3,0'], dedo: {}, dedoP: { '4,1': '1', '4,3': '3', '3,3': '3' }, encuentra: true, st: 'mlj9',
    encTxt: 'Te diré la raíz de un acorde y tú la tocas en el mástil. Sin nombres, colores ni dedos: ¡a demostrar!',
    seq: [[3, 3], [4, 1], [4, 3], [3, 3, 2]], seqFin: 'Sonaron las raíces de CM – FM – GM – CM. FA y SOL (cuerda MI) y DO (cuerda LA) forman la «cajita» de los trastes 1 a 3.',
    titulo: '🎸 Las raíces de los acordes', txt: 'CM: DO (cuerda LA, traste 3) · DM: RE (cuerda RE al aire) · EM y Em: MI (cuerda MI al aire) · FM: FA (cuerda MI, traste 1) · GM: SOL (cuerda MI, traste 3) · AM y Am: LA (cuerda LA al aire). Toca cada raíz y escúchala.' },
  'mastil-j17': { id: 'ml-fb-j17', bajo: true, escr: true, verOn: 'all', F: 7, desde: 4, oct: false, only: ['4,5', '4,7', '3,4', '3,5', '3,7', '2,4', '2,6', '2,7'],
    dedo: {}, dedoP: { '4,5': '2', '4,7': '4', '3,4': '1', '3,5': '2', '3,7': '4', '2,4': '1', '2,6': '3', '2,7': '4' }, st: 'mlj17',
    seq: [[4, 5], [4, 7], [3, 4], [3, 5], [3, 7], [2, 4], [2, 6], [2, 7, 2]], seqFin: 'Sonó LA mayor: 1 LA · 2 SI · 3 DO♯ · 4 RE · 5 MI · 6 FA♯ · 7 SOL♯ · 8 LA. Dilo en voz alta mientras tocas.',
    titulo: '🎸 La forma se mueve · LA mayor', txt: 'La forma de SOL mayor de la clase 16, dos trastes más arriba: raíz LA en la cuerda MI, traste 5, con el dedo 2. Un dedo por traste, del 4 al 7. Los grados quedan en el mismo lugar.' },
  'mastil-j20': { id: 'ml-fb-j20', bajo: true, escr: true, verOn: 'all', F: 5, desde: 2, oct: false, only: ['5,3', '5,5', '4,2', '4,3', '4,5', '3,2', '3,3', '3,5', '2,2', '2,4', '2,5', '1,2', '1,4', '1,5'],
    dedo: { 2: '1', 3: '2', 4: '3', 5: '4' }, st: 'mlj20',
    seq: [[5, 3], [5, 5], [4, 2], [4, 3], [4, 5], [3, 2], [3, 3], [3, 5], [2, 2], [2, 4], [2, 5], [1, 2], [1, 4], [1, 5, 2]],
    seqFin: 'Sonó el patrón 1 de SOL mayor, de la nota más grave a la más aguda. SOL está en la cuerda MI, traste 3, y en la cuerda RE, traste 5. Para LA mayor, pon el dedo 2 en la cuerda MI, traste 5.',
    titulo: '🎸 Patrón 1 · SOL mayor (trastes 2 a 5)', txt: 'Caja de 4 trastes en las 5 cuerdas: dedo 1 en el traste 2 y dedo 4 en el traste 5. La raíz SOL va con el dedo 2 en la cuerda MI, traste 3. ' + MLB4 },
  'mastil-j20b': { id: 'ml-fb-j20b', bajo: true, escr: true, verOn: 'all', F: 12, desde: 9, oct: false, only: ['5,10', '5,12', '4,10', '4,12', '3,9', '3,10', '3,12', '2,9', '2,10', '2,12', '1,9', '1,11', '1,12'],
    dedo: { 9: '1', 10: '2', 11: '3', 12: '4' }, st: 'mlj20b',
    seq: [[5, 10], [5, 12], [4, 10], [4, 12], [3, 9], [3, 10], [3, 12], [2, 9], [2, 10], [2, 12], [1, 9], [1, 11], [1, 12, 2]],
    seqFin: 'Sonó el patrón 4 de SOL mayor. SOL está en la cuerda LA, traste 10, y en la cuerda SOL, traste 12. Para DO mayor, pon el dedo 2 en la cuerda LA, traste 3.',
    titulo: '🎸 Patrón 4 · SOL mayor (trastes 9 a 12)', txt: 'La misma idea, más arriba: dedo 1 en el traste 9 y dedo 4 en el traste 12. La raíz SOL va con el dedo 2 en la cuerda LA, traste 10. ' + MLB4 },
  'mastil-j22': { id: 'ml-fb-j22', bajo: true, escr: true, F: 12, oct: false, encuentra: true, encClase: true, st: 'mlj22',
    only: (() => { const o = []; for (let s = 1; s <= 5; s++) for (let f = 0; f <= 12; f++) if ([0, 2, 4, 5, 7, 9, 11].includes((MLBJ[s - 1] + f) % 12)) o.push(s + ',' + f); return o; })(),
    encTxt: 'Te diré una nota natural y tú la tocas en cualquier cuerda, del traste 0 al 12. Sin nombres ni colores: ¡a demostrar!',
    seq: [[3, 0], [3, 2], [3, 3], [3, 5], [3, 7], [3, 8], [3, 10], [3, 12, 2]], seqFin: 'Sonaron las notas naturales de la cuerda LA, del traste 0 al 12. Entre MI–FA y SI–DO no hay traste vacío.',
    titulo: '🗺️ El mapa del mástil · notas naturales', txt: 'Las 7 notas naturales en las 5 cuerdas, del traste 0 al 12. Marcadores: trastes 3, 5, 7, 9 y 12. El traste 5 de una cuerda es la cuerda siguiente al aire. Elige «Sin nombres» para practicar de memoria.' },
  'mastil-j23': { id: 'ml-fb-j23', bajo: true, escr: true, F: 5, oct: false, only: ['4,3', '3,2', '3,5', '2,3', '3,0', '2,0', '4,0'],
    dedo: {}, dedoP: { '4,3': '2', '3,2': '1', '3,5': '4', '2,3': '2' }, st: 'mlj23',
    seq: [[4, 3], [3, 2], [3, 5], [2, 3], [3, 5], [3, 2], [4, 3, 2]], seqFin: 'Sonó el arpegio de G7: 1 – 3 – 5 – ♭7 – 5 – 3 – 1. La ♭7 (FA) está dos cuerdas más aguda, en el mismo traste de la raíz.',
    titulo: '🎸 Séptima dominante · G7 y las raíces del blues', txt: 'G7: SOL (cuerda MI, traste 3), SI (cuerda LA, traste 2), RE (cuerda LA, traste 5) y FA (cuerda RE, traste 3). Las raíces del blues en LA van al aire: LA (3.ª), RE (2.ª) y MI (4.ª).' },
  'mastil-j25a': { id: 'ml-fb-j25a', bajo: true, escr: true, ver0: 'none', F: 15, oct: false, only: ['4,0', '4,1', '4,3', '4,5', '4,7', '4,8', '4,10', '4,12', '4,13', '4,15'], st: 'mlj25a',
    seq: [[4, 0], [4, 1], [4, 3], [4, 5], [4, 7], [4, 8], [4, 10], [4, 12], [4, 13], [4, 15, 2]], seqFin: 'MI en el traste 0 y MI en el traste 12: la misma nota, una octava más aguda. Desde el 12 todo se repite: 13 = FA, 15 = SOL.',
    titulo: '🎸 El bajo es doble · cuerda MI', txt: 'Las notas naturales de la cuerda MI, del traste 0 al 15. Toca MI al aire y MI en el traste 12 y compáralas. Marcadores: 3, 5, 7, 9, 12 (doble) y 15.' },
  'mastil-j25': { id: 'ml-fb-j25', bajo: true, escr: true, verOn: 'all', ver0: 'none', F: 7, desde: 4, oct: false, only: ['5,5', '5,7', '4,5', '4,7', '3,5', '3,7', '2,4', '2,5', '2,7', '1,4', '1,5', '1,7'],
    dedo: { 4: '1', 5: '2', 6: '3', 7: '4' }, st: 'mlj25',
    seq: [[5, 5], [5, 7], [4, 5], [4, 7], [3, 5], [3, 7], [2, 4], [2, 5], [2, 7], [1, 4], [1, 5], [1, 7, 2]],
    seqFin: 'Sonó el patrón 2 de SOL mayor. La raíz SOL está en la cuerda RE, traste 5, con el dedo 2. Comparte con el patrón 1 las notas de los trastes 4 y 5.',
    titulo: '🎸 Patrón 2 · SOL mayor (trastes 4 a 7)', txt: 'Caja de 4 trastes, un dedo por traste: dedo 1 en el traste 4 y dedo 4 en el traste 7. Empieza sin nombres; actívalos solo si los necesitas. ' + MLB4 },
  'mastil-j27': { id: 'ml-fb-j27', bajo: true, escr: true, verOn: 'all', ver0: 'none', F: 10, desde: 7, oct: false, only: ['5,7', '5,8', '5,10', '4,7', '4,8', '4,10', '3,7', '3,9', '3,10', '2,7', '2,9', '2,10', '1,7', '1,9'],
    dedo: { 7: '1', 8: '2', 9: '3', 10: '4' }, st: 'mlj27',
    seq: [[5, 7], [5, 8], [5, 10], [4, 7], [4, 8], [4, 10], [3, 7], [3, 9], [3, 10], [2, 7], [2, 9], [2, 10], [1, 7], [1, 9, 2]],
    seqFin: 'Sonó el patrón 3 de SOL mayor. SOL está en la cuerda SI, traste 8 (dedo 2), y en la cuerda LA, traste 10 (dedo 4). Bajo de 4 cuerdas: usa la raíz de la cuerda LA.',
    titulo: '🎸 Patrón 3 · SOL mayor (trastes 7 a 10)', txt: 'Caja de 4 trastes, un dedo por traste: dedo 1 en el traste 7 y dedo 4 en el traste 10. Empieza sin nombres; actívalos solo si los necesitas.' },
  'mastil-j28': { id: 'ml-fb-j28', bajo: true, escr: true, ver0: 'none', F: 7, oct: false, only: ['4,3', '2,5', '3,5', '1,7', '5,3'], st: 'mlj28',
    seq: [[4, 3], [2, 5, 2], [3, 5], [1, 7, 2], [3, 5], [5, 3, 2]], seqFin: 'SOL y su octava arriba; RE y su octava arriba; RE y su octava abajo, en la cuerda SI. Si tu bajo es de 4 cuerdas, la octava abajo de la cuerda LA no está.',
    titulo: '🎸 El truco de las octavas', txt: 'Octava arriba: dos cuerdas más agudas, dos trastes adelante (SOL: cuerda MI, traste 3 → cuerda RE, traste 5). Octava abajo: dos cuerdas más graves, dos trastes atrás (RE: cuerda LA, traste 5 → cuerda SI, traste 3).' },
  'mastil-j28b': { id: 'ml-fb-j28b', bajo: true, escr: true, ver0: 'none', F: 15, desde: 3, oct: false, only: ['3,3', '3,5', '3,7', '3,8', '3,10', '3,12', '3,14', '3,15'], st: 'mlj28b',
    seq: [[3, 3], [3, 5], [3, 7], [3, 8], [3, 10], [3, 12], [3, 14], [3, 15, 2]], seqFin: 'T – T – S – T – T – T – S: la escala mayor en una sola cuerda. Si empiezo en otro traste, construyo otra escala mayor.',
    titulo: '🎸 Escala mayor en una sola cuerda · DO en la cuerda LA', txt: 'Desde DO (cuerda LA, traste 3) subo por la misma cuerda: 2 trastes, 2, 1, 2, 2, 2 y 1. Nombra cada nota y compárala con los patrones.' },
  'mastil-j32': { id: 'ml-fb-j32', bajo: true, escr: true, verOn: 'all', ver0: 'none', F: 15, desde: 12, oct: false, only: ['5,12', '5,13', '5,15', '4,12', '4,14', '4,15', '3,12', '3,14', '3,15', '2,12', '2,14', '1,12', '1,14'],
    dedo: { 12: '1', 13: '2', 14: '3', 15: '4' }, st: 'mlj32',
    seq: [[5, 12], [5, 13], [5, 15], [4, 12], [4, 14], [4, 15], [3, 12], [3, 14], [3, 15], [2, 12], [2, 14], [1, 12], [1, 14, 2]],
    seqFin: 'Sonó el patrón 5 de SOL mayor. SOL está en la cuerda SOL, traste 12 (dedo 1), y en la cuerda MI, traste 15 (dedo 4). Después del patrón 5 vuelve el patrón 1, una octava arriba.',
    titulo: '🎸 Patrón 5 · SOL mayor (trastes 12 a 15)', txt: 'Caja de 4 trastes, un dedo por traste: dedo 1 en el traste 12 y dedo 4 en el traste 15. Empieza sin nombres; actívalos solo si los necesitas.' },
  'mastil-j32b': { id: 'ml-fb-j32b', bajo: true, escr: true, ver0: 'none', F: 8, desde: 5, oct: false, only: ['5,5', '5,8', '4,5', '4,8', '3,5', '3,7', '2,5', '2,7', '1,5', '1,7'],
    dedo: { 5: '1', 7: '3', 8: '4' }, st: 'mlj32b',
    seq: [[5, 5], [5, 8], [4, 5], [4, 8], [3, 5], [3, 7], [2, 5], [2, 7], [1, 5], [1, 7, 2]], seqFin: 'Sonó la pentatónica de LA menor: 1 – ♭3 – 4 – 5 – ♭7, dos notas por cuerda. La raíz LA está en la cuerda MI, traste 5, y en la cuerda RE, traste 7.',
    titulo: '🎸 Pentatónica de LA menor (trastes 5 a 8)', txt: 'LA – DO – RE – MI – SOL, dos notas por cuerda. Es ideal para los rellenos: termina en LA justo en el 1.' },
  'mastil-j34': { id: 'ml-fb-j34', bajo: true, escr: true, verOn: 'all', ver0: 'none', F: 15, oct: false, st: 'mlj34',
    only: (() => { const o = []; for (let s = 1; s <= 5; s++) for (let f = 2; f <= 15; f++) if ([7, 9, 11, 0, 2, 4, 6].includes((MLBJ[s - 1] + f) % 12)) o.push(s + ',' + f); return o; })(),
    seq: [[4, 3], [2, 5], [5, 8], [3, 10], [1, 12], [4, 15, 2]], seqFin: 'Sonaron los SOL de la cadena, del traste 3 al 15: la raíz te guía de un patrón al siguiente.',
    titulo: '🎸 Los 5 patrones de SOL mayor en todo el mástil', txt: 'Todas las notas de SOL mayor del traste 2 al 15. La cadena: patrón 1 (trastes 2–5), 2 (4–7), 3 (7–10), 4 (9–12) y 5 (12–15). Dos patrones vecinos comparten notas: así recorro el mástil sin detenerme.' },
};
const mlHz = m => AMA.mus.frec(m); /* 10.4.5: misma fórmula, desde el núcleo */
/* Bloques G-2 y P-1 (2026-12-02): el mismo componente sirve de teclado de piano (c.piano: posiciones [0, semitonos desde DO4]).
   MLINST indica el instrumento del último componente tocado: 'g' guitarra, 'piano' piano. */
let MLINST = 'g';
const mlSnd = (m, t, bass, vol, tone) => MLINST === 'piano' ? viPiano(m, t || undefined) : viPluck(m, t, bass || MLINST === 'b', vol, tone);
const mlMk = (svg, L) => { if (!svg) return; if (svg.dataset.car === 'bajo') return mlB5(() => viMark(svg, L)); if (svg.dataset.car !== 'piano') return viMark(svg, L);
  svg.querySelectorAll('.pk-on').forEach(x => x.classList.remove('pk-on'));
  L.forEach(([s, f]) => { const k = svg.querySelector('[data-vf="0,' + f + '"]'); if (k) { k.classList.add('pk-on'); setTimeout(() => k.classList.remove('pk-on'), 450); } }); };
const MLBL = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24], MLNEG = [1, 3, 6, 8, 10, 13, 15, 18, 20, 22];
/* Teclado: teclas blancas de c.rango[0] a c.rango[1] y las negras entre ellas; color y nombre solo en las teclas de la clase (c.only) */
function mlTeclado(c, v, dd) { const ws = MLBL.filter(f => f >= c.rango[0] && f <= c.rango[1]), W = 46, H = 170, B = 30, act = c.only.map(x => +x.split(',')[1]);
  let h = '<svg class="vi-fb vi-kb" data-car="piano" viewBox="0 0 ' + (ws.length * W) + ' ' + H + '" width="' + (ws.length * W) + '" height="' + H + '" role="group" aria-label="Teclado">';
  ws.forEach((f, i) => { const p = mlPos(0, f), on = act.includes(f), col = v !== 'none' && on ? (NCOL[p.n] || '#fbf7ef') : '#fbf7ef', fi = c.fing && c.fing[f];
    h += '<rect data-vf="0,' + f + '" x="' + (i * W + 1) + '" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="6" fill="' + col + '" stroke="#000" tabindex="0" role="button" aria-label="' + p.n.toUpperCase() + (fi ? ', dedo ' + fi : '') + '"></rect>';
    if (v !== 'none' && on) h += '<text x="' + (i * W + W / 2) + '" y="' + (H - 14) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + ntx(col) + '" pointer-events="none">' + p.n.toUpperCase() + '</text>';
    if (dd && fi) h += '<g pointer-events="none"><circle cx="' + (i * W + W / 2) + '" cy="' + (H - 48) + '" r="11" fill="#000"/><text x="' + (i * W + W / 2) + '" y="' + (H - 43) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">' + fi + '</text></g>'; });
  /* P-2: una tecla negra de la clase (por ejemplo FA♯ en Sol mayor) lleva el color de su natural, su nombre y su dedo */
  ws.forEach((f, i) => { const n = f + 1; if (!MLNEG.includes(n) || n > c.rango[1]) return; const p = mlPos(0, n), on = v !== 'none' && act.includes(n), col = on ? (nc(p.n) || '#111') : '#111', fi = c.fing && c.fing[n], x = (i + 1) * W - B / 2;
    h += '<rect data-vf="0,' + n + '" x="' + x + '" y="1" width="' + B + '" height="100" rx="4" fill="' + col + '" stroke="#000" stroke-width="' + (on ? 2 : 1) + '" tabindex="0" role="button" aria-label="' + p.n.toUpperCase() + (fi ? ', dedo ' + fi : '') + '"></rect>';
    if (on) h += '<text x="' + (x + B / 2) + '" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="' + ntx(col) + '" pointer-events="none">' + p.n.toUpperCase() + '</text>';
    if (dd && fi) h += '<g pointer-events="none"><circle cx="' + (x + B / 2) + '" cy="64" r="11" fill="#fff"/><text x="' + (x + B / 2) + '" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#000">' + fi + '</text></g>'; });
  return h + '</svg>'; }
const mlSt = k => k === 'mastil' ? (S.ml = S.ml || {}) : (S[MLCFG[k].st] = S[MLCFG[k].st] || {});
const mlPk = x => { const [s, f] = String(x).split(',').map(Number); return mlPos(s, f); };
const mlNom = (p, c) => p.n.toUpperCase() + (c.oct ? p.oct : '');
function mlPos(s, f) { const m = (s === 0 ? 60 : (MLINST === 'b' ? MLBJ : viOpen('guitarra'))[s - 1]) + f, [n, l] = viName(m); return { s, f, m, n, l, oct: Math.floor(m / 12) - 1, hz: mlHz(m) }; }
function mlTxt(p, c) { if (c.piano) return 'Tecla <b>' + mlNom(p, c) + '</b> (' + p.l + ')' + (c.fing && c.fing[p.f] ? ' · dedo ' + c.fing[p.f] : '') + '<br><span class="mute">Sonido real: ' + p.n.toUpperCase() + p.oct + ' · ' + p.hz.toFixed(2).replace('.', ',') + ' Hz' + (p.m === 60 ? ' · DO central' : '') + '</span>';
  const d = mlDd(c, p.s, p.f);
  return 'Cuerda ' + mlCU(c)[p.s] + ' · ' + (p.f ? 'traste ' + p.f : 'al aire') + (d && p.f ? ' · dedo ' + d : '') + ' · <b>' + mlNom(p, c) + '</b> (' + p.l + ')'
    + '<br><span class="mute">' + (c.escr ? mlEscr(p) : c.octR ? 'Sonido real: ' + p.n.toUpperCase() + p.oct + ' · ' : c.oct ? 'Octava ' + p.oct + ' · ' : '') + p.hz.toFixed(2).replace('.', ',') + ' Hz' + (c.oct || c.octR || c.escr ? '' : ' (sonido real)') + ' · sonido sintético de cuerda</span>'; }
let MLT = [];
function mlCalla() { MLT.forEach(clearTimeout); MLT = []; document.querySelectorAll('.ml-info[aria-live="off"]').forEach(i => i.setAttribute('aria-live', 'polite')); }
function mlVer(k) { const st = mlSt(k); return st.ver || MLCFG[k].ver0 || MLCFG[k].verOn || 'nat'; }
/* 10.4.5: el bajo se escribe una octava más aguda de lo que suena (AMA.mus.escritaDe) */
const mlEscr = p => { const N = p.n.toUpperCase(), w = AMA.mus.escritaDe('bajo5', p.m); return 'Se escribe ' + N + (Math.floor(w / 12) - 1) + ' · suena ' + N + p.oct + ' · '; };
const mlG = c => ({ F: c.F, sy: 44, x0: 62, ow: 48, a11y: true, pal: 'std', only: c.only });
/* Números de dedo sobre cada posición activa (ayuda «Dedos») */
function mlDedos(svgTxt, c) { if (!c.dedo && !c.dedoP) return svgTxt; const x0 = 62, fw = 58, sy = 44, y0 = 26;
  const g = c.only.map(k => { const [s, f] = k.split(',').map(Number), d = String(mlDd(c, s, f)).replace(' o ', '/'); if (!d || !f) return '';
    const x = x0 + (f - .5) * fw, y = y0 + (s - 1) * sy + 21; return '<g pointer-events="none"><circle cx="' + x + '" cy="' + y + '" r="9" fill="#fbf7ef"/><text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" font-size="' + (d.length > 1 ? 9 : 12) + '" font-weight="700" fill="#000">' + d + '</text></g>'; }).join('');
  return svgTxt.replace('<g class="vi-mk">', g + '<g class="vi-mk">'); }
const MLMOD = c => c.modos || [['exp', 'Explorar']].concat(c.encuentra ? [['enc', 'Encuentra la nota']] : [], c.escucha ? [['esc', 'Escucha y encuentra']] : [], c.lee ? [['lee', 'Lee y toca']] : []);
const mlRet = (st, m) => ['enc', 'esc', 'lee'].includes(m) && m;
function mlMastil(k) { k = k || 'mastil'; const c = MLCFG[k]; MLINST = c.piano ? 'piano' : c.bajo ? 'b' : 'g'; const st = mlSt(k), md = (c.encuentra || c.modos) ? (st.modo || c.modo0 || 'exp') : 'exp', q = mlRet(st, md), v = q ? 'none' : mlVer(k), dd = !q && c.dedo && st.dedos !== false;
  let h = '<div class="card ml" data-nn id="' + c.id + '" data-mlk="' + k + '" data-inst="' + (c.piano ? 'piano' : c.bajo ? 'b' : 'g') + '"><h3>' + c.titulo + '</h3><p class="mute" style="font-size:15px;margin:4px 0 10px">' + c.txt + '</p>';
  if (c.encuentra || c.modos) h +='<div class="pl-op" role="group" aria-label="Modalidad">' + MLMOD(c).map(([m, t]) => '<button class="chip" data-mlm="' + m + '" aria-pressed="' + (m === md) + '">' + t + '</button>').join('') + '</div>';
  if (!q) h += '<div class="pl-op" role="group" aria-label="Ayudas visuales">' + (c.dedo
      ? [['nat', 'Nombres de las notas', v !== 'none', 'data-mlv="' + (v === 'none' ? c.verOn || 'nat' : 'none') + '"'], ['d', 'Números de dedo', dd, 'data-mld="1"']].map(([, t, on, a]) => '<button class="chip" ' + a + ' aria-pressed="' + on + '">' + t + '</button>').join('')
      : [['none', 'Sin nombres'], ['nat', 'Notas naturales'], ['all', 'Todas las notas']].map(([x, t]) => '<button class="chip" data-mlv="' + x + '" aria-pressed="' + (x === v) + '">' + t + '</button>').join('')) + '</div>';
  let svg = c.piano ? mlTeclado(c, v, dd) : c.bajo ? mlB5(() => viFB('bajo', Object.assign({ show: v }, mlG(c)))) : viFB('guitarra', Object.assign({ show: v }, mlG(c))); if (dd && !c.piano) svg = mlDedos(svg, c);
  h += '<div class="vi-scroll ml-sc"' + (c.desde ? ' data-desde="' + c.desde + '"' : '') + '>' + svg + '</div>';
  if (q === 'enc' || q === 'esc') { const e = st.e || {};
    h += '<p class="ml-q" aria-live="polite">' + (e.obj != null ? mlPreg(c, e, q) : q === 'enc' ? c.encTxt || 'Te diré una nota y tú la tocas en la ' + c.cu + ' cuerda. Sin nombres, colores ni dedos: ¡a demostrar!'
        : 'Primero suena la nota de referencia, <b>' + mlNom(mlPos(c.ref[0], c.ref[1]), c) + '</b> (' + mlCU(c)[c.ref[0]].split(',')[0] + ' cuerda al aire), y después una nota misteriosa. Compáralas y tócala en el mástil.') + '</p>'
      + '<div class="pl-op"><button class="btn" data-mlq="go">' + (e.obj != null ? '↺ Empezar de nuevo' : '▶ Empezar (10 notas)') + '</button>'
      + (q === 'esc' && e.obj != null ? '<button class="btn ghost" data-mlx="oir">▶ Escuchar otra vez</button><button class="btn ghost" data-mlx="ref">▶ Solo la referencia</button>' : '') + '</div>'
      + '<p class="ml-r mute">' + mlMeta(st, q) + '</p>'; }
  if (q === 'lee') { const L = st.l || { i: 0, err: 0 };
    h += '<p class="ml-q" aria-live="polite">' + (L.i < c.lee.length ? 'Nota ' + (L.i + 1) + ' de ' + c.lee.length + ' · Lee en el pentagrama de arriba y tócala en el mástil.' : 'Lectura terminada.') + '</p>'
      + '<p class="ml-lee" aria-hidden="true">' + c.lee.map(([s2, f2], j) => (c.barras.includes(j) ? '<span class="ml-bar">|</span>' : '') + '<span class="' + (j < L.i ? 'ok' : j === L.i ? 'now' : '') + '">' + (j < L.i || st.leeVer ? mlNom(mlPos(s2, f2), c) : j === L.i ? '?' : '·') + '</span>').join('') + '<span class="ml-bar">‖</span></p>'
      + '<div class="pl-op"><button class="btn" data-mll="go">' + (L.i ? '↺ Empezar de nuevo' : '▶ Empezar la lectura') + '</button><button class="btn ghost" data-mlx="lectura">▶ Escuchar la lectura</button>'
      + '<button class="chip" data-mll="ver" aria-pressed="' + !!st.leeVer + '">Ayuda: ver los nombres</button></div>'
      + '<p class="ml-r mute">' + (st.leeOk ? '🏅 Ya tocaste la lectura completa sin errores.' : 'Meta: la lectura completa, en orden, sin errores (sin la ayuda de nombres). Se evalúa qué nota tocas y en qué orden, no el ritmo.') + '</p>'; }
  if (md === 'obs' && c.cmp) h += mlObsHtml(c, st);
  if (md === 'int' && c.cmp) h += mlIntHtml(c, st);
  h += '<p class="ml-info" aria-live="polite">' + (q ? '' : md === 'int' ? 'Toca ▶ Empezar: suenan 4 clics y entras con la primera nota.' : 'Toca una posición para escucharla.') + '</p>';
  if (c.aire) h += '<div class="pl-op"><button class="btn ghost" data-mlx="aire">▶ Las ' + (c.bajo ? 5 : 6) + ' cuerdas al aire</button></div>';
  if (c.seq && !q && !c.lee) h += '<div class="pl-op"><button class="btn ghost" data-mlx="seq">▶ ' + c.seq.map(([s, f]) => mlNom(mlPos(s, f), c)).join('–') + '</button></div>';
  return h + '</div>'; }
function mlToca(svg, s, f) { const root = svg.closest('.ml'), k = root.dataset.mlk, c = MLCFG[k], p = mlPos(s, f); mlSnd(p.m, 0, false); mlMk(svg, [[s, f]]);
  const st = mlSt(k), i = root.querySelector('.ml-info');
  if (c.encuentra && (st.modo === 'enc' || st.modo === 'esc')) return mlResp(root, k, p, i);
  if (c.lee && st.modo === 'lee') return mlLee(root, k, p, i);
  if (c.cmp && (st.modo || c.modo0) === 'int') return mlIntToca(root, k, p, i);
  if (i) i.innerHTML = mlTxt(p, c); }
/* Encuentra la nota: 10 preguntas; cuenta el primer intento; reintento libre */
function mlNueva(k) { const st = mlSt(k), e = st.e, fr = MLCFG[k].only; let o; do { o = fr[Math.floor(Math.random() * fr.length)]; } while (fr.length > 1 && o === e.obj); e.obj = o; e.primero = true; }
function mlPreg(c, e, q) { return 'Pregunta ' + (e.n + 1) + ' de 10 · ' + (q === 'esc' ? 'Escucha y toca la nota misteriosa.' : 'Toca: <b>' + mlNom(mlPk(e.obj), c) + '</b>'); }
function mlMeta(st, q) { const b = q === 'esc' ? st.bestEsc : st.best; return b ? 'Tu mejor ronda: ' + b + ' de 10' + (b >= 8 ? ' · 🏅 ¡Logrado!' : ' · la meta es 8 de 10') : 'Meta: 8 de 10 al primer intento.'; }
/* Escucha y encuentra: la referencia y luego la nota misteriosa (no exige oído absoluto) */
function mlOir(root, soloRef) { const c = MLCFG[root.dataset.mlk], st = mlSt(root.dataset.mlk), e = st.e, a = AC(); if (a.state === 'suspended') a.resume();
  const t0 = a.currentTime + .1; mlSnd(mlPos(c.ref[0], c.ref[1]).m, t0, false); if (!soloRef && e && e.obj != null) mlSnd(mlPk(e.obj).m, t0 + 1.2, false); }
function mlResp(root, k, p, i) { const st = mlSt(k), e = st.e, c = MLCFG[k], q = st.modo; if (!e || e.obj == null) { i.textContent = 'Toca ▶ Empezar para la primera pregunta.'; return; }
  const ok = c.encClase ? p.n === mlPk(e.obj).n : p.s + ',' + p.f === e.obj;
  if (!ok) { e.primero = false; i.innerHTML = '✗ Esa es <b>' + mlNom(p, c) + '</b>. ' + (q === 'esc' ? 'Escucha otra vez y compara con la referencia.' : 'Busca <b>' + mlNom(mlPk(e.obj), c) + '</b> otra vez.'); return; }
  if (e.primero) e.ok++; e.n++;
  const fin = e.n >= 10; let msg = '✓ <b>¡Bien! ' + mlNom(p, c) + '</b> · ' + (p.f ? 'traste ' + p.f + (mlDd(c, p.s, p.f) ? ', dedo ' + mlDd(c, p.s, p.f) : '') : 'cuerda al aire') + '.';
  if (fin) { const kb = q === 'esc' ? 'bestEsc' : 'best'; st[kb] = Math.max(st[kb] || 0, e.ok); msg += ' Ronda terminada: <b>' + e.ok + ' de 10</b> al primer intento.' + (e.ok >= 8 ? ' 🏅 ¡Logrado!' : ' La meta es 8: ¡otra ronda!'); st.e = null; }
  else { mlNueva(k); if (q === 'esc') MLT.push(setTimeout(() => root.isConnected && mlOir(root), 900)); }
  try { save(); } catch (x) {}
  const qq = root.querySelector('.ml-q'), r = root.querySelector('.ml-r');
  if (qq) qq.innerHTML = fin ? 'Ronda terminada. Toca ▶ Empezar para otra.' : mlPreg(c, e, q);
  if (r) r.textContent = mlMeta(st, q);
  if (fin) { const b = root.querySelector('[data-mlq]'); if (b) b.textContent = '▶ Empezar (10 notas)'; }
  i.innerHTML = msg; }
/* Lee y toca: la lectura de la lámina, nota por nota y en orden; los errores se cuentan y no avanzan */
function mlLee(root, k, p, i) { const st = mlSt(k), c = MLCFG[k], L = st.l; if (!L) { i.textContent = 'Toca ▶ Empezar la lectura.'; return; }
  if (L.i >= c.lee.length) return; const [s, f] = c.lee[L.i];
  if (p.s !== s || p.f !== f) { L.err++; try { save(); } catch (x) {} i.innerHTML = '✗ Esa es <b>' + mlNom(p, c) + '</b>. Mira otra vez la nota ' + (L.i + 1) + ' en el pentagrama.'; return; }
  L.i++; const fin = L.i >= c.lee.length;
  if (fin) { const ok = !L.err && !L.ayuda; if (ok) st.leeOk = true; i.innerHTML = '✓ Terminaste la lectura' + (L.err ? ' con ' + L.err + ' error' + (L.err > 1 ? 'es' : '') + '. ¡Otra vez, para hacerla sin errores!' : L.ayuda ? ' sin errores, con la ayuda de nombres. Ahora sin ayuda.' : ' sin errores. 🏅 ¡Logrado!'); }
  else i.innerHTML = '✓ <b>' + mlNom(p, c) + '</b>. Sigue con la nota ' + (L.i + 1) + '.';
  try { save(); } catch (x) {}
  const n = root.querySelector('.ml-q'), sp = root.querySelectorAll('.ml-lee span:not(.ml-bar)'), rr = root.querySelector('.ml-r');
  if (n) n.textContent = fin ? 'Lectura terminada.' : 'Nota ' + (L.i + 1) + ' de ' + c.lee.length + ' · Lee en el pentagrama de arriba y tócala en el mástil.';
  sp.forEach((x, j) => { x.className = j < L.i ? 'ok' : j === L.i ? 'now' : ''; if (j < L.i) x.textContent = mlNom(mlPos(c.lee[j][0], c.lee[j][1]), c); else if (!st.leeVer) x.textContent = j === L.i ? '?' : '·'; });
  if (rr && st.leeOk) rr.textContent = '🏅 Ya tocaste la lectura completa sin errores.'; }
/* Secuencia (6 cuerdas al aire, o MI–FA–SOL–FA–MI): ilumina y suena; el lector anuncia al empezar y al terminar */
function mlSeq(root, list, ini, finTxt, b) { mlCalla(); const svg = root.querySelector('.vi-fb'), i = root.querySelector('.ml-info'), c = AC(), t0 = c.currentTime + .1;
  if (c.state === 'suspended') c.resume(); i.setAttribute('aria-live', 'off'); i.textContent = ini;
  let t = 0; list.forEach(([s, f, d]) => { const tt = t; mlSnd(mlPos(s, f).m, t0 + tt * b, false);
    MLT.push(setTimeout(() => { if (svg.isConnected) mlMk(svg, [[s, f]]); }, (tt * b + .1) * 1000)); t += d || 1; });
  MLT.push(setTimeout(() => { if (!i.isConnected) return; i.setAttribute('aria-live', 'polite'); i.innerHTML = finTxt; }, (t * b + .4) * 1000)); }
function mlLectura(root) { const c = MLCFG[root.dataset.mlk], nom = c.lee.map(([s, f]) => mlNom(mlPos(s, f), c));
  mlSeq(root, c.lee, 'Suena la lectura de la lámina: ' + c.lee.length + ' notas.', c.leeFin || 'Sonó la lectura.<br><span class="mute">Negras de 1 tiempo, el MI blanca (2) y el DO final redonda (4). Ahora tócala tú: aquí se evalúa que leas y toques las notas en orden, no el ritmo.</span>', c.leeB || .7); }
function mlAire(root) { const bj = MLCFG[root.dataset.mlk].bajo, L = (bj ? [5, 4, 3, 2, 1] : [6, 5, 4, 3, 2, 1]).map(s => [s, 0]);
  if (bj) return mlSeq(root, L, 'Suenan las 5 cuerdas al aire, de la 5.ª (SI) a la 1.ª (SOL).', 'Sonó: SI – MI – LA – RE – SOL, de la más grave a la más aguda.<br><span class="mute">' + MLB4 + '</span>', .9);
  mlSeq(root, L, 'Suenan las 6 cuerdas al aire, de la 6.ª a la 1.ª.', 'Sonó: ' + L.map(([s]) => { const p = mlPos(s, 0); return p.n.toUpperCase() + p.oct; }).join(', ') + '.<br><span class="mute">La 6.ª (MI2) y la 1.ª (MI4) se llaman igual: están a dos octavas.</span>', .75); }
function mlSecuencia(root) { const c = MLCFG[root.dataset.mlk], nom = c.seq.map(([s, f]) => mlNom(mlPos(s, f), c)).join('–');
  mlSeq(root, c.seq, 'Suena la secuencia ' + nom + '.', 'Sonó: ' + nom + '.<br><span class="mute">' + (c.seqFin || 'Ahora tócala tú en la guitarra: aire, dedo 1, dedo 3, dedo 1, aire.') + '</span>', .8); }

/* ===== G1-HIMNO (SMI-08.7): «Escucha y observa» e «Interpreta» para una melodía (c.lee con [cuerda, traste, tiempos]).
   · Tempo propio de la melodía (S.ml8.bpm), desde 60 BPM. En «Interpreta» solo se sube de 5 en 5 después de lograrlo.
   · Escucha y observa: melodía completa, cada frase, cada compás y cada nota; pausa, seguir, detener y repetir. La nota que suena se
     resalta en la tira y en el mástil, con su nombre, su lugar, su dedo y su figura.
   · Interpreta: 4 clics de entrada y el metrónomo; el estudiante toca cada nota en el mástil a su tiempo. Cuenta la nota correcta tocada a
     tiempo (tolerancia: el menor entre 0,3 s y 0,35 de tiempo). Logro: 27 de 30 (90 %). Se guarda el mejor tempo logrado (S.ml8.intBest). */
let MLP = null, MLI = null, MLPT = [];
const mlFig = d => d >= 4 ? 'redonda (4 tiempos)' : d >= 2 ? 'blanca (2 tiempos)' : 'negra (1 tiempo)';
const mlDonde = (p, c, j) => c.piano ? 'mano derecha, dedo ' + (j != null && c.lee[j][3] ? c.lee[j][3] : (c.fing || {})[p.f] || '-') : 'cuerda ' + mlCU(c)[p.s].split(',')[0] + (p.f ? ', traste ' + p.f + (mlDd(c, p.s, p.f) ? ', dedo ' + mlDd(c, p.s, p.f) : '') : ', al aire');
const mlCmpDe = (c, j) => { let n = 0; c.cmp.forEach((a, i) => { if (j >= a) n = i; }); return n; };
const mlBpmMax = (st, modo) => modo === 'int' ? Math.max(60, (st.intBest || 55) + 5) : 100;
const mlBpm = (st, modo) => Math.min(Math.max(st.bpm || 60, 40), mlBpmMax(st, modo));
function mlTira(c, st, modo) {
  return '<div class="ml-lee ml-tira">' + c.lee.map(([s, f, d], j) => { const p = mlPos(s, f), nom = mlNom(p, c), fr = c.frases.findIndex(r => r[0] === j);
    return (fr >= 0 ? '<span class="ml-fr">' + (c.frNom ? c.frNom[fr] : 'Frase ' + (fr + 1)) + ' · compases ' + (c.cmp.indexOf(c.frases[fr][0]) + 1) + ' a ' + (mlCmpDe(c, c.frases[fr][1]) + 1) + '</span>' : '')
      + (c.barras.includes(j) && fr < 0 ? '<span class="ml-bar">|</span>' : '')
      + (modo === 'obs' ? '<button class="ml-n" data-mlj="' + j + '" aria-label="Nota ' + (j + 1) + ': ' + nom + ', ' + mlFig(d) + '">' : '<span class="ml-n" data-mlj="' + j + '">')
      + nom + '<small>' + d + '</small>' + (modo === 'obs' ? '</button>' : '</span>')
      + (modo === 'obs' && c.ts && j + 1 < c.lee.length && c.frases.every(r => r[1] !== j) ? mlTsBtn(c, j) : ''); }).join('') + '<span class="ml-bar">‖</span></div>'
    + '<p class="mute ml-ley">' + (c.ley || 'Debajo de cada nota, sus tiempos: 1 = negra, 2 = blanca.') + '</p>'; }
/* G1-C11-PREP: tono (T) o semitono (S) entre dos notas seguidas, calculado del sonido real; al tocarlo suenan las dos */
const mlDist = (c, j) => Math.abs(mlPos(c.lee[j + 1][0], c.lee[j + 1][1]).m - mlPos(c.lee[j][0], c.lee[j][1]).m);
function mlTsBtn(c, j) { const d = mlDist(c, j), a = mlNom(mlPos(c.lee[j][0], c.lee[j][1]), c), b = mlNom(mlPos(c.lee[j + 1][0], c.lee[j + 1][1]), c);
  return '<button class="ml-ts" data-mlts="' + j + '" aria-label="' + (d === 1 ? 'Semitono' : 'Tono') + ' entre ' + a + ' y ' + b + ': escuchar">' + (d === 1 ? 'S' : 'T') + '</button>'; }
function mlTs(root, j) { mlPara(); const c = MLCFG[root.dataset.mlk], [s1, f1] = c.lee[j], [s2, f2] = c.lee[j + 1], p = mlPos(s1, f1), q = mlPos(s2, f2), d = Math.abs(q.m - p.m), a = AC();
  if (a.state === 'suspended') a.resume(); const t = a.currentTime + .05; mlSnd(p.m, t, false); mlSnd(q.m, t + .7, false);
  const svg = root.querySelector('.vi-fb'); mlMk(svg, [[s1, f1]]); MLT.push(setTimeout(() => svg.isConnected && mlMk(svg, [[s2, f2]]), 700));
  const i = root.querySelector('.ml-info'); i.setAttribute('aria-live', 'polite');
  i.innerHTML = '<b>' + mlNom(p, c) + ' → ' + mlNom(q, c) + '</b>: ' + (d === 1 ? '<b>semitono (S)</b>, la distancia más pequeña' : '<b>tono (T)</b> = 2 semitonos')
    + (c.piano ? '. En el teclado, contando también las teclas negras: ' + d + ' tecla' + (d > 1 ? 's' : '') + ' de distancia.' : s1 === s2 ? '. En la ' + mlCU(c)[s1].split(',')[0] + ' cuerda: del ' + (f1 ? 'traste ' + f1 : 'aire') + ' al traste ' + f2 + ', ' + Math.abs(f2 - f1) + ' traste' + (Math.abs(f2 - f1) > 1 ? 's' : '') + '.'
      : '. Aquí la nota siguiente está en otra cuerda (' + mlCU(c)[s2].split(',')[0] + (f2 ? ', traste ' + f2 : ' al aire') + '): la distancia se escucha igual.'); }
function mlTempoHtml(st, modo) { const b = mlBpm(st, modo), mx = mlBpmMax(st, modo);
  return '<div class="pl-op ml-tempo" role="group" aria-label="Tempo"><button class="btn ghost" data-mlt="-"' + (b <= 40 ? ' disabled' : '') + ' aria-label="Más lento: bajar 5">🐢 −5</button>'
    + '<span class="ml-bpm"><b>' + b + '</b> BPM</span><button class="btn ghost" data-mlt="+"' + (b >= mx ? ' disabled' : '') + ' aria-label="Más rápido: subir 5">🐇 +5</button></div>'
    + (modo === 'int' && b >= mx ? '<p class="mute ml-r">' + (st.intBest ? 'Para subir a ' + (mx + 5) + ' BPM, logra primero la melodía a ' + mx + '.' : 'Empieza a 60 BPM. Cuando lo logres, se abre 65.') + '</p>' : ''); }
function mlObsHtml(c, st) {
  return mlTempoHtml(st, 'obs')
    + '<div class="pl-op"><button class="btn" data-mlo="todo">▶ ' + (c.frNom ? 'Subiendo y bajando' : 'Melodía completa') + '</button>' + c.frases.map((_, i) => '<button class="btn ghost" data-mlo="f' + i + '">▶ ' + (c.frNom ? c.frNom[i] : 'Frase ' + (i + 1)) + '</button>').join('') + '</div>'
    + '<div class="pl-op"><button class="btn ghost" data-mlo="pausa">⏸ Pausa</button><button class="btn ghost" data-mlo="stop">⏹ Detener</button>'
    + '<button class="chip" data-mlo="rep" aria-pressed="' + !!st.rep + '">🔁 Repetir</button></div>'
    + '<div class="pl-op ml-cmps" role="group" aria-label="Escuchar un compás">' + c.cmp.map((_, i) => '<button class="chip" data-mlo="c' + i + '">Compás ' + (i + 1) + '</button>').join('') + '</div>'
    + mlTira(c, st, 'obs') + '<p class="mute ml-r">Toca una nota de la tira o del mástil para escucharla sola.</p>'; }
function mlIntHtml(c, st) {
  return mlTempoHtml(st, 'int')
    + '<div class="pl-op"><button class="btn" data-mli="go">▶ Empezar</button><button class="btn ghost" data-mli="stop">⏹ Detener</button></div>'
    + mlTira(c, st, 'int')
    + '<p class="ml-r mute ml-meta">' + mlIntMeta(st, c) + '</p>'; }
function mlIntMeta(st, c) { const n = c.lee.length, m = Math.ceil(n * .9);
  return st.intBest ? '🏅 Ya lograste ' + (c.obra || 'el himno') + ' a ' + st.intBest + ' BPM. Meta: ' + m + ' de ' + n + ' notas correctas y a tiempo; sube de 5 en 5.'
    : 'Meta: ' + m + ' de ' + n + ' notas correctas y a tiempo, a 60 BPM. Luego sube de 5 en 5.'; }
/* Marca la nota j en la tira y el mástil */
function mlMarca(root, j, cls) { root.querySelectorAll('.ml-tira .ml-n').forEach((x, n) => { if (cls === 'now') x.classList.toggle('now', n === j); else if (n === j) { x.classList.remove('now'); x.classList.add(cls); } }); }
function mlPara() { MLPT.forEach(clearTimeout); MLPT = [];
  if (MLI && MLI.osc) MLI.osc.forEach(o => { try { o.stop(0); } catch (x) {} });
  MLP = null; MLI = null; }
/* Escucha y observa */
function mlRepro(root, a, b) { mlPara(); const k = root.dataset.mlk; MLP = { k, a, b, i: a, pausa: false };
  const i = root.querySelector('.ml-info'); if (i) i.setAttribute('aria-live', 'off'); mlPaso(); }
function mlPaso() { if (!MLP || MLP.pausa) return; const c = MLCFG[MLP.k], root = document.getElementById(c.id); if (!root) { MLP = null; return; }
  const st = mlSt(MLP.k), beat = 60 / mlBpm(st, 'obs'), j = MLP.i, i = root.querySelector('.ml-info');
  if (j > MLP.b) { if (st.rep) { MLP.i = MLP.a; MLPT.push(setTimeout(mlPaso, beat * 1000)); return; }
    mlMarca(root, -1, 'now'); if (i) { i.setAttribute('aria-live', 'polite'); i.innerHTML = (MLP.a === 0 && MLP.b === c.lee.length - 1 ? 'Sonó ' + (c.obra ? c.obra + ' completa' : 'la melodía completa') + '. Ahora tócala' : 'Sonó el fragmento. Ahora tócalo') + ' tú en la guitarra, o pasa a «Lee y toca».'; }
    MLP = null; return; }
  const [s, f, d] = c.lee[j], p = mlPos(s, f); mlSnd(p.m, 0, false); mlMk(root.querySelector('.vi-fb'), [[s, f]]); mlMarca(root, j, 'now');
  if (i) i.innerHTML = 'Nota ' + (j + 1) + ' de ' + c.lee.length + ' · compás ' + (mlCmpDe(c, j) + 1) + ' · <b>' + mlNom(p, c) + '</b> · ' + mlDonde(p, c, j) + ' · ' + mlFig(d);
  MLP.i++; MLPT.push(setTimeout(mlPaso, d * beat * 1000)); }
function mlNota(root, j) { mlPara(); const c = MLCFG[root.dataset.mlk], [s, f, d] = c.lee[j], p = mlPos(s, f), i = root.querySelector('.ml-info');
  mlSnd(p.m, 0, false); mlMk(root.querySelector('.vi-fb'), [[s, f]]); mlMarca(root, j, 'now');
  if (i) { i.setAttribute('aria-live', 'polite'); i.innerHTML = 'Nota ' + (j + 1) + ' · compás ' + (mlCmpDe(c, j) + 1) + ' · <b>' + mlNom(p, c) + '</b> · ' + mlDonde(p, c, j) + ' · ' + mlFig(d); } }
/* Interpreta */
function mlClic(t, fuerte, osc) { const a = AC(), o = a.createOscillator(), g = a.createGain(); o.type = 'square'; o.frequency.value = fuerte ? 1300 : 900;
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + .05); o.connect(g).connect(a.destination); o.start(t); o.stop(t + .06); osc.push(o); }
function mlIntGo(root) { AMA.metro.empieza('mastil', () => { mlPara(); if (root.isConnected) mlMarca(root, -1, 'now'); }); mlPara(); const k = root.dataset.mlk, c = MLCFG[k], st = mlSt(k), a = AC(); if (a.state === 'suspended') a.resume();
  const bpm = mlBpm(st, 'int'), beat = 60 / bpm, T = [], osc = []; let acc = 0; c.lee.forEach(([, , d]) => { T.push(acc * beat); acc += d; });
  const N = c.num || 4, t0 = a.currentTime + .25 + N * beat; MLI = { k, t0, T, i: 0, res: [], beat, bpm, tol: Math.min(.3, .35 * beat), osc };
  for (let n = -N; n < acc; n++) mlClic(t0 + n * beat, ((n % N) + N) % N === 0, osc);
  root.querySelectorAll('.ml-tira .ml-n').forEach(x => { x.classList.remove('ok', 'mal', 'now'); x.removeAttribute('data-r'); });
  const i = root.querySelector('.ml-info'); i.setAttribute('aria-live', 'off');
  const ms = t => Math.max(0, (t - a.currentTime) * 1000);
  for (let n = N; n >= 1; n--) MLPT.push(setTimeout(() => { if (i.isConnected) i.textContent = 'Prepárate… ' + n; }, ms(t0 - n * beat)));
  T.forEach((tt, j) => { MLPT.push(setTimeout(() => { if (!MLI || !root.isConnected) return; const [s, f] = c.lee[j]; mlMarca(root, j, 'now'); mlMk(root.querySelector('.vi-fb'), [[s, f]]);
      if (j === 0) i.textContent = '¡Toca! Sigue la nota resaltada.'; }, ms(t0 + tt)));
    MLPT.push(setTimeout(() => mlIntVence(root), ms(t0 + tt + MLI.tol) + 20)); }); }
function mlIntVence(root) { if (!MLI || !root.isConnected) return; const a = AC(), c = MLCFG[MLI.k];
  while (MLI.i < c.lee.length && a.currentTime > MLI.t0 + MLI.T[MLI.i] + MLI.tol) { MLI.res[MLI.i] = 'tarde'; mlMarca(root, MLI.i, 'mal'); mlRotulo(root, MLI.i, '⏱'); MLI.i++; }
  if (MLI.i >= c.lee.length) mlIntFin(root); }
function mlRotulo(root, j, sym) { const x = root.querySelectorAll('.ml-tira .ml-n')[j]; if (x) x.setAttribute('data-r', sym); }
function mlIntToca(root, k, p, i) { if (!MLI) { i.innerHTML = mlTxt(p, MLCFG[k]) + '<br>Toca ▶ Empezar para interpretar ' + (MLCFG[k].obra || 'el himno') + ' con el metrónomo.'; return; }
  const a = AC(), c = MLCFG[k], now = a.currentTime; mlIntVence(root); if (!MLI) return; const j = MLI.i; if (j >= c.lee.length) return;
  if (now < MLI.t0 + MLI.T[j] - MLI.tol) { i.textContent = '⏳ Todavía no: espera su tiempo.'; return; }
  const [s, f] = c.lee[j], ok = p.s === s && p.f === f; MLI.res[j] = ok ? 'ok' : 'mal'; mlMarca(root, j, ok ? 'ok' : 'mal'); mlRotulo(root, j, ok ? '✓' : '✗');
  i.textContent = ok ? '✓ ' + mlNom(p, c) : '✗ Tocaste ' + mlNom(p, c) + '; era ' + mlNom(mlPos(s, f), c) + '.'; MLI.i++;
  if (MLI.i >= c.lee.length) MLPT.push(setTimeout(() => mlIntFin(root), 300)); }
function mlIntFin(root) { if (!MLI) return; const k = MLI.k, c = MLCFG[k], st = mlSt(k), n = c.lee.length, r = MLI.res, bpm = MLI.bpm;
  const ok = r.filter(x => x === 'ok').length, mal = r.filter(x => x === 'mal').length, tarde = n - ok - mal, meta = Math.ceil(n * .9), logro = ok >= meta;
  const malos = [...new Set(r.map((x, j) => x !== 'ok' ? mlCmpDe(c, j) + 1 : 0).filter(Boolean))];
  if (logro) st.intBest = Math.max(st.intBest || 0, bpm); try { save(); } catch (x) {}
  MLPT.forEach(clearTimeout); MLPT = []; MLI = null;
  const marcas = [...root.querySelectorAll('.ml-tira .ml-n')].map(x => [x.className, x.getAttribute('data-r')]);
  mlRe(root, '[data-mli="go"]'); root = document.getElementById(c.id); if (!root) return;
  root.querySelectorAll('.ml-tira .ml-n').forEach((x, j) => { if (!marcas[j]) return; x.className = marcas[j][0].replace(' now', ''); if (marcas[j][1]) x.setAttribute('data-r', marcas[j][1]); });
  const i = root.querySelector('.ml-info'); i.setAttribute('aria-live', 'polite');
  i.innerHTML = '<b>' + ok + ' de ' + n + '</b> notas correctas y a tiempo a ' + bpm + ' BPM · ✗ nota equivocada: ' + mal + ' · ⏱ tarde o sin tocar: ' + tarde + '.'
    + (malos.length ? '<br>Repasa ' + (malos.length > 1 ? 'los compases ' + malos.slice(0, -1).join(', ') + ' y ' + malos.slice(-1) : 'el compás ' + malos[0]) + ' en «Escucha y observa».' : '')
    + (logro ? '<br>🏅 ¡Logrado a ' + bpm + ' BPM! ' + (bpm < 100 ? 'Ya puedes subir a ' + (bpm + 5) + '.' : '') : '<br>La meta es ' + meta + ' de ' + n + '. ¡Otra vez, con calma!'); }

{ const _mdR = mdR; mdR = function (t) { return _mdR(t).replace(/<p style="margin-top:8px">\[\[(mastil(?:-c(?:7i|4i|[4678]|10p|11n?|15|19|25[ab]|32|33m?))?|teclado-(?:c(?:4|5|8|11)|p19)|mastil-j\d{1,2}b?|mastil-j25a)\]\]<\/p>/g, (_, k) => { try { return mlMastil(k); } catch (e) { return ''; } }); }; }
const mlRe = (root, sel) => { const k = root.dataset.mlk; mlCalla(); mlPara(); root.outerHTML = mlMastil(k); const n = document.querySelector('#' + MLCFG[k].id + ' ' + sel); if (n) n.focus(); };
document.addEventListener('pointerdown', e => { const r = e.target.closest && e.target.closest('.ml [data-vf]'); if (!r) return; MLINST = r.closest('.ml').dataset.inst || 'g'; mlCalla(); const [s, f] = r.dataset.vf.split(',').map(Number); mlToca(r.closest('svg'), s, f); });
document.addEventListener('click', e => { const t = e.target; if (!t.closest) return; let b; { const rr = t.closest('.ml'); if (rr) MLINST = rr.dataset.inst || 'g'; }
  if (b = t.closest('.ml [data-mlv]')) { const root = b.closest('.ml'); mlSt(root.dataset.mlk).ver = b.dataset.mlv; try { save(); } catch (x) {} return mlRe(root, MLCFG[root.dataset.mlk].dedo ? '[data-mlv]' : '[data-mlv="' + b.dataset.mlv + '"]'); }
  if (b = t.closest('.ml [data-mld]')) { const root = b.closest('.ml'), st = mlSt(root.dataset.mlk); st.dedos = st.dedos === false; try { save(); } catch (x) {} return mlRe(root, '[data-mld]'); }
  if (b = t.closest('.ml [data-mlm]')) { const root = b.closest('.ml'), st = mlSt(root.dataset.mlk); st.modo = b.dataset.mlm; st.e = null; try { save(); } catch (x) {} return mlRe(root, '[data-mlm="' + b.dataset.mlm + '"]'); }
  if (b = t.closest('.ml [data-mlq]')) { const root = b.closest('.ml'), k = root.dataset.mlk, st = mlSt(k); st.e = { n: 0, ok: 0, obj: null }; mlNueva(k); try { save(); } catch (x) {} mlRe(root, '[data-vf]');
    if (st.modo === 'esc') { const nr = document.getElementById(MLCFG[k].id); MLT.push(setTimeout(() => nr && nr.isConnected && mlOir(nr), 150)); } return; }
  if (b = t.closest('.ml [data-mll="go"]')) { const root = b.closest('.ml'), st = mlSt(root.dataset.mlk); st.l = { i: 0, err: 0, ayuda: !!st.leeVer }; try { save(); } catch (x) {} return mlRe(root, '[data-vf]'); }
  if (b = t.closest('.ml [data-mll="ver"]')) { const root = b.closest('.ml'), st = mlSt(root.dataset.mlk); st.leeVer = !st.leeVer; if (st.leeVer && st.l) st.l.ayuda = true; try { save(); } catch (x) {} return mlRe(root, '[data-mll="ver"]'); }
  if (b = t.closest('.ml [data-mlx="oir"]')) return mlOir(b.closest('.ml'));
  if (b = t.closest('.ml [data-mlx="ref"]')) return mlOir(b.closest('.ml'), true);
  if (b = t.closest('.ml [data-mlx="lectura"]')) return mlLectura(b.closest('.ml'));
  if (b = t.closest('.ml [data-mlx="aire"]')) return mlAire(b.closest('.ml'));
  if (b = t.closest('.ml [data-mlx="seq"]')) return mlSecuencia(b.closest('.ml'));
  /* G1-HIMNO: tempo, escucha y observa, interpreta */
  if (b = t.closest('.ml [data-mlt]')) { const root = b.closest('.ml'), k = root.dataset.mlk, st = mlSt(k), md = st.modo || MLCFG[k].modo0;
    st.bpm = Math.min(Math.max(mlBpm(st, md) + (b.dataset.mlt === '+' ? 5 : -5), 40), mlBpmMax(st, md)); try { save(); } catch (x) {} return mlRe(root, '[data-mlt="' + b.dataset.mlt + '"]'); }
  if (b = t.closest('.ml [data-mlts]')) return mlTs(b.closest('.ml'), +b.dataset.mlts);
  if (b = t.closest('.ml [data-mlj]')) { if (b.tagName === 'BUTTON') mlNota(b.closest('.ml'), +b.dataset.mlj); return; }
  if (b = t.closest('.ml [data-mlo]')) { const root = b.closest('.ml'), k = root.dataset.mlk, c = MLCFG[k], st = mlSt(k), o = b.dataset.mlo;
    if (o === 'todo') return mlRepro(root, 0, c.lee.length - 1);
    if (/^f\d$/.test(o)) { const r = c.frases[+o.slice(1)]; return mlRepro(root, r[0], r[1]); }
    if (/^c\d$/.test(o)) { const n = +o.slice(1); return mlRepro(root, c.cmp[n], n + 1 < c.cmp.length ? c.cmp[n + 1] - 1 : c.lee.length - 1); }
    if (o === 'rep') { st.rep = !st.rep; try { save(); } catch (x) {} b.setAttribute('aria-pressed', !!st.rep); return; }
    if (o === 'stop') { mlPara(); mlMarca(root, -1, 'now'); const i = root.querySelector('.ml-info'); i.setAttribute('aria-live', 'polite'); i.textContent = 'Detenido.'; const pb = root.querySelector('[data-mlo="pausa"]'); if (pb) pb.textContent = '⏸ Pausa'; return; }
    if (o === 'pausa') { if (!MLP) return; MLP.pausa = !MLP.pausa; b.textContent = MLP.pausa ? '▶ Seguir' : '⏸ Pausa';
      if (MLP.pausa) { MLPT.forEach(clearTimeout); MLPT = []; } else mlPaso(); return; } }
  if (b = t.closest('.ml [data-mli="go"]')) return mlIntGo(b.closest('.ml'));
  if (b = t.closest('.ml [data-mli="stop"]')) { const root = b.closest('.ml'); mlPara(); mlMarca(root, -1, 'now'); const i = root.querySelector('.ml-info'); i.setAttribute('aria-live', 'polite'); i.textContent = 'Detenido. Toca ▶ Empezar cuando quieras.'; return; } });
document.addEventListener('keydown', e => { const r = e.target.closest && e.target.closest('.ml [data-vf]'); if (!r) return; MLINST = r.closest('.ml').dataset.inst || 'g'; let [s, f] = r.dataset.vf.split(',').map(Number);
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mlCalla(); mlToca(r.closest('svg'), s, f); return; }
  const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (!d) return; e.preventDefault();
  const svg = r.closest('svg'), act = [...svg.querySelectorAll('[data-vf]')].map(x => x.dataset.vf.split(',').map(Number));
  const cand = act.filter(([a, b]) => d[0] ? Math.sign(a - s) === d[0] && b === f : Math.sign(b - f) === d[1] && a === s).sort((p, q) => Math.abs(p[0] - s) + Math.abs(p[1] - f) - Math.abs(q[0] - s) - Math.abs(q[1] - f))[0];
  if (cand) { const n = svg.querySelector('[data-vf="' + cand[0] + ',' + cand[1] + '"]'); if (n) n.focus(); } });
/* 10.4.5: un mástil con «desde» se abre desplazado a su zona (patrones altos en un teléfono de 375 px) */
new MutationObserver(() => document.querySelectorAll('.ml-sc[data-desde]:not([data-ok])').forEach(d => { d.dataset.ok = 1; d.scrollLeft = Math.max(0, 62 + (d.dataset.desde - 1) * 58 - 24); })).observe(document.documentElement, { childList: true, subtree: true });
{ const css = document.createElement('style');
  css.textContent = '.ml{margin:16px 0}.ml h3{margin:0}.ml-sc{margin-top:10px}.ml rect[data-vf]{outline:none}.ml rect[data-vf]:focus-visible{stroke:var(--gold2);stroke-width:3}'
    + '.ml-info{margin:10px 0 0;min-height:3em;font-size:16px}.ml .chip{min-height:44px}.ml-q{margin:10px 0 0;font-size:18px}.ml-r{margin:8px 0 0;font-size:15px}'
    + '.ml-lee{display:flex;flex-wrap:wrap;gap:4px;margin:10px 0 0;font-weight:700}.ml-lee span{min-width:2.4em;text-align:center;padding:4px 2px;border-radius:8px;border:1px solid var(--line)}'
    + '.ml-lee .ok{border-color:#5fbf7a}.ml-lee .now{border-color:var(--gold2);box-shadow:0 0 0 2px var(--gold2)}.ml-lee .ml-bar{min-width:auto;border:0;color:var(--mute)}'
    + '.ml-tira .ml-n{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-height:44px;min-width:2.8em;font:inherit;font-weight:700;color:inherit;background:none;position:relative}'
    + '.ml-tira button.ml-n{cursor:pointer}.ml-tira .ml-n small{font-size:11px;font-weight:400;color:var(--mute)}.ml-tira .mal{border-color:#e0685a}'
    + '.ml-tira .ml-n[data-r]::after{content:attr(data-r);position:absolute;top:-8px;right:-4px;font-size:12px;background:var(--card);border-radius:50%}'
    + '.ml-fr{flex-basis:100%;font-size:14px;font-weight:600;color:var(--gold2);margin-top:6px}.ml-ley{font-size:13px;margin:6px 0 0}'
    + '.ml-ts{min-width:44px;min-height:44px;align-self:center;border:1px dashed var(--gold);border-radius:22px;color:var(--gold2);font:inherit;font-weight:700;background:none;cursor:pointer}'
    + '.vi-kb rect[data-vf]{cursor:pointer;outline:none}.vi-kb rect[data-vf]:focus-visible{stroke:var(--gold2);stroke-width:4}.vi-kb .pk-on{fill:var(--gold2)!important}'
    + '.ml-tempo{align-items:center}.ml-bpm{min-width:6em;text-align:center;font-size:18px}.ml-cmps .chip{min-width:44px}';
  document.head.append(css); }
