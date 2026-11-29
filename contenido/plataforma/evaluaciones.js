/* ===== Calendario de evaluaciones igual en las cinco carreras (auditoría 2026-11-28, M5) =====
   Las cinco carreras evalúan en las clases 4, 8 y 12 de cada nivel (meses 1–9). Bajo y canto ya lo decían en el
   título y tenían su sección «Me grabo…»; aquí se completan guitarra N1, piano (los tres niveles) y batería N1:
   · el título de la clase termina en «· Evaluación del mes N» o «· Evaluación final del Nivel N»;
   · se agrega la sección «⭐ Evaluación…» con lo que el estudiante graba y entrega (va al paso «Entregar»).
   La sección se inserta antes del primer encabezado de la lista ANTES que aparezca en la clase.
   subir_diseno_n1.js lo aplica a la página y, con --repo, a los .md. */
const ANTES = ['### 🏠 Mi tarea', '### ⭐ Lo que ya sé hacer', '### ⭐ Autoevaluación', '### ✅ ¿Lo logré?'];
const INTRO = 'Me grabo en video (o audio) y lo envío a mi docente con la entrega:';
const E = (inst, clase, nombre, cuando, items) => ({ inst, nivel: Math.ceil(clase / 12), clase, nombre, cuando,
  seccion: '### ⭐ ' + cuando + '\n' + INTRO + '\n' + items.map((x, i) => (i + 1) + '. ' + x).join('\n') + '\n\n' });

const EVAL = [
  /* Guitarra · Nivel 1 (formato anterior en la página: título en «t») */
  E('guitarra', 4, 'El pentagrama', 'Evaluación del mes 1', [
    'Las 7 notas con su cifrado, su grado y su color.',
    'Las partes de la guitarra y las 6 cuerdas al aire.',
    'La postura y la posición de las dos manos.',
    'MI, FA y SOL en la 1.ª cuerda, leídas en el pentagrama.']),
  E('guitarra', 8, 'Mi primera melodía', 'Evaluación del mes 2', [
    'El pulso con negras, blancas y redondas, contando en voz alta.',
    'Un ejercicio con silencios y otro con corcheas.',
    'Las notas de las cuerdas 1.ª y 2.ª, leídas en el pentagrama.',
    'El «Himno de la alegría» completo, sin parar.']),
  E('guitarra', 12, 'Mis primeras canciones', 'Evaluación final del Nivel 1', [
    'Los acordes del Nivel 1, uno por uno, con todas las cuerdas sonando limpias.',
    'Cambios de acorde a tiempo, con el rasgueo básico.',
    'Una canción completa con acordes: «Dos amigos» o «Camino de la mañana».',
    'El «Himno de la alegría» como melodía.']),
  /* Piano · Niveles 1, 2 y 3 */
  E('piano', 4, 'El teclado y el pentagrama', 'Evaluación del mes 1', [
    'Las 7 notas con su cifrado, su grado y su color.',
    'Las partes del piano, la postura y los números de los dedos.',
    'Los grupos de teclas negras y el DO central en el teclado.',
    'La posición de DO con la mano derecha, leída en el pentagrama.']),
  E('piano', 8, 'Mi primera melodía', 'Evaluación del mes 2', [
    'El pulso con negras, blancas y redondas, contando en voz alta.',
    'Un ejercicio con silencios y otro con corcheas.',
    'Los compases de 2/4, 3/4 y 4/4: marco el primer tiempo.',
    'El «Himno de la alegría» completo con la mano derecha.']),
  E('piano', 12, 'Mis primeras canciones', 'Evaluación final del Nivel 1', [
    'Los acordes de Do, Fa y Sol mayor con la mano izquierda.',
    'Un acompañamiento sencillo leyendo el cifrado.',
    'Una canción completa con melodía y acordes: «Estrellita», «Cuando los santos marchan» o «Sublime gracia».']),
  E('piano', 16, 'Acompaño una canción', 'Evaluación del mes 4', [
    'Las teclas negras con su nombre en sostenido y en bemol.',
    'Notas en clave de fa con la mano izquierda.',
    'La escala de Sol mayor con la digitación correcta.',
    '«Paso a paso» con los acordes vecinos.']),
  E('piano', 20, 'Leo y toco', 'Evaluación del mes 5', [
    'Un patrón rítmico de acompañamiento a tempo estable.',
    'Arpegios de Do, Fa y Sol con las dos manos.',
    'Las escalas de Do y Sol mayor.',
    'Las tríadas de Do mayor y una lectura sorpresa sin color.']),
  E('piano', 24, 'Canciones completas', 'Evaluación final del Nivel 2', [
    'Los acordes principales (I, IV y V) de la tonalidad.',
    'El pedal de resonancia bien cambiado en un acompañamiento.',
    '«Estrellita» con melodía y acordes, con dinámicas.',
    '«Mi primera banda» leyendo el cifrado.']),
  E('piano', 28, 'Acordes de séptima', 'Evaluación del mes 7', [
    'Un acorde mayor y uno menor: digo cuál es al oírlo.',
    'Un pasaje con las dos manos juntas, legato y staccato.',
    'G7 y sus inversiones, resolviendo a Do.',
    '«Camino al hogar» con séptimas del cifrado.']),
  E('piano', 32, 'Mi primera improvisación', 'Evaluación del mes 8', [
    'La familia de acordes de una tonalidad, con sus grados.',
    'Un estilo de acompañamiento distinto en la misma canción.',
    'Una canción corta transportada a otra tonalidad.',
    'Mi solo de 8 compases con la pentatónica menor.']),
  E('piano', 36, '¡Presentación final!', 'Evaluación final del Nivel 3', [
    'Una pieza de mi repertorio, completa y con expresión.',
    'Una canción acompañando a otro músico o a una pista.',
    'El análisis de esa canción: tonalidad, grados y forma.']),
  /* Batería · Nivel 1 */
  E('bateria', 4, 'La escritura de la batería', 'Evaluación del mes 1', [
    'Las 7 notas con su cifrado y su grado.',
    'Las partes de la batería y dónde va cada una en el pentagrama.',
    'La postura, el agarre y las cuatro extremidades con su color.',
    'Una lectura de negras en redoblante y bombo.']),
  E('bateria', 8, 'Mi primer ritmo', 'Evaluación del mes 2', [
    'Figuras y silencios, contando en voz alta.',
    'Los compases de 2/4, 3/4 y 4/4.',
    'Corcheas con golpe sencillo, D I D I, parejas.',
    'El ritmo básico de rock en corcheas con el «Himno de la alegría».']),
  E('bateria', 12, 'Mis primeras canciones', 'Evaluación final del Nivel 1', [
    'Los ritmos del Nivel 1 a tempo estable, con las cuatro extremidades.',
    'El redoble abierto y el recorrido por los toms.',
    'Una canción completa leyendo su mapa: «Estrellita», «Cuando los santos marchan» o «Sublime gracia».'])];

if (typeof module !== 'undefined') module.exports = { EVAL, ANTES };
