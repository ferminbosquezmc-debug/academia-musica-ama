# Fretboard, Interval, Scale y Chord Lab

> **Actualización AMA-EXP-10.4.2 (2026-12-14), autorizada por el director.** Arriba: estado real en la plataforma oficial **v190**. Abajo: el texto original v1.0, conservado palabra por palabra como **antecedente histórico** (solo se bajó un nivel a sus títulos). Si difieren, manda el estado real; las propuestas del texto original siguen siendo propuestas.
>
> Leyenda: ✅ Implementado · 🟡 Parcialmente implementado · 📝 Propuesto · 🔒 Pendiente de autorización (requiere orden expresa del director).

## Estado real en la v190

**Fretboard Lab · ✅ implementado (Puerta 1 y parte de la Puerta 2).** Un solo componente configurable, `MLCFG` en `contenido/plataforma/mastil.js`, que reutiliza el diapasón del instrumento virtual:

- **Guitarra (17 configuraciones, N1–N3):** N1 clases 3, 4, 6, 7, 8, 10 y 11 (con variantes de interpretación en 4 y 7, y notas de las cuerdas 3 a 5 en 11); N2 clases 15 y 19; N3 clases 25, 32 y 33. Órdenes AMA-ML-01, ML-09 a ML-11 y bloques SMI-08 y SMI-09.
- **Bajo de 5 cuerdas (10 configuraciones, N1–N2):** clases 3, 4, 6, 7, 10, 11, 14, 16, 18 y 19 (bloque J-1, 2026-12-03). Cuerdas SOL–RE–LA–MI–SI, sonido real, dedo por posición.
- Funciones: Explorar con sonido y nombre; Encuentra la nota (cuenta el primer intento); Escucha y encuentra; Lee y toca; Interpreta con metrónomo desde 60 BPM.
- Accesibilidad: Tab, Enter o Espacio y flechas; sin nombres ni colores mientras se pregunta.
- Rango actual: hasta el traste 8 en el mástil y 12 en el instrumento virtual. Mástil de 24 trastes y modo zurdo: 📝.

| Laboratorio | Estado |
| --- | --- |
| Interval Lab (dos posiciones, distancia y escritura) | 📝; existe el juego auditivo de intervalos del Laboratorio |
| Scale Lab (tónica y tipo) | 🟡; escala de Do en el mástil (clase 11). Otras escalas y recorridos: 📝 |
| Chord Lab · biblioteca | 🟡; acordes de guitarra N1 que suenan (`acordes.js`) y acordes del instrumento virtual |
| Chord Lab · constructor, inversiones y Chord Trainer | 📝 |
| Vista de piano compartida | 📝; el piano tiene su teclado propio (`kbacordes.js`, instrumento virtual) |

Las digitaciones de la tabla del texto original deben validarse con el currículo antes de usarse en una herramienta nueva.

---

## Antecedente histórico · texto original v1.0 (sin cambios)

## Fretboard, Interval, Scale y Chord Lab
### Configuración por clase
instrumento, afinación, rango de trastes, modo, notas visibles, colores, pistas, audio, evaluación, objetivos, repertorio autorizado. Capacidad hasta 24 trastes según instrumento; inicial 0–5 o rango curricular. En móvil mostrar ventanas desplazables con etiquetas persistentes, no comprimir 24 trastes. Orientación estándar aguda arriba en mástil horizontal; diagramas verticales grave izquierda; opción zurda futura sin invertir numeración. Etiquetas cuerda/traste/nota/octava; selección directa y teclado. Sin ayudas no revelar respuesta antes de contestar.
### Explorador
Anatomía: cuerdas, trastes, cejuela, posiciones, aire. Seleccionar posición y mostrar nota, cifrado, octava, frecuencia; audio por gesto. Diferenciar grosor de cuerdas. Notas naturales, cromáticas, posiciones, sin nombres. Interval Lab selecciona dos posiciones, muestra distancia/dirección, tono/semitono, escritura y audio secuencial/simultáneo; piano como vista futura compartida. Scale Lab selecciona tónica/tipo, muestra grados, patrón, notas y posiciones; resaltar tónica sin depender de color, recorridos y digitaciones revisadas; no confundir mapa completo con recorrido tocable.
### Chord Lab
Biblioteca inicial (grave→aguda; x no tocar, 0 aire; dedos 1 índice, 2 medio, 3 anular, 4 meñique; 0 sin dedo):
| Acorde | Trastes | Dedos |
|---|---|---|
| C | x 3 2 0 1 0 | 0 3 2 0 1 0 |
| D | x x 0 2 3 2 | 0 0 0 1 3 2 |
| E | 0 2 2 1 0 0 | 0 2 3 1 0 0 |
| F | 1 3 3 2 1 1 | 1 3 4 2 1 1 |
| G | 3 2 0 0 0 3 | 2 1 0 0 0 3 |
| A | x 0 2 2 2 0 | 0 0 1 2 3 0 |
| Em | 0 2 2 0 0 0 | 0 2 3 0 0 0 |
| Am | x 0 2 2 1 0 | 0 0 2 3 1 0 |
| Dm | x x 0 2 3 1 | 0 0 0 2 3 1 |
| G7 | 3 2 0 0 0 1 | 3 2 0 0 0 1 |
F: cejilla índice traste 1 seis cuerdas, medio tercera cuerda traste 2, anular quinta traste 3, meñique cuarta traste 3. Esta es la digitación convencional; si una ilustración institucional usa alternativa, verificarla antes de sustituir. Mostrar cejilla continua, dedos superiores, x/aire, traste inicial, nombres con escritura contextual. Pulgar detrás del mástil, no forzar postura. Diagramas generados desde datos; fotos/ilustraciones revisadas anatómicamente.
Constructor desde cualquier fundamental, fórmula y teclado/mástil. Inversiones C, C/E, C/G; no asumir que toda inversión es fácil en guitarra. Chord Trainer: Em–Am, C–G–Am–F, G–D–Em–C, Am–Dm–E–Am; tempo 40–140 BPM inicial, avance manual/automático, pausa, metrónomo, siguiente acorde, acompañamiento original. Micrófono posterior.
### Aceptación
Posiciones y nombres correctos, rango configurable, todas las cuerdas seleccionables, foco y lector de pantalla, 375 px, A/A++, audio, no regresiones. Validar digitaciones y contenido con currículo antes de activar. No sustituir ilustraciones originales sin respaldo.
