# Control de calidad AMA

Actualizado: 2026-12-02 · plataforma v182 (bloque T-1). Base: Prompt Maestro §12 y §14, y el principio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR (`CLAUDE.md` §2).

Vale para todas las carreras, asignaturas y niveles, presentes y futuros. La Skill `/ama-validar` aplica este documento paso a paso, y `/ama-auditar` lo usa para diagnosticar. Las comprobaciones propias de cada carrera (por ejemplo, la salud vocal en canto o las citas RVR1960 en el Nivel 4) están en la ficha de `CLAUDE.md` §5.

## 1. Estados de una funcionalidad

| Estado | Significa | Quién lo da |
| --- | --- | --- |
| **Propuesta** | Está descrita en una orden con criterios de aceptación | Claude |
| **Desarrollada** | El código o recurso existe en el repositorio | Claude |
| **Probada** | Pasó las pruebas de la sección 3 y quedó registrada | Claude, con evidencia |
| **Aprobada** | El director la revisó en su teléfono y la aceptó | Solo el director |

Nunca se declara «probada» una prueba que no se ejecutó, ni «aprobada» sin la palabra del director.

**Resultado de cada criterio o prueba** (se informa siempre uno de estos cuatro, con su evidencia):

| Resultado | Significa |
| --- | --- |
| **Cumple** | Se ejecutó y pasó. Se anota la evidencia verificable: archivo y línea, medición, captura o salida del comando |
| **Fallida** | Se ejecutó y no pasó. Se anota qué falló y dónde |
| **Pendiente** | Aplica, pero no se ejecutó (por ejemplo, el sonido en el teléfono real). Se dice quién la hará |
| **No aplica** | El criterio no corresponde a lo revisado. Se dice por qué |

Una funcionalidad solo pasa a «Probada» si ningún criterio que aplica quedó «Fallido» o «Pendiente» sin explicar.

## 2. Lista de verificación por clase

Una clase no está terminada hasta cumplir todo:

1. **Exactitud:**
   - **Carreras de instrumento:** notas, figuras, compases, claves, intervalos, escalas, acordes, tablaturas, digitaciones, afinaciones y frecuencias.
   - **Audio Técnica:** datos técnicos y seguridad.
   - **Música e IA:** todo lo producido con IA se verifica.
   - **Nivel 4:** el texto y las citas RVR1960 coinciden exactamente con lo que entregó el director, sin nada inventado.
2. **Anatomía:** 6 cuerdas y 6 clavijas (guitarra); 5 y 5 (bajo); manos y posturas correctas.
3. **Correspondencia:** lo que dice el texto, lo que muestra la lámina y lo que suena son lo mismo.
4. **Calidad pedagógica:** un objetivo claro, lenguaje sencillo, una idea por diapositiva, y además:
   - profundidad y claridad de las explicaciones (que alcancen para hacer lo que pide la clase);
   - progresión: un paso nuevo, apoyado en lo anterior;
   - correspondencia entre teoría y práctica;
   - ejemplos visuales y sonoros de lo que se enseña;
   - ejercicios progresivos, de lo fácil a lo difícil;
   - continuidad con la clase anterior y la siguiente, con el nivel y, en el Nivel 1, con la teoría común de las otras carreras.

   La cantidad de palabras **no** es por sí sola un indicador de calidad: una clase corta puede estar completa y una larga puede estar incompleta.

   **Los 10 aspectos de calidad pedagógica** (definidos por el director en SMI-07, 2026-12-02). Toda auditoría pedagógica los informa uno por uno, además de los 14 criterios:
   1. exactitud de la teoría musical (criterio 1);
   2. profundidad y claridad de las explicaciones;
   3. progresión del aprendizaje;
   4. adecuación al nivel y a la edad del estudiante (criterio 12);
   5. correspondencia entre teoría y práctica;
   6. ejemplos visuales y sonoros;
   7. ejercicios progresivos;
   8. evaluación de competencias (criterio 10);
   9. accesibilidad y funcionamiento en dispositivos móviles (criterios 7 y 8);
   10. continuidad entre clases, niveles y carreras.
5. **Identidad:** paleta y código cromático de `AMA_VISUAL_STANDARD.md`; nunca solo color.
6. **Interactivos:** cada componente suena o responde de verdad, no es solo un dibujo.
7. **Accesibilidad:** texto alternativo, teclado (Tab y Enter), foco visible, A++ sin cortes.
8. **Dispositivos:** 375 px sin desplazamiento horizontal; escritorio; conexión lenta.
9. **Rendimiento:** láminas de menos de 150 KB; sin errores de consola.
10. **Aprendizaje:** la misión o evaluación exige logro demostrado (evaluación de competencias), no tiempo en la plataforma.
11. **Principio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR:** la clase (y su video) cubre los cuatro momentos según su objetivo; ninguna demostración sin imagen que la muestre ni explicación sin práctica posterior. Si un momento no corresponde (por ejemplo, ESCUCHAR en una clase del Nivel 4 sin contenido sonoro), se anota «No aplica» con su motivo.
12. **Edades:** el lenguaje y el tono sirven a niños, jóvenes, adultos y adultos mayores, sin infantilizar; la dificultad corresponde al nivel del estudiante.
13. **Ficha de la carrera:** se cumplen las reglas propias de su sección en `CLAUDE.md` §5. Si la carrera aún no tiene ficha, se aplican las generales y se avisa al director.
14. **Respaldo:** todo original sustituido o retirado está en `contenido/respaldo/` o en el historial de Git, y anotado en la bitácora.

**Protección audiovisual** (`CLAUDE.md` §3.1, obligatoria en toda validación, además de los 14 criterios): se comprueba con evidencia (diferencias de Git y sumas de verificación) que no cambió ningún video, guion, locución, audio, lámina usada en un video ni recurso de `ama-production-system`. Un cambio sin autorización expresa del director es «Fallida» y bloquea la publicación.

En los **videos del paso «Ver»** se aplican además los controles del sistema de producción (`ama-production-system`): inspección sonora y mezcla (Protocolo AMA Motion & Sound §3 y §4, `scripts/inspect_voice.mjs`), control pedagógico del principio (§6, `scripts/audit/pedagogia.mjs`) y control técnico del archivo (`scripts/audit/probe_media.js`). El control visual de los videos se hace con la identidad de `AMA_VISUAL_STANDARD.md` §7 y el Protocolo §1; todavía no tiene un script ni un documento propio (dependencia pendiente).

## 3. Pruebas antes de publicar una versión

