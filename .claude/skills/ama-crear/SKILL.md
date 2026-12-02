---
name: ama-crear
description: Crea contenido nuevo para la Academia de Música ARPA (AMA) — una clase, una lámina, un interactivo, un guion de video, o la ficha de una carrera, asignatura o nivel nuevo — con los estándares institucionales. Úsala cuando el director pida crear, escribir, diseñar o agregar algo que todavía no existe en AMA.
---

# /ama-crear · Creación con estándares AMA

## 1. Antes de crear

1. Lee `CLAUDE.md`:
   - los principios (§2), incluido el **principio obligatorio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR**;
   - la estructura común (§4);
   - la ficha de la carrera o asignatura (§5).
2. Busca si ya existe algo que sirva, para no duplicar: módulos en `contenido/plataforma/*.js`, láminas en `*_img/` y la teoría común del Nivel 1. Si existe, usa `/ama-actualizar` en su lugar.
3. Presenta una **orden** con el formato de `docs/AMA_EXECUTION_PLAN.md`:
   - código;
   - clase;
   - objetivo pedagógico;
   - archivos;
   - qué se conserva y qué se crea;
   - dependencias;
   - criterios de aceptación, que siempre incluyen cómo se cumplen MOSTRAR, ESCUCHAR, COMPRENDER y PRACTICAR (o por qué uno no aplica);
   - pruebas.

   **Espera el «sí» del director antes de escribir archivos.**

## 2. Modo «carrera, asignatura o nivel nuevo»

1. La carrera nueva hereda desde ya todas las secciones generales de `CLAUDE.md`.
2. Redacta su ficha con los campos de `CLAUDE.md` §6:
   - qué es y para quién;
   - vocabulario o anatomía exactos;
   - lectura y notación;
   - progresión y mapa;
   - colores o códigos;
   - seguridad o salud;
   - fuentes autorizadas;
   - componentes reutilizables.
3. Presenta la ficha al director. Con su aprobación, agrégala como subsección nueva de `CLAUDE.md` §5 y anótala en la bitácora.
4. Crea `contenido/<carrera>/MAPA.md` como borrador para aprobar, con 3 niveles × 3 meses × 4 clases si es una carrera de instrumento, o con la estructura que indique el director.

## 3. Al crear una clase

- Usa el formato común: objetivo, Aprendo, Observo, Practico, Interpreto, ejercicio, Mi tarea, ¿Lo logré? y Preguntas de repaso.
- Usa los 10 pasos AMA donde apliquen, con **un solo paso nuevo** por clase, apoyado en la clase anterior y preparando la siguiente.
- Aplica el principio según el objetivo de la clase:
  - **MOSTRAR:** una lámina, foto o interactivo que represente el concepto;
  - **ESCUCHAR:** que suene lo que se enseña;
  - **COMPRENDER:** una explicación sencilla, con la profundidad que el objetivo necesita y con ejemplos;
  - **PRACTICAR:** ejercicios progresivos, de lo fácil a lo difícil.
- Hazla interactiva desde el diseño: que el estudiante escuche, toque y responda. Reutiliza los componentes existentes.
- Incluye una misión o un reto con logro demostrado (competencias), sin castigos ni comparaciones.
- Usa un lenguaje claro para todas las edades, sin infantilizar, y una dificultad acorde al nivel.
- **Exactitud:** cada nota, acorde, digitación o frecuencia se verifica. Nunca uses diagramas ni partituras generados con IA sin revisarlos.
- **Nivel 4:** usa **solo** el texto que entrega el director, con sus citas RVR1960 exactas. Si falta algo, deja el espacio vacío y pregunta.

## 4. Al crear una lámina o un interactivo

- Sigue `docs/AMA_VISUAL_STANDARD.md`: paleta, código cromático (por nota, o por extremidad en batería), nunca solo color, SVG o componente programado, menos de 150 KB, texto alternativo y leyenda.
- Respeta la anatomía: guitarra 6 y 6, bajo 5 y 5, manos correctas.
- **AMA Music Lab:** todo interactivo sigue sus seis documentos oficiales:

  | Documento | Para qué |
  | --- | --- |
  | `docs/AMA_MUSIC_LAB_MASTER.md` | Propósito, gobierno, arquitectura, identidad, accesibilidad y alcance |
  | `docs/AMA_MUSIC_ENGINE.md` | Contrato musical: alturas, intervalos y frecuencias |
  | `docs/AMA_FRETBOARD_SPEC.md` | Fretboard, Interval, Scale y Chord Lab: mástil, intervalos, escalas y acordes, configurados por clase |
  | `docs/AMA_GAMES_SPEC.md` | Game Lab: catálogo de juegos educativos |
  | `docs/AMA_LEARNING_PROGRESS.md` | Assessment y Progress Lab: competencias, evidencias y avance |
  | `docs/AMA_IMPLEMENTATION_PLAN.md` | Puertas de integración, incrementos y aceptación |

- Todo interactivo tiene un **propósito pedagógico definido** (qué aprende el estudiante y cómo lo demuestra) y va **dentro de la clase**, en el paso donde se usa, no suelto.
- Un interactivo nuevo va como módulo `contenido/plataforma/<nombre>.js`, con su script `subir_<nombre>.js` repetible. Si sirve a varias carreras, se construye reutilizable.
- Accesibilidad: botones de 44 px, teclado, foco visible, A++ a 375 px, `prefers-reduced-motion`.

## 5. Al crear un guion o un video

Usa el formato AMA Digital Music Classroom (`AMA_VISUAL_STANDARD.md` §7) y el sistema de producción **`ama-production-system`** (repositorio privado del director; carpeta local `Documents\Proyectos\guitarra video clases\AMA_PRODUCTION_SYSTEM`). Consulta lo que existe y no inventes lo que falta:

| Estándar | Dónde está |
| --- | --- |
| Plantilla audiovisual maestra | Protocolo AMA Motion & Sound §5, `plantillas/CLASE_PLANTILLA.config.json` y las plantillas del `README.md` |
| Narración institucional | Protocolo §2 (estándar pedagógico de la voz, con tuteo obligatorio) |
| AMA Motion & Sound | `docs/PROTOCOLO_AMA_MOTION_SOUND.md` (§1 a §7) |
| Control pedagógico | Protocolo §6 y `scripts/audit/pedagogia.mjs` |
| Control sonoro | Protocolo §3 y §4, y `scripts/inspect_voice.mjs` |
| Control técnico del archivo | `scripts/audit/probe_media.js` |
| Láminas educativas en video | Plantilla `image-slide`; las láminas aprobadas no se sustituyen |
| **Storyboard** | **Dependencia pendiente:** no hay documento. Por ahora, las escenas del guion (`videos/<carrera>-nivel-N/clase-NN/guion.txt`) |
| **Control de calidad visual** | **Dependencia pendiente:** no hay script ni documento propio. Se usan `AMA_VISUAL_STANDARD.md` §7 y el Protocolo §1 |

Si un estándar nuevo aparece en el sistema de producción, se consulta allí. No se copian sus especificaciones a este proyecto.

**Protección audiovisual (`CLAUDE.md` §3.1):** un video nuevo es una orden audiovisual propia, con autorización expresa del director. Una clase, una lámina o un interactivo nuevos no cambian los videos existentes ni los recursos de producción, y `ama-production-system` se usa solo en lectura. Toda orden de creación declara su clase de impacto audiovisual.

## 6. Cierre

Pasa `/ama-validar` antes de publicar. Anota en la bitácora y entrega el informe de `AMA_EXECUTION_PLAN.md` §3. No avances solo a la clase siguiente.
