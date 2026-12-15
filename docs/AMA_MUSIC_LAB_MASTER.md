# AMA Music Lab — Marco maestro

> **Actualización AMA-EXP-10.4.2 (2026-12-14), autorizada por el director.** Arriba: estado real en la plataforma oficial **v190**. Abajo: el texto original v1.0, conservado palabra por palabra como **antecedente histórico** (solo se bajó un nivel a sus títulos). Si difieren, manda el estado real; las propuestas del texto original siguen siendo propuestas.
>
> Leyenda: ✅ Implementado · 🟡 Parcialmente implementado · 📝 Propuesto · 🔒 Pendiente de autorización (requiere orden expresa del director).

## Estado general en la v190

AMA Music Lab está **parcialmente implementado**. No existe como un solo laboratorio con ocho servicios: existe como unas 25 herramientas que funcionan por separado dentro de la plataforma (`contenido/plataforma/*.js`), cada una integrada en las clases con marcadores `[[…]]`. Las Puertas 0 y 1 del plan están cumplidas y la Puerta 2 está avanzada en guitarra y bajo (ver `AMA_IMPLEMENTATION_PLAN.md`).

Fundamento institucional: cada herramienta sirve al principio **MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR** (`CLAUDE.md` §2). Las herramientas cubren sobre todo Mostrar, Escuchar y Practicar; Comprender lo aporta el texto de cada clase.

## Los ocho motores: estado real

| Motor | Estado | Componentes actuales (v190) | Dependencias | Reutilización |
| --- | --- | --- | --- | --- |
| Music Engine (teoría) | 🟡 | Fórmula f = 440 × 2^((m−69)/12) y nombres de notas en el Laboratorio (`lbF`, `LBN`), el instrumento virtual y el mástil; colores de nota `NCOL`/`NTXT`; acordes de guitarra (`acordes.js`), acordes del piano (`kbacordes.js`), grados (`grados.js`), escala de Do en el mástil | Ninguna externa | Base para el núcleo compartido (10.4.3). Falta un módulo único de intervalos, escalas y acordes con escritura diatónica |
| Audio Engine | 🟡 | Web Audio local, sin dependencias: contexto general `AC()` (tonos, clic del metrónomo, cuerda Karplus-Strong del instrumento virtual, pistas, Audio Lab), contexto de la batería digital y del reproductor de ritmos, contexto de «Entreno mi oído» y contexto de la canción con cifrado; micrófono local en el afinador del Laboratorio y en el solfeo de canto | Navegador (Web Audio, micrófono con permiso) | Unificar contextos en 10.4.3 sin cambiar lo que suena |
| Instrument Engine | 🟡 | Mástil configurable `MLCFG` (`mastil.js`: 17 configuraciones de guitarra N1–N3 y 10 de bajo de 5 cuerdas); instrumento virtual (`instrumento.js`: guitarra y bajo de 12 trastes, bajo de 4 o 5 cuerdas, piano DO3–DO5, batería); batería digital; teclado de acordes del piano | Music y Audio | El mástil ya reutiliza `viFB`/`viMark`/`viPluck`/`viName` del instrumento virtual |
| Visual Engine | 🟡 | SVG generado en cada módulo: mástil, partitura interactiva (`partitura.js`, con retiro del color), teclado, diagramas, reproductor de ritmos; láminas con `gImg` y textos `IMGTX`; código cromático de `AMA_VISUAL_STANDARD.md` | Visual Standard | Sin documento propio; las tablas de color están repetidas |
| Game Engine | 🟡 | Encuentra la nota, Escucha y encuentra, Lee y toca, Interpreta (mástil); Atrapa la nota y Oído musical; juego de los grados; «Entreno mi oído»; juegos del Laboratorio; misiones del piloto; retos semanales; desafíos de guitarra | Music, Audio, Instrument | No hay generador común de preguntas ni niveles de dificultad comunes (ver `AMA_GAMES_SPEC.md`) |
| Assessment Engine | ✅ en otra forma | Prueba por clase; rúbrica del docente (4 criterios, `eval`); marco de competencias (5 por nivel); certificados; portafolio con revisión (`port`/`portc`); evidencias EV-01 a EV-05 de Music Journey | Base de datos (20 reglas) | Ponderaciones y umbrales del texto original: 🔒 no implementados |
| Progress Engine | ✅ | Avance en `prog/<id>`; Seguimiento de la dirección; «Tu ruta de hoy»; Music Journey J1 y J2 (brújula, logros, evidencias y evolución) | Base de datos; `localStorage` por estudiante | Ver `AMA_LEARNING_PROGRESS.md` |
| Accessibility Engine | 🟡 | Reglas globales de estilo: A/A+/A++, «reducir movimiento», objetivos de 44 px, foco visible, vista infantil; teclado en el mástil y el instrumento virtual; textos alternativos de las láminas | `CLAUDE.md` §2 | No es un motor: cada módulo la cumple por su cuenta |

