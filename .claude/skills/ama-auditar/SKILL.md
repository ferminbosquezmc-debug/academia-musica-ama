---
name: ama-auditar
description: Audita una clase, un nivel, una carrera, una asignatura o un recurso de la Academia de Música ARPA (AMA) con el protocolo institucional y entrega un diagnóstico sin modificar nada. Úsala cuando el director pida revisar, auditar, diagnosticar o evaluar contenido, láminas, interactivos, videos o la plataforma de AMA.
---

# /ama-auditar · Diagnóstico institucional AMA

**Solo diagnostica: no modifica archivos, no publica y no hace commits.**

## 1. Antes de empezar

1. Lee `CLAUDE.md`, en especial:
   - §2: los principios y el **principio obligatorio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR**;
   - §3: la evolución de recursos;
   - §5: la ficha de la carrera o asignatura.
2. Lee `docs/AMA_AUDIT_MATRIX_V2.md`: qué está registrado y en qué estado. No la tomes como infalible.
3. Ten a mano `docs/AMA_QUALITY_CONTROL.md` §2 (los 14 criterios) y `docs/AMA_VISUAL_STANDARD.md`.
4. Si el recurso es un interactivo, consulta los documentos de AMA Music Lab que correspondan (`docs/AMA_MUSIC_LAB_MASTER.md` y los demás, ver `ama-crear` §4).
5. Define el alcance con el director: carrera, nivel, clases o recurso. Si no lo dijo, propón el más pequeño que tenga sentido.

## 2. Reúne la evidencia real

- Lee el texto de la clase: `contenido/<carrera>/nivel-N/clase-N.md`; para el Nivel 4, `contenido/nivel-4/modulo-N/clase-N.md`.
- Revisa lo que ve el estudiante en `contenido/plataforma/publicada/plataforma.html`. Puede diferir del `.md`: manda lo publicado.
- Revisa las láminas que cita: `contenido/plataforma/<carrera>_img/` o `publicada/<carrera>/img/`. Anota su peso y su texto alternativo.
- Busca los interactivos de la clase: los marcadores `[[…]]` y los módulos `contenido/plataforma/*.js`.
- Revisa la clase anterior y la siguiente, para juzgar la continuidad.
- Si la clase tiene video o guion, revísalo con los estándares del sistema de producción (ver `ama-crear` §5), **solo en lectura**: la auditoría no cambia ni vuelve a renderizar nada (`CLAUDE.md` §3.1).
- Verifica cada observación contra el archivo real. Si una fila de la matriz no corresponde al recurso, anótalo como discrepancia.

## 3. Revisa las 10 dimensiones (Prompt Maestro §12)

1. **Contenido académico:** exactitud de la teoría musical (notas, figuras, compases, claves, intervalos, escalas, acordes, tablaturas, digitaciones, afinaciones, frecuencias) o técnica (Audio Técnica). En el Nivel 4: fidelidad al texto del director y citas RVR1960 exactas.
2. **Metodología y calidad pedagógica:**
   - los 10 pasos AMA donde apliquen y un solo paso nuevo por clase;
   - profundidad y claridad de las explicaciones;
   - progresión del aprendizaje y continuidad entre clases, niveles y carreras;
   - adecuación al nivel y a la edad del estudiante;
   - correspondencia entre teoría y práctica;
   - ejercicios progresivos.
3. **Recursos gráficos:** anatomía (6 y 6 en guitarra, 5 y 5 en bajo), código cromático (`AMA_VISUAL_STANDARD.md`), nunca solo color, peso de menos de 150 KB, ejemplos visuales de lo que se enseña.
4. **Narraciones:** guion del paso «Ver», si existe.
5. **Recursos sonoros:** que suene lo que se enseña; ejemplos sonoros.
6. **Interactividad:** qué funciona de verdad y qué es solo un dibujo; si cada interactivo tiene un propósito pedagógico y está integrado en la clase.
7. **Accesibilidad:** texto alternativo, teclado, A++, subtítulos.
8. **Experiencia:** simplicidad, lenguaje apropiado para todas las edades, funcionamiento en el teléfono a 375 px.
9. **Funcionamiento técnico:** errores de consola, enlaces e imágenes que no cargan.
10. **Evaluación:** si mide un logro demostrado (competencias).

Además, informa uno por uno los **10 aspectos de calidad pedagógica** de `docs/AMA_QUALITY_CONTROL.md` §2 (criterio 4).

**La cantidad de palabras no es por sí sola un hallazgo.** Una clase corta solo es deficiente si le falta una explicación, un ejemplo o una práctica que su objetivo necesita; dilo así, con la evidencia.

## 4. Principio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR

Para cada clase o video, anota los cuatro momentos con su evidencia:

| Momento | Qué buscar |
| --- | --- |
| MOSTRAR | Lámina, foto, diagrama o interactivo que represente el concepto, el instrumento o la técnica |
| ESCUCHAR | Demostración sonora de lo que se enseña (interactivo, ejemplo o video) |
| COMPRENDER | Explicación sencilla con ejemplos |
| PRACTICAR | Ejercicios, retos o actividades guiadas que apliquen lo aprendido |

Resultado por momento: Cumple, Fallida, Pendiente o No aplica (`AMA_QUALITY_CONTROL.md` §1), según el objetivo de la clase. Un momento que falta es un hallazgo.

## 5. Clasifica cada recurso

CONSERVAR · MEJORAR · TRANSFORMAR · SUSTITUIR · RETIRAR · CREAR (`CLAUDE.md` §3), con el beneficio pedagógico de cada cambio propuesto.

**Impacto audiovisual (`CLAUDE.md` §3.1):** cada mejora propuesta lleva también su clase de impacto (SIN IMPACTO, COMPLEMENTARIA, IMPACTO AUDIOVISUAL o PENDIENTE DE VERIFICACIÓN). Antes de proponer cambiar una lámina, comprueba si la usa un video (inventario de la Matriz §4 y `ama-production-system`, solo lectura). Si un video la usa, propone una versión independiente y conserva el original.

## 6. Entrega

- Un informe con:
  - estado;
  - hallazgos con prioridad (alto, medio o bajo);
  - evidencia (archivo y línea);
  - la tabla del principio (§4);
  - la clasificación de recursos;
  - las oportunidades de interactividad;
  - la propuesta de orden siguiente con criterios de aceptación.
- Si el informe es para que lo lea el director, publícalo como documento y dale el enlace.
- Propón las filas nuevas para `AMA_AUDIT_MATRIX_V2.md`, pero escríbelas solo si el director lo autoriza.
- Diferencia lo comprobado de lo supuesto. Termina preguntando qué se autoriza.
