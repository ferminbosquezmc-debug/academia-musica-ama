/* Contenido nuevo de CIFRADOS (pedido del director, 2026-11-28): seguir canciones con los acordes escritos sobre la letra.
   Va DENTRO de las clases de guitarra y piano. Cada entrada se inserta en el .md de la clase y en la página, después del texto «tras».
   Las canciones se escriben como [Em]Paso a paso… y aquí se convierten en dos líneas alineadas (acordes arriba, letra abajo);
   en la plataforma, cifrado.js las vuelve una canción que suena y se ilumina. Canciones AMA originales. */
const alinear = (txt, meta) => '```\n' + (meta ? '@ ' + meta + '\n' : '') + txt.trim().split('\n').map(l => {
  let ac = '', le = ''; const re = /\[([^\]]+)\]/g; let m, i = 0;
  while ((m = re.exec(l))) { le += l.slice(i, m.index); i = m.index + m[0].length; if (ac.length > le.length) le += ' '.repeat(ac.length - le.length + 1); ac += ' '.repeat(le.length - ac.length) + m[1]; }
  le += l.slice(i); return ac ? ac + '\n' + le : le; }).join('\n') + '\n```';

const EXPLICA = (inst) => `### 📖 Sigo una canción con cifrado
- En las canciones, el **acorde** se escribe **encima de la letra**, justo sobre la sílaba donde cambia.
- El acorde **dura hasta que aparece otro**. En estas canciones cada acorde dura **un compás**.
- Miro **un acorde por delante**: así ${inst === 'piano' ? 'la mano llega' : 'los dedos llegan'} a tiempo al cambio.
- Si no sé la melodía, otra persona canta y yo acompaño.

![Cómo se lee el cifrado sobre la letra](guitarra/img/AMA_cifrado_letra.svg)

Con el botón **▶ Tocar y seguir**, el acorde que suena se ilumina en dorado y arriba dice cuál sigue.`;

const COMPASES = `### 📖 El cifrado por compases
- Las barras **|** separan los compases. Cada compás dura **4 tiempos** (en un vals, 3).
- Si el compás tiene **un acorde**, dura todo el compás; si tiene **dos**, cada uno dura la mitad.
- **‖:** y **:‖** son signos de **repetición**: lo que está entre ellos se toca **dos veces**.
- Antes de tocar reviso: qué acordes hay, el compás y dónde se repite.

![El cifrado por compases](guitarra/img/AMA_cifrado_compases.svg)

En el cifrado de la plataforma, **|:** y **:|** se ven como **‖:** y **:‖**, y el botón **▶ Tocar y seguir** hace la repetición.`;

const AVANZADO = `### 📖 Séptimas y barras en el cifrado
- Un **7** después de la letra es un acorde de **séptima**: **G7** se lee «SOL siete». Suena con ganas de volver al I.
- La **barra** dice qué nota va en el **bajo**: **C/E** se lee «C con bajo en MI» (una inversión).
- Si todavía no puedo tocar ese bajo, toco solo el acorde (C): la canción igual funciona.
- Otros que voy a encontrar: **Am7** (menor con séptima), **Cmaj7** (séptima mayor) y **Dsus4** (con la 4.ª en lugar de la 3.ª).

![Cómo se lee un acorde del cifrado](guitarra/img/AMA_cifrado_avanzado.svg)`;
/* La misma canción en otra tonalidad: los grados no cambian */
const GRADOS = { Do: { I: 'C', IV: 'F', V7: 'G7', vi: 'Am' }, Sol: { I: 'G', IV: 'C', V7: 'D7', vi: 'Em' }, La: { I: 'A', IV: 'D', V7: 'E7', vi: 'F#m' } };
const VIAJA = `[I]Mi canción se va de [IV]viaje,
[V7]cambia de tono y de [I]paisaje.
[I]Los grados no se [IV]mueven,
[V7]sube la voz y se [I]entiende.`;
const enTono = (t) => VIAJA.replace(/\[(I|IV|V7|vi)\]/g, (m, g) => '[' + GRADOS[t][g] + ']');
const BANDA = (I, V, vi, IV, V7, extra) => `Intro
| ${I} | ${V} | ${vi} | ${IV} |
Estrofa
[${I}]Cuando canto con mis [${V}]amigos,
[${vi}]la canción se hace ca[${IV}]mino,
[${I}]tú me das la nota, [${V}]yo el compás,
[${vi}]juntos sonamos [${IV}]mucho más.
Coro
[${IV}]Y la música nos [${V}]une
[${I}]como el río al [${vi}]mar,
[${IV}]cada acorde es un a[${V7}]brazo
[${IV}]para volver a [${I}]cantar.${extra || ''}`;

