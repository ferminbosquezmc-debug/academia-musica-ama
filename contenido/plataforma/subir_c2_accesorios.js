/* SMI-08.3 (2026-12-02): Guitarra N1 · Clase 2 · correa, capotraste y púa con las láminas del director.
   Uso: node subir_c2_accesorios.js IN OUT [--repo]
   - Solo la clase 2 de guitarra (GNC1, n = 2): «Mis accesorios» se divide en tres pantallas (púa, capotraste, correa),
     cada una con la lámina nueva del director, sus puntos clave y la lámina paso a paso que ya tenía (no se quita ninguna).
   - Agrega una práctica de accesorios, ajusta «¿Lo logré?» y suma una pregunta a la prueba (G1Q["2"]).
   - Agrega a IMGTX el texto que se muestra debajo de las tres láminas nuevas (lector de pantalla).
   - Con --repo hace los mismos cambios en contenido/guitarra/nivel-1/clase-2.md (fuente de subir_nivel1_a_plataforma.ps1).
   - Se puede correr varias veces: si ya está aplicado, no cambia nada.
   - No toca láminas existentes, videos ni otras clases (CLAUDE.md §3.1: G1_accesorios, G1_pua, G1_capo y G1_correa son del video C02). */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), REPO = process.argv.includes('--repo');
if (!IN || !OUT) { console.error('Uso: node subir_c2_accesorios.js IN OUT [--repo]'); process.exit(1); }

const VIEJO = `### 📖 Mis accesorios: púa, capotraste y correa
![Mis accesorios: púa, capotraste y correa](guitarra/img/G1_accesorios.svg)

Antes de tocar, conoce tres ayudantes que verás en las clases:

**1. Púa** (también se le dice «plumilla»): una pieza pequeña y plana, casi siempre de plástico, con forma de gota. Se toma entre el **pulgar y el índice**, con la punta asomando poco, y sirve para rasguear o tocar las cuerdas con un sonido más brillante y parejo. Las hay delgadas (más suaves, buenas para rasguear), medias (las mejores para empezar) y gruesas (más control en notas sueltas). Puedes tocar con los dedos (p i m a) o con púa: aprenderás las dos formas.

![Cómo tomo la púa, paso a paso](guitarra/img/G1_pua.svg)

**2. Capotraste** (o «capo»): una pinza que se coloca en el mástil, justo detrás de un traste, y aprieta todas las cuerdas a la vez. Sube el tono de todo lo que tocas **sin cambiar las formas de los acordes**: cada traste sube un semitono. Por ejemplo, con el capo en el traste 2, la forma del acorde de Sol suena como La. Lo usarás más adelante, en el Nivel 3.

![Cómo pongo el capotraste, paso a paso](guitarra/img/G1_capo.svg)

**3. Correa**: una cinta que se engancha en los **dos botones** de la guitarra (uno abajo, en la caja, y otro cerca del mástil). Sirve para tocar **de pie** con la guitarra a la misma altura que sentado. Si tu guitarra no tiene botones, pregúntale a tu docente cómo ponerle uno.

![Cómo me pongo la correa, paso a paso](guitarra/img/G1_correa.svg)

> Guarda la púa siempre en el mismo lugar (el estuche o el bolsillo de la funda): se pierde con facilidad. Antes de pararte con la correa, revisa que esté bien enganchada.
`;

