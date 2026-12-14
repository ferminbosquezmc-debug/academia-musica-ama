# AMA-PRE-PROD-P01 · Preparación antes de reactivar P02

Fecha: 2026-12-14 · Estado: **propuesta** (nada aplicado). Base: Auditoría P01 rev. 13 (`contenido/respaldo/2026-12-14_evidencias_recuperacion/P01_Auditoria_Piano_N1-N3_rev13.md`). No se repitió la auditoría; no se modificaron originales, no se generaron locuciones, no se publicó ni se hizo push.

## 1. Correcciones propuestas (MEJORAR · SIN IMPACTO · requieren su «sí»)

| Hallazgo | Archivo y línea | Texto actual | Propuesta | Motivo |
| --- | --- | --- | --- | --- |
| P-PRE-05 | `piano/nivel-2/clase-22.md` L43 | `MD: FA FA FA FA \| FA MI MI MIMI\| …` | `MD: FA FA FA. FA \| FA MI MI MIMI\| …` | La frase repite el mismo ritmo de L39 (`FA FA FA. FA`). Hoy la misma melodía aparece con dos ritmos distintos. |
| P-PRE-07 | `piano/nivel-2/clase-14.md` L22 | «ahí vive **FA**, el que está justo debajo del DO central.» | «ahí vive **FA** (FA3), el primer FA a la izquierda del DO central: cuatro teclas blancas más abajo.» | «Justo debajo» sugiere la tecla vecina (SI3). FA3 está a cuatro teclas blancas. |
| P-PRE-08 | `piano/nivel-2/clase-24.md` L23 | dedos compás 1: `1 1 4 4` | `¹ ¹ 4 4` | La propia nota de la clase dice que la mano está en posición RE y el pulgar se estira a DO (¹), como en el compás 4 (`1 1 ¹`). El compás 1 debe marcarse igual. |

Advertencia P-PRE-05: no se encontró una partitura fuente verificable de «Jingle Bells» (Pierpont, 1857) en Mutopia. La propuesta solo unifica la clase consigo misma; conviene que usted confirme con su fuente.

## 2. P-PRE-06 cotejado con la partitura fuente

- Fuente: Mutopia Project, `BachJS/BWVAnh114/anna-magdalena-04` (Minueto en Sol, BWV Anh. 114), edición Bach-Gesellschaft, dominio público (CC0). Consulta de solo lectura, fuera del repositorio AMA.
- **Mano derecha, compases 1–8:** coincide nota por nota con `piano/nivel-3/clase-33.md`. Se omiten mordentes y la apoyatura del c. 8: simplificación aceptable.
- **Bajo:** AMA usa la primera nota de cada compás del original (SOL · SI · DO · SI | LA · SOL · RE · RE). Simplificación correcta.
- **Resultado:** verificado. No requiere corrección.

## 3. P-PRE-04 · 11 demostraciones sonoras (definición)

Una demostración breve por clase, solo con el contenido nuevo de esa clase, tocada con el motor de sonido existente (AMA.mus). Las notas se toman del texto de cada clase; nada se inventa. Clasificación: CREAR · COMPLEMENTARIA (no toca videos). Requieren autorización antes de implementarse.

| Clase | Contenido nuevo | Demostración propuesta |
| --- | --- | --- |
| 13 | Teclas negras, ♯/♭, enarmonía, escala cromática | Escala cromática DO4–DO5 con la MD; luego DO♯ y RE♭ en la misma tecla (mismo sonido, dos nombres) |
| 15 | Fórmula T–T–S–T–T–T–S | Escalas de Sol, Re y La mayor, marcando visualmente los semitonos |
| 17 | Tempo, acento y patrones de la MI | Bajo alterno, acorde quebrado y vals, cada uno con acento en el tiempo 1 |
| 18 | Puntillo y ligadura; arpegios entre manos | Primera frase de «Noche de paz» (dominio público), primero sin y luego con puntillo |
| 21 | Pedal sincopado; Am, Dm, Em | Am–Dm–Em sin pedal y con pedal sincopado, para comparar |
| 23 | Dinámicas, forma A–B–A, legato | Melodía de la clase en p y f; luego la forma A–B–A completa |
| 25 | Menor natural, relativas, armadura | DO mayor y LA menor natural seguidas (misma armadura, otro centro); Mi menor |
| 27 | Ligadura de expresión vs de prolongación; caída y elevación; staccato | El mismo grupo de dos notas legato con caída/elevación, y luego staccato |
| 30 | Contratiempo y síncopa; 4 estilos | Un mismo acorde en balada, pop, vals y caribeño |
| 32 | Pentatónica menor; improvisación | Pentatónica de LA menor subiendo y bajando, y una improvisación modelo de 8 compases sobre La menor |
| 33 | Articulaciones; Minueto c. 1–8 | Compases 1–8 del Minueto (versión AMA, verificada en §2), MD sola y luego con el bajo |

## 4. Tres láminas protegidas (§3.1) · conservadas

Las usan videos de guitarra (fuente: `ama-production-system`, rama `n3-c12-produccion`). Ninguna propuesta de este informe las toca.

| Lámina | Clase de piano | Archivo | sha256 (16) | Último commit |
| --- | --- | --- | --- | --- |
| N1_ritmo_silencios.svg | c6 L20 | `contenido/plataforma/guitarra_img/` | 5ecfa3933fc0d07a | 0b377f5 (2026-11-18) |
| N1_ritmo_corcheas.svg | c7 L17 | `contenido/plataforma/guitarra_img/` | 393510b6e1e220bb | 0b377f5 (2026-11-18) |
| AMA_cifrado_letra.svg | c10 L40 | `contenido/plataforma/guitarra_img/` | f5ca85ce8f9520df | 334accb (2026-11-30) |

Sin cambios en el árbol de trabajo. Si P02 necesita otra versión, se haría una lámina independiente con otro nombre.

## 5. ¿Existe un requisito institucional de cuatro preguntas por clase?

**No.** No aparece en `CLAUDE.md`, en los documentos de `docs/`, en las skills ni en los mapas. `CLAUDE.md` §4 y `ama-crear` solo exigen la sección «Preguntas de repaso». La única cifra registrada es «≥3 preguntas» (bitácora, SMI-10, 2026-12-03). Estado actual de Piano: 35 clases con 3 y 1 con 4 = **109 preguntas**; todas cumplen el mínimo registrado. Si usted desea fijar cuatro, sería una regla nueva que debe autorizar.

## 6. Decisiones pendientes del director

1. Autorizar (o no) P-PRE-05, 07 y 08.
2. Confirmar la fuente de «Jingle Bells» para P-PRE-05.
3. Autorizar la implementación de las 11 demostraciones.
4. Decidir si fija una regla de cuatro preguntas.
5. Reactivar P02.