const INS = [
  { inst: 'guitarra', nivel: 1, clase: 10, tras: 'En Am y A **no toco la 6.ª cuerda**.', texto: EXPLICA('guitarra') },
  { inst: 'guitarra', nivel: 1, clase: 10, tras: '- ☐ E | A | E | A en redondas → luego en blancas.', texto: `### 🎵 Canción con cifrado · «Paso a paso» (canción AMA)
**Acordes:** Em, Am, E y A · **Rasgueo:** ↓ ↓ ↓ ↓ · 1 compás por acorde

${alinear(`[Em]Paso a paso voy, des[Am]pacio aprendo,
[Em]cada acorde nuevo lo [Am]voy conociendo.
[E]Mi mayor y La mayor [A]suenan con alegría,
[E]toco mi guitarra [A]todo el día.`, '4/4 · 70')}` },
  { inst: 'guitarra', nivel: 1, clase: 11, tras: '- ☐ Escala de Do subiendo. ☐ Escala de Do bajando.', texto: `### 🎵 Canción con cifrado · «Gracias por el día» (canción AMA)
**Acordes:** D, A y E · **Rasgueo:** ↓ ↓ ↓ ↓ o ↓↑ ↓↑ ↓↑ ↓↑ · 1 compás por acorde

${alinear(`[D]Doy gracias por el día, [A]gracias por el sol,
[E]gracias por la música que [A]vive en mi interior.
[D]Re mayor y La mayor me a[A]yudan a cantar,
[E]con Mi mayor termino y [A]vuelvo a comenzar.`, '4/4 · 72')}` },
  { inst: 'piano', nivel: 1, clase: 10, tras: 'de C a G, de DO a SOL.\n\n![Tríadas C, F y G](piano/img/P1_triadas_CFG.svg)', texto: EXPLICA('piano') },
  { inst: 'piano', nivel: 1, clase: 10, tras: 'y **sin detenerme en los cambios**.', texto: `### 🎵 Canción con cifrado · «Tres acordes» (canción AMA)
**Acordes:** C, F y G · **Patrón:** 1 (bloque) · 1 compás por acorde

${alinear(`[C]Do, fa y sol, tres a[F]cordes van,
[G]juntos en el piano mi can[C]ción tendrán.
[C]Cuando cambia la letra, [F]cambio yo también,
[G]miro hacia adelante y lo [C]hago bien.`, '4/4 · 70')}` },
  { inst: 'piano', nivel: 1, clase: 11, tras: 'Elijo dos canciones de la clase 12 y las acompaño con el patrón 1 o el 2 mientras otra persona canta o toca la melodía.', texto: `### 🎵 Canción con cifrado · «El vals» (canción AMA)
**Compás:** 3/4 · **Acordes:** C, F y G · **Patrón:** 3 (vals) · 1 compás por acorde

${alinear(`[C]Uno, dos y tres, el [F]vals va a empezar,
[G]bajo y acorde, me [C]pongo a tocar.
[C]Gira la canción, [F]suave como el mar,
[G]uno, dos y tres, y [C]vuelvo a empezar.`, '3/4 · 96')}` },
  /* Clase 12 de piano: «Sublime gracia» es en 3/4 (el reproductor lo necesita saber) */
  { inst: 'piano', nivel: 1, clase: 12, reemplaza: ['**Compás:** 3/4 (vals) · **Patrón:** 1, 2 o 3\n\n```\n', '**Compás:** 3/4 (vals) · **Patrón:** 1, 2 o 3\n\n```\n@ 3/4 · 90\n'] },

  /* ===== NIVEL 2: cifrado por compases con repeticiones (clase 16), acordes nuevos sobre la letra (22) y canción completa (24) ===== */
  { inst: 'guitarra', nivel: 2, clase: 16, tras: 'Así el «1» del compás siguiente llega a tiempo.', texto: COMPASES },
  { inst: 'guitarra', nivel: 2, clase: 16, tras: 'En el último compás: D en los pulsos 1 y 2, G en los pulsos 3 y 4.', texto: `### 🎵 Canción con cifrado · «Ronda en Sol» (canción AMA)
**Acordes:** G, Em, C y D · **Rasgueo:** ↓ ↓ ↓ ↓ · la primera línea se toca **dos veces**

\`\`\`
@ 4/4 · 76
|: G | Em | C | D :|
| G | Em | C D | G |
\`\`\`

En «C D» cada acorde dura **2 tiempos**: C en el 1 y el 2, D en el 3 y el 4.` },
  { inst: 'guitarra', nivel: 2, clase: 22, tras: '| C    | G    | D7   | G    |\n```', texto: `### 🎵 Canción con cifrado · «Canto de la tarde» (canción AMA)
**Tonalidad:** La mayor · **Acordes:** A, D y E7 (I – IV – V7) · **Rasgueo:** balada · 1 compás por acorde

${alinear(`[A]Cae la tarde, suave [D]sobre el mar,
[E7]la séptima me pide [A]regresar.
[A]La, Re y Mi siete, [D]tres para cantar,
[E7]con uno, cuatro y cinco [A]vuelvo a mi lugar.`, '4/4 · 72')}

El **7** junto a la letra (E7) dice que es un acorde de **séptima**: suena con ganas de volver al I.` },
  { inst: 'guitarra', nivel: 2, clase: 24, tras: '4. **Patrón** de rasgueo o arpegio para cada parte.', texto: `### 🎵 Canción con cifrado · «Mi primera banda» (canción AMA)
**Tonalidad:** Sol mayor · **Acordes:** G, C, D y Em · **Forma:** estrofa y coro · 1 compás por acorde

${alinear(`Estrofa
[G]Llego al ensayo con mi gui[C]tarra,
[D]sigo el cifrado y el ritmo me a[G]garra.
[G]Miro adelante y cambio a [Em]tiempo,
[C]suena la banda, [D]suena el momento.
Coro
[G]Toco, toco, [C]toco con el corazón,
[D]juntos somos una [G]canción.`, '4/4 · 80')}` },
  { inst: 'piano', nivel: 2, clase: 16, tras: '![Acordes vecinos en la mano izquierda](piano/img/P2_acordes_vecinos_mi.svg)', texto: COMPASES },
  { inst: 'piano', nivel: 2, clase: 16, tras: '![Paso a paso](piano/img/P2_paso_a_paso.svg)', texto: `### 🎵 Canción con cifrado · «Vecinos» (canción AMA)
**Acordes:** C, F/C y G/B (acordes vecinos) · **Patrón:** una redonda por compás · la primera línea se toca **dos veces**

\`\`\`
@ 4/4 · 72
|: C | F/C | G/B | C :|
| F/C | C | G/B C | C |
\`\`\`

En «G/B C» cada acorde dura **2 tiempos**. La barra se lee «con»: **G/B** es SOL con SI en el bajo.` },
  { inst: 'piano', nivel: 2, clase: 22, tras: 'dos corcheas. Dedos: DO 1, RE 2, MI 3, FA 4, SOL 5.)*\n\n![Cascabeles](piano/img/P2_cascabeles.svg)', texto: `### 🎵 Canción con cifrado · «Cuatro acordes» (canción AMA)
**Acordes:** C, G, Am y F (I – V – vi – IV) · **Mano derecha:** acordes vecinos · 1 compás por acorde

${alinear(`[C]Cuatro acordes [G]van en mi canción,
[Am]uno, cinco, seis y [F]cuatro al corazón.
[C]Con los vecinos [G]casi no me muevo,
[Am]la mano se queda y el [F]sonido es nuevo.`, '4/4 · 76')}

En el cifrado se escribe **C G Am F**; yo los toco con los acordes vecinos de la mano derecha (C, G/B, Am/C, F/C).` },
  { inst: 'piano', nivel: 2, clase: 24, tras: 'La última línea repite la primera.*', texto: `### 🎵 Canción con cifrado · «Mi primera banda» (canción AMA)
**Tonalidad:** Do mayor · **Acordes:** C, F, G y Am · **Forma:** estrofa y coro · 1 compás por acorde

${alinear(`Estrofa
[C]Llego al ensayo y me siento al pi[F]ano,
[G]sigo el cifrado con una y otra [C]mano.
[C]Miro adelante y cambio a [Am]tiempo,
[F]suena la banda, [G]suena el momento.
Coro
[C]Toco, toco, [F]toco con el corazón,
[G]juntos somos una [C]canción.`, '4/4 · 80')}` },

  /* ===== NIVEL 3: séptimas y barras (clase 28), transportar (31) y canción completa para acompañar (34) ===== */
  { inst: 'guitarra', nivel: 3, clase: 28, tras: 'La barra (C/E) se lee «C con bajo en MI». ¿Recuerdas los «acordes vecinos» del piano? Son inversiones.', texto: AVANZADO },
  { inst: 'guitarra', nivel: 3, clase: 28, tras: 'son ideales cuando ya hay otra guitarra o un teclado tocando los acordes completos.', texto: `### 🎵 Canción con cifrado · «Camino al hogar» (canción AMA)
**Tonalidad:** Sol mayor · **Acordes:** G, G/B, C y D7 · 1 compás por acorde

${alinear(`[G]Vuelvo a casa [G/B]paso a paso,
[C]con la tarde [D7]en mi brazo,
[G]canto suave, [G/B]sin apuro,
[C]la séptima me [D7]lleva al [G]puerto seguro.`, '4/4 · 72')}

**G/B:** el acorde de G con **SI** en el bajo (cuerda 5, traste 2). Así el bajo sube SOL – SI – DO como una escalera.` },
  { inst: 'guitarra', nivel: 3, clase: 31, tras: 'El nombre del acorde que suena = la forma que tocas + los trastes del capo.', texto: `### 🎵 Canción con cifrado · «Mi canción viaja» (canción AMA)
La misma canción en dos tonalidades: **los grados no cambian** (I – IV – V7 – I), cambian las letras.

**En Sol** · G, C y D7
${alinear(enTono('Sol'), '4/4 · 76')}

**En La** · A, D y E7 (un tono más aguda)
${alinear(enTono('La'), '4/4 · 76')}

**Con capo en el traste 2** toco las formas de Sol y suena en La.` },
  { inst: 'guitarra', nivel: 3, clase: 34, tras: '- ☐ Tonalidad y capo · ☐ Tempo · ☐ Estilo de acompañamiento · ☐ Introducción y final.', texto: `### 🎵 Canción con cifrado · «Juntos» (canción AMA) · para acompañar a un cantante
**Tonalidad:** Sol mayor · **Forma:** introducción, estrofa y coro · estrofa suave (*p*), coro más fuerte (*mf*)

${alinear(BANDA('G', 'D', 'Em', 'C', 'D7'), '4/4 · 76')}` },
  { inst: 'piano', nivel: 3, clase: 28, tras: '**F/C** es la 2.ª inversión de F.', texto: AVANZADO },
  { inst: 'piano', nivel: 3, clase: 28, tras: '*(Al G7 vecino le falta el RE: no hace falta, porque la tensión está en SI y FA.)*', texto: `### 🎵 Canción con cifrado · «Camino al hogar» (canción AMA)
**Tonalidad:** Do mayor · **Acordes:** C, C/E, F y G7 · 1 compás por acorde

${alinear(`[C]Vuelvo a casa [C/E]paso a paso,
[F]con la tarde [G7]en mi brazo,
[C]canto suave, [C/E]sin apuro,
[F]la séptima me [G7]lleva al [C]puerto seguro.`, '4/4 · 72')}

**C/E:** el acorde de C con **MI** en el bajo (mano izquierda). Así el bajo sube DO – MI – FA como una escalera.` },
  { inst: 'piano', nivel: 3, clase: 31, tras: 'Al final, saco una tonalidad sorpresa de unos papelitos (Re, Mi, La).', texto: `### 🎵 Canción con cifrado · «Mi canción viaja» (canción AMA)
La misma canción en dos tonalidades: **los grados no cambian** (I – IV – V7 – I), cambian las letras.

**En Do** · C, F y G7
${alinear(enTono('Do'), '4/4 · 76')}

**En Sol** · G, C y D7 (una quinta más aguda)
${alinear(enTono('Sol'), '4/4 · 76')}` },
  { inst: 'piano', nivel: 3, clase: 34, tras: '![Cuatro manos y el piano en la banda](piano/img/P3_tocamos_juntos.svg)', texto: `### 🎵 Canción con cifrado · «Juntos» (canción AMA) · para acompañar a un cantante
**Tonalidad:** Do mayor · **Forma:** introducción, estrofa y coro · estrofa suave (*p*), coro más fuerte (*mf*)

${alinear(BANDA('C', 'G', 'Am', 'F', 'G7'), '4/4 · 76')}` },
  /* ===== Láminas nuevas dentro de las clases ===== */
  /* G-15 (clase 21): Fa mayor con cejilla en el formato del director, con colores AMA, antes de los diagramas de F y Bm */
  /* Sostenido, bemol y becuadro en el pentagrama (lámina de piano P2_alteraciones) también en guitarra, bajo y batería (pedido del director, 2026-11-28) */
  { inst: 'guitarra', nivel: 2, clase: 13, reemplaza: ['| ♮ | becuadro | anula el ♯ o el ♭ | vuelve a la nota natural |\n', '| ♮ | becuadro | anula el ♯ o el ♭ | vuelve a la nota natural |\n\n![Sostenido, bemol y becuadro en el pentagrama](piano/img/P2_alteraciones.svg)\n'] },
  { inst: 'bajo', nivel: 2, clase: 16, reemplaza: ['| ♮ | becuadro | la nota vuelve a ser natural | vuelve a su traste |\n', '| ♮ | becuadro | la nota vuelve a ser natural | vuelve a su traste |\n\n![Sostenido, bemol y becuadro en el pentagrama](piano/img/P2_alteraciones.svg)\n'] },
  { inst: 'bateria', nivel: 2, clase: 16, reemplaza: ['| ♮ | becuadro | la nota vuelve a ser natural |\n\nCuando el guitarrista dice', '| ♮ | becuadro | la nota vuelve a ser natural |\n\n![Sostenido, bemol y becuadro en el pentagrama](piano/img/P2_alteraciones.svg)\n\nCuando el guitarrista dice'] },
  /* Canto: láminas solo donde aplican (clases 16, 17, 30 y 33 · 2026-11-29); 24, 34 y 35 quedan solo con texto */
  { inst: 'canto', nivel: 2, clase: 16, reemplaza: ["### 📖 La tonalidad cómoda\n", "### 📖 La tonalidad cómoda\n![Mi extensión: la canción debe caber en ella](canto/img/C1_extension.svg)\n\n"] },
  { inst: 'canto', nivel: 2, clase: 17, reemplaza: ["### 📖 El fraseo\n**Frasear**", "![Las palabras y la música: acento y fraseo](canto/img/C2_fraseo.svg)\n\n### 📖 El fraseo\n**Frasear**"] },
  { inst: 'canto', nivel: 3, clase: 30, reemplaza: ["### 📖 Cuatro estilos y su sello", "![Contratiempo y síncopa](canto/img/C3_sincopa.svg)\n\n### 📖 Cuatro estilos y su sello"] },
  { inst: 'canto', nivel: 3, clase: 33, reemplaza: ["### 📖 Analizo la letra", "![Las articulaciones: ligadura, caída y elevación, staccato](piano/img/P3_articulacion.svg)\n\n### 📖 Analizo la letra"] },
  /* Guitarra: las dos clases que no mostraban el instrumento, con láminas que ya existían (2026-11-29) */
  { inst: 'guitarra', nivel: 1, clase: 8, reemplaza: ['![Himno de la alegría](guitarra/img/N1_oda_alegria.svg)', '![Himno de la alegría](guitarra/img/N1_oda_alegria.svg)\n\n![Las notas del himno en la 1.ª y la 2.ª cuerda](guitarra/img/N1_cuerdas_1y2.svg)'] },
  { inst: 'guitarra', nivel: 3, clase: 34, reemplaza: ["### 🎵 Canción con cifrado · «Juntos» (canción AMA) · para acompañar a un cantante\n**Tonalidad:** Sol mayor", "![Los acordes de «Juntos»: G, D, Em y C (y Am)](guitarra/img/G2_acordes_mes4.svg)\n\n### 🎵 Canción con cifrado · «Juntos» (canción AMA) · para acompañar a un cantante\n**Tonalidad:** Sol mayor"] },
  /* Bajo: el instrumento en las clases que no lo mostraban (mástil real, tecnicas_bajo4.js · 2026-11-29) */
  { inst: 'bajo', nivel: 1, clase: 5, reemplaza: ["![El bajo toca con el bombo](bajo/img/J1_bombo.svg)", "![El bajo toca con el bombo](bajo/img/J1_bombo.svg)\n\n![Las cuerdas al aire para el pulso, en el bajo](bajo/img/J1_pulso_mastil.svg)"] },
  { inst: 'bajo', nivel: 1, clase: 8, reemplaza: ["![Himno de la alegría en el bajo](bajo/img/J1_himno.svg)", "![Himno de la alegría en el bajo](bajo/img/J1_himno.svg)\n\n![Las notas del himno en el mástil](bajo/img/J1_himno_mastil.svg)"] },
  { inst: 'bajo', nivel: 1, clase: 12, reemplaza: ["![Raíces de «Cuando los santos marchan»](bajo/img/J1_santos.svg)", "![Raíces de «Cuando los santos marchan»](bajo/img/J1_santos.svg)\n\n![Raíces al aire A, D y E en el mástil](bajo/img/J1_raices_mastil.svg)"] },
  { inst: 'bajo', nivel: 2, clase: 13, reemplaza: ["![Las cuerdas del bajo en el pentagrama y las líneas adicionales](bajo/img/J2_cuerdas.svg)", "![Las cuerdas del bajo en el pentagrama y las líneas adicionales](bajo/img/J2_cuerdas.svg)\n\n![Las cinco cuerdas al aire en el mástil](bajo/img/J2_cuerdas_mastil.svg)"] },
  { inst: 'bajo', nivel: 3, clase: 29, reemplaza: ["![Técnica de slap: pulgar y pop](bajo/img/J3_slap.svg)", "![Técnica de slap: pulgar y pop](bajo/img/J3_slap.svg)\n\n![Dónde van el pulgar y el pop en el mástil](bajo/img/J3_slap_mastil.svg)"] },
  { inst: 'bajo', nivel: 3, clase: 30, reemplaza: ["![Groove de funk con slap](bajo/img/J3_funk.svg)", "![Groove de funk con slap](bajo/img/J3_funk.svg)\n\n![Dónde van el pulgar y el pop en el mástil](bajo/img/J3_slap_mastil.svg)"] },
  { inst: 'bajo', nivel: 3, clase: 31, reemplaza: ["![Transformar intervalos en el mástil](bajo/img/J3_transforma.svg)", "![Transformar intervalos en el mástil](bajo/img/J3_transforma.svg)\n\n![Transportar: la misma forma dos trastes más arriba](bajo/img/J3_transporte_mastil.svg)"] },
  { inst: 'bajo', nivel: 3, clase: 33, reemplaza: ["![Un chart de bajo en clave de fa](bajo/img/J3_chart.svg)", "![Un chart de bajo en clave de fa](bajo/img/J3_chart.svg)\n\n![Raíz, quinta y octava en el mástil](bajo/img/J3_chart_mastil.svg)"] },
  { inst: 'bajo', nivel: 3, clase: 34, reemplaza: ["![Los cinco patrones de la escala mayor en el mástil](bajo/img/J3_patrones.svg)", "![Los cinco patrones de la escala mayor en el mástil](bajo/img/J3_patrones.svg)\n\n![Los cinco patrones de SOL mayor en todo el mástil](bajo/img/J3_patrones_mastil.svg)"] },
  { inst: 'bajo', nivel: 3, clase: 35, reemplaza: ["![El camino del sonido del bajo](bajo/img/J3_equipo.svg)", "![El camino del sonido del bajo](bajo/img/J3_equipo.svg)\n\n![Afinar el bajo con el traste 5](bajo/img/J3_afinar_mastil.svg)"] },
  { inst: 'bajo', nivel: 3, clase: 36, reemplaza: ["![Programa de la presentación final de bajo](bajo/img/J3_final.svg)", "![Programa de la presentación final de bajo](bajo/img/J3_final.svg)\n\n![Los cinco patrones de SOL mayor en todo el mástil](bajo/img/J3_patrones_mastil.svg)"] },
  { inst: 'bajo', nivel: 2, clase: 24, reemplaza: ["### 🎵 Canción 1 · «Sublime gracia» en 12/8 (melodía tradicional)", "![Las raíces de mis canciones en el mástil](bajo/img/J2_raices_mastil.svg)\n\n### 🎵 Canción 1 · «Sublime gracia» en 12/8 (melodía tradicional)"] },
  /* Bajo clase 2: las partes del bajo con la ficha interactiva (como la guitarra), en vez de la lámina vieja de fondo blanco */
  { inst: 'bajo', nivel: 1, clase: 2, reemplaza: ['![Las partes del bajo eléctrico](bajo/img/J1_partes.svg)', '[[bajo-foto]]'] },
  /* Las dos reglas de color de las alteraciones (2026-11-28): negro en escalas y melodías; color natural + ♯ en acordes */
  { inst: 'guitarra', nivel: 2, clase: 13, reemplaza: ['- En los dibujos AMA, las notas con ♯ o ♭ van **en negro**, como las teclas negras del piano.', '- **Los colores AMA con ♯ y ♭:** en las **escalas** y melodías, la nota alterada va **en negro**, como las teclas negras del piano. En los **acordes**, conserva el **color de su nota natural** y lleva el **♯ o ♭ al lado** (FA♯ = verde con ♯).'] },
  { inst: 'bajo', nivel: 2, clase: 16, reemplaza: ['- En la plataforma, las notas alteradas se pintan de **negro**, como las teclas negras del piano.\n\n### 📖 La escala', '- **Los colores AMA con ♯ y ♭:** en las **escalas** y melodías, la nota alterada va **en negro**, como las teclas negras del piano. En los **acordes**, conserva el **color de su nota natural** y lleva el **♯ o ♭ al lado** (FA♯ = verde con ♯).\n\n### 📖 La escala'] },
  { inst: 'canto', nivel: 2, clase: 13, reemplaza: ['- En la plataforma, las notas alteradas se pintan de **negro**, como las teclas negras del piano.\n\n![Sostenido', '- **Los colores AMA con ♯ y ♭:** en las **escalas** y melodías, la nota alterada va **en negro**, como las teclas negras del piano. En los **acordes**, conserva el **color de su nota natural** y lleva el **♯ o ♭ al lado** (FA♯ = verde con ♯).\n\n![Sostenido'] },
  { inst: 'guitarra', nivel: 2, clase: 21, reemplaza:['![La cejilla: F y Bm](guitarra/img/G2_cejilla.svg)', '![Fa mayor con cejilla](guitarra/img/G15_cejilla_F.svg)\n\n![La cejilla: F y Bm](guitarra/img/G2_cejilla.svg)'] },
];
module.exports = { INS, alinear };
if (require.main === module) INS.filter(x => x.texto).forEach(x => console.log('\n---', x.inst, x.clase, '\n' + x.texto));
