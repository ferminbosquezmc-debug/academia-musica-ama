---
name: ama-crear
description: Crea contenido nuevo para la Academia de Música ARPA (AMA) — una clase, una lámina, un interactivo, un guion de video, o la ficha de una carrera, asignatura o nivel nuevo — con los estándares institucionales. Úsala cuando el director pida crear, escribir, diseñar o agregar algo que todavía no existe en AMA.
---

# /ama-crear · Creación con estándares AMA

## 1. Antes de crear

1. Lee `CLAUDE.md`: los principios (§2), la estructura común (§4) y la ficha de la carrera o asignatura (§5).
2. Busca si ya existe algo que sirva, para no duplicar: módulos en `contenido/plataforma/*.js`, láminas en `*_img/` y la teoría común del Nivel 1. Si existe, usa `/ama-actualizar` en su lugar.
3. Presenta una **orden** con el formato de `docs/AMA_EXECUTION_PLAN.md`:
   - código;
   - clase;
   - objetivo pedagógico;
   - archivos;
   - qué se conserva y qué se crea;
   - dependencias;
   - criterios de aceptación;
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
- Usa los 10 pasos AMA donde apliquen, con **un solo paso nuevo** por clase.
- Hazla interactiva desde el diseño: que el estudiante escuche, toque y responda. Reutiliza los componentes existentes.
- Incluye una misión o un reto con logro demostrado, sin castigos ni comparaciones.
- Usa un lenguaje claro para todas las edades, sin infantilizar.
- **Exactitud:** cada nota, acorde, digitación o frecuencia se verifica. Nunca uses diagramas ni partituras generados con IA sin revisarlos.
- **Nivel 4:** usa **solo** el texto que entrega el director, con sus citas RVR1960 exactas. Si falta algo, deja el espacio vacío y pregunta.

## 4. Al crear una lámina o un interactivo

- Sigue `docs/AMA_VISUAL_STANDARD.md`: paleta, código cromático (por nota, o por extremidad en batería), nunca solo color, SVG o componente programado, menos de 150 KB, texto alternativo y leyenda.
- Respeta la anatomía: guitarra 6 y 6, bajo 5 y 5, manos correctas.
- Un interactivo nuevo va como módulo `contenido/plataforma/<nombre>.js`, con su script `subir_<nombre>.js` repetible. Si sirve a varias carreras, se construye reutilizable.
- Accesibilidad: botones de 44 px, teclado, foco visible, A++ a 375 px, `prefers-reduced-motion`.

## 5. Al crear un guion de video

Usa el formato AMA Digital Music Classroom (`AMA_VISUAL_STANDARD.md` §7): 16:9, voz de ElevenLabs, láminas y sonido, sin cámara, con entrada y cierre fijos y pausas para practicar.

## 6. Cierre

Pasa `/ama-validar` antes de publicar. Anota en la bitácora y entrega el informe de `AMA_EXECUTION_PLAN.md` §3. No avances solo a la clase siguiente.
