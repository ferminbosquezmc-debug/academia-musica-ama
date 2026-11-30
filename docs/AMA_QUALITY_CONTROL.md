# Control de calidad AMA

Actualizado: 2026-11-29. Base: Prompt Maestro §12 y §14.

Vale para todas las carreras, asignaturas y niveles, presentes y futuros. La Skill `/ama-validar` aplica este documento paso a paso, y `/ama-auditar` lo usa para diagnosticar. Las comprobaciones propias de cada carrera (por ejemplo, la salud vocal en canto o las citas RVR1960 en el Nivel 4) están en la ficha de `CLAUDE.md` §5.

## 1. Estados de una funcionalidad

| Estado | Significa | Quién lo da |
| --- | --- | --- |
| **Propuesta** | Está descrita en una orden con criterios de aceptación | Claude |
| **Desarrollada** | El código o recurso existe en el repositorio | Claude |
| **Probada** | Pasó las pruebas de la sección 3 y quedó registrada | Claude, con evidencia |
| **Aprobada** | El director la revisó en su teléfono y la aceptó | Solo el director |

Nunca se declara «probada» una prueba que no se ejecutó, ni «aprobada» sin la palabra del director.

## 2. Lista de verificación por clase

Una clase no está terminada hasta cumplir todo:

1. **Exactitud:**
   - **Carreras de instrumento:** notas, figuras, compases, claves, intervalos, escalas, acordes, tablaturas, digitaciones, afinaciones y frecuencias.
   - **Audio Técnica:** datos técnicos y seguridad.
   - **Música e IA:** todo lo producido con IA se verifica.
   - **Nivel 4:** el texto y las citas RVR1960 coinciden exactamente con lo que entregó el director, sin nada inventado.
2. **Anatomía:** 6 cuerdas y 6 clavijas (guitarra); 5 y 5 (bajo); manos y posturas correctas.
3. **Correspondencia:** lo que dice el texto, lo que muestra la lámina y lo que suena son lo mismo.
4. **Claridad pedagógica:** un objetivo claro, lenguaje sencillo, una idea por diapositiva.
5. **Identidad:** paleta y código cromático de `AMA_VISUAL_STANDARD.md`; nunca solo color.
6. **Interactivos:** cada componente suena o responde de verdad, no es solo un dibujo.
7. **Accesibilidad:** texto alternativo, teclado (Tab y Enter), foco visible, A++ sin cortes.
8. **Dispositivos:** 375 px sin desplazamiento horizontal; escritorio; conexión lenta.
9. **Rendimiento:** láminas de menos de 150 KB; sin errores de consola.
10. **Aprendizaje:** la misión o evaluación exige logro demostrado, no tiempo en la plataforma.
11. **Edades:** el lenguaje y el tono sirven a niños, jóvenes, adultos y adultos mayores, sin infantilizar.
12. **Ficha de la carrera:** se cumplen las reglas propias de su sección en `CLAUDE.md` §5. Si la carrera aún no tiene ficha, se aplican las generales y se avisa al director.
13. **Respaldo:** todo original sustituido o retirado está en `contenido/respaldo/` o en el historial de Git, y anotado en la bitácora.

## 3. Pruebas antes de publicar una versión

1. Construir con el script `subir_*.js` sobre `publicada/plataforma.html` y comprobar que se repite igual (idempotente).
2. Comparar la versión nueva con la anterior: solo debe cambiar lo que pide la orden.
3. Abrir la copia local a 375 px y en escritorio: recorrido de la clase como estudiante nuevo, consola sin errores.
4. Pruebas propias de la orden (por ejemplo, frecuencias exactas, estados de una misión).
5. Revisar que las demás carreras no cambiaron.
6. **Antes de publicar, leer la versión viva del artifact** y confirmar que es igual a `publicada/plataforma.html`: otra sesión también publica.
7. Publicar, guardar la versión nueva en `publicada/plataforma.html` y hacer commit en el mismo paso (regla A1).

