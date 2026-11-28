/* Contenido nuevo de CIFRADOS (pedido del director, 2026-11-28): seguir canciones con los acordes escritos sobre la letra.
   Va DENTRO de las clases de guitarra y piano. Cada entrada se inserta en el .md de la clase y en la página, después del texto «tras».
   Las canciones se escriben como [Em]Paso a paso… y aquí se convierten en dos líneas alineadas (acordes arriba, letra abajo);
   en la plataforma, cifrado.js las vuelve una canción que suena y se ilumina. Canciones AMA originales. */
const alinear = (txt, meta) => '```\n' + (meta ? '@ ' + meta + '\n' : '') + txt.trim().split('\n').map(l => {
  let ac = '', le = ''; const re = /\[([^\]]+)\]/g; let m, i = 0;
  while ((m = re.exec(l))) { le += l.slice(i, m.index); i = m.index + m[0].length; if (ac.length > le.length) le += ' '.repeat(ac.length - le.length + 1); ac += ' '.repeat(le.length - ac.length) + m[1]; }
  le += l.slice(i); return ac + '\n' + le; }).join('\n') + '\n```';

const EXPLICA = (inst) => `### 📖 Sigo una canción con cifrado
- En las canciones, el **acorde** se escribe **encima de la letra**, justo sobre la sílaba donde cambia.
- El acorde **dura hasta que aparece otro**. En estas canciones cada acorde dura **un compás**.
- Miro **un acorde por delante**: así ${inst === 'piano' ? 'la mano llega' : 'los dedos llegan'} a tiempo al cambio.
- Si no sé la melodía, otra persona canta y yo acompaño.

![Cómo se lee el cifrado sobre la letra](guitarra/img/AMA_cifrado_letra.svg)

Con el botón **▶ Tocar y seguir**, el acorde que suena se ilumina en dorado y arriba dice cuál sigue.`;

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
];
module.exports = { INS, alinear };
if (require.main === module) INS.filter(x => x.texto).forEach(x => console.log('\n---', x.inst, x.clase, '\n' + x.texto));
