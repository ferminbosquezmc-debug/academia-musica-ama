# Estándar visual AMA

Actualizado: 2026-11-29. Base: Prompt Maestro §8–§10 y la muestra de diseño aprobada (https://claude.ai/artifact/GVzLMqKAZURQGmST6e4Teh, fuentes en `contenido/diseno/muestra/`).

Vale para todas las carreras, asignaturas y niveles, incluidos los futuros. Las reglas propias de cada carrera están en `CLAUDE.md` §5 y no se repiten aquí.

## 0. Identidad institucional (no cambiar sin autorización)

- **Nombre:** Academia de Música ARPA (AMA) · ARP Music Academy.
- **Logotipo:** `img/logo.jpg` (arpa dorada sobre negro). No se redibuja, no se recolorea y no se deforma.
- **Lema:** «Aprende, practica, disfruta y vive la música».
- **Mascota:** Arpi.

## 1. Paleta institucional

| Uso | Color | Variable en la plataforma |
| --- | --- | --- |
| Negro cálido (fondo de láminas y videos) | `#0B0907` | — (la plataforma usa `--bg:#000`, ver hallazgo B3) |
| Dorado institucional | `#F2A31B` | `--gold` |
| Dorado claro (acentos, números grandes) | `#FFC857` | `--gold2` |
| Marfil (texto) | `#FBF7EF` | `--ivory` |
| Tarjeta | `#13110D` | `--card` |
| Línea | `#2B2417` | `--line` |
| Texto secundario | `#A79F8E` | `--mute` |
| Señalización pedagógica y funciones musicales específicas (guiones y video) | `#E5312B` | — |

Regla: usar siempre las variables CSS en código nuevo, nunca colores sueltos (hallazgo B3).

**Estándar cromático armonizado (AMA-RI-09, 2026-12-14), para todas las carreras:**
- **Dorado `#F2A31B`:** identidad institucional y énfasis visual general.
- **Rojo `#E5312B`:** señalización pedagógica y funciones musicales específicas.
- **Colores de nota:** se conserva el sistema oficial de §2. Donde el rojo de señalización conviva con DO, la señal lleva siempre forma o texto.

Texto espejo en `ama-production-system/docs/PROTOCOLO_AMA_MOTION_SOUND.md` §1.

**Nivel 4 · Formación Ministerial:** identidad propia de vino y oro, con `--wine` (`#8F2F45`), `--wine2` (`#D97A8C`) y `--wineb` (`#4A1A26`), junto al dorado institucional.

**Audio Técnica:** usa la paleta institucional y su vista propia («cabina»).

## 2. Código cromático musical

Herramienta pedagógica institucional, no una propiedad física de las notas.

| Nota | Cifrado | Color | Hex usado en el explorador (v171) |
| --- | --- | --- | --- |
| DO | C | rojo | `#E5312B` |
| RE | D | naranja | `#F07C1B` |
| MI | E | amarillo | `#F2C41B` |
| FA | F | verde | `#3FAE4A` |
| SOL | G | celeste | `#3FB6E8` |
| LA | A | índigo | `#4B4FC4` |
| SI | B | violeta | `#9B4FD1` |

- **Fuente única (obligatoria, orden AMA-ML-06):** en la plataforma, los colores de nota están solo en `NCOL` y su letra accesible en `NTXT` (negra; blanca sobre LA y SI; contraste ≥ 4,5:1). Todo componente nuevo los lee de ahí (`nc()`, `ntx()`); no se copian valores. Toda lámina nueva usa exactamente estos 7 colores para las notas.
- **Otras funciones:** grados, digitaciones, extremidades, voces y funciones armónicas no son colores de nota. Hoy algunos conservan tonos parecidos a la paleta antigua; una paleta propia para ellos es una propuesta futura (G1-17), no vigente.
- **Nunca solo color:** toda nota lleva también su nombre o su letra; los grados llevan su número.
- **Sostenidos y bemoles:** en escalas van en negro; en acordes, la nota conserva el color de su natural con el ♯ o ♭ al lado (v161).
- **Batería:** el color es por extremidad (D rojo, I azul, PD verde, PI morado).
- **Cifrado:** M mayúscula = mayor, m minúscula = menor, solo en la clase donde se presentan (`acordes_cm.js`).
- **Retiro del color:** Nivel 1 con color completo; Nivel 2 con fragmentos sin color; Nivel 3 hasta la partitura convencional. El calendario de cada carrera está en su `MAPA.md`.
- **Carreras sin altura de nota** (batería), o asignaturas sin notas (Audio Técnica, Nivel 4): no usan el código por nota. Si necesitan colores, se definen en su ficha de `CLAUDE.md` §5, siempre con texto o forma además del color.

## 3. Tipografía

- Títulos: Cormorant Garamond (600).
- Texto: Jost (400 a 600), mínimo 16 px en el teléfono.
- El tamaño de letra del estudiante (A / A+ / A++) escala toda la plataforma; ningún diseño nuevo puede romperse en A++ a 375 px.

## 4. Láminas

- Fondo oscuro con gradiente cálido; diagramas en SVG o componentes programados.
- Diagramas de acordes, partituras, tablaturas y digitaciones: **nunca** con imágenes generadas por IA sin verificación nota por nota.
- Las fotos o ilustraciones semirrealistas (ChatGPT, fotos del director) solo para contexto: instrumento, postura, manos. Sin texto dentro de la imagen.
- Peso objetivo: menos de 150 KB por lámina; las fotos van en JPG o WebP, no dentro del SVG.
- Cada lámina lleva un texto alternativo que describe lo que enseña, y una leyenda debajo (IMGTX).

## 5. Anatomía instrumental (no negociable)

- Guitarra: 6 cuerdas y 6 clavijas. Las cuerdas se cuentan de la 1.ª (MI aguda) a la 6.ª (MI grave).
- Piano: grupos de 2 y 3 teclas negras; el DO central es la tecla blanca a la izquierda del grupo de 2 negras.
- Bajo principal: 5 cuerdas y 5 clavijas (SI, MI, LA, RE, SOL). El bajo de 4 se explica como variante.
- Marcadores del diapasón en los trastes 3, 5, 7, 9, 12 (doble), 15, 17, 19 y 21.
- Toda lámina que muestre manos o mástil se revisa contra una foto real antes de publicarse.

## 6. Componentes en pantalla

- Botones de al menos 44 × 44 px, con foco visible (contorno dorado).
- Sin desplazamiento horizontal a 375 px; el botón «Volver» siempre visible.
- Respetar `prefers-reduced-motion`.
- Inicio mínimo y lenguaje sencillo: «clase», no «lección».
- Diseño apropiado para todas las edades: atractivo y cálido, sin infantilizar. Los textos grandes y los contrastes altos ayudan también a los adultos mayores.

## 7. Video · AMA Digital Music Classroom

- Formato 16:9 a 1920 × 1080, fondo `#0B0907`; énfasis en dorado `#F2A31B` y señalización pedagógica en rojo `#E5312B` (§1).
- Sin avatares ni cámara: voz de ElevenLabs, láminas, animaciones y sonido.
- Entrada de 4 s y cierre de 5 s con el logo y la frase: «Ahora lee la clase y practica conmigo. ¡Aprende, practica, disfruta y vive la música!».
- Subtítulos en español; pausas marcadas para practicar.
- Las láminas verticales se reducen o se recorren con paneo; nunca se deforman.