const NUEVO = `### 📖 Mis accesorios: púa, capotraste y correa
![Mis accesorios: púa, capotraste y correa](guitarra/img/G1_accesorios.svg)

Antes de tocar, conoce tres ayudantes que verás en las clases: la **púa**, el **capotraste** y la **correa**. En las tres pantallas siguientes ves cada uno solo, cómo se pone y para qué sirve.

### 📖 Accesorio 1 · La púa
**Púa** (también se le dice «plumilla»): una pieza pequeña y plana, casi siempre de plástico, con forma de gota. Se toma entre el **pulgar y el índice**, con la punta asomando poco, y sirve para rasguear o tocar las cuerdas con un sonido más brillante y parejo. Las hay delgadas (más suaves, buenas para rasguear), medias (las mejores para empezar) y gruesas (más control en notas sueltas). Puedes tocar con los dedos (p i m a) o con púa: aprenderás las dos formas.

![Sujeción correcta de la púa](guitarra/img/G1_pua_sujecion.svg)

- **Pulgar:** va encima de la púa y la sujeta.
- **Índice:** va doblado, debajo; la púa se apoya en el costado del dedo.
- **Punta:** asoma solo un poco (ligeramente visible), mirando hacia las cuerdas.
- **Por qué así:** la púa no se cae ni se gira, y el sonido sale parejo. Si la punta asoma mucho, pierdes control; si casi no asoma, no alcanza bien las cuerdas.

![Cómo tomo la púa, paso a paso](guitarra/img/G1_pua.svg)

> Guarda la púa siempre en el mismo lugar (el estuche o el bolsillo de la funda): se pierde con facilidad.

### 📖 Accesorio 2 · El capotraste
**Capotraste** (o «capo»): una pinza que se coloca en el mástil, justo detrás de un traste, y aprieta todas las cuerdas a la vez. Sube el tono de todo lo que tocas **sin cambiar las formas de los acordes**: cada traste sube un semitono. Por ejemplo, con el capo en el traste 2, la forma del acorde de Sol suena como La. Lo usarás más adelante, en el Nivel 3.

![El capotraste y dónde se coloca](guitarra/img/G1_capo_posicion.svg)

- **Qué es:** una pinza, de resorte o de perilla, que abraza el mástil.
- **Dónde va:** **justo detrás del traste metálico**, del lado de la cabeza de la guitarra, recto de lado a lado y apretando las 6 cuerdas.
- **Dónde no va:** ni **encima del traste metálico** (las cuerdas zumban o suenan apagadas) ni **sobre la cejuela** (ahí no cambia nada).
- **Cómo compruebo:** toco cada cuerda; si una zumba, acerco el capotraste un poco más al traste.

![Cómo pongo el capotraste, paso a paso](guitarra/img/G1_capo.svg)

### 📖 Accesorio 3 · La correa
**Correa**: una cinta que se engancha en los **dos botones** de la guitarra (uno abajo, en la caja, y otro cerca del mástil). Sirve para tocar **de pie** con la guitarra a la misma altura que sentado. Si tu guitarra no tiene botones, pregúntale a tu docente cómo ponerle uno.

![La correa y cómo se instala](guitarra/img/G1_correa_instalada.svg)

- **Qué es:** una cinta con una hebilla para ajustar el largo y un ojal (un agujerito) en cada extremo.
- **Dónde se engancha:** un ojal en el **botón de abajo de la caja** y el otro en el **botón junto al mástil**, donde el mástil se une a la caja.
- **Cómo se lleva:** cruzada sobre el hombro izquierdo, con la guitarra a la misma altura que cuando estás sentado.
- **Para qué sirve:** sostiene el peso de la guitarra; así las dos manos quedan libres y tocas de pie con comodidad y estabilidad.

![Cómo me pongo la correa, paso a paso](guitarra/img/G1_correa.svg)

> Antes de pararte con la correa, revisa que los dos ojales estén bien enganchados.
`;

const CAMBIOS = [
  [VIEJO, NUEVO],
  ['- ☐ **Dedos que saludan:** levanto el dedo que me dicen («izquierda 2», «derecha i», «izquierda 4», «derecha p»…).\n',
   '- ☐ **Dedos que saludan:** levanto el dedo que me dicen («izquierda 2», «derecha i», «izquierda 4», «derecha p»…).\n- ☐ **Mis accesorios:** tomo la púa en 3 pasos y miro que la punta asome poquito. Si tengo capotraste, lo pongo justo detrás del traste 2 y toco las 6 cuerdas: ninguna debe zumbar. Si tengo correa, engancho los dos ojales y me paro con la guitarra a la altura de sentado.\n'],
  ['☐ Sé qué son la púa, el capotraste y la correa.',
   '☐ Tomo bien la púa, sé dónde va el capotraste y cómo se engancha la correa.']];