## Recursos interactivos reconocidos oficialmente (v190)

| Tipo | Recursos |
| --- | --- |
| Instrumentos virtuales | Mi instrumento virtual (guitarra, bajo de 4 o 5 cuerdas, piano, batería); batería digital; acordes en el teclado del piano |
| Exploradores de notas | Explorador del piloto (guitarra C1); mástil interactivo de guitarra (N1–N3) y de bajo de 5 cuerdas (N1–N2) |
| Afinadores | Afinador del Laboratorio (micrófono o sonidos de referencia); solfeo de canto con micrófono; `afinador.html` de la página pública |
| Metrónomos | Práctica, clase, Laboratorio, mástil, rasgueo y ritmo, reproductor de batería (6 implementaciones) |
| Entrenamiento auditivo | «Entreno mi oído» en cada clase; Laboratorio (alto o bajo, intervalos, mayor o menor, pulso); Escucha y encuentra; pregunta de sonido del piloto; Oído técnico del Audio Lab |
| Lectura musical | Partitura interactiva; Lee y toca del mástil; solfeo «escuchar» de canto |
| Ritmo y coordinación | Láminas de ritmo con metrónomo (`ritmo.js`); rasgueo (`rasgueo.js`); reproductor de ritmos de batería con «Interpreta» |
| Escalas y acordes | Acordes de guitarra N1; acordes del piano; juego de los grados; escala de Do en el mástil; canción con cifrado (`cifrado.js`, `cifrados.js`) |
| Juegos | Ver `AMA_GAMES_SPEC.md` |
| Pistas de acompañamiento | Banda virtual por nivel (`pistas.js`) |
| Audio Lab | Audio Técnica (`audiolab.js`): fundamentos, consola, procesadores, oído técnico, prueba de sonido |
| Otros | Tutor ARPA y análisis de una grabación (Prioridad 3 de la auditoría) |

Por carrera: **guitarra** (mástil N1–N3, acordes, rasgueo, ritmo, cifrados, desafíos); **bajo** (mástil de 5 cuerdas en 10 clases de N1–N2, instrumento virtual de 4 o 5 cuerdas); **piano** (acordes en el teclado, partitura, instrumento virtual); **batería** (reproductor de ritmos, Interpreta, batería digital); **canto** (solfeo con micrófono, afinador); **Audio Técnica** (Audio Lab y cabina). **Nivel 4** no lleva laboratorio musical.

## Duplicaciones técnicas registradas (no se eliminan en esta orden)

1. Cuatro contextos de sonido (general, batería, «Entreno mi oído», canción con cifrado).
2. Seis metrónomos con su propio control de tempo.
3. Fórmula de frecuencia repetida en varios módulos; al menos tres listas de nombres de notas (`SN`/`CN`, `LBN`, `SCN`), con grafías distintas (Re♯ frente a Mi♭). Corrección del 2026-12-14: la tabla oficial de colores de nota es una sola (`NCOL`/`NTXT`, igual a `AMA_VISUAL_STANDARD.md`); las «cuatro tablas `NC`» del diagnóstico eran en realidad las listas de clases `PNC`, `BNC`, `JNC` y `CNC`.
4. Juegos de oído parecidos en «Entreno mi oído», el Laboratorio, el piloto y el mástil.

No es una falla visible para el estudiante; es un riesgo de mantenimiento (una corrección debe repetirse en cada copia).

## Hoja de ruta propuesta (📝; cada intervención 🔒 requiere autorización independiente)

