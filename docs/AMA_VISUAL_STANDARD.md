# Estándar visual AMA

Actualizado: 2026-11-29. Base: Prompt Maestro §8–§10 y la muestra de diseño aprobada (https://claude.ai/artifact/GVzLMqKAZURQGmST6e4Teh, fuentes en `contenido/diseno/muestra/`).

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
| Resaltado de guiones y video | `#E5312B` | — |

Regla: usar siempre las variables CSS en código nuevo, nunca colores sueltos (hallazgo B3).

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

- **Nunca solo color:** toda nota lleva también su nombre o su letra; los grados llevan su número.
- **Sostenidos y bemoles:** en escalas van en negro; en acordes, la nota conserva el color de su natural con el ♯ o ♭ al lado (v161).
- **Batería:** el color es por extremidad (D rojo, I azul, PD verde, PI morado).
- **Cifrado:** M mayúscula = mayor, m minúscula = menor, solo en la clase donde se presentan (`acordes_cm.js`).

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
- Bajo principal: 5 cuerdas y 5 clavijas (SI, MI, LA, RE, SOL). El bajo de 4 se explica como variante.
- Marcadores del diapasón en los trastes 3, 5, 7, 9, 12 (doble), 15, 17, 19 y 21.
- Toda lámina que muestre manos o mástil se revisa contra una foto real antes de publicarse.

## 6. Componentes en pantalla

- Botones de al menos 44 × 44 px, con foco visible (contorno dorado).
- Sin desplazamiento horizontal a 375 px; el botón «Volver» siempre visible.
- Respetar `prefers-reduced-motion`.
- Inicio mínimo y lenguaje sencillo: «clase», no «lección».

## 7. Video · AMA Digital Music Classroom

- Formato 16:9 a 1920 × 1080, fondo `#0B0907`, resaltado `#E5312B`.
- Sin avatares ni cámara: voz de ElevenLabs, láminas, animaciones y sonido.
- Entrada de 4 s y cierre de 5 s con el logo y la frase: «Ahora lee la clase y practica conmigo. ¡Aprende, practica, disfruta y vive la música!».
- Subtítulos en español; pausas marcadas para practicar.
- Las láminas verticales se reducen o se recorren con paneo; nunca se deforman.