const PREG = ['¿Dónde se coloca el capotraste?', ['Encima del traste metálico', 'Justo detrás del traste metálico', 'Sobre la cejuela'], 1,
  'Justo detrás del traste, del lado de la cabeza: así aprieta bien las cuerdas y no zumban. Encima del traste o sobre la cejuela no funciona.'];
const PREG_MD = `5. ¿Dónde se coloca el capotraste?
   - Encima del traste metálico
   - ✔ Justo detrás del traste metálico
   - Sobre la cejuela
   > Justo detrás del traste, del lado de la cabeza: así aprieta bien las cuerdas y no zumban. Encima del traste o sobre la cejuela no funciona.
`;

const TX = {
  'guitarra/img/G1_pua_sujecion.svg': ['Sujeción correcta de la púa', 'Pulgar: encima de la púa', 'Índice: doblado, debajo', 'Púa', 'Punta de la púa: ligeramente visible'],
  'guitarra/img/G1_capo_posicion.svg': ['El capotraste y dónde se coloca', 'El capotraste solo: una pinza con resorte', 'Colocado justo detrás del traste metálico', 'Aprieta las seis cuerdas a la vez'],
  'guitarra/img/G1_correa_instalada.svg': ['La correa y cómo se instala', 'La correa sola: hebilla para el largo y un ojal en cada extremo', 'Puesta: cruzada sobre el hombro', 'Botón junto al mástil', 'Botón de abajo de la caja']};

const aplicar = (md, donde) => { if (md.includes('G1_pua_sujecion.svg')) return md;
  for (const [a, b] of CAMBIOS) { const k = md.split(a).length - 1; if (k !== 1) throw new Error(donde + ': el texto a cambiar aparece ' + k + ' veces: ' + a.slice(0, 60)); md = md.replace(a, b); }
  return md; };
const linea = (t, pre) => { const L = t.split('\n'), i = L.findIndex(l => l.startsWith(pre)); if (i < 0 || L.findIndex((l, j) => j > i && l.startsWith(pre)) >= 0) throw new Error('No encuentro una sola línea ' + pre);
  const raw = L[i].slice(pre.length).replace(/;\s*$/, ''), o = JSON.parse(raw); if (JSON.stringify(o) !== raw) throw new Error(pre + ' no es JSON exacto'); return { L, i, o }; };

let t = fs.readFileSync(IN, 'utf8');
{ const g = linea(t, 'const GNC1='), c = g.o.find(x => x.n === 2); c.md = aplicar(c.md, 'GNC1 clase 2'); g.L[g.i] = 'const GNC1=' + JSON.stringify(g.o) + ';'; t = g.L.join('\n'); }
{ const q = linea(t, 'const G1Q='); if (!q.o['2'].some(x => x[0] === PREG[0])) q.o['2'].push(PREG); q.L[q.i] = 'const G1Q=' + JSON.stringify(q.o) + ';'; t = q.L.join('\n'); }
{ const x = linea(t, 'const IMGTX='); Object.assign(x.o, TX); x.L[x.i] = 'const IMGTX=' + JSON.stringify(x.o) + ';'; t = x.L.join('\n'); }
fs.writeFileSync(OUT, t);

if (REPO) { const f = path.join(__dirname, '..', 'guitarra', 'nivel-1', 'clase-2.md'); let m = fs.readFileSync(f, 'utf8'); const crlf = m.includes('\r\n'); m = m.replace(/\r\n/g, '\n');
  m = aplicar(m, 'clase-2.md');
  if (!m.includes(PREG_MD.split('\n')[0])) m = m.replace(/\s*$/, '\n') + PREG_MD;
  fs.writeFileSync(f, crlf ? m.replace(/\n/g, '\r\n') : m); console.log('repo: clase-2.md actualizada'); }
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