| Orden | Alcance propuesto | Condición |
| --- | --- | --- |
| AMA-EXP-10.4.3 ✅ cerrada (F0–F2; F3 opcional) | Núcleo musical compartido: notas, frecuencias, colores y funciones sonoras comunes, sin unificar a la fuerza los motores de sonido ni cambiar lo que el estudiante ve ni oye. Propuesta en `AMA_MUSIC_ENGINE.md` §Propuesta 10.4.3 | Regresión en todas las clases que usan herramientas |
| AMA-EXP-10.4.4 ✅ aprobada (con 10.4.4.1; `metronomo.js`) | Consolidación de los seis metrónomos en un componente | Mismo comportamiento en cada lugar |
| AMA-EXP-10.4.5 ✅ aprobada (8d3e8fb) | Completar y validar el mástil interactivo de bajo de cinco cuerdas (redefinida por el director el 2026-12-14) | Bloque J-1 (10 clases de N1–N2) + 14 mástiles en 10 clases con posiciones exactas (N1 7/12, N2 9/12, N3 5/12). Su extensión a N3 responde al contenido curricular del bajo, no a la herramienta |
| AMA-EXP-10.4.6 ✅ aprobada (prueba en teléfono real completada el 2026-12-15; `docs/informes/AMA-EXP-10.4.6.md`) · publicada en la **v191 oficial** (AMA-EXP-10.4.8, 2026-12-15) | Validación y cierre | Pruebas del registro de calidad y aprobación del director |

## Protecciones

Ninguna intervención de Music Lab cambia videos, guiones, locuciones, láminas ni recursos maestros (`CLAUDE.md` §3.1), ni las 20 reglas de la base, ni Music Start o Music Journey, ni introduce ponderaciones, umbrales o evaluaciones nuevas sin orden expresa.

---

## Antecedente histórico · texto original v1.0 (sin cambios)

## AMA Music Lab v1.0 — Marco maestro
Estado: propuesta consolidada para aprobación; no implementada.
Institución: Arp Music Academy (AMA). Base reportada: v172, main d887b6d; verificar HEAD sin auditoría global. Clase piloto validada por el usuario en móvil, audio, ejercicios y lector de pantalla; video pendiente.
### Propósito
Laboratorio modular para descubrir, escuchar, practicar y dominar música. Un componente configurable por clase, no copias por carrera. Guitarra primero; bajo de cinco cuerdas prioritario después; extensible a bajo de cuatro/seis, piano, batería, canto, Audio Técnica, Música e IA y teoría. No alterar Formación Ministerial ni su ficha.
### Gobierno
Subordinado a CLAUDE.md, AMA_MASTER_PROMPT, AMA_AUDIT_MATRIX_V2, AMA_VISUAL_STANDARD, AMA_QUALITY_CONTROL, AMA_EXECUTION_PLAN y skills ama-auditar, ama-crear, ama-actualizar, ama-validar. Resolver conflictos mediante aprobación, no sustituir reglas. Mantener metodología institucional de diez pasos, currículo y fichas vigentes. Estados propuesta/desarrollada/probada/aprobada. Secuencia de uso del laboratorio: descubrir, comprender, explorar, practicar, desafiar, demostrar, aplicar; no reemplaza los diez pasos.
### Arquitectura lógica
Music Engine (teoría), Audio Engine (sonido), Instrument Engine (posiciones), Visual Engine (representación), Game Engine (preguntas), Assessment Engine (evidencias), Progress Engine (historial), Accessibility Engine (interacción accesible). Son responsabilidades, no ocho servicios obligatorios. Fretboard, Interval, Scale, Chord, Game y Progress Lab consumen funciones compartidas. Reutilizar código, persistencia y estilos actuales. Sin dependencias externas nuevas salvo justificación aprobada.
### Identidad y accesibilidad
Negro cálido #0B0907, oro #F2A31B, marfil #FBF7EF; colores de notas exactos del estándar vigente (no copiar colores provisionales de prototipos). Colores asociados a nombre de nota, no grado; distinguir tónica por forma/texto. Contraste mínimo 4.5:1 para texto normal, foco visible, teclado, lector de pantalla, objetivos táctiles 44 px, A/A+/A++, movimiento reducido, no depender del color. Móvil 375 px y escritorio. Diagramas SVG precisos; ilustración editorial cálida, anatomía real. Video 16:9 separado del diseño web.
### Alcance
Generación 1: núcleo musical, mástil, audio, intervalos, escalas básicas y juegos necesarios. Generación 2: acordes, práctica, progreso y expansión. Generación 3: detección acústica y tutor IA, no autorizados ahora. La lógica inicial no requiere IA externa; infraestructura puede tener costos. No introducir bloqueos de avance nuevos sin aprobación.
