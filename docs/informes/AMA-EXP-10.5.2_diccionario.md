# AMA-EXP-10.5.2 · Diccionario musical único · Informe

**Fecha:** 2026-12-15 · **Base:** v191 oficial (main fd2d5bf) · **Estado:** aprobada por el director (2026-12-15). Denominación posterior (10.5.3): AMA Music Glossary — Glosario Musical AMA.

## Qué se hizo
- `contenido/plataforma/diccionario.js` (`AMA.dic`): fuente única. Los 40 términos con sus nombres y definiciones de la v191, en el mismo orden.
- Estructura por término: `id` permanente, `termino`, `sinonimos`, `categoria`, `carreras`, `nivel`, `definicion`, `clases`, `visual`, `sonoro`, `interactivo`, `relacionados`, `estado`, `pendiente`.
- Campos sin dato comprobado: vacíos (sinónimos, nivel, clases y relacionados en los 40).
- **Categoría:** clasificación organizativa provisional en 9 grupos, marcada «pendiente» para revisión editorial del director.
- **Carreras:** solo donde la propia definición nombra el instrumento o la materia:
  - guitarra: cejilla y rasgueo;
  - canto: diafragma, registro y resonancia;
  - Audio Técnica: 5 términos;
  - IA: prompt;
  - los demás quedan como «términos generales».
- `GLOSS` se lee de `AMA.dic.gloss()`. El Vocabulario de la lección no cambia.
- Biblioteca y Music Start usan la misma búsqueda (`AMA.dic.pintar`), sin distinción de tildes, con filtros de Categoría y Carrera.
- **Ver** (21 términos): 17 láminas ya publicadas; ninguna protegida; no se crearon láminas.
- **Escuchar** (11 términos): sonidos generados con `AMA.son`, sin archivos nuevos:
  - suenan solo con un toque, y otro toque los detiene;
  - nunca suenan dos a la vez: se coordinan con `AMA.metro.empieza`.
- **Practicar** (7 términos):
  - metrónomo: pulso, tempo y metrónomo;
  - afinador: afinación;
  - instrumento virtual: nota, octava y semitono.
- **Ampliación:** para el banco de 200 términos o la ampliación autorizada, se agregan objetos con un `id` nuevo y estado `propuesta`; solo se muestran los de estado `publicada`.

## Pruebas (`pruebas_diccionario.js`): 130/130
- GLOSS idéntico a la v191.
- Vocabulario de la lección idéntico en 217 clases.
- Búsqueda: mismo resultado que la v191, con y sin tildes.
- Filtros por categoría y carrera.
- Láminas publicadas y pertinentes.
- Sonido: no suena nada antes de un toque y hay un solo sonido a la vez.
- Practicar abre la vista correcta.
- Music Start usa la misma búsqueda.
- 375 px con A, A+ y A++.
- Controles de al menos 44 px y alcanzables con Tab.
- Consola limpia.
- `subir_diccionario.js` es idempotente y solo cambia 6 zonas de la v191.

**Pendiente:** la prueba del director en su teléfono (sonido y tacto).

## Copia privada de prueba
https://claude.ai/artifact/AgeiXaMwjpua9FU4nwbg9W (versión 10). Tiene el Modo de Revisión (`revision/v192.json`) y copia las 17 láminas del artifact oficial. Se conservan las 20 reglas.

No se publicó la versión oficial, no se tocó main y no se intervino Piano P01, Music Journey, las clases, los videos ni las láminas.
