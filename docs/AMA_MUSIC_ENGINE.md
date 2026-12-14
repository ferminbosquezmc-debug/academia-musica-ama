# AMA Music Engine — Contrato musical

> **Actualización AMA-EXP-10.4.2 (2026-12-14), autorizada por el director.** Arriba: estado real en la plataforma oficial **v190**. Abajo: el texto original v1.0, conservado palabra por palabra como **antecedente histórico** (solo se bajó un nivel a sus títulos). Si difieren, manda el estado real; las propuestas del texto original siguen siendo propuestas.
>
> Leyenda: ✅ Implementado · 🟡 Parcialmente implementado · 📝 Propuesto · 🔒 Pendiente de autorización (requiere orden expresa del director).

## Estado real en la v190

| Parte del contrato | Estado | Dónde está hoy |
| --- | --- | --- |
| Altura como MIDI y frecuencia f = 440 × 2^((m−69)/12), La 440 | ✅ (repetida) | Laboratorio (`lbF`), instrumento virtual (`VIBUF`), mástil y otros módulos |
| Afinaciones de guitarra y bajo de 4 y 5 cuerdas | ✅ | Instrumento virtual y mástil (bajo de 5: SI–MI–LA–RE–SOL) |
| Bajo de 6 cuerdas | 📝 | — |
| Nombres de notas y colores | 🟡 (repetidos) | `LBN`, `SCN`, `viName`; colores `NCOL`/`NTXT` y otras tablas |
| Intervalos | 🟡 | Juego auditivo de intervalos del Laboratorio; tonos y semitonos que se escuchan en la escala de Do del mástil. Nombre diatónico (DO–RE♭ frente a DO–DO♯): 📝 |
| Escalas | 🟡 | Escala de Do mayor (mástil, grados). Menores, pentatónicas, modos: 📝 |
| Acordes | 🟡 | Acordes que suenan en guitarra N1, piano, instrumento virtual y pistas. Constructor, inversiones y escritura por terceras: 📝 |
| Audio | 🟡 | Web Audio local, inicio por gesto, sin reproducción automática. Cuatro contextos de sonido (duplicación registrada) |
| Micrófono | ✅ (local) | Afinador del Laboratorio y solfeo de canto: con permiso y sin sacar el audio del teléfono. El texto original lo dejaba fuera de la fase inicial; hoy existe en esas dos herramientas |
| Pruebas del contrato | 🟡 | Se probaron por herramienta en cada orden; no hay una batería única de pruebas del motor |

Siguiente paso: AMA-EXP-10.4.3, núcleo musical compartido. Propuesta abajo (📝, 🔒 hasta autorización).

## Propuesta AMA-EXP-10.4.3 · Núcleo musical compartido (📝 propuesta, 2026-12-14)

**Objetivo:** que una nota se llame, suene y tenga el mismo color en todas las herramientas y carreras, presentes y futuras, sin cambiar nada de lo que hoy ve u oye el estudiante. Refuerza MOSTRAR (mismo color y nombre), ESCUCHAR (misma altura), COMPRENDER (mismas equivalencias) y PRACTICAR (las herramientas nuevas nacen coherentes).

### 1. Arquitectura

Un módulo nuevo `contenido/plataforma/nucleo.js`, con un solo nombre global congelado, `AMA.mus` (evita choques: hoy `AC` es a la vez el contexto general y una variable del lector de cifrado). Se inserta antes de los demás módulos y antes del bloque de `subir_diseno_n1.js`. Son funciones puras, sin pantalla, sin datos del estudiante y sin red.

| Componente | Qué ofrece | Fuente que se copia tal cual |
| --- | --- | --- |
| Notas | `nombre(m, grafía)` con grafías *sostenidos* (Do♯), *bemoles* (Mi♭), *mixta del Laboratorio*, *cifrado* (C, D…) y *natural*; equivalencias enarmónicas; octava científica (DO4 = 60) | `SN`/`CN`, `LBN`, `SCN` |
| Frecuencia | `frec(m, la = 440)` y su inversa `midi(f)` con desviación en cents (para afinador y voz) | `lbF` y las 6 copias de la fórmula |
| Colores | `color(m)` → color, color de texto y **nombre** (nunca solo color); los sostenidos conservan el color de su natural | `NCOL`/`NTXT` = `AMA_VISUAL_STANDARD.md` |
| Instrumentos | Descripción declarativa: afinación en MIDI y transposición escrita (guitarra 40-45-50-55-59-64; bajo de 5: 23-28-33-38-43; bajo y guitarra suenan una octava más grave de lo escrito). Una carrera nueva solo declara su ficha | Instrumento virtual y `MLCFG` |
| Sonido común | `AMA.son.contexto()` (crea una vez y reanuda con el gesto del estudiante), envolvente corta y `tono(m, dur)` de onda simple | `AC()` y `tone()` |

