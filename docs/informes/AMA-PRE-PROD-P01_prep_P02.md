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

---

# Ejecución autorizada (2026-12-14, segunda orden)

Orden del director: autoriza P-PRE-07 y P-PRE-08; pide verificar P-PRE-05 con una partitura pública; documentar P-PRE-06 conservando a Christian Petzold; desarrollar las 11 demostraciones solo para Piano; reactivar P02 solo para el guion piloto N1-C01. Sin locuciones, renders, publicación ni push.

## A. P-PRE-07 y P-PRE-08 · aplicados

- `piano/nivel-2/clase-14.md`: «ahí vive **FA** (FA3), el primer FA a la izquierda del DO central: cuatro teclas blancas más abajo.»
- `piano/nivel-2/clase-24.md`: compás 1, dedos `¹ ¹ 4 4`.
- El mismo cambio se copia a la plataforma (PNC) con `subir_p01.js`. El original queda en el historial de Git.

## B. P-PRE-05 · verificación con partitura pública

- **Fuente:** corpus de music21 (biblioteca abierta del MIT, PyPI 10.5.2), archivo `music21/noteworthy/jingle_v175.nwc` («Jingle Bells», 4/4, en Fa mayor). Se leyó en una copia local, sin enviar datos a ningún servicio. Mutopia no tiene esta obra.
- **Lectura** (transportada a Do mayor, como la clase):

| Compás de la fuente | Fuente (Fa) | En Do | Clase 22 |
| --- | --- | --- | --- |
| 3 | SI♭ SI♭ SI♭. SI♭ (negra, negra, negra con puntillo, corchea) | FA FA FA. FA | L39 ✓ |
| 4 | SI♭ LA LA LA-LA (corcheas al final) | FA MI MI MIMI | L39 y L43 ✓ |
| 5 | LA SOL SOL LA | MI RE RE MI | L39 ✓ |
| 6 | SOL (blanca) DO (blanca) | RE── SOL── | L39 ✓ |
| 7 | DO DO SI♭ SOL | SOL SOL FA RE | L43 ✓ |
| 8 | FA (blanca con puntillo) | DO──── | L43 ✓ |

- **Métrica:** 4/4. «FA FA FA. FA» suma 1 + 1 + 1,5 + 0,5 = 4 tiempos ✓. «FA FA FA FA» también suma 4, así que la línea 43 no rompe el compás, pero no coincide con el ritmo de la fuente para esa misma frase.
- **Límite:** la fuente es un arreglo breve de 8 compases que no repite la frase «FA FA FA. FA» antes del final. La línea 43 repite la misma frase y la misma letra, así que debería llevar el mismo ritmo.
- **Recomendación:** escribir en la línea 43 «FA FA FA. FA». **No se aplicó:** espera su «sí».

## C. P-PRE-06 · fuente documentada

- **Obra:** Minueto en Sol mayor, BWV Anh. 114 (Cuaderno de Ana Magdalena Bach, 1725).
- **Atribución:** Christian Petzold. Se conserva tal como está en la clase 33 («Minueto en Sol» · Christian Petzold, versión simplificada AMA). La edición fuente lo atribuye a J. S. Bach porque sigue la catalogación del siglo XIX; la atribución a Petzold es la de la musicología actual.
- **Edición consultada:** Mutopia Project, `ftp/BachJS/BWVAnh114/anna-magdalena-04/anna-magdalena-04.ly`, preparada por Allen Garvin a partir de la Bach-Gesellschaft, licencia CC0 (dominio público). Última actualización: 2010-10-30.
- **Cotejo:** la mano derecha de los compases 1 a 8 coincide nota por nota. El bajo es la primera nota de cada compás, en la octava de la fuente: SOL3 · SI3 · DO4 · SI3 · LA3 · SOL3 · RE4 · RE4. La demostración de la clase 33 usa esas octavas.

## D. P-PRE-04 · 11 demostraciones sonoras (solo Piano)

- **Archivos:** `contenido/plataforma/demos_piano.js` (módulo), `subir_p01.js` (integración: va después de `subir_j5.js`, se puede repetir) y `pruebas_p01.js`.
- **Integración:** marcador `[[demo-pNN]]` antes de «### 🎹 Practico» en las clases 13, 15, 17, 18, 21, 23, 25, 27, 30, 32 y 33. Son 38 ejemplos en total; las notas, ritmos y dedos salen de cada clase.
- **Funcionamiento:**
  - nada suena sin un toque del estudiante, y «Detener» corta el sonido;
  - cada nota muestra su nombre; en el Nivel 2 lleva el color AMA (las alteradas, en negro) y en el Nivel 3 va sin color;
  - los botones miden al menos 44 px;
  - funciona con el teclado;
  - reutiliza `viPiano()` y `AC()`, y no guarda datos.
- **Pruebas:** `pruebas_p01.js` dio **107/107**.
  - En la regresión solo cambian 13 clases de Piano (11 marcadores, más P-PRE-07 y P-PRE-08); las demás carreras quedan idénticas.
  - Las escalas siguen sus fórmulas (T–T–S–T–T–T–S y T–S–T–T–S–T–T).
  - Patrones, ritmos y ejemplos:
    - el puntillo de «Noche de paz» dura 1,5 + 0,5;
    - el pedal sincopado se distingue del «barro»;
    - crescendo y diminuendo;
    - legato frente a staccato;
    - caribeño a contratiempo y pop 3-3-2;
    - la pentatónica y el Minueto coinciden con la fuente.
  - A 375 px no hay desborde y la consola no muestra errores.
- **Pendiente:** escucharlo en un teléfono real.
- **Impacto audiovisual:** COMPLEMENTARIA. No toca videos ni láminas.

## E. P02 · guion piloto Piano N1-C01

- **Archivo:** `docs/informes/P02_piloto_Piano_N1-C01_guion.txt` (propuesta).
- **Estructura:** 17 segmentos, L00–L16, cada uno con PANTALLA, VOZ y MOMENTOS. Solo usa el contenido de `piano/nivel-1/clase-1.md`.
- **Reglas aplicadas:**
  - tuteo y el nombre «Academia de Música ARPA» (plantilla y Protocolo §2, consultados en solo lectura);
  - los cuatro momentos cubiertos (revisión manual);
  - demostraciones con A4 = 440 Hz;
  - láminas existentes sin cambios.
- **No se generó locución ni video.**

## F. Protecciones verificadas

- **Las tres láminas protegidas siguen idénticas:** 5ecfa393…, 393510b6… y f5ca85ce….
- **`ama-production-system`:** sin cambios.
- **v190 oficial:** intacta.
- **Sin publicación ni push.**
