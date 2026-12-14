# Auditoría Piano N1–N3 antes de las locuciones

Dec 14, 2026 · @Fermín Bosquez Mc Kenzie

Orden AMA-PRE-PROD-P01. Las 36 clases de piano son musicalmente correctas y la plataforma muestra exactamente el mismo texto que el repositorio; ninguna tiene todavía guion de narración, locución ni video. Antes de grabar faltan tres decisiones: aprobar el mapa de los Niveles 2 y 3, escribir un guion de narración por clase y proteger tres láminas que ya usan los videos de guitarra. Solo diagnóstico: no se modificó nada.

## Fuentes revisadas

Todas las fuentes se revisaron solo en lectura, sobre `main` en el commit `26bb4cd` (plataforma v187).

| Fuente | Estado | Observación |
| --- | --- | --- |
| `AMA_PIANO_36_CLASES_TEXTOS.zip` | Disponible | Copia fiel de `contenido/piano/nivel-1..3/` |
| Texto de las 36 clases (`clase-1.md` a `clase-36.md`) | Disponible | Idéntico, clase por clase, al texto que muestra la plataforma publicada (`publicada/plataforma.html`, v187) |
| `contenido/piano/MAPA.md` | **Borrador** | El Nivel 1 está escrito; los Niveles 2 y 3 siguen sin aprobar |
| `contenido/GUIA_DOCENTE.md` | Disponible | Común a las 5 carreras; no trae guiones de narración |
| `CLAUDE.md`, Skills, `AMA_QUALITY_CONTROL.md` | Vigentes | Incluyen el protocolo de protección audiovisual (§3.1) |
| Láminas de piano (`piano_img/`) | 59 archivos, 864 KB | Todas pesan menos de 51 KB; ninguna falta y todas tienen texto alternativo |
| Láminas de guitarra usadas en piano | 18 archivos | Clases 1, 2, 4–7, 10, 16 y 28 |
| Interactivos en la clase | 22 clases con interactivo o cifrado que suena | Detalle en la tabla del principio |
| AMA Motion & Sound (`ama-production-system`) | Disponible, solo lectura | No hay plantilla, configuración, video ni locución de piano |
| Guiones o locuciones de piano | **No existen** | Ni en los repositorios ni en Claude Docs |

No se comparó hoy la versión viva del artifact con la copia del repositorio; la bitácora registra que eran iguales al publicar la v187.

## Hallazgos

Revisé la teoría de las 36 clases nota por nota: escalas, armaduras, intervalos, tríadas, séptimas, inversiones, digitaciones, claves y melodías de dominio público. No encontré errores musicales. Los hallazgos son de preparación para la voz.

| # | Prioridad | Hallazgo | Evidencia |
| --- | --- | --- | --- |
| P-PRE-01 | Cerrado | Resuelto: el director aprobó el mapa de los Niveles 2 y 3 el 14-12-2026 en este documento. Falta anotarlo en MAPA.md y en la bitácora | `MAPA.md`, línea 1: «BORRADOR» |
| P-PRE-02 | Alta | No hay guion de narración. El texto de la clase está hecho para leer: tablas, casillas ☐, espacios \_\_\_\_ y bloques de notas alineados con espacios. Leído tal cual por una voz, no se entiende | Las 36 clases; por ejemplo, `clase-16.md`, líneas 34–43 |
| P-PRE-03 | Alta | Tres láminas de piano ya las usan los videos de guitarra: `N1_ritmo_silencios.svg` (clase 6), `N1_ritmo_corcheas.svg` (clase 7) y `AMA_cifrado_letra.svg` (clase 10). Están protegidas | `ama-production-system`, rama `n3-c12-produccion`; `CLAUDE.md` §3.1 |
| P-PRE-04 | Media | 11 clases no tienen un ejemplo sonoro de lo nuevo: solo «Entreno mi oído». Son las clases 13, 15, 17, 18, 21, 23, 25, 27, 30, 32 y 33. Ahí el video tendrá que poner el sonido | Tabla del principio |
| P-PRE-05 | Media | «Cascabeles»: la misma frase aparece con dos ritmos («FA FA FA. FA» y «FA FA FA FA»). La narración debe nombrar uno | `clase-22.md`, líneas 39 y 43 |
| P-PRE-06 | Media | «Minueto en Sol»: el bajo simplificado AMA (LA, SOL, RE, RE en los compases 5 a 8) no lo pude cotejar con la partitura fuente | `clase-33.md`, línea 37 |
| P-PRE-07 | Baja | «FA, el que está justo debajo del DO central»: es el FA3, cuatro teclas blancas más abajo. Dicho en voz puede confundir | `clase-14.md`, línea 22 |
| P-PRE-08 | Baja | «Estrellita» a dos manos: la mano está en posición de RE y el primer DO se toca con el pulgar estirado, pero la marca ¹ aparece recién en el compás 4 | `clase-24.md`, líneas 23 y 29 |
| P-PRE-09 | Baja | Las clases 12, 24 y 36 son evaluaciones y no siguen el formato Aprendo–Practico. Su guion debe seguir el de la evaluación, no el de una clase común | Estructura de las 3 clases |