1. Construir con el script `subir_*.js` sobre `publicada/plataforma.html` y comprobar que se repite igual (idempotente).
2. Comparar la versión nueva con la anterior: solo debe cambiar lo que pide la orden.
3. Abrir la copia local a 375 px y en escritorio: recorrido de la clase como estudiante nuevo, consola sin errores.
4. Pruebas propias de la orden (por ejemplo, frecuencias exactas, estados de una misión).
5. Revisar que las demás carreras no cambiaron y que ningún recurso audiovisual cambió (`CLAUDE.md` §3.1).
6. **Antes de publicar, leer la versión viva del artifact** y confirmar que es igual a `publicada/plataforma.html`: otra sesión también publica.
7. Publicar, guardar la versión nueva en `publicada/plataforma.html` y hacer commit en el mismo paso (regla A1).

**Copia local con el envoltorio de claude.ai:** la plataforma publicada se sirve dentro de un envoltorio que agrega `[hidden]:not([hidden=until-found i]){display:none!important}`. Al probar `publicada/plataforma.html` en una copia local hay que agregar ese envoltorio; sin él, el cuadro de comentarios `#opi` tapa la pantalla (hallazgo G1-11).

**Lo que Claude no puede probar:** el sonido y el tacto en un teléfono real y el guardado con cuenta de estudiante. Eso lo prueba el director, y la funcionalidad queda en «probada» hasta su aprobación.

### 3.1 Revisión directa del director (protocolo permanente, 2026-12-02)

En toda intervención futura, la candidata se entrega en la **copia privada de prueba** con el Modo de Revisión del Director:

1. Escribir `contenido/plataforma/revision/vNNN.json` con un punto por cada elemento modificado: `id`, `titulo`, `ruta` (carrera · nivel · clase · sección), `clase` (clave), `paso` (0 Ver … 4 Entregar), y si aplica `modo` (botón del interactivo), `sel` (elemento a mostrar), `fz` (2 = A++) y `revisar` (lo que hay que comprobar).
2. Construir la copia: `node contenido/plataforma/preparar_revision.js <candidata.html> <copia.html> contenido/plataforma/revision/vNNN.json`. Nunca sobre `publicada/` ni en el artifact oficial.
3. Probar en local: el panel abre solo; «Ir ▶» llega a cada punto sin completar clases anteriores; ◀ ▶; «Marcar revisado» se recuerda; `#rev-N`; teclado (Tab, Enter, Escape); botones de 44 px; 375 px; consola sin errores; la copia sin el bloque `ama-revision` es idéntica a la candidata.
4. Publicar la copia de prueba sin capacidades y entregar su enlace con la lista de puntos.
5. La versión oficial se construye siempre desde la candidata limpia, nunca desde la copia de revisión.

El modo no cambia la progresión, las evaluaciones, el guardado de los estudiantes ni la plataforma oficial, y respeta `CLAUDE.md` §3.1.