**Copia local con el envoltorio de claude.ai:** la plataforma publicada se sirve dentro de un envoltorio que agrega `[hidden]:not([hidden=until-found i]){display:none!important}`. Al probar `publicada/plataforma.html` en una copia local hay que agregar ese envoltorio; sin él, el cuadro de comentarios `#opi` tapa la pantalla (hallazgo G1-11).

**Lo que Claude no puede probar:** el sonido y el tacto en un teléfono real y el guardado con cuenta de estudiante. Eso lo prueba el director, y la funcionalidad queda en «probada» hasta su aprobación.

## 4. Registro de pruebas

| Fecha | Orden | Versión | Prueba | Resultado | Estado |
| --- | --- | --- | --- | --- | --- |
| 2026-11-29 | G1-C01-PILOTO | v171 | Frecuencias del explorador (DO4 261,63 Hz … DO5 523,25 Hz) | Correctas en los 8 grados | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | 375 px y A++ | Sin desplazamiento horizontal | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | Misión con 8/10 en grados y 5/5 en ¿Qué suena? | Se marca sola y queda guardada | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | Pregunta con sonido: sin escuchar, acierto y error | Respuestas y explicación correctas | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | Consola y comparación con v170 | Sin errores; solo cambió la clase 1 de guitarra | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | Teléfono real del director | El director informó el 2026-11-30 que sus seis pruebas fueron satisfactorias | Probada en teléfono; aprobación pendiente |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | candidata (sin publicar) | Causa del cuadro de comentarios: misma página con y sin el envoltorio de claude.ai | Sin envoltorio tapa la pantalla; con envoltorio queda oculto, abre y cierra bien. La versión viva es idéntica a `publicada/plataforma.html` | Probada |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | candidata (sin publicar) | `subir_piloto.js` corrido dos veces | Resultado idéntico (idempotente) | Probada |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | candidata (sin publicar) | Comparación con v171 | Solo cambia el bloque de `piloto.js` (22 líneas); las otras clases y carreras no cambian | Probada |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | candidata (sin publicar) | Clases 1 de las 5 carreras y 210 clases N1, pasos 1 a 3, v171 frente a candidata | Iguales, salvo el explorador de guitarra. Las diferencias del paso 2 son del Juego de los grados (azar): también aparecen entre dos cargas de v171 | Probada |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | candidata (sin publicar) | Contraste del botón encendido en los 8 grados | Todos ≥ 4,5:1 (mínimo SI 4,74:1) | Probada |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | candidata (sin publicar) | Lector de pantalla al subir, bajar y «El 1 y el 8» | Un aviso al empezar y otro al terminar con las notas en orden; si se interrumpe con un toque, vuelve a anunciar la nota tocada | Probada |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | candidata (sin publicar) | `G1_grados.svg`: colores, notas en el pentagrama, contraste de etiquetas y peso | Colores del estándar; DO4 a DO5 correctos; etiquetas ≥ 4,37:1 en letra grande; 9 KB | Probada |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | candidata (sin publicar) | 375 px y escritorio, A y A++, teclado, foco visible, movimiento reducido y consola | Sin desplazamiento horizontal, foco de 3 px, sin movimiento, sin errores; las imágenes cargan y tienen texto alternativo | Probada |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | v172 | Versión viva sin cambios concurrentes antes de publicar; publicada con las 20 reglas de la base | Correcto (sin repetir pruebas: el componente no cambió desde la validación) | Probada |
| 2026-11-30 | G1-C01-PERFECCIONAMIENTO | v172 | Sonido y lector de pantalla en el teléfono real del director | — | Pendiente |
| 2026-11-30 | AMA-ML-01 | candidata → v173 | 36 posiciones (cuerdas 1–6, trastes 0–5), contra tabla independiente | 36/36: nota, cifrado, octava, Hz (MI2 82,41 … LA4 440,00), cuerda, traste y sonido | Probada |
| 2026-11-30 | AMA-ML-01 | candidata → v173 | Instrumento virtual: `viFB` y `viMark` sin opciones | Salida idéntica a v172 (guitarra, bajo 4 y 5, con y sin nombres) | Probada |
| 2026-11-30 | AMA-ML-01 | candidata → v173 | 375 px, A++, teclado y flechas, foco, lector, contraste, colores del estándar, consola | Sin desplazamiento de página (el mástil se desliza dentro de su caja); objetivos 48×44 px; contraste ≥ 4,5:1; sin errores | Probada |
| 2026-11-30 | AMA-ML-01 | candidata → v173 | Otras clases (pasos Leer y Prueba) y `subir_mastil.js` dos veces | Iguales salvo clase 3 (piano 11 varía al azar también en v172); idempotente | Probada |
| 2026-11-30 | AMA-ML-01 | candidata (vista previa) | Teléfono real del director | 8 de 8 pruebas satisfactorias, sin observaciones | Aprobada |
| 2026-11-30 | AMA-ML-01 | v173 | Versión viva frente a `publicada/plataforma.html`; reglas de la base | Idénticas; 20 reglas conservadas | Probada |
| 2026-11-30 | AMA-ML-05A | candidata (sin publicar) | Contraste de `NTXT` sobre los 7 colores | DO 4,81 · RE 7,60 · MI 12,69 · FA 7,36 · SOL 9,07 · LA 6,53 · SI 4,74 | Probada |
| 2026-11-30 | AMA-ML-05A | candidata (sin publicar) | Clases 1 y 3 de guitarra frente a v173 | Colores y letra calculados idénticos | Probada |
| 2026-11-30 | AMA-ML-05A | candidata (sin publicar) | 60 clases N1 × 3 pasos frente a v173 con la paleta nueva | Iguales: solo cambian los colores de nota (las clases 1 y 3 difieren en el código, no en el color) | Probada |
| 2026-11-30 | AMA-ML-05A | candidata (sin publicar) | Dedos, estados de evaluación, batería, Nivel 4; 375 px, A++, consola; scripts dos veces | Conservados; sin desplazamiento; sin errores; idempotente | Probada |
| 2026-11-30 | AMA-ML-05B | candidata (sin publicar) | 81 láminas: XML válido, encabezado, tamaño y número de elementos | 81/81 válidas; sin cambios de estructura; sin colores antiguos; segunda pasada sin cambios (idempotente) | Probada |
| 2026-11-30 | AMA-ML-05B | candidata (sin publicar) | Coherencia con NCOL/NTXT y contraste de etiquetas sobre color | Solo los 7 colores del estándar; letras < 4,5:1 ajustadas (225) | Probada |
| 2026-11-30 | AMA-ML-05B | candidata (sin publicar) | Revisión visual de muestra (P1_teclas_blancas, N1_cuerdas, J2_grados) | Misma composición y contenido; solo cambia el tono | Probada |
| 2026-11-30 | AMA-ML-05C | candidata (sin publicar) | 33 láminas mixtas: XML, estructura, idempotencia y revisión visual (P2_noche_de_paz, J2_arpmayor) | 33/33 válidas, estructura igual, segunda pasada sin cambios; notas con colores oficiales y grados con su color de función | Probada |
| 2026-11-30 | AMA-ML-06 | candidata v174 (sin publicar) | Conjunto: 256 imágenes citadas existen y abren; 60 clases N1 de las 5 carreras con 157 imágenes (todas cargan y tienen texto alternativo); 375 px y A++; consola; mástil 36/36 | Sin faltantes, sin errores, sin desplazamiento | Probada |
| 2026-11-30 | AMA-ML-06 | candidata v174 | Teléfono real del director (vista previa) | 9 de 9 pruebas, 5 carreras, sin observaciones | Aprobada |
| 2026-11-30 | AMA-ML-07 | v174 | Versión viva frente a `publicada/plataforma.html` y láminas de muestra; reglas de la base | Idénticas; 20 reglas conservadas | Probada |
| 2026-11-29 | SMI-01 | — | Las 4 Skills tienen nombre y descripción válidos, y `.claude/skills/` no está ignorado por Git | Correcto | Probada |
| 2026-11-29 | SMI-01 | — | Los enlaces de `CLAUDE.md` a `docs/` y a las rutas de contenido existen | Correcto | Probada |
| 2026-11-29 | SMI-01 | — | La unión con `main` no tiene conflictos (prueba en seco) y no cambia la página pública ni la plataforma | Correcto | Probada |