Canciones y obras: todas son de dominio público (Beethoven, Gruber 1818, Pierpont 1857, Petzold, «Estrellita», «Cuando los santos», «Sublime gracia») o canciones AMA. No hay letras protegidas.

## Principio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR

MOSTRAR, COMPRENDER y PRACTICAR se cumplen en las 36 clases. ESCUCHAR queda pendiente en 11: allí la clase no hace sonar lo nuevo y el futuro video deberá hacerlo. Las 36 clases tienen además «Entreno mi oído».

| Clase | Título | MOSTRAR (láminas) | ESCUCHAR (qué suena en la clase) | COMPRENDER | PRACTICAR |
| --- | --- | --- | --- | --- | --- |
| 1 | ¡Bienvenidos a la música! | Cumple (3) | Cumple: juego de grados, ¿Qué suena? | Cumple | Cumple |
| 2 | Conozco mi piano | Cumple (10) | Cumple: figuras que suenan, ritmo | Cumple | Cumple |
| 3 | El sonido del piano | Cumple (3) | Cumple: cualidades del sonido | Cumple | Cumple |
| 4 | El teclado y el pentagrama · Ev. mes 1 | Cumple (4) | Cumple: teclado, oído | Cumple | Cumple |
| 5 | Siento el pulso | Cumple (4) | Cumple: ritmo, teclado, reto | Cumple | Cumple |
| 6 | El silencio también es música | Cumple (4) | Cumple: ritmo | Cumple | Cumple |
| 7 | Corcheas | Cumple (2) | Cumple: ritmo | Cumple | Cumple |
| 8 | Mi primera melodía · Ev. mes 2 | Cumple (2) | Cumple: teclado con el «Himno» | Cumple | Cumple |
| 9 | ¿Qué es un acorde? | Cumple (2) | Cumple: acordes que suenan | Cumple | Cumple |
| 10 | Fa mayor y Sol mayor | Cumple (3) | Cumple: acordes, cifrado | Cumple | Cumple |
| 11 | Mi primer acompañamiento | Cumple (2) | Cumple: teclado, acordes, cifrado | Cumple | Cumple |
| 12 | Mis primeras canciones · Ev. final N1 | Cumple (2) | Cumple: acordes, cifrado | No aplica (evaluación) | Cumple |
| 13 | Las teclas negras tienen nombre | Cumple (2) | Pendiente | Cumple | Cumple |
| 14 | La clave de fa | Cumple (4) | Cumple: oído de intervalos | Cumple | Cumple |
| 15 | Así se construye una escala | Cumple (2) | Pendiente | Cumple | Cumple |
| 16 | Acompaño una canción · Ev. mes 4 | Cumple (3) | Cumple: cifrado | Cumple | Cumple |
| 17 | Patrones rítmicos | Cumple (1) | Pendiente | Cumple | Cumple |
| 18 | Mis dedos cantan: arpegios | Cumple (3) | Pendiente | Cumple | Cumple |
| 19 | Escalas de Do y Sol mayor | Cumple (2) | Cumple: teclado | Cumple | Cumple |
| 20 | Leo y toco · Ev. mes 5 | Cumple (2) | Cumple: tríadas, oído | Cumple | Cumple |
| 21 | El pedal de resonancia | Cumple (2) | Pendiente | Cumple | Cumple |
| 22 | Los acordes principales | Cumple (2) | Cumple: cifrado | Cumple | Cumple |
| 23 | Toco con expresión | Cumple (1) | Pendiente | Cumple | Cumple |
| 24 | Canciones completas · Ev. final N2 | Cumple (1) | Cumple: cifrado | No aplica (evaluación) | Cumple |
| 25 | Mayor y menor | Cumple (2) | Pendiente | Cumple | Cumple |
| 26 | Las dos manos juntas | Cumple (2) | Cumple: oído de intervalos | Cumple | Cumple |
| 27 | Legato, staccato y frase | Cumple (1) | Pendiente | Cumple | Cumple |
| 28 | Acordes de séptima · Ev. mes 7 | Cumple (2) | Cumple: cifrado | Cumple | Cumple |
| 29 | La familia de acordes | Cumple (1) | Cumple: I–IV–V7–I que suena | Cumple | Cumple |
| 30 | Estilos de acompañamiento | Cumple (1) | Pendiente | Cumple | Cumple |
| 31 | Cambio de tonalidad | Cumple (1) | Cumple: cifrado | Cumple | Cumple |
| 32 | Mi primera improvisación · Ev. mes 8 | Cumple (1) | Pendiente | Cumple | Cumple |
| 33 | Analizo lo que toco | Cumple (1) | Pendiente | Cumple | Cumple |
| 34 | Tocamos juntos | Cumple (1) | Cumple: cifrado | Cumple | Cumple |
| 35 | Ensayo general | Cumple (1) | No aplica (preparación) | Cumple | Cumple |
| 36 | ¡Presentación final! · Ev. final N3 | Cumple (1) | No aplica (presentación) | No aplica (evaluación) | Cumple |