**Aprobado por el director el 2026-12-02 como procedimiento institucional permanente.** Antes de publicar una versión oficial se comprueba que no contiene el modo (sin `ama-revision`, `REVDIR` ni `rv-pill`, y con el candado original de las clases).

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
| 2026-11-30 | AMA-ML-09 | candidata (sin publicar) | Clase 4: posiciones activas, notas, digitación, Hz y sonido | Solo 1,0 · 1,1 · 1,3; MI 329,63 · FA 349,23 · SOL 392,00 Hz (MIDI 64, 65, 67); dedos 1 y 3; sin número de octava | Probada |
| 2026-11-30 | AMA-ML-09 | candidata (sin publicar) | Clase 4: ayudas, secuencia, Encuentra la nota (10 preguntas, primer intento, sin repetir seguidas), teclado y lector | Correctas; 9/10 logrado, 7/10 no; sin bloqueos; Practicar, Prueba y Entregar iguales a v174 | Probada |
| 2026-11-30 | AMA-ML-09 | candidata (sin publicar) | Clase 3 (regresión): 36 posiciones, cuerdas al aire, ayudas; `viFB`/`viMark` sin opciones; 375 px, A++, consola | Sin cambios; idéntico; sin errores | Probada |
| 2026-11-30 | AMA-ML-09 | candidata | Teléfono real del director (vista previa) | 8 de 8 pruebas satisfactorias | Aprobada |
| 2026-11-30 | AMA-ML-10 | candidata (sin publicar) | Clase 6: posiciones, notas, dedos, Hz y sonido | Solo 2,0 · 2,1 · 2,3; SI 246,94 · DO 261,63 · RE 293,66 Hz (MIDI 59, 60, 62); dedos 1 y 3 | Probada |
| 2026-11-30 | AMA-ML-10 | candidata (sin publicar) | Clase 6: ayudas, secuencia SI–DO–RE–DO–SI, Encuentra la nota (sin nombres, colores ni dedos), teclado, lector, 375 px, A++, consola | Correctas; 9/10 logrado y 7/10 no; sin bloqueos; Practicar, Prueba y Entregar iguales a v174 | Probada |
| 2026-11-30 | AMA-ML-10 | candidata (sin publicar) | Regresión clases 3 y 4 | Sin cambios | Probada |
| 2026-11-30 | AMA-ML-10 | candidata | Teléfono real del director (vista previa) | 8 de 8 pruebas satisfactorias | Aprobada |
| 2026-11-30 | AMA-ML-11 | candidata (sin publicar) | Clase 7: 6 posiciones, notas, Hz, sonido y flechas entre cuerdas | SI 246,94 · DO 261,63 · RE 293,66 · MI 329,63 · FA 349,23 · SOL 392,00 Hz (MIDI 59–67) | Probada |
| 2026-11-30 | AMA-ML-11 | candidata (sin publicar) | Clase 7: Encuentra la nota y Escucha y encuentra (referencia y misteriosa, texto sin revelar, sin nombres ni dedos) | 8/10 y 9/10 logrados; la referencia suena antes | Probada |
| 2026-11-30 | AMA-ML-11 | candidata (sin publicar) | Clase 7: Lee y toca (12 notas de la lámina; con error, sin error y con ayuda de nombres) y Escuchar la lectura | Solo se logra sin errores y sin ayuda; la lectura suena en orden | Probada |
| 2026-11-30 | AMA-ML-11 | candidata (sin publicar) | Clase 7: Practicar, Prueba y Entregar; 375 px, A++, consola. Regresión clases 3, 4 y 6 | Iguales a v174; sin desplazamiento de página (con A++ el mástil se desliza dentro de su caja); sin errores; 3, 4 y 6 sin cambios (Practicar de la clase 4 varía al azar también en v174) | Probada |
| 2026-11-30 | AMA-ML-11 | candidata | Teléfono real del director (vista previa) | 10 de 10 pruebas satisfactorias | Aprobada |
| 2026-12-01 | AMA-ML-12 | v175 | Candidata reconstruida desde v174 igual a la validada; versión viva frente a `publicada/plataforma.html`; reglas de la base | Idénticas; 20 reglas conservadas | Probada |
| 2026-11-30 | AMA-ML-11A | candidata (sin publicar) | N1_cuerdas_1y2: plicas, compases y tablatura; reproducción de Lee y toca | Lámina correcta (4+4+4+4); reproducción sincronizada (MI blanca, DO redonda); 12 notas en el mismo orden; sin errores | Probada |
| 2026-12-02 | AMA-C03-03 | Video C03 final | Máster `AMA_G_N1_C03_FINAL_1080p.mp4`: 1920×1080 16:9, 30 fps, 13 266/13 266 fotogramas, 7:22,2; AAC 48 kHz; −16,0 LUFS, −2,4 dBTP; subtítulos idénticos a V2; regresión C01 L08 idéntica píxel a píxel | Correcto | Aprobada (V2 por el director) |
| 2026-12-02 | SMI-06.1 | — | Invocación de las 4 Skills en la misma sesión que las editó | Cargaron la versión anterior; los archivos en disco son los de `8b5249b` | Pendiente (sesión nueva) |
| 2026-12-02 | SMI-06 | — | Repetición de las 4 pruebas de SMI-05 con las Skills corregidas (ver informe SMI-06) | Ver filas siguientes | Probada |
| 2026-12-02 | SMI-04 | — | Integración en `main`: avance directo `ffba214..0ac3475` sin force; solo 3 documentos de `docs/`; `index.html`, `afinador.html` e `img/` sin cambios; workflow «Publicar sitio» | Éxito; página pública y plataforma (v175) sin cambios | Probada |
| 2026-12-02 | SMI-01 y SMI-04 | — | Revisión del director | Aprobación formal | Aprobada |
| 2026-12-02 | SMI-04 | — | Avance directo de la carpeta principal y de la rama de trabajo a `ffba214`; `clases de piano/` y `videos/` comparados con sha256 antes y después | Sin conflictos; recursos locales idénticos | Probada |
| 2026-12-02 | SMI-04 | v175 | `publicada/plataforma.html` en el commit `c4b6eeb` («Plataforma v175») con el mástil de las clases 4, 6 y 7; versión viva no consultada (no se publicó) | Correcto | Probada |
| 2026-12-02 | SMI-04 | — | `CLAUDE.md`, 4 Skills (nombre y descripción) y 11 documentos de `docs/` presentes; principio en `CLAUDE.md` §2 y en la lista §2 punto 11 | Correcto | Probada |
| 2026-11-29 | SMI-01 | — | Las 4 Skills tienen nombre y descripción válidos, y `.claude/skills/` no está ignorado por Git | Correcto | Probada |
| 2026-11-29 | SMI-01 | — | Los enlaces de `CLAUDE.md` a `docs/` y a las rutas de contenido existen | Correcto | Probada |
| 2026-11-29 | SMI-01 | — | La unión con `main` no tiene conflictos (prueba en seco) y no cambia la página pública ni la plataforma | Correcto | Probada |
| 2026-12-02 | G1-OIDO | candidata v176 (sin publicar) | Generación con `subir_oido.js`: control con el `oido.js` de v175 = v175 byte a byte; dos corridas iguales; diferencia con v175 solo en `odTipo` | Idempotente; cambio mínimo | Probada |
| 2026-12-02 | G1-OIDO | candidata v176 | Cobertura de `odTipo` en las 5 carreras (v175 frente a v176) | Guitarra 36/36 (antes 0/36); piano, bajo, batería y canto 144/144 sin diferencias; claves antiguas sin cambio | Probada |
| 2026-12-02 | G1-OIDO | candidata v176 | Paso Practicar de las 180 clases a 375 px | «Entreno mi oído» en 180/180 (v175: 144/180); sin desplazamiento horizontal; consola sin errores | Probada |
| 2026-12-02 | G1-OIDO | candidata v176 | Correspondencia: tipo de ejercicio por mes en las 36 clases de guitarra | Igual a la teoría común (piano): altura, dirección, nota o acorde, tono o semitono, mayor o menor, reposo, intervalos, séptimas, grados | Probada |
| 2026-12-02 | G1-OIDO | candidata v176 | Ronda completa en las clases 5, 13 y 36: sonido, respuestas correctas e incorrectas, retroalimentación, 5 preguntas, guardado y «mejor resultado» al volver | Sonidos generados (Web Audio); ✓/✗ con texto; resultado guardado en `S.oc` | Probada (falta oírlo en un teléfono) |
| 2026-12-02 | G1-OIDO | candidata v176 | Teclado, foco, botones, A++ y movimiento | Tab llega a ▶ Escuchar; Enter suena y responde; foco visible (2 px); botones de 50–52 px; A++ sin elementos fuera; sin animaciones | Probada |
| 2026-12-02 | G1-OIDO | candidata v176 | Protección audiovisual | Sin cambios en láminas, `*_img`, fotos del video C02 (SHA-1 iguales), guiones ni `ama-production-system` | Probada |
| 2026-12-02 | G1-OIDO | v175 viva | Versión viva frente a `publicada/plataforma.html` | Idénticas (solo cambia el envoltorio) | Probada |
| 2026-12-02 | G1-OIDO | candidata v176 (regenerada desde `07a0a64`, idéntica) | Una pregunta en **cada una** de las 36 clases de guitarra: suena, acepta la respuesta, muestra ✓ con explicación y habilita «Siguiente» | 36/36 sin fallas; tipo por mes: altura (1–4), dirección (5–8), nota o acorde (9–12), tono o semitono (13–16), mayor o menor (17–20), reposo (21–24), intervalos (25–28), séptimas (29–32), grados (33–36); consola sin errores | Probada |
| 2026-12-02 | G1-OIDO | copia de prueba (artifact independiente) | Página publicada frente a la candidata; capacidades; imágenes; plataforma oficial | Página idéntica byte a byte; sin capacidades (sin base de datos ni cuentas); 261 imágenes copiadas en el servidor desde la oficial; la oficial sigue en v175 (versión `1796088340-e1c4`, sin cambios) | Probada |
| 2026-12-02 | G1-OIDO | copia de prueba | Sonido real, retroalimentación y guardado en el teléfono del director (8 pruebas) | 8 de 8 satisfactorias | Aprobada (director) |
| 2026-12-02 | G1-OIDO | v176 | Antes de publicar: versión viva = `publicada/plataforma.html` (v175, `1796088340-e1c4`); v176 regenerada = candidata aprobada (SHA-256 `3b6490727e31dade…`); respaldo funcional de la v175 | Correcto | Probada |
| 2026-12-02 | G1-OIDO | v176 | Después de publicar: versión viva (`1796228646-ed6a`) idéntica a la v176 local; 262 archivos; 20 reglas de la base conservadas | Correcto | Aprobada |
| 2026-12-02 | SMI-08.3 | candidata v177 (sin publicar) | Clase 2 a 375 px y con A++: 11 pantallas, 17 imágenes (3 nuevas con texto alternativo y lista de texto), Practicar, Prueba (5 preguntas), consola | Sin fallas; sin desplazamiento horizontal; sin errores | Probada |
| 2026-12-02 | SMI-08.3 | candidata v177 | Generación repetible, otras 11 clases de guitarra iguales, `clase-2.md` igual a la plataforma; láminas nuevas de 115–128 KB | Correcto | Probada |
| 2026-12-02 | SMI-08.3 | candidata v177 | Protección audiovisual: `G1_accesorios`, `G1_pua`, `G1_capo`, `G1_correa` y fotos del video C02 sin cambios; producción `e0bc8cc` sin cambios | Correcto | Probada |
| 2026-12-02 | SMI-08.3 | copia de prueba v177 | Candidata regenerada desde `c8a1b37` = la probada; láminas publicadas = repositorio (SHA-256); guiones rev 16 sin cambios | Correcto | Probada |
| 2026-12-02 | SMI-08.3 | copia de prueba v177 | Revisión del director en su teléfono (7 pruebas) | 7 de 7 satisfactorias | Aprobada (director) |
| 2026-12-02 | SMI-08.3 | v177 | Después de publicar: versión viva (`1796231844-6338`) idéntica a la v177 local; láminas nuevas iguales al repositorio; láminas del video C02 sin cambios; 20 reglas conservadas; clase 2 a 375 px y A++ sin fallas, consola sin errores | Correcto | Aprobada |
| 2026-12-02 | G1-ALCANCE | candidata v178 (sin publicar) | Clases 8, 10 y 11: ausencia de contenido adelantado y práctica equivalente; diagramas E y A, escala de Do y notas del himno revisados | Correctos | Probada |
| 2026-12-02 | G1-ALCANCE | candidata v178 | Regresiones: Practicar de 180 clases (5 carreras) frente a v177; oído 180/180; clase 2 (v177); Nivel 2 clases 14, 20 y 21; estudiante nuevo sin clases marcadas | Solo cambian las clases 8, 10, 11, 14, 20 y 21; sin regresiones | Probada |
| 2026-12-02 | G1-ALCANCE | candidata v178 | 375 px y A++ en las clases 8, 10 y 11; errores de código; script repetible | Sin desbordes; 0 errores; idempotente | Probada |
| 2026-12-02 | G1-ALCANCE | candidata v178 | Protección audiovisual: suma conjunta de las láminas igual antes y después; guiones rev 16 sin menciones de lo retirado; producción `e0bc8cc` | Sin cambios | Probada |
| 2026-12-02 | G1-ALCANCE | copia de prueba v178 | Candidata regenerada desde `09f1f6f` = la probada; página publicada en la copia idéntica; ejercicios propios de las clases 8, 10 y 11 sin cambios | Correcto | Probada |
| 2026-12-02 | G1-ALCANCE | copia de prueba v178 | Revisión del director en su teléfono (8 pruebas) | 8 de 8 satisfactorias | Aprobada (director) |
| 2026-12-02 | G1-ALCANCE | v178 | Después de publicar: versión viva (`1796236980-814a`) idéntica a la candidata probada (SHA-256); 20 reglas conservadas; láminas de video y de la v177 con las mismas sumas | Correcto | Aprobada |
| 2026-12-02 | G1-HIMNO | candidata v179 (sin publicar) | Exactitud: melodía sonada frente a la lámina `N1_oda_alegria` (notas, alturas reales, dedos, figuras, compás de 4/4, tempo 60) | Igual nota por nota; duraciones 1,00 y 2,00 s | Probada |
| 2026-12-02 | G1-HIMNO | candidata v179 | Escucha y observa (completa, frases, compases, nota sola, pausa, seguir, detener, repetir, tempo); Lee y toca (error y logro); Interpreta en tiempo real (30/30 con logro; 26/30 sin logro, con compases a repasar); detener a mitad | Correcto | Probada |
| 2026-12-02 | G1-HIMNO | candidata v179 | Teclado, 375 px y A++ en las 4 modalidades; botones de 44 px; consola | Sin fallas; 0 errores | Probada |
| 2026-12-02 | G1-HIMNO | candidata v179 | Regresiones (360 pasos de 180 clases frente a v178; mástiles 3, 4, 6 y 7; oído; v177; v178) y protección audiovisual (suma de láminas, guiones rev 16, producción) | Solo cambia Practicar de la clase 8; sin cambios audiovisuales | Probada |
| 2026-12-02 | G1-HIMNO | copia de prueba v179 | Candidata regenerada desde `b18c489` = la probada; página publicada en la copia idéntica | Correcto | Probada |
| 2026-12-02 | G1-HIMNO | copia de prueba v179 | Revisión del director en su teléfono (sonido real, las tres modalidades, A++) | 9 pruebas pedagógicas satisfactorias (informe del director) | **Aprobada** (director) |
| 2026-12-02 | Revisión directa | copia de prueba v179 | Modo de Revisión: panel al abrir con 5 de 5 pendientes; «Ir» y ◀ ▶ llegan a los 5 puntos (clase 8, Practicar, modalidad y A++) sin clases hechas y sin candado; «Marcar revisado» se conserva al recargar; `#rev-4` y cambio a `#rev-2`; Tab/Enter/Escape; 0 botones < 44 px; 375 px; 0 errores; copia sin el bloque = candidata v179 | Correcto | Probada |
| 2026-12-02 | Revisión directa | copia de prueba v179 | Sistema de revisión directa en el teléfono del director | 5 pruebas satisfactorias (informe del director) | **Aprobada** (director) |
| 2026-12-02 | G1-HIMNO | v179 publicada | Viva antes = v178 local; v179 regenerada = probada (idempotente); viva después = `publicada/`; sin rastros del Modo de Revisión; candado original de clases; 20 reglas de la base conservadas | Correcto | Aprobada (director) |
| 2026-12-02 | G1-C11-PREP | candidata v180 | Exactitud: notas de las cuerdas 3 a 5 (MIDI y Hz), escala sonada y sus tiempos, T/S, acordes y golpes ↓/↑ | Correctos frente a las láminas `N1_escala_do` y `N1_rasgueo` | Probada |
| 2026-12-02 | G1-C11-PREP | candidata v180 | Modalidades: Encuentra la nota, Escucha y observa (pausa, seguir, detener), Lee y toca, Interpreta de la escala y del rasgueo (logro, bloqueo de tempo, compases por repasar) | Funcionan según su criterio de logro | Probada |
| 2026-12-02 | G1-C11-PREP | candidata v180 | Teclado (Tab, Enter, flechas ↓ ↑), 375 px y A++ en los tres componentes, botones de 44 px, consola | Sin fallas tras corregir el ancho de los botones de rasgueo; 0 errores | Probada |
| 2026-12-02 | G1-C11-PREP | candidata v180 | Regresiones (360 pasos de 180 clases frente a v179; himno de la clase 8; oído; v177 y v178) y protección audiovisual (suma de láminas `09fb45363311`, producción `e0bc8cc`) | Solo cambia Practicar de la clase 11; láminas y producción iguales | Probada |
| 2026-12-02 | Revisión directa | copia de prueba v180 | 7 puntos: cada uno abre la clase 11, Practicar, la modalidad y el tamaño de letra correctos, sin clases hechas; ◀ ▶; marcar revisado y recargar; `#rev-N`; 0 errores; copia sin el bloque = candidata | Correcto | Probada |
| 2026-12-02 | G1-C11-PREP | copia de prueba v180 | Revisión del director en su teléfono | — | Pendiente (director) |
| 2026-12-02 | G1-07 | candidata v180 | Las 7 lecturas de ritmo sonadas (notas, duraciones, clics y acentos) frente a las láminas; Interpreta con vuelta perfecta y con toques en silencio y de más | Correcto; logros y errores como se esperaba | Probada |
| 2026-12-02 | G1-06 | candidata v180 | Em, EM, Am, A y D: notas completas, nota por nota, comparar, dedos y ✕ frente a las láminas; teclado | Correcto | Probada |
| 2026-12-02 | G1-RETOS | candidata v180 | Desafíos de las clases 5 (10/10), 7 (12/12) y 9 (8/8) y evidencia en la entrega (texto y recuadro) | Correcto | Probada |
| 2026-12-02 | G1-EXPLICA y G1-C11-PREP | candidata v180 | Textos de las clases 4, 7, 9 y 12; rasgueo de la clase 10 antes de la canción (32 golpes, solo ↓) | Correcto | Probada |
| 2026-12-02 | SMI-09 | candidata v180 | Regresión de 360 pasos frente a v179; oído 180/180; 375 px y A++ en las clases del bloque; botones de 44 px en los componentes nuevos; consola; suma de láminas y producción | Solo cambian las clases del bloque; 0 errores; láminas y producción iguales | Probada |
| 2026-12-02 | Revisión directa | copia de prueba v180 | 24 puntos en 5 grupos abren su clase, paso, modalidad y tamaño; aprobar, observación (se conserva al recargar) e informe copiable; vista previa de la entrega | Correcto | Probada |
| 2026-12-02 | SMI-09 | copia de prueba v180 | Revisión del director | El director aprobó la candidata y su publicación | **Aprobada** (director) |
| 2026-12-02 | SMI-09 | v180 publicada | Viva antes = v179 local; v180 regenerada = probada; viva después = `publicada/`; sin rastros del Modo de Revisión; candado original; 20 reglas de la base conservadas | Correcto | Aprobada (director) |
| 2026-12-02 | G1-29 | candidata v181 | Cualidades sonadas frente a la tabla de la clase 3; juego «¿Cuál fue?» con ronda perfecta y con errores; teclado | Correcto | Probada |
| 2026-12-02 | G1-28 | candidata v181 | Interpreto de las clases 1, 2 y 4; desafíos 2 (15/15) y 4 (10/10) y su evidencia en la entrega | Correcto | Probada |
| 2026-12-02 | Bloque G-1 | candidata v181 | Regresión de 360 pasos frente a v180; A++ y 375 px; consola; láminas y producción; revisión directa 7/7 | Solo cambian las clases 1 a 4; 0 errores | Probada |
| 2026-12-02 | Bloque G-1 | copia de prueba v181 | Revisión del director | El director aprobó la v181 | **Aprobada** (director) |
| 2026-12-02 | Bloque G-1 | v181 publicada | Viva antes = v180 local; v181 regenerada = probada; viva después = `publicada/`; sin rastros del Modo de Revisión; candado original; 20 reglas conservadas | Correcto | Aprobada (director) |
| 2026-12-02 | T-01 | candidata v182 | Botones de menos de 44 px en los pasos 1 a 4 de las 180 clases; navegación por puntos y «Siguiente»; A++ | 0 botones pequeños; navegación correcta; sin desbordes | Probada |
| 2026-12-02 | G1-21 | candidata v182 | Evidencia en la entrega de 5 carreras; marca «Ya grabé» guardada y en el texto; «Mi portafolio» | Correcto | Probada |
| 2026-12-02 | Bloque T-1 | candidata v182 | Regresión de 360 pasos frente a v181; consola; láminas y producción; revisión directa 6/6 | Sin cambios de texto; 0 errores | Probada |
| 2026-12-02 | Bloque T-1 | copia de prueba v182 | Revisión del director | El director autorizó publicar la v182 | **Aprobada** (director) |
| 2026-12-02 | Bloque T-1 | v182 publicada | Viva antes = v181 local; v182 regenerada = probada; viva después = `publicada/`; sin rastros del Modo de Revisión; candado original; 20 reglas conservadas | Correcto | Aprobada (director) |
| 2026-12-02 | G-2 | candidata v183 | Escalas (Sol, La menor, Mi menor, pentatónica), 20 acordes, rasgueo patrón 3 y vals, Desafío c20 | Notas y tiempos correctos; 48/48 | Probada |
| 2026-12-02 | P-1 | candidata v183 | Teclado (DO RE MI, cinco dedos, himno, escala), toque en teclas, ritmos con piano, Desafíos c7 y himno | Correcto; 10/10 y 30/30 | Probada |
| 2026-12-02 | Bloques G-2 y P-1 | candidata v183 | Regresión de 360 pasos frente a v182; A++ y 375 px; consola; láminas y producción; script repetible; revisión directa 22/22 | Solo cambian las clases del bloque; 0 errores | Probada |
| 2026-12-02 | Bloques G-2 y P-1 | copia de prueba v183 | Revisión del director (8 pruebas representativas) | Satisfactorias | **Aprobada** (director) |
| 2026-12-02 | Bloques G-2 y P-1 | v183 publicada | Viva antes = v182 local; v183 regenerada = probada; viva después = `publicada/`; sin rastros del Modo de Revisión; candados originales; 20 reglas conservadas | Correcto | Aprobada (director) |
| 2026-12-02 | G-3 | candidata v184 | Rasgueos c23 (10 a 14) y c30 (15 a 19): golpes, dinámicas, apagado, tresillo; Estudio en Do (melodía y 24 notas) | Notas, tiempos y dinámicas correctos | Probada |
| 2026-12-02 | P-2 | candidata v184 | Cualidades piano (8 sonidos, ronda 10/10); acordes C F G, tríadas de Do, I–IV–V7 en Do, Sol y Fa con bajo; patrones 1–3; escala de Sol; rondas de oído (10/10 y 7/10 con fallos) | Correcto; guitarra c3 igual | Probada |
| 2026-12-02 | Bloques G-3 y P-2 | candidata v184 | Regresión de 360 pasos frente a v183; A, A+ y A++ a 375 px; botones de 44 px; consola; láminas y producción; script repetible; revisión directa 14/14 | Solo cambian las clases del bloque (y el número al azar de oído en la clase 1); 0 desbordes; 0 errores | Probada |
| 2026-12-02 | Bloques G-3 y P-2 | copia de prueba v184 | Revisión del director | El director aprobó y autorizó publicar la v184 | **Aprobada** (director) |
| 2026-12-02 | Bloques G-3 y P-2 | v184 publicada | Viva antes = v183 local; v184 regenerada = probada; viva después = `publicada/`; sin rastros del Modo de Revisión; 20 reglas conservadas | Correcto | Aprobada (director) |
| 2026-12-03 | J-1 | candidata v185 | Mástil de bajo en 10 clases: 5 cuerdas, nota y altura real de cada posición, cuerdas al aire, escala de Do subiendo y bajando, «Encuentra la nota» 10/10, dedos «3/4» | Correcto | Probada |
| 2026-12-03 | B-1 | candidata v185 | «Interpreta»: 8 de 8 a tiempo con golpes exactos, 0 de 8 sin tocar, Detener; evaluación de batería c12 y bajo c8/c12 sin secciones ajenas | Correcto | Probada |
| 2026-12-03 | C-1 | candidata v185 | Solfeo con notas e iluminación; micrófono con audio de prueba DO4: DO ✓, RE ↓, MI ↓; afinador «DO4 · Justa · 261,6 Hz»; micrófono apagado al terminar | Correcto | Probada |
| 2026-12-03 | Bloques J-1, B-1 y C-1 | candidata v185 | Regresión de 360 pasos frente a v184 (solo cambian bajo, batería y canto, más el número de oído aleatorio de cada clase 1); A, A+ y A++ a 375 px en las 108 clases; botones de 44 px; consola; láminas y producción; script repetible; 108 `.md` iguales a la plataforma; revisión directa 21/21 | 0 desbordes, 0 errores | Probada |
| 2026-12-03 | Bloques J-1, B-1 y C-1 | copia de prueba v185 | Revisión del director: diez pruebas desde su teléfono, incluido el reconocimiento de afinación con voz humana real | Satisfactorias; aprobó y autorizó publicar | **Aprobada** (director) |
| 2026-12-03 | Bloques J-1, B-1 y C-1 | v185 publicada | Viva antes = v184 local; v185 regenerada = probada (byte a byte); viva después contiene la v185; sin rastros del Modo de Revisión; 20 reglas conservadas | Correcto | Aprobada (director) |
| 2026-12-03 | SMI-10 | v186 | Clase 10 de guitarra: `[[mastil-c10p]]` en el paso 2, suena DO-RE-MI-FA-SOL-LA (48-57), «Encuentra la nota» 10/10 con estado propio; clase 11 sin cambios | Correcto | Probada |
| 2026-12-03 | SMI-10 | v186 | Canto c13, c18, c22, c29 y c31: 7 tarjetas con notas visibles, «Escucha» y ▶ que ilumina la nota | Correcto | Probada |
| 2026-12-03 | SMI-10 | v186 | Regresión de 360 pasos contra v185 | Solo cambian las clases previstas; 0 errores | Probada |
| 2026-12-03 | SMI-10 | v186 | 375 px con A y A++; botones ≥ 44 px | 0 desbordes | Probada |
| 2026-12-03 | SMI-10 | v186 | Bajo, batería y canto (prueba funcional de v185) sobre v186 | Todo correcto | Probada |
| 2026-12-03 | SMI-10 | v186 | Laboratorio: afinador de bajo con SI (5.ª), texto del afinador; micrófono negado, retirado a mitad y al cambiar de vista | Correcto, se apaga y avisa | Probada |
| 2026-12-03 | SMI-10 | v186 | Auditoría de las 180 clases (video, oído, sonido, interactivo, preguntas, evidencia, texto alternativo) | 180/180 | Probada |
| 2026-12-03 | SMI-10 | v186 | Registro, ingreso, recuperación de acceso y permisos con cuentas reales | No ejecutable sin cuentas reales | Pendiente |
| 2026-12-03 | SMI-11 | v186 | Reconstrucción dos veces (`subir_mastil.js` → `subir_smi10.js`) | Idéntica (sha256 `49fcad45…`) e igual a la candidata probada | Probada |
| 2026-12-03 | SMI-11 | v186 | Versión viva antes de publicar = `publicada/plataforma.html` (v185) | Igual, sin el envoltorio del artifact | Probada |
| 2026-12-03 | SMI-11 | v186 | Publicación oficial `1796278599-2aae` sin `capabilities` | 20 reglas conservadas; la viva es igual a la v186; sin Modo de Revisión | Aprobada (director, SMI-11) |
| 2026-12-03 | SMI-12 | v187 candidata | Piano: evaluación en clases 8, 12, 16, 24, 32 y 36; comparación con v186 | Solo cambian esas 6 clases | Probada |
| 2026-12-03 | SMI-12 | v187 candidata | AMA Audio Lab: 14 herramientas, seguridad de volumen, 375 px, A++, detener al salir | 0 errores | Probada (sin altavoz real) |
| 2026-12-03 | SMI-12 | v187 candidata | 13 semanas con demostración nueva y 3 retos de evaluación | 16/16 | Probada |
| 2026-12-03 | SMI-12 | v187 candidata | Modo de Revisión: 39 puntos navegan, panel, aprobar, observación e informe | 39/39 | Probada |
| 2026-12-03 | SMI-12 | v187 candidata | Escucha real en teléfono con audífonos | Hecha por el director | Probada |
| 2026-12-03 | SMI-12 | v187 | Reconstrucción dos veces (`subir_piano_eval.js` → `subir_audiolab.js`) | Idéntica (sha256 `af2017db…`) e igual a la candidata probada | Probada |
| 2026-12-03 | SMI-12 | v187 | Versión viva antes de publicar = `publicada/plataforma.html` (v186) | Igual, sin el envoltorio del artifact | Probada |
| 2026-12-03 | SMI-12 | v187 | Publicación oficial `1796302529-f4ea` sin `capabilities` | 20 reglas conservadas; la viva es igual a la v187; sin Modo de Revisión | Aprobada (director, SMI-12) |
| 2026-12-03 | SMI-12 | v187 | Copia `contenido/audio-tecnica/` = plataforma | Coincide (36 módulos, 207 temas, 211 lecciones) | Probada |
| 2026-12-03 | SMI-13 | v187 | Diez pruebas representativas del director desde su teléfono, incluida la validación sonora del AMA Audio Lab | Satisfactorias | Aprobada (director, SMI-13) |
| 2026-12-07 | SMI-13 B | v188 cand. + copia de revisión | Red bloqueada y sin base de datos; 24 clases a 375 px; 8 herramientas; H05; capa solo en la copia; `localStorage`; consola; comparación con v187 | Sin desbordes; 19 ⚠️; nada guardado; 0 errores; solo cambia lo autorizado | Desarrollada (pendiente Control C y aprobación del director) |
| 2026-12-07 | SMI-13 C | v188 cand. + copia de revisión | Base simulada y cuenta ficticia, red bloqueada: regresión de 24 clases, teclado, etiquetas, voz, H05 completo (150 casos/600 respuestas), privacidad y descarga, contraste, A++, carga con CPU ×4, citas en la capa, pruebas .05 | Sin regresiones; 1 defecto de etiquetas corregido; 0 fallos H05; nada guardado de lo escrito; 0 citas nuevas; 17/17 | Desarrollada · probada en local; falta teléfono real y aprobación del director |
| 2026-12-07 | SMI-13 D | v188 copia privada | Validación del director en su teléfono: 9 puntos del panel (nombre, C21, Centro, H01–H08, H05, enlaces por clase, capa, A++, otras carreras y Audio Lab) | 9/9 satisfactorias, sin observaciones | Aprobada (director, cierre SMI-13); no publicada como oficial |
| 2026-12-14 | AMA-EXP-10.2.4 | v189 oficial | Versión viva previa = v188 del repositorio; respaldo de la v188 con SHA256SUMS; v189 = candidata probada en AMA-EXP-10.2.3, byte a byte (b27f5fbf…), solo agrega líneas (134), sin Modo de Revisión; panel `#opi` oculto: el visor real aplica `[hidden]{display:none!important}` y la navegación responde; 10 vistas + clase a 375 px en v188 y v189 sin diferencias y sin errores; después de publicar: viva = `publicada/plataforma.html`, 265 archivos, 20 reglas, datos de `n4plan` presentes | Correcto, 0 errores, sin regresiones | Publicada (aprobada por el director) |
| 2026-12-14 | AMA-EXP-10.4.6 | v191 candidata consolidada (cee5b00a…), copia privada versión 8 | §3 pasos 1–6 y §3.1: construcción repetible e idéntica; regresión v190 ↔ v191 (solo se agregan los 14 mástiles de bajo; sonido, metrónomos y vistas idénticos); núcleo 496/496; `pruebas_j5` 235/235 vigente (mismo SHA); otras carreras y recursos audiovisuales sin cambios; versión viva oficial = `publicada/` (v190); copia de revisión sin el bloque = candidata. Detalle: `docs/informes/AMA-EXP-10.4.6.md` | Aprobación del director pendiente |
| 2026-12-15 | AMA-EXP-10.5.3 | candidata local (8aedb173bb10e06b…) y paquete AMA_GLOSSARY_EDITORIAL_BASE_V01.zip (e9dc3d546acd48fc…) | `pruebas_diccionario.js` 131/131 (agrega denominación y claves de clasificación) · paquete: SHA256SUMS verificado, definiciones idénticas a la v191, 40 términos válidos con el esquema JSON, mapas copiados sin cambios | Desarrollada · probada; no publicada |
| 2026-12-15 | AMA-EXP-10.5.2 | candidata v192 (5ac3c67f8175e160…), copia privada de prueba | `pruebas_diccionario.js` 130/130: GLOSS idéntico a la v191 (40) · Vocabulario de la lección idéntico en 217 clases · estructura y ids · búsqueda igual a la v191 con y sin tildes · filtros categoría/carrera · láminas publicadas y no protegidas · sin audio antes de un toque · un solo sonido a la vez · Practicar abre la vista · Music Start con la misma búsqueda · 375 px con A/A+/A++ · controles ≥ 44 px y en orden de Tab · consola limpia. Copia de revisión sin errores. Pendiente: prueba del director en teléfono (sonido y tacto) | Aprobada por el director (2026-12-15) |
| 2026-12-15 | AMA-EXP-10.4.8 | v191 oficial (cee5b00a…) | Comprobaciones del director en teléfono real (5/5, sonido y tacto) · versión viva previa = v190 · respaldo v190 verificado por SHA256 · reconstrucción desde fa1c1fb = candidata aprobada · sin Modo de Revisión · versión publicada = `publicada/plataforma.html` · 20 reglas conservadas. Sin repetir las pruebas automatizadas de 10.4.6 (mismo SHA) | Aprobada por el director |
| 2026-12-14 | AMA-EXP-10.4.5 | v191 candidata, copia privada versión 8 | `pruebas_j5.js` 235/235: afinación B0–E1–A1–D2–G2; 5 cuerdas × trastes 0–15 = `AMA.mus` (altura, Hz, nombre, escrita = sonora + 12); 14 mástiles nuevos: posiciones = configuración, cada toque suena su altura, «Se escribe … · suena …», nombres y colores oficiales, N3 empieza sin nombres, secuencias ascendentes, «Encuentra la nota» exacta (c9) y en cualquier cuerda (c22); 10 clases a 375 px y A++ sin desborde, botones ≥ 44 px, desplazamiento a la zona, Tab/Enter y foco visible; 0 errores. Regresión frente a la versión 7: 21 vistas y 32 mástiles anteriores, 0 diferencias. Copia de revisión: cada mástil aparece en el paso «Leer» de su clase; consola sin errores de la plataforma (404 solo del servidor local de prueba) | Aprobación del director pendiente |
| 2026-12-14 | AMA-EXP-10.4.4.1 | v191 candidata, copia privada versión 7 | `pruebas_pulso.js`: ronda completa igual a la v190; ronda abandonada cancelada sin guardar ni cambiar 'arp'; resultado anterior conservado; ronda nueva al volver; regreso rápido sin corte por temporizador viejo; Music Start y Music Journey con estado igual al salir; `regresion_metro.js` (Laboratorio y Práctica) igual y en silencio al salir; 0 errores | Correcto | Probada (aprobación del director pendiente) |
| 2026-12-14 | AMA-EXP-10.4.4 | v191 candidata (núcleo + metrónomos), copia privada versión 6 | `regresion_metro.js`: 7 metrónomos con mismos sonidos y tiempos que la v190; señal real después de salir: silencio en Práctica, clase, mástil, Laboratorio y batería; rasgueo y ritmo sin golpes nuevos (solo se apaga la última nota). `pruebas_metro_bpm.js`: 40–200, ±5, 500 ms a 120 BPM, puntos sincronizados, uno a la vez, detención al salir. `regresion_f1.js` 21 comparaciones 0 diferencias; `regresion_f2.js` 63 valores idénticos; `pruebas_nucleo.js` 496/496; carga de `metronomo.js` sin efectos; script idempotente; `publicada/plataforma.html` sin cambios | Correcto, 0 errores | Probada (aprobación del director pendiente) |
| 2026-12-14 | AMA-EXP-10.4.3-F2 | v191 candidata (núcleo F0 + F1 + F2), copia privada versión 5 | `pruebas_nucleo.js` 496/496 (modo compatible: un solo contexto; sin gesto no suena); `pruebas_f1.js` 8/8; `regresion_f1.js` con F2: 21 comparaciones, 0 diferencias, 0 errores; `regresion_f2.js`: contextos 0 al cargar y 1 tras tocar (igual que la v190), `AC()` = `AMA.son.contexto()`, secuencia de 63 valores sonoros idéntica; script idempotente; `publicada/plataforma.html` sin cambios | Correcto, 0 diferencias | Probada (aprobación del director pendiente) |
| 2026-12-14 | AMA-EXP-10.4.3-F1 | v191 candidata (núcleo F0 + F1), copia privada versión 4 | `pruebas_f1.js` en cada paso: `lbF`, `LBN`, `SCN`, `viName`, `NCOL`, `NTXT` idénticos al original de MIDI −24 a 140; script idempotente; `regresion_f1.js` 375 px: 21 comparaciones de HTML, 32 mástiles sin error, 0 diferencias, 0 errores de consola en ambas; el archivo baja 260 bytes; `pruebas_nucleo.js` sigue en 492/492; `publicada/plataforma.html` sin cambios | Correcto, 0 diferencias | Probada (aprobación del director pendiente) |
| 2026-12-14 | AMA-EXP-10.4.3-F0 | v191 candidata (núcleo musical F0), copia privada versión 3 | `pruebas_nucleo.js`: 88 notas La0–Do8 (frecuencia idéntica a `lbF`, inversa exacta, nombres en todas las grafías, color), notas fuera del piano, tablas iguales a SN, CN, LBN, SCN, NCOL, NTXT y a la tabla de batería PZ, colores presentes en el estándar visual, afinaciones de guitarra y bajo de 4 y 5 cuerdas iguales a `viOpen`, altura escrita y sonora sin doble octava (igual que la partitura), enarmonía, instrumento ficticio sin tocar el núcleo, tablas protegidas, sin gesto no hay audio. Carga sin efectos (sandbox): 0 audio, 0 datos, 0 pantalla, 0 temporizadores, solo el global `AMA`. Navegador 375 px, v190 frente a candidata: misma captura, mismo texto, 632 nodos, 0 contextos de sonido, mismas escrituras propias de la app ('arp'), 0 errores. Script idempotente; solo agrega 144 líneas; `publicada/plataforma.html` sin cambios (6601313ee1377235…) | Correcto: 492/492, 0 errores | Probada (aprobación del director pendiente) |
| 2026-12-14 | AMA-EXP-10.3.3 | v190 candidata (Music Journey J1), copia privada | Solo agrega líneas (152, 0 borradas) a la v189; script idempotente; 375 px: 5 pantallas sin botones menores de 44 px ni desborde, también en A++; Tab y Enter con foco en el título; bienvenida exacta; entrada oculta antes del ingreso y en modo infantil; exploración con piloto, pulso e instrumento virtual; `S` igual al salir, 0 llamadas de sincronización, solo se escriben 'amaMJ' y la restauración de 'arp'; 'amaMJ' sin números ni aciertos; datos separados por estudiante; sin errores de consola; copia de revisión con panel y 7 puntos; colección `prog` vacía en la copia; `publicada/plataforma.html` sin cambios (b27f5fbf…) | Correcto, 0 errores | Aprobada por el director como copia de prueba (2026-12-14); no publicada |
| 2026-12-14 | AMA-EXP-10.3.4 | v190 candidata (Music Journey J1 + J2), copia privada versión 2 | Construida desde la v189 con el mismo script (idempotente; igual al reaplicarlo sobre la v190 J1); regresión de J1 sin cambios (bienvenida exacta, `S` igual al salir, 0 sincronizaciones, modo infantil, datos por estudiante, 375 px y A++, 0 errores); J2 con datos simulados solo en el navegador de prueba: plan guardado en 'amaMJ'; logros: sin evaluación = En camino o Aún sin evidencia; evaluación sin vínculo `cm` = nunca Demostrada; con `cm` y Logrado = Demostrada solo esa competencia; con `cm` y En proceso = En camino; evidencias en sus 5 grupos; evolución solo con fechas; pantallas 5–8 sin botones menores de 44 px ni desborde, también en A++; copia de revisión con 11 puntos; `publicada/plataforma.html` sin cambios | Correcto, 0 errores | Aprobada por el director como copia de prueba (2026-12-14); no publicada |
| 2026-12-14 | AMA-EXP-10.3.5 | v190 oficial | Versión viva previa = v189 del repositorio; respaldo de la v189 con SHA256SUMS; v190 = candidata probada en AMA-EXP-10.3.3 y 10.3.4 (6601313e…), solo agrega líneas (244), sin Modo de Revisión; 13 vistas (Inicio, Clases, Práctica, Biblioteca, Perfil, Laboratorio, Pistas, Instrumento virtual, Music Start, Portafolio, Ubicación, clase y estado) a 375 px en v189 y v190 sin diferencias y sin errores; después de publicar: viva = `publicada/plataforma.html`, Music Start y Music Journey presentes, 265 archivos, 20 reglas, datos de `n4plan` presentes | Correcto, 0 errores, sin regresiones | Publicada (aprobada por el director) |
| 2026-12-14 | AMA-EXP-10.2.3 | v189 candidata (AMA Music Start, copia privada https://claude.ai/artifact/BPYwRy68gyqybQryNL7PL2) | 375 px sin red ni base: tarjeta en Inicio (oculta en modo infantil); puerta con 6 espacios y 25 min; 4 momentos por espacio; botones ≥ 44 px, sin desborde, A++, Tab + Enter con foco visible, texto alternativo; Canto con láminas, afinador y aviso de salud; instrumento virtual y afinador con «Volver a Music Start»; el estado del estudiante (`S` y `arp`) queda idéntico al salir después de responder en descubre y pregunta-sonido; 0 llamadas a la sincronización con `prog`; visitas separadas por estudiante; la ubicación sale del modo sin efectos; idempotencia del script; la oficial sin cambios (sha 82e07f86…); base propia de la copia vacía (`prog`) | Correcto, 0 errores de consola | Probada (aprobación del director pendiente) |
| 2026-12-14 | AMA-RI-06 | v188 oficial | Integridad (reconstrucción + revisión = copia aprobada el 2026-12-07, byte a byte), idempotencia, versión viva previa = v187, diferencias solo en el Nivel 4, 6 vistas a 375 px sin red ni base, Centro con y sin acceso, consola; versión viva después de publicar = `publicada/plataforma.html`, sin Modo de Revisión | Correcto, 0 errores | Probada (aprobación del director pendiente) |
