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

Siguiente paso propuesto: AMA-EXP-10.4.3, núcleo musical compartido (🔒).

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