La batería usa colores **por extremidad** (D, I, PD, PI), no por nota: van en una tabla aparte del núcleo y no se mezclan.

### 2. Los cuatro motores de sonido

| Motor | Comparte con el núcleo | Conserva su independencia | Por qué |
| --- | --- | --- | --- |
| General `AC()` (tonos, clic, cuerda pulsada del instrumento virtual, pistas, Audio Lab) | Contexto, frecuencias y nombres. Pasa a ser el contexto común | Timbre de cuerda pulsada (Karplus-Strong) en `instrumento.js` | El timbre de guitarra y bajo es propio del instrumento; solo cambia de dónde toma la frecuencia |
| Batería `ctx()` | Solo la función de reanudar con el gesto | **Todo su sistema**: contexto, mezcla (ganancia 0,8 y compresor) y sonidos de percusión sintetizados | Tiene cadena de mezcla y precisión rítmica propias; en batería se entrena ritmo, no altura |
| Oído `odCtx()` | Frecuencias y nombres de notas e intervalos | Su contexto, al menos en esta etapa | Los tonos de referencia limpios son la base del ejercicio; compartirlo solo después de una prueba de escucha del director |
| Cifrado `cfAC` | Nombres, cifrado y frecuencias | Su reproducción de acordes, hasta una fase posterior | Lee la partitura de texto y no debe cambiar su ritmo de acordes |

El micrófono (afinador y canto) solo usará la conversión `midi(f)`; su permiso y su tratamiento local quedan como están.

### 3. Integración progresiva (cada fase con autorización propia)

> **Estado (2026-12-14):** propuesta aprobada por el director. F0, F1 y F2 aprobadas (`lbF`, `LBN`, `SCN`, `viName` y `NCOL`/`NTXT` son alias del núcleo; `AC()` usa el contexto de `AMA.son` en modo `compatible`, con sonido idéntico). F3 🔒 opcional. Desde 10.4.5 el mástil de bajo usa `AMA.mus.frec` y `AMA.mus.escritaDe`.

1. **F0 · Núcleo sin consumidores:** se agrega `nucleo.js` con su batería de pruebas. Nada lo usa todavía, así que no puede cambiar nada.
2. **F1 · Datos puros:** `lbF`, `viName`, `LBN`, `SCN` y `NCOL` pasan a ser alias del núcleo, uno por commit, con salida idéntica.
3. **F2 · Contexto común:** `AC()` devuelve el contexto del núcleo (el mismo objeto; nada suena distinto).
4. **F3 · Opcional:** oído y cifrado comparten contexto, solo si el director lo aprueba tras escucharlo. La batería queda independiente.

Los metrónomos no se tocan (son AMA-EXP-10.4.4). Los originales quedan en el historial de Git.

### 4. Riesgos

| Riesgo | Cómo se controla |
| --- | --- |
| Cambiar lo que se lee: unificar Re♯ y Mi♭ | El núcleo guarda todas las grafías; cada herramienta sigue pidiendo la suya |
| Transposición de guitarra y bajo aplicada dos veces | El núcleo no transpone por su cuenta; lo declara la ficha del instrumento |
| Orden de carga en el HTML único | Inserción antes de todos los módulos; prueba de arranque sin errores |
| Choque de nombres (`AC`) | Un solo espacio `AMA.mus` / `AMA.son`; no se crean globales cortos |
| La cuerda pulsada usa ruido al azar | Las pruebas de sonido fijan el azar para comparar antes y después |
| iOS y teléfonos sencillos: límite de contextos y arranque por gesto | Menos contextos es una mejora; se prueba en 375 px y con arranque por toque |
| Bajo de 5 en parlantes de teléfono (SI grave, 30,87 Hz) | Comportamiento actual; el núcleo no lo cambia |

### 5. Criterios de aceptación

