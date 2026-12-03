/* Bloques J-1 (Bajo), B-1 (Batería) y C-1 (Canto), niveles 1 a 3 · 2026-12-03. Uso: node subir_jbc.js IN OUT [--repo]
   Se aplica DESPUÉS de subir_g3p2.js. Idempotente.
   · Inserta interpreta.js (batería: «🎯 Interpreta» en cada reproductor de ritmos) y voz.js (canto: solfeo que se ve y afinación con
     micrófono local) después del bloque G-3/P-2. El mástil de 5 cuerdas vive en mastil.js (lo inserta subir_mastil.js).
   · Expone el reloj de audio del reproductor de batería (DRP.ctx) para que «Interpreta» use el mismo tiempo que los sonidos.
   · Corrige un defecto de datos heredado: las clases 8 y 12 de bajo traían secciones de evaluación de piano y de batería, y la
     clase 12 de batería no traía la suya. Se cargan desde sus .md, que estaban bien.
   · Agrega a JNC (bajo), BNC (batería) y CNC (canto) solo marcadores y secciones «🎵 Interpreto» y «✏️ Escribe» nuevas, hechas con el
     contenido de cada clase (su práctica y sus preguntas de repaso); con --repo también a sus .md. No toca láminas, videos ni la base. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..'), REPO = process.argv.includes('--repo');
if (!IN || !OUT) { console.error('Uso: node subir_jbc.js IN OUT [--repo]'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const lee = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\r\n/g, '\n');
const INI = '/* ===== J-1 B-1 C-1 (2026-12-03): módulos', MOD = INI + ' ===== */\n' + lee('interpreta.js') + lee('voz.js'), FIN = '/* ===== /J-1 B-1 C-1 ===== */', ANC = '/* ===== /G-3 P-2 ===== */';
{ const a = t.indexOf(INI); if (a >= 0) { const b = t.indexOf(FIN, a); t = t.slice(0, a) + MOD + FIN + t.slice(b + FIN.length); }
  else { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo final de G-3/P-2'); t = t.replace(ANC, ANC + '\n' + MOD + FIN); } }
{ const a = 'return {player,kit,mount,stop,hit,RY};', b = 'return {player,kit,mount,stop,hit,RY,ctx};';
  if (!t.includes(b)) { if (t.split(a).length !== 2) throw new Error('No encuentro el final de DRP'); t = t.replace(a, b); } }
/* Ubica la clase n del arreglo ARR: [inicio, fin) del objeto {"n": n, "raw": …} */
function clase(arr, n) { const g0 = t.indexOf('const ' + arr + '=['); if (g0 < 0) throw new Error('No encuentro ' + arr);
  const re = new RegExp('\\{"n": ?' + n + ',', 'g'); re.lastIndex = g0; const m = re.exec(t); if (!m) throw new Error('No encuentro la clase ' + n + ' en ' + arr);
  const re2 = new RegExp('\\{"n": ?' + (n + 1) + ',', 'g'); re2.lastIndex = m.index + 5; const m2 = re2.exec(t), lim = t.indexOf('}]', m.index);
  return [m.index, m2 && m2.index < lim ? t.lastIndexOf('}', m2.index) + 1 : lim + 1]; }
const MDF = (car, n) => car + '/nivel-' + (n <= 12 ? 1 : n <= 24 ? 2 : 3) + '/clase-' + n + '.md';
/* 1 · Evaluaciones mezcladas (bajo 8 y 12, batería 12): el texto vuelve a ser el de su .md */
for (const [arr, car, n] of [['JNC', 'bajo', 8], ['JNC', 'bajo', 12], ['BNC', 'bateria', 12]]) {
  const md = fs.readFileSync(path.join(R, MDF(car, n)), 'utf8').replace(/\r\n/g, '\n'), [a, b] = clase(arr, n);
  t = t.slice(0, a) + '{"n": ' + n + ', "raw": ' + JSON.stringify(md) + '}' + t.slice(b); }
/* 2 · Secciones nuevas */
const B4 = '> Si tu bajo es de 4 cuerdas, omite la cuerda SI.\n';
const ESC = (...l) => '### ✏️ Escribe\n' + l.map(x => '- ' + x + '\n').join('') + '\n';
const MT = '### 🏠 Mi tarea\n';
const INT = (ritmos, extra) => '### 🎵 Interpreto · Toco con la banda\nEn el reproductor de esta clase elijo ' + ritmos + ' y toco **«🎯 Interpreta»**: elijo mi parte (bombo, redoblante o platillo), la toco en el botón grande y la plataforma toca el resto. '
  + 'Empiezo a **60 BPM**; cuando me sale limpio **tres veces seguidas**, subo **5 BPM**.\n\n' + (extra || 'Después toco el ritmo completo en mi batería junto al reproductor, 4 compases sin parar.') + '\n\n';
const J = 'JNC', BT = 'BNC', C = 'CNC';
const INS = [
  /* ---------- J-1 · Bajo · Nivel 1 ---------- */
  [J, 1, '### ✏️ Completa la tabla\n', '### 🎵 Interpreto · Mis cuerdas con la batería\nCon el **ritmo básico #1** del reproductor a 60 BPM toco cada cuerda al aire **4 veces**, una nota por pulso, de la 5.ª a la 1.ª: **SI – MI – LA – RE – SOL**. Digo el nombre de la cuerda antes de tocarla.\n\n[[ritmos:b1]]\n\n' + B4 + '\n'],
  [J, 2, MT, '### 🎵 Interpreto · Mi primer pulso con la banda\nCon el **ritmo básico #1** del reproductor a 60 BPM: pulsación alterna **i – m** en la cuerda MI al aire, una negra por pulso, durante 4 compases. Después, 2 compases de blancas y 2 de negras, sin parar.\n\n[[ritmos:b1]]\n\n'],
  [J, 2, MT, ESC('La parte del bajo que convierte la vibración en señal eléctrica se llama ____________.', 'La mano derecha pulsa alternando los dedos ______ y ______.', 'Una blanca se pronuncia «______» y dura ____ tiempos.')],
  [J, 3, '### 👀 Observo · Solo suena la cuerda que toco\n', '[[mastil-j3]]\n\n'],
  [J, 3, '### ✏️ Escribe\n', '### 🎵 Interpreto · Las 5 cuerdas, limpias\nCon el **ritmo básico #1** a 60 BPM: 4 negras en cada cuerda al aire, de la 5.ª a la 1.ª y de vuelta, alternando **i – m**. Apago las cuerdas que no toco: solo suena una nota a la vez.\n\n[[ritmos:b1]]\n\n' + B4 + '\n'],
  [J, 4, '### 🎸 Practico\n', '[[mastil-j4]]\n\n'],
  [J, 5, '### ✏️ Escribe\n', '### 🎵 Interpreto · Con el bombo\nCon el **ritmo básico #1** a 60 BPM toco 4 compases sin parar: **redondas** en MI, **blancas** en LA, **negras** en RE y **negras** en SOL. Las blancas, en el 1 y en el 3, caen justo con el bombo.\n\n'],
  [J, 6, '![Las notas LA, SI y DO en la cuerda LA](bajo/img/J1_cuerdaLA.svg)\n', '\n[[mastil-j6]]\n\n', 'despues'],
  [J, 6, '### ✏️ Escribe\n', '### 🎵 Interpreto · Vals y marcha\nCon el reproductor de esta clase, sin parar: **vals** a 60 BPM, 4 compases con LA en el 1 y 4 compases con DO en el 1 (silencio en el 2 y el 3). Después **marcha**: una nota en el 1 y otra en el 2, alternando LA y DO. Apago cada nota a tiempo.\n\n'],
  [J, 7, '![Las notas RE, MI y FA en la cuerda RE y las corcheas](bajo/img/J1_cuerdaRE.svg)\n', '\n[[mastil-j7]]\n\n', 'despues'],
  [J, 7, '### ✏️ Escribe\n', '### 🎵 Interpreto · Corcheas con el rock\nCon el **ritmo básico #2** (rock en corcheas) a 60 BPM: 2 compases de **RE – MI – FA** en negras y 2 en corcheas (dos de cada nota), sin parar. Mis corcheas van parejas con el hi-hat.\n\n'],
  [J, 8, MT, ESC('La segunda frase del himno termina en la nota ______.', 'En el himno, DO se toca en la cuerda ______, traste ____.', 'Subo el tempo cuando me sale limpio ______ veces seguidas.')],
  [J, 9, '### ✏️ Escribe\n', '### 🎵 Interpreto · Raíces con la banda\nCon el **ritmo básico #2** a 60 BPM toco **CM – GM – Am – FM**: 4 negras en la raíz de cada acorde, un compás por acorde, dos vueltas sin parar. Llego a la nueva raíz justo en el 1.\n\n'],
  [J, 10, '### 🎸 Practico\n', '[[mastil-j10]]\n\n'],
  [J, 10, '### ✏️ Escribe\n', '### 🎵 Interpreto · Raíces graves\nCon el **ritmo básico #1** a 60 BPM toco **C – G – Am – F**, 4 negras en la raíz de cada acorde, con DO en la cuerda SI (traste 1). Dos vueltas sin parar.\n\n[[ritmos:b1]]\n\n> Si tu bajo es de 4 cuerdas, toca DO en la cuerda LA, traste 3.\n\n'],
  [J, 11, '![La escala de Do en el bajo de cinco cuerdas](bajo/img/J1_escala.svg)\n', '\n[[mastil-j11]]\n\n', 'despues'],
  [J, 11, '### ✏️ Escribe\n', '### 🎵 Interpreto · Desafío AMA · La escala de Do\nCon el metrónomo a 60 BPM subo y bajo la escala de Do en negras, sin parar, alternando **i – m**. Después, en el mástil de arriba, elijo **«Encuentra la nota»**: la meta es 8 de 10 al primer intento.\n\n' + B4 + '\n'],
  [J, 12, MT, ESC('Al leer un cifrado, el bajo toca la ______ del acorde en cada compás.', 'En un vals (3/4) toco la raíz en el tiempo ____ y hago silencio en el ____ y el ____.', '«Camino de la mañana» usa las raíces ______, ______ y ______.')],
  /* ---------- J-1 · Bajo · Nivel 2 ---------- */
  [J, 13, '### ✏️ Escribe\n', '### 🎵 Interpreto · Leo y toco abajo del pentagrama\nCon el metrónomo a 60 BPM leo y toco **SI – DO – RE – MI – FA – SOL** (cuerdas SI y MI) en negras, subiendo y bajando, sin mirar el bajo. Dos vueltas sin parar.\n\n' + B4 + '\n'],
  [J, 14, '![Raíz y quinta en el bajo](bajo/img/J2_quinta.svg)\n', '\n[[mastil-j14]]\n\n', 'despues'],
  [J, 14, '### ✏️ Escribe\n', '### 🎵 Interpreto · Raíz y quinta con la banda\nCon el **ritmo básico #2** a 60 BPM toco **C – G – Am – F**, un compás por acorde, con **R – 5 – R – 5** en negras. Dos vueltas sin parar; después, con el ritmo **disco**.\n\n'],
  [J, 15, MT, ESC('La octava de una raíz está ____ cuerdas más agudas y ____ trastes más.', 'En el patrón de tresillos, la raíz cae en el ______ de cada pulso, con el ______.', 'Un compás de 12/8 se siente en ____ pulsos; el 6/8 se siente en ____.')],
  [J, 16, '![La escala mayor de una octava, forma móvil](bajo/img/J2_escala.svg)\n', '\n[[mastil-j16]]\n\n', 'despues'],
  [J, 16, MT, ESC('En el bajo, un sostenido sube la nota ____ traste.', 'La escala mayor móvil empieza con el dedo ____ en la raíz.', 'La escala de SOL mayor tiene una nota alterada: ______.')],
  [J, 17, '### ✏️ Escribe\n', '### 🎵 Interpreto · Los grados en voz alta\nCon el metrónomo a 60 BPM toco SOL mayor diciendo los grados («uno, dos, tres…»); después **1 – 3 – 5 – 8** y de vuelta, 4 veces. Luego muevo la forma a **LA mayor** (cuerda MI, traste 5) y repito sin parar.\n\n'],
  [J, 18, '![El arpegio mayor en el bajo](bajo/img/J2_arpmayor.svg)\n', '\n[[mastil-j18]]\n\n', 'despues'],
  [J, 18, MT, ESC('El arpegio mayor del bajista usa los grados ____ – ____ – ____ – ____.', 'Dos nombres para el mismo sonido se llaman notas ______. Ejemplo: DO♯ = ______.', 'El signo % dentro de un compás indica ______.')],
  [J, 19, '![El arpegio menor en el bajo](bajo/img/J2_arpmenor.svg)\n', '\n[[mastil-j19]]\n\n', 'despues'],
  [J, 19, MT, ESC('Entre el arpegio mayor y el menor cambia la ______, que baja un semitono.', 'Las notas del arpegio de Am son ______ – ______ – ______ – ______.', 'En la forma del arpegio menor, la raíz va con el dedo ____.')],
  [J, 20, MT, ESC('El bajo usa la clave de ______.', 'En el patrón 1, la raíz está en la cuerda ______, con el dedo ____.', 'Para tocar un patrón en otra tonalidad, muevo la forma hasta que la ______ quede bajo el mismo dedo.')],
  [J, 21, MT, ESC('Una negra con puntillo vale ______ pulsos.', 'La fórmula de la tríada disminuida es ______.', 'En DO mayor, la tríada que se forma sobre RE es ______.')],
  [J, 22, MT, '### 🎵 Interpreto · El mapa del mástil\nCon el metrónomo a 60 BPM toco la escala de DO en la cuerda LA (desde el traste 3) y enseguida en la cuerda MI (desde el traste 8), sin parar. Antes de tocar, solfeo cada compás con la voz.\n\n'],
  [J, 22, MT, ESC('Las notas naturales sin traste vacío entre ellas son ______ y ______.', 'El traste 5 de la cuerda MI suena igual que la cuerda ______ al aire.', 'En el traste 12 de cada cuerda está la misma nota de la cuerda al aire, una ______ más aguda.')],
  [J, 23, MT, ESC('Las notas de G7 son ______ – ______ – ______ – ______.', 'En el bajo, la ♭7 está dos cuerdas más ______, en el mismo traste que la raíz.', 'El blues clásico tiene ______ compases.')],
  [J, 24, MT, ESC('En una canción en 12/8 conviene usar raíz – quinta – octava en ______.', 'En un blues uso el arpegio de séptima ______: 1 – 3 – 5 – ♭7.', 'En la estrofa toco ______ y dejo el movimiento para el coro.')],
  /* ---------- J-1 · Bajo · Nivel 3 ---------- */
  [J, 25, '### ✏️ Escribe\n', '### 🎵 Interpreto · Relativas\nCon el metrónomo a 60 BPM toco la escala de **DO mayor** y enseguida la de **LA menor** (cuerda MI, traste 5), subiendo y bajando, sin parar. Escucho que tienen las mismas notas y cambia la nota de reposo.\n\n'],
  [J, 26, MT, '### 🎵 Interpreto · Intervalos desde DO y desde SOL\nCon el metrónomo a 60 BPM toco los 7 intervalos desde **DO** (cuerda LA, traste 3), volviendo siempre a la raíz, y digo el nombre de cada uno. Después, la misma forma desde **SOL** (cuerda MI, traste 3).\n\n'],
  [J, 26, MT, ESC('Los intervalos justos son la ____, la ____ y la ____.', 'Una 3.ª mayor tiene ____ semitonos.', 'De DO a SOL hay una ______ justa.')],
  [J, 27, MT, '### 🎵 Interpreto · Línea con ligados\nCon el metrónomo a 60 BPM toco **C – Am – F – G**, un compás por acorde, llegando a cada raíz con un **slide** desde un traste abajo. Dos vueltas sin parar.\n\n'],
  [J, 27, MT, ESC('En un hammer-on pulso una nota y «______» otra más aguda con otro dedo.', 'El punto (staccato) sobre una nota indica que es ______.', 'En un slide ______ el dedo sin soltar la cuerda.')],
  [J, 28, MT, ESC('En el acorde C/E, el bajo toca ______.', 'La octava abajo de una nota está dos cuerdas más ______ y dos trastes ______.', 'Las octavas en corcheas son muy comunes en la música ______.')],
  [J, 29, MT, '### 🎵 Interpreto · Mi primer slap\nA 60 BPM, sin parar: 4 compases de **octavas T – P** y 4 compases de **T – x – P – x**. El pulgar rebota con un giro de la muñeca.\n\n'],
  [J, 29, MT, ESC('En el slap, la letra T significa el golpe del ______.', 'Una nota muerta es un golpe sin nota, con la mano izquierda ______ sin pisar.', 'La síncopa es una nota en la parte ______ que se prolonga sobre la parte fuerte.')],
  [J, 30, MT, '### 🎵 Interpreto · Funk con la batería\nCon el **funk** del reproductor de esta clase toco el groove completo, 8 compases sin parar, y termino en la raíz. El golpe del pulgar cae con el bombo.\n\n'],
  [J, 30, MT, ESC('En DO mayor, la tónica es el acorde ____ y G7 tiene función ______.', 'Una cadencia es el ______ de una frase.', 'En el groove de funk, el golpe del pulgar cae con el ______.')],
  [J, 31, MT, '### 🎵 Interpreto · Transporto con púa\nCon el **ritmo básico #2** a 60 BPM toco con púa, alternando abajo y arriba, la línea de «Cuando los santos marchan» en **DO** y enseguida en **RE** (todo 2 trastes más arriba).\n\n'],
  [J, 31, MT, ESC('Transportar es tocar la canción en otra ______.', 'Si muevo una 3.ª mayor un traste atrás, obtengo una 3.ª ______.', 'Con la púa se alterna ______ y ______.')],
  [J, 32, MT, ESC('La escala pentatónica tiene ______ notas.', 'La pentatónica de LA menor: LA – ____ – ____ – ____ – SOL.', 'Un buen relleno termina en la ______ del acorde nuevo, justo en el 1.')],
  [J, 33, MT, '### 🎵 Interpreto · El chart completo\nCon la **balada** del reproductor de esta clase toco el chart de principio a fin, con repeticiones, casillas y D.C. al Fine, leyendo dos o tres compases adelante.\n\n'],
  [J, 33, MT, ESC('D.C. al Fine significa volver al ______ y terminar donde dice ______.', 'En unas casillas, la segunda vez salto la casilla ____ y toco la casilla ____.', 'Conviene leer ______ compases adelante.')],
  [J, 34, MT, '### 🎵 Interpreto · Los 5 patrones en SOL\nCon el metrónomo a 60 BPM encadeno los 5 patrones de SOL mayor, del traste 2 al 15 y de vuelta, sin detenerme. Después toco con la **balada** del reproductor y copio los lugares del bombo con la raíz.\n\n'],
  [J, 34, MT, ESC('La fórmula de la tríada menor es ______.', 'Paso de un patrón al siguiente sin detenerme porque los patrones vecinos ______ notas.', 'En el patrón 4, la raíz está en la cuerda ______, con el dedo ____.')],
  [J, 35, MT, ESC('Al final se enciende el ______.', 'Si me equivoco en el concierto, ______.', 'La caja directa envía mi sonido a la ______ de la sala.')],
  [J, 36, MT, ESC('Antes del concierto reviso ______, ______ y afinación.', 'En la banda me conecto sobre todo con el ______, en especial con el bombo.', 'El groove de funk usa el slap: ______, pop y notas muertas.')],
  /* ---------- B-1 · Batería ---------- */
  [BT, 1, '### ✏️ Completa la tabla\n', '### 🎵 Interpreto · Mi primer bombo\nLa banda toca el **ritmo básico #1** y yo toco **el bombo**: en el reproductor elijo **«🎯 Interpreta» › Bombo** y lo toco en el botón grande. Empiezo a 60 BPM.\n\n[[ritmos:b1]]\n\n'],
  [BT, 2, '### ✏️ Une con una línea\n', '### 🎵 Interpreto · El pulso en el platillo\nEl **ritmo básico #1** lleva el hi-hat en cada pulso. En el reproductor elijo **«🎯 Interpreta» › Platillo** y marco el pulso yo, a 60 BPM, contando 1-2-3-4.\n\n[[ritmos:b1]]\n\n'],
  [BT, 3, '### ✏️ Escribe\n', '### 🎵 Interpreto · El redoblante en el 2 y el 4\nEn el **ritmo básico #1** el redoblante suena en el 2 y en el 4. En el reproductor elijo **«🎯 Interpreta» › Redoblante** y lo toco yo, a 60 BPM.\n\n[[ritmos:b1]]\n\n'],
  [BT, 5, '### ✏️ Escribe\n', INT('el **ritmo básico #1**', 'Toco las tres partes, una por una: bombo, redoblante y platillo. Después toco el ritmo completo en mi batería junto al reproductor, 4 compases sin parar.')],
  [BT, 6, '### ✏️ Escribe\n', INT('la **marcha** y el **vals**')],
  [BT, 7, '### ✏️ Escribe\n', '### 🎵 Interpreto · Corcheas en el hi-hat\nEl **ritmo básico #2** lleva corcheas en el hi-hat. En el reproductor elijo **«🎯 Interpreta» › Platillo** y toco las corcheas yo, a 60 BPM, diciendo «ti-ti».\n\n[[ritmos:b2]]\n\n'],
  [BT, 9, '### ✏️ Escribe\n', INT('el **ritmo básico #3**')],
  [BT, 11, '### ✏️ Escribe\n', INT('el **ritmo básico #4**')],
  [BT, 13, '### ✏️ Escribe\n', INT('el **ritmo básico #5** o el **disco**')],
  [BT, 14, '### ✏️ Escribe\n', '### 🎵 Interpreto · Tresillos con el pulso\nCon el metrónomo a 60 BPM, sin parar: 4 compases de corcheas («ti-ti») y 4 de tresillos («tri-o-la») en el redoblante, con el **bombo en cada pulso** y el acento en el primero de cada grupo.\n\n'],
  [BT, 17, '### ✏️ Escribe\n', INT('el **ritmo básico #7**')],
  [BT, 18, '### ✏️ Escribe\n', '### 🎵 Interpreto · Del rock al desplazamiento\nEn el reproductor elijo el **ritmo básico #2** y toco **«🎯 Interpreta» › Bombo** a 60 BPM. Después, en mi batería: 4 compases del ritmo #2 y 4 del ejercicio B, sin parar.\n\n[[ritmos:b2]]\n\n'],
  [BT, 19, '### ✏️ Escribe\n', '### 🎵 Interpreto · Ritmo y fill\nCon el **ritmo básico #2** del reproductor a 60 BPM toco 3 compases de ritmo y 1 compás con fill (de 1, 2 o 4 tiempos), y vuelvo a empezar con **crash y bombo juntos en el 1**. Cuatro vueltas sin parar.\n\n[[ritmos:b2]]\n\n'],
  [BT, 21, '### ✏️ Escribe\n', INT('el **shuffle**')],
  [BT, 22, '### ✏️ Escribe\n', '### 🎵 Interpreto · El bombo con la banda\nEn el reproductor elijo el **ritmo básico #7** y toco **«🎯 Interpreta» › Bombo**: la plataforma toca las manos y yo el pie. Empiezo a 60 BPM; cuando me sale limpio tres veces seguidas, subo 5 BPM.\n\n[[ritmos:b7]]\n\n'],
  [BT, 25, '### ✏️ Escribe\n', '### 🎵 Interpreto · Independencia\nCon el metrónomo a 60 BPM mantengo el **ostinato** (ride, bombo y pie) 4 compases; sin parar agrego con la I negras, después corcheas en el 2 y el 4, 4 compases cada uno.\n\n'],
  [BT, 26, '### ✏️ Escribe\n', INT('la **cumbia** o la **bossa nova**')],
  [BT, 27, '### ✏️ Escribe\n', '### 🎵 Interpreto · Rock con fantasmas\nCon el **ritmo básico #2** del reproductor a 60 BPM: 4 compases del ritmo normal y 4 con notas fantasma en la «a» del 2 y en la «e» del 3, sin parar. Los acentos, fuertes; los fantasmas, muy suaves.\n\n[[ritmos:b2]]\n\n'],
  [BT, 28, MT, ESC('El redoble de 5 golpes se toca ______.', 'Un fill en tresillos tiene ____ golpes por pulso.', 'El final de un fill suena con ______ y ______ juntos en el 1.')],
  [BT, 29, '### ✏️ Escribe\n', INT('el **reggae (one drop)**')],
  [BT, 30, '### ✏️ Escribe\n', INT('el **funk**')],
  [BT, 31, '### ✏️ Escribe\n', '### 🎵 Interpreto · Mitad, normal y doble\nCon el metrónomo a 80 BPM: 4 compases en mitad de tiempo, 4 normal, 4 en doble y 4 normal, con un fill de 1 tiempo antes de cada cambio. Cuento «1, 2, 3, 4» en voz alta: el tempo no cambia.\n\n'],
  [BT, 32, MT, ESC('«Cuatro y cuatro» es alternar ____ compases de solo con otro músico.', 'En el plan del solo, en los compases 5 y 6 sube la ______, por los toms.', 'Un solo termina con un final claro: ______ y ______ en el 1.')],
  [BT, 33, '### ✏️ Escribe\n', INT('el **ritmo básico #5** o la **balada**', 'Después toco el chart completo en mi batería junto al reproductor, sin parar.')],
  [BT, 34, MT, ESC('El bombo debe coincidir sobre todo con el ______.', 'Si me separo del click, vuelvo ______, sin correr ni frenar de golpe.', 'Cuando alguien canta, acompaño más ______ y con menos notas.')],
  [BT, 35, MT, ESC('Conviene montar el kit siempre en el mismo ______ para no olvidar nada.', 'Si me equivoco en el concierto, ______.', 'Una canción se memoriza por ______: intro, estrofa, coro y final.')],
  [BT, 36, MT, ESC('En la presentación final toco ____ estilos.', 'Mi solo termina con ______ y ______ en el 1.', 'Cuando la banda acompaña una voz, toco más ______, sin tapar la voz.')],
  /* ---------- C-1 · Canto · ✏️ Niveles 2 y 3 ---------- */
  [C, 13, MT, ESC('El sostenido ______ la nota un semitono.', 'DO♯ y RE♭ son dos nombres para el mismo ______.', 'Al cantar, el sonido lo llevan las ______ de la palabra.')],
  [C, 14, MT, ESC('De DO a SOL hay una ____.', 'La canción AMA que empieza con una 5.ª es «______».', 'Antes de cantar un salto, ______ la segunda nota.')],
  [C, 15, MT, ESC('La fórmula de la escala mayor es ______.', 'La escala de SOL mayor tiene una nota alterada: ______.', 'La armadura son los ♯ o ♭ al inicio del pentagrama, que valen para ______.')],
  [C, 16, MT, ESC('Respiro antes de entrar en el ______ tiempo antes de cantar.', 'Si una canción me queda muy aguda, pido que la toquen en otra ______.', 'Si me adelanto al acompañamiento, vuelvo al ______ del instrumento.')],
  [C, 17, MT, ESC('En «can-ción», la sílaba fuerte es «______».', 'Frasear es cantar la melodía con sentido, como si ______.', 'Termino una frase ______, sin soltarla de golpe.')],
  [C, 18, MT, ESC('Una blanca con puntillo vale ______ tiempos.', 'Cantar legato es cantar notas ______, sin cortar el aire.', 'En una ligadura de prolongación canto la nota ______ vez, y dura las dos.')],
  [C, 19, MT, ESC('La nota de «casa» de la escala es el grado ____.', 'Al leer a primera vista miro primero la ______, la ______ y el ______.', 'Si me equivoco leyendo a primera vista, ______.')],
  [C, 20, MT, ESC('Una segunda voz es otra ______ que suena al mismo tiempo que la principal.', 'Una segunda voz se aprende mejor: cada voz ______ primero, y después juntas, lento.', 'Si me pierdo cantando a dos voces, puedo taparme un ______ suavemente.')],
  [C, 21, MT, ESC('Frente al micrófono canto, por lo general, a unos ______ cm.', 'Si apunto el micrófono a los altavoces se produce un ______.', 'Si no me escucho en el monitor, le pido al ______ más voz.')],
  [C, 22, MT, ESC('Los acordes principales de DO mayor son ____, ____ y ____.', 'En un coro, cada voz canta una ______ distinta del acorde.', 'Empastar es que las voces suenen como ______.')],
  [C, 23, MT, ESC('La letra **p** en la partitura significa ______.', 'Un crescendo es ir ______ el volumen poco a poco.', 'Para cantar fuerte sin dañar la voz uso más ______ y más espacio en la boca.')],
  [C, 24, MT, ESC('Si olvido una palabra en el escenario, sigo cantando con «______».', 'Mientras canto, miro a distintos ______ del público.', 'Al terminar, espero que termine la ______, sonrío y agradezco.')],
  [C, 25, MT, ESC('La relativa menor de DO mayor es ______.', 'Dos tonalidades relativas tienen las mismas ______ y la misma ______.', 'En la escala menor, el grado 3 ______: ♭3.')],
  [C, 26, MT, ESC('Una 3.ª menor tiene ____ semitonos.', 'Los intervalos justos son la ____, la ____ y la ____.', 'En un dictado, primero ______ sin cantar, dos veces.')],
  [C, 27, MT, ESC('La voz de pecho se siente vibrar en el ______.', 'En la zona de paso ______ la voz y dejo entrar la voz de cabeza.', 'La agilidad se entrena ______ primero y luego más rápido.')],
  [C, 28, MT, ESC('Las notas de G7 son ______ – ______ – ______ – ______.', 'En el paso de G7 a C, el FA ______ a MI.', 'C/E es el acorde de C con ______ en el bajo.')],
  [C, 29, MT, ESC('En DO mayor, la tónica es el acorde ____ y G7 es la ______.', 'Una cadencia es el ______ de una frase.', 'La última nota de una frase llega ______ y a tiempo.')],
  [C, 30, MT, ESC('La síncopa es una nota que empieza en la parte ______ y se alarga sobre la fuerte.', 'En la alabanza es muy importante una tonalidad ______ para que todos canten.', 'Al escuchar a otros cantantes tomo ideas, pero canto con mi ______ voz.')],
  [C, 31, MT, ESC('Transportar es cantar la canción en otra ______.', 'Modular es cambiar de ______ dentro de la canción.', 'Pedir otra tonalidad no es una debilidad: es ______ la voz y cantar mejor.')],
  [C, 32, MT, ESC('La escala pentatónica tiene ______ notas.', 'Un melisma son varias notas sobre una sola ______.', 'Regla de la improvisación vocal: poco y con sentido, volviendo a la ______.')],
  [C, 33, MT, ESC('Interpretar es cantar lo escrito con mi propia ______.', 'El clímax suele ir en el momento más ______ de la letra.', 'D.C. al Fine significa volver al ______ y terminar donde dice ______.')],
  [C, 34, MT, ESC('Antes de enseñar las voces elijo la ______ y calentamos juntos.', 'Una voz se enseña mejor por separado, ______ por ______.', 'Un buen director corrige con respeto, diciendo primero lo ______.')],
  [C, 35, MT, ESC('Después de cantar enfrío la voz con un ______ suave y descanso.', 'Si tengo ronquera que no se va, ______, descanso y consulto a un especialista.', 'El volumen de los in-ear debe ser moderado para proteger el ______.')],
  [C, 36, MT, ESC('Antes del recital caliento, tomo agua, hago la prueba de ______ y respiro.', 'El programa del recital tiene ______ partes.', 'Si me equivoco en el recital, ______.')],
];
const CAR = { JNC: 'bajo', BNC: 'bateria', CNC: 'canto' };
const aplica = (s, A, X, donde, json) => { const a = json ? JSON.stringify(A).slice(1, -1) : A, x = json ? JSON.stringify(X).slice(1, -1) : X;
  if (s.includes(x.trim())) return s; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + A.slice(0, 70));
  return s.replace(a, () => donde === 'despues' ? a + x : x + a); };
for (const [arr, n, A, X, donde] of INS) { const [i0, i1] = clase(arr, n);
  t = t.slice(0, i0) + aplica(t.slice(i0, i1), A, X, donde, true) + t.slice(i1);
  if (REPO) { const f = path.join(R, MDF(CAR[arr], n)); let s = fs.readFileSync(f, 'utf8'); const crlf = s.includes('\r\n');
    s = aplica(s.replace(/\r\n/g, '\n'), A, X, donde, false); fs.writeFileSync(f, crlf ? s.replace(/\n/g, '\r\n') : s); } }
fs.writeFileSync(OUT, t); console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB', INS.length, 'inserciones');