Esta tabla se basa en el texto y los marcadores de cada clase. No probé el sonido en un teléfono.

## Clasificación de recursos e impacto audiovisual

Ningún recurso necesita sustituirse ni retirarse. Lo que falta se crea aparte, sin tocar las clases ni los videos.

| Recurso | Clasificación | Beneficio | Impacto audiovisual |
| --- | --- | --- | --- |
| Texto de las 36 clases | CONSERVAR | Es la fuente fiel del guion; correcto y ya publicado | SIN IMPACTO |
| 59 láminas de piano | CONSERVAR | Livianas, con texto alternativo y colores del estándar | SIN IMPACTO (ningún video las usa todavía) |
| `N1_ritmo_silencios`, `N1_ritmo_corcheas`, `AMA_cifrado_letra` | CONSERVAR sin cambios | Las usan los videos de guitarra | IMPACTO AUDIOVISUAL si se tocan |
| Otras 15 láminas compartidas con guitarra | CONSERVAR | Teoría común del Nivel 1 | PENDIENTE DE VERIFICACIÓN para nuevos videos |
| Detalles de texto P-PRE-05, 07 y 08 | MEJORAR, solo si usted lo autoriza | Que la clase escrita y la voz digan lo mismo | SIN IMPACTO |
| Guion de narración por clase | CREAR | Que la voz explique lo que el estudiante ve, oye y toca | COMPLEMENTARIA (no hay videos de piano) |
| Ejemplo sonoro de lo nuevo en las 11 clases pendientes | CREAR, dentro del futuro video | Completar el momento ESCUCHAR | COMPLEMENTARIA |

### Qué necesita cada guion de narración

- Locuciones numeradas L01, L02… y la firma sonora L00, como en guitarra.
- Las tablas, las casillas y los bloques de notas, dichos en frases (por ejemplo: «DO, MI y SOL, con los dedos 1, 3 y 5»).
- Los nombres de las notas tal como se dicen: DO, RE, MI, «FA sostenido», «SI bemol».
- Pausas de ElevenLabs donde el estudiante toca o responde.
- Ningún dato nuevo: solo lo que ya dice la clase.

## Orden siguiente propuesta

Con el mapa aprobado, la orden cubre las 36 clases, nivel por nivel. Sería **AMA-PRE-PROD-P02 · Guiones de narración de Piano Niveles 1, 2 y 3**, parte de la etapa SMI-14.

1. Escribir los guiones de narración de las clases 1 a 36, solo con lo que dice cada clase, entregando un nivel a la vez.
2. Entregarlos en TXT y en un ZIP, una clase por archivo, con las pausas marcadas para ElevenLabs.
3. Sin locuciones, videos ni cambios en la plataforma: usted graba las voces.
4.

### Criterios de aceptación

- [ ] Cada dato musical del guion aparece en la clase escrita; ninguno es nuevo.
- [ ] Cada clase cubre los cuatro momentos: qué se muestra, qué suena, qué se explica y qué se practica.
- [ ] Locuciones numeradas L00 a Lnn, con el nombre del archivo MP3 que tendrá cada una.
- [ ] Nada se lee como tabla, casilla ni bloque de notas: todo está dicho en frases.
- [ ] Las tres láminas protegidas se citan tal como están.
- [ ] Usted aprueba cada guion antes de grabarlo.

### Filas propuestas para la Matriz

Las filas P-PRE-01 a P-PRE-09 de este informe se agregarían a `AMA_AUDIT_MATRIX_V2.md` solo con su autorización.

### Qué se autoriza

- ¿Autoriza la orden P02 para las 36 clases?
- ¿Corrijo los detalles de texto P-PRE-05, 07 y 08?
- ¿Agrego las filas a la Matriz?