1. Para las 88 notas (MIDI 21–108): nombres en cada grafía, frecuencia y color **idénticos** a las tablas actuales (0 diferencias).
2. DO4 = 261,63 Hz y LA4 = 440 Hz exactos.
3. Sonido: render sin parlante (`OfflineAudioContext`) de notas de muestra de cada motor antes y después, idéntico con el azar fijado.
4. Pantallas: las 13 vistas, el mástil y el instrumento virtual a 375 px, iguales píxel por píxel; A++ sin cortes.
5. Consola sin errores nuevos; funciona sin conexión; el archivo crece menos de 4 KB.
6. Sin cambios en metrónomos, Music Start, Music Journey, las 20 reglas, clases, videos, láminas ni la v190 oficial hasta que se autorice publicar.
7. Una carrera de prueba declarada solo con su afinación obtiene nombres, frecuencias y colores correctos sin escribir código nuevo.
8. El color siempre llega acompañado del nombre de la nota.

---

## Antecedente histórico · texto original v1.0 (sin cambios)

## AMA Music Engine — Contrato musical
### Datos y cálculos
Representar altura mediante MIDI entero, nombre diatónico, alteración, octava y frecuencia; separar clase de altura de escritura. C4=60; A4=69; f=440*2^((m-69)/12). C4=261.63 Hz, G4=392.00 Hz, C5=523.25 Hz. Afinación configurable, 440 por defecto. Temperamento igual de 12 semitonos. Guitarra grave a aguda MIDI [40,45,50,55,59,64]; bajo 4 [28,33,38,43]; bajo 5 [23,28,33,38,43]; bajo 6 [23,28,33,38,43,48]. Cuerda 1 es la más aguda. MIDI posición=base+traste; traste 0 al aire. Validar límites y afinación.
### Intervalos
Distancia absoluta y dirección por diferencia MIDI; 1 semitono, 2 un tono. Unísono 0, 2m 1, 2M 2, 3m 3, 3M 4, 4J 5, 4A/5d 6, 5J 7, 6m 8, 6M 9, 7m 10, 7M 11, 8J 12. Nombre depende de distancia diatónica y alteración, no solo semitonos; soportar intervalos compuestos cuando corresponda. Ejemplos DO–REb segunda menor, DO–DO# unísono aumentado. Comparar instrumentos con la misma altura real.
### Escalas
Offsets desde tónica incluyendo octava: mayor 0,2,4,5,7,9,11,12; menor natural 0,2,3,5,7,8,10,12; armónica 0,2,3,5,7,8,11,12; melódica clásica ascendente 0,2,3,5,7,9,11,12 y descendente menor natural; pentatónica mayor 0,2,4,7,9,12 (grados 1,2,3,5,6,8); menor 0,3,5,7,10,12 (1,3,4,5,7,8). Modos, blues y cromática posteriores. Escribir escalas diatónicas con una letra por grado; admitir dobles alteraciones. DO# mayor incluye MI# y SI#. Grados mayor: tónica, supertónica, mediante, subdominante, dominante, superdominante, sensible. VII menor natural es subtónica. Mostrar patrón T/S y distancias; no confundir gráfico de alturas con pentagrama. Notación real mediante recursos existentes o SVG musical validado.
### Acordes
Mayor [0,4,7], menor [0,3,7], disminuido [0,3,6], aumentado [0,4,8], dominante 7 [0,4,7,10], maj7 [0,4,7,11], m7 [0,3,7,10]. Escritura por terceras y alteraciones correctas. Inversión por nota más grave real, no orden de selección. Separar fórmula, voicing y digitación. Admitir alternativas válidas y notas duplicadas.
### Audio
Reutilizar motor existente; Web Audio API local si compatible. Inicio por gesto, desbloqueo móvil, volumen y mute, envolvente suave, evitar clipping, cancelar voces al salir, no autoplay. Nota individual, secuencia ascendente/descendente, simultánea, arpegio, rasgueo, metrónomo. Timbre sintético identificado como tal. Metrónomo 60/BPM segundos por pulso; 4/4 cuatro pulsos por compás. No micrófono en fase inicial.
### Pruebas
Verificar afinaciones, octavas, equivalencias en distintas cuerdas, 12 semitonos duplican frecuencia, enarmonía sin perder escritura, escalas y acordes en varias tonalidades, límites, silencio de cuerdas excluidas, audio móvil y limpieza de recursos.
