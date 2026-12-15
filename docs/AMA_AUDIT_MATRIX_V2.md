# Matriz Maestra de Correcciones AMA · V2

Actualizada: 2026-12-15 (AMA-EXP-10.4.8: v191 oficial con AMA Music Lab, cierre de 10.4; AMA-EXP-10.3.5: v190 publicada con AMA Music Journey J1 y J2, «Demostrada» pendiente de SMI-15; AMA-EXP-10.2.4: v189 con AMA Music Start; AMA-RI-06: v188; AMA-RI-05: SMI-13 cerrada, Piano P01) · plataforma oficial v190 (respaldos: v189 en `contenido/respaldo/2026-12-14_v189_oficial/`, v188 en `contenido/respaldo/2026-12-14_v188_oficial/`, v187 en `contenido/respaldo/2026-12-14_v187_oficial/`)

**Origen.** No se encontró en el proyecto una «Matriz Maestra de Correcciones» anterior. Esta V2 se arma con:

- la Auditoría integral AMA del 2026-11-28 (hallazgos A, M y B): https://claude.ai/artifact/Q4vYh7A2yiebQZXWyYoo9F
- el diagnóstico de Guitarra Nivel 1 del 2026-11-29 (hallazgos G1): https://claude.ai/artifact/KS7DGsbxa3t6juukVWfNfw

Si el director tiene otra matriz, se integra aquí y se marca qué observaciones no correspondían a los archivos reales.

**Alcance:** toda la academia. Las filas de una carrera o asignatura se agregan aquí con su prefijo (G = guitarra, P = piano, J = bajo, B = batería, C = canto, AT = Audio Técnica, IA = Música e IA, N4 = Formación Ministerial). Para una carrera nueva se usa el prefijo que defina su ficha. Las auditorías se hacen con `/ama-auditar`.

**Cómo se usa.** Ninguna fila es infalible: antes de corregir, se verifica contra el archivo real. Toda corrección propuesta declara su impacto audiovisual (`CLAUDE.md` §3.1). Cada cambio de estado se anota en la bitácora de `AMA_EXECUTION_PLAN.md`.

Estados: **Pendiente** · **En curso** · **Resuelto** (publicado y comprobado) · **Decisión del director** (no se ejecuta sin su respuesta).

## 1. Auditoría integral 2026-11-28

| # | Prioridad | Hallazgo | Estado | Evidencia o siguiente paso |
| --- | --- | --- | --- | --- |
| A1 | Alto | La plataforma no estaba en el repositorio | Resuelto | `contenido/plataforma/publicada/plataforma.html`, se actualiza en cada versión (f3236d1) |
| A2 | Alto | Guardar y entregar exige cuenta de claude.ai e invitación | Decisión del director | Elegir el alojamiento definitivo antes de inscripciones masivas (fase 3) |
| A3 | Alto | Plataforma monolítica armada con parches | Pendiente | Separar datos, estilos y código (fase 3). Mitigación: módulos `*.js` con scripts `subir_*.js` repetibles |
| A4 | Alto | El paso «Ver» no tiene videos | En curso | Guitarra N1 clase 3: máster 1080p aprobado (V2, Release `AMA_G_N1_C03-final-9`, `ama-production-system`). Clase 1 de guitarra: sin video cargado (G1-15). 12 guiones de Guitarra N1 listos (https://claude.ai/artifact/44L5yheoKrQvdcGK4yNWXw); carpetas de producción en `videos/` (sin commit); clase 9 en prueba | · **Verificado (bloque T-1, 2026-12-02):** en la plataforma (v181, la misma que la copia local) ninguna de las 180 clases de instrumento define video: el paso «Ver» está oculto en todas y la clase empieza en «Leer». Los videos existentes (C03 aprobado) no están cargados. Cargar un video es una orden audiovisual aparte (`CLAUDE.md` §3.1)
| A5 | Alto | «Música e IA» anunciada y no dictada | Resuelto | Escondida en `index.html` hasta tenerla (f3236d1) |
| A6 | Alto | Docentes de relleno en la página pública | Resuelto | Sección escondida en comentarios hasta tener el equipo (f3236d1) |
| A7 | Alto | Premio «Acorde de Re» con Re–Fa–La | Resuelto | Re–Fa♯–La en `retos.js` (v162) |
| M1 | Medio | GitHub Pages publicaba todo el repositorio | Resuelto | `publicar.yml` solo sube `index.html`, `afinador.html` e `img/` |
| M2 | Medio | Láminas con foto muy pesadas (440–780 KB) | Mejorado | v165 las bajó a 120–210 KB. Quedan G13_rasgueo, G14_arpegio, N1_cuerdas y N1_que_es_acorde entre 180 y 210 KB |
| M3 | Medio | Canto más corto y 9 clases N2–N3 sin imagen | En curso | v170 sumó láminas a las clases 16, 17, 30 y 33. Las clases 24, 34 y 35 quedan con texto a propósito |
| M4 | Medio | El oído sin lugar fijo | Resuelto (v176, aprobado por el director el 2026-12-02) | v164 lo puso en las 180 clases, pero las 36 clases del Método Integral de guitarra (claves `…-cN`) lo perdieron: v175 lo mostraba en 144 de 180 (guitarra 0 de 36). G1-OIDO lo corrige: 180 de 180 (36/36 en guitarra, probado clase por clase); 8 de 8 pruebas del director en su teléfono. Publicado en v176 |
| M5 | Medio | Calendario de evaluaciones desigual | Resuelto | `evaluaciones.js` (v163) |
| M6 | Medio | Documento de competencias desactualizado | Resuelto | `MARCO_COMPETENCIAS.md` se genera desde la plataforma (v163) |
| M7 | Medio | Imágenes publicadas sin fuente en el repo | Resuelto | Guardadas en `contenido/plataforma/publicada/<carrera>/img/` |
| M8 | Medio | Sin prueba real con cuenta de estudiante | Pendiente | Prueba en teléfono real con cuenta de estudiante, cuando termine la carga de clases (sin estudiantes de prueba antes) |
| B1 | Bajo | El botón «?» tapa la última tarjeta a 375 px | Pendiente | Reservar espacio bajo la última tarjeta |
| B2 | Bajo | Guitarra y bajo comparten ícono | Pendiente | Íconos propios por instrumento |
| B3 | Bajo | Dos tonos de negro y de dorado | Pendiente | Unificar en las variables de `AMA_VISUAL_STANDARD.md` |
| B4 | Bajo | La inscripción no deja registro | Pendiente | Aviso de privacidad y registro (fase 3) |
| B5 | Bajo | Código del piloto (opiniones) oculto | Pendiente | Reactivar o quitar `#opi-fab{display:none!important}` en `recorrido.js` al cerrar el piloto |

## 2. Guitarra Nivel 1 · diagnóstico 2026-11-29

| # | Clase | Hallazgo | Clasificación | Estado |
| --- | --- | --- | --- | --- |
| G1-01 | 1 | Solo lectura en Observar; el estudiante no oye las notas | TRANSFORMAR → explorador de notas | Resuelto (v171) |
| G1-02 | 1 | Sin apertura que despierte el interés | CREAR → Descubrir con sonido | Resuelto (v171) |
| G1-03 | 1 | La consolidación no exige logro demostrado | CREAR → misión (8/10 grados y 5/5 ¿Qué suena?) | Resuelto (v171) |
| G1-04 | Todas | Sin control de tamaño de letra | CREAR → A / A+ / A++ en Mi perfil | Resuelto (v171) |
| G1-05 | 3, 4, 6, 7 | Cuerdas y notas como láminas fijas (N1_cuerdas, N1_cuerda1, N1_cuerda2, N1_cuerdas_1y2) | TRANSFORMAR → mástil interactivo reutilizable con el bajo | Resuelto: clases 3 (v173) y 4, 6 y 7 (v175) con el mástil interactivo, aprobadas por el director; láminas conservadas |
| G1-16 | Todas | La paleta compartida de la plataforma (`NCOL`, usada por `nc()`) no es la del estándar (`#FFD21F`, `#283593`…) | MEJORAR, con orden propia | Resuelto (v174, publicada y verificada): paleta única `NCOL`/`NTXT`; 114 láminas corregidas y 59 conservadas por no ser color de nota; inventario en `contenido/respaldo/2026-11-30_paleta-laminas/EXCEPCIONES.md`. Aprobado por el director |
| G1-17 | Todas | Grados, digitaciones y otras funciones pedagógicas usan tonos parecidos a la paleta antigua de notas | CREAR → paleta diferenciada para funciones | Propuesta futura del director (AMA-ML-06); no implementar sin orden |
| G1-18 | 7 | N1_cuerdas_1y2: se informó que el compás 2 del primer sistema sumaba 6 tiempos | Descartado (AMA-ML-11A) | No era un error de la lámina: el MI final tiene plica (blanca) y los 4 compases suman 4/4; el análisis anterior no vio la plica. La lámina no se modificó. Corregida la reproducción de Lee y toca (MI = 2 tiempos) |
| G1-06 | 9, 10, 11 (y 12) | Acordes como láminas fijas | TRANSFORMAR → diagrama que suena (acorde y nota por nota) | **Resuelto** (aprobado por el director y publicado en v180, 2026-12-02) · Desarrollada y probada (SMI-09, `acordes.js`, candidata v180): Em, EM, Am, A y D completos, nota por nota y «Comparar»; formas y dedos de las láminas; láminas sin cambios |
| G1-07 | 5, 6, 7 | Ritmos sin sonido sincronizado | TRANSFORMAR → ritmo con metrónomo | **Resuelto** (aprobado por el director y publicado en v180, 2026-12-02) · Desarrollada y probada (SMI-09, `ritmo.js`, candidata v180): las 5 láminas de ritmo suenan a 60 BPM con el 1 acentuado; Interpreta con logro en las clases 6 y 7 y en el Desafío de la 5 |
| G1-08 | 3 a 11 | Ningún interactivo dentro de la clase | MEJORAR → llevar instrumento virtual, metrónomo y partitura al paso donde se usan | Pendiente |
| G1-09 | 3 a 11 | 340–560 palabras frente a 940–1.116 de las clases 1 y 2 | MEJORAR → solo donde falte explicación | Pendiente |
| G1-10 | 1 | El afinador en la clase 1 | Descartado | La afinación no se enseña en el Nivel 1; complicaba la clase |
| G1-11 | Todas (copia local) | El cuadro de comentarios `#opi` tapa y oscurece la pantalla en la copia local, pero no en la plataforma publicada | CONSERVAR (no es un defecto publicado) | Causa encontrada (2026-11-30): el envoltorio de claude.ai agrega `[hidden]{display:none!important}`, que gana al estilo en línea `display:flex` de `comentarios.js:23`. La copia del repositorio no tiene ese envoltorio. Las pruebas locales deben agregarlo (`AMA_QUALITY_CONTROL.md` §3). No se modificó el componente |
| G1-12 | 1 (y clase 1 de piano, bajo, batería y canto, que comparten la lámina) | `G1_grados.svg` con 6 de 7 colores fuera del estándar | MEJORAR → colores de `AMA_VISUAL_STANDARD.md` §2 | Resuelto (v172, también en piano, bajo, batería y canto, autorizado). Original en `contenido/respaldo/2026-11-30_colores-estandar/` |
| G1-13 | 1 | Explorador: letra del botón encendido con poco contraste (LA 2,98:1, SI 4,10:1, DO 4,45:1) | MEJORAR → letra negra, blanca sobre LA y SI | Resuelto (v172, `piloto.js`). Ahora: DO 4,81 · RE 7,60 · MI 12,69 · FA 7,36 · SOL 9,07 · LA 6,53 · SI 4,74 |
| G1-14 | 1 | Explorador: el lector de pantalla anunciaba cada nota mientras sonaba la escala | MEJORAR → un aviso al empezar y uno al terminar con todas las notas | Resuelto (v172, `piloto.js`) |
| G1-19 | 5 (también 7 y 9) | Falta la sección «🎵 Interpreto» (formato de `CLAUDE.md` §4) | CREAR → pieza breve con lo de la clase | **Resuelto** (aprobado por el director y publicado en v180, 2026-12-02) · Desarrollada (SMI-09, G1-RETOS, candidata v180): «🎵 Interpreto · Desafío AMA» en las clases 5, 7 y 9, con las lecturas que ya tenía cada clase (ritmo de figuras, lectura en dos cuerdas, Em y EM en redondas). Siguen sin «🎵» las clases 1, 2 y 4 (G1-28) |
| G1-20 | 5 | La lámina `N1_figuras` muestra la corchea y los silencios, que el texto de la clase 5 no menciona (los silencios se enseñan en la clase 6) | MEJORAR → una línea de texto que la presente como repaso de la clase 2 | Confirmado, prioridad baja: es coherente con la tabla de figuras de la clase 2, pero el texto de la clase 5 no la explica. Pendiente de orden |
| G1-21 | Todas las clases de instrumento | «¿Lo logré?» es una autoevaluación y la entrega no pide evidencia de tocar con metrónomo | MEJORAR → evidencia breve de ejecución con metrónomo | **Resuelto en la plataforma** (publicado en v182, 2026-12-02) · Desarrollada y probada (desafíos de Guitarra N1 en v180–v181; todas las clases de instrumento en el bloque T-1, candidata v182): recuadro con grabación de 20–30 s y metrónomo, «Mi portafolio» y la marca «Ya grabé mi evidencia», que se agrega al texto de la entrega. Sin cambios en la base ni en sus reglas. Falta comprobar la revisión del docente con una cuenta (M8) |
| G1-15 | 1 | La clase 1 no tiene video en el paso «Ver» (la pestaña se oculta sola cuando no hay video) | Parte de A4 | Pendiente por decisión del director (2026-11-30): el guion está en Claude Docs según la bitácora; el video no está cargado en la plataforma. La auditoría del 2026-11-30 decía por error que la pestaña se veía |

| G1-22 | 2 | Correa, capotraste y púa: faltaba mostrar cada accesorio solo y puesto, los puntos de sujeción de la correa, dónde no va el capotraste (encima del traste ni sobre la cejuela) y el papel del pulgar y el índice con la púa | CREAR (complementaria) → láminas del director + tres pantallas, práctica y pregunta | Resuelto (v177, aprobado por el director el 2026-12-02 tras 7 de 7 pruebas en su teléfono): púa, capotraste y correa completados. Láminas del video C02 sin cambios |
| G1-23 | 8, 10 y 11 | Prácticas interactivas con contenido adelantado (SMI-07, H3): D.C./Fine/Coda y octava en las cuerdas 5–3 (clase 8); posiciones, «espejos» y Dm (clase 10); C, G, F con cejilla, escala de Sol mayor y Fa♯ (clase 11) | MEJORAR (G1-ALCANCE) → retirar de esas clases, reubicar en el Nivel 2 y poner prácticas equivalentes al nivel | Resuelto (v178, aprobado por el director el 2026-12-02 tras 8 de 8 pruebas en su teléfono). Lecciones retiradas conservadas y reubicadas en el Nivel 2 (clases 14, 20 y 21). «Leer la partitura» (D.C., Fine, Coda): ver G1-24 |
| G1-24 | — | La lección «Leer la partitura y tocar con claridad» (D.C., Fine, Coda, barra de repetición) no tiene clase del método que enseñe esas marcas | CONSERVAR como recurso pendiente de asignación curricular | Pendiente (decisión del director, 2026-12-02): conservada en la plataforma (`LD['0-0guitarra-9']`) sin mostrarse en ninguna clase; se asigna cuando el mapa curricular incluya esas marcas |
| G1-25 | 8 | El «Himno de la alegría» no sonaba en la clase (SMI-07, H2: ESCUCHAR fallido) y solo se practicaba con láminas | TRANSFORMAR (G1-HIMNO) → mástil interactivo con tres modalidades: escucha y observa, lee y toca, interpreta (con metrónomo y logro) | **Resuelto**: aprobado por el director el 2026-12-02 (9 pruebas pedagógicas en su teléfono) y publicado en v179. Láminas originales conservadas |
| G1-26 | 11 (y 10) | La escala de Do usa seis notas de las cuerdas 3.ª, 4.ª y 5.ª que ninguna clase anterior enseña; la escala y los rasgueos solo estaban en láminas; la clase 10 pide ↓ ↓ ↓ ↓ antes de que se enseñe | CREAR + TRANSFORMAR (G1-C11-PREP) | **Resuelto** (aprobado por el director y publicado en v180, 2026-12-02) · Desarrollada y probada (SMI-08.9 y cierre en SMI-09: el rasgueo hacia abajo explicado y con sonido en la clase 10, antes de «Paso a paso») |
| G1-27 | 4, 7, 9, 12 | Vacíos de explicación (SMI-07): el SOL encima del pentagrama (4), el ejercicio de la cuenta (7), afinar sin enseñarlo y «EM» frente a «E» de las clases 10 a 12 (9), paso «Leer» vacío (12) | CREAR (G1-EXPLICA, complementaria) | **Resuelto** (aprobado por el director y publicado en v180, 2026-12-02) · Desarrollada (SMI-09, candidata v180): solo texto nuevo, nada borrado; «EM» se conserva porque el guion de la clase 9 lo usa |
| G1-28 | 1, 2, 4 | Sin «🎵 Interpreto» (formato de la clase) | CREAR → pieza breve o desafío con lo de la clase | **Resuelto** (aprobado y publicado en v181, 2026-12-02) · Desarrollada y probada (bloque G-1, candidata v181): clase 1, la escala que canto; clase 2, Desafío de las figuras con el pulso (`ritmo.js`); clase 4, Desafío MI–FA–SOL–FA–MI de `N1_cuerda1` (`mastil-c4i`); evidencia en la entrega de 2 y 4 |
| G1-29 | 3 | Las cualidades del sonido (altura, duración, intensidad, timbre) no suenan (SMI-07, ESCUCHAR ◐) | CREAR → demostración sonora | **Resuelto** (aprobado y publicado en v181, 2026-12-02) · Desarrollada y probada (bloque G-1, `cualidades.js`, candidata v181): los ejemplos de la tabla suenan y el juego «¿Cuál fue?» pide 8 de 10. Lámina sin cambios |
| G1-30 | 11 | La clase 11 trae cinco temas nuevos (D, rasgueo, tablatura, seis notas nuevas y la escala) | Opción B aprobada (SMI-10): la clase 10 adelanta las seis notas con el mástil (`[[mastil-c10p]]`); la clase 11 y su video no cambian | **Publicado en v186** (aprobado por el director, SMI-11) |
| T-01 | Todas las carreras | Botones de menos de 44 px: puntos de las diapositivas (10 px), ←, «Siguiente» y «Ver todo» (40–42 px), números de las fotos (36 px), reproductor de batería (38 px) y «Ver respuestas» (26 px) | MEJORAR → altura mínima de 44 px | **Resuelto** (aprobado y publicado en v182, 2026-12-02) · Desarrollada y probada (bloque T-1, `t1.js`, candidata v182): 0 botones de menos de 44 px en los pasos 1 a 4 de las 180 clases; los puntos conservan su dibujo, con un área de 44 px en su propia fila. `diseno_n1.js` no se tocó |
| G2-01 | 20 (guitarra N2) | Con A++, el paso Practicar mide 399 px de ancho a 375 px (lo desborda un contenido de la clase, no «Entreno mi oído») | MEJORAR | Pendiente. Defecto previo: igual en v175 y en la candidata v176 (SMI-08.1) |

## 3. Sistema institucional

| # | Hallazgo | Estado | Evidencia |
| --- | --- | --- | --- |
| INST-01 | `CLAUDE.md` no tenía reglas propias de piano, batería, canto, Audio Técnica, Música e IA ni del Nivel 4 | Resuelto y aprobado por el director (2026-12-02) | `CLAUDE.md` §5, fichas 5.1 a 5.8 |
| INST-02 | No había Skills permanentes del proyecto | Resuelto y aprobado por el director (2026-12-02) | `.claude/skills/ama-auditar`, `ama-crear`, `ama-actualizar` y `ama-validar` |
| INST-03 | No había un mecanismo para que las carreras nuevas adopten los estándares | Resuelto y aprobado por el director (2026-12-02) | `CLAUDE.md` §0 (herencia automática) y §6 (ficha de carrera nueva) |
| INST-04 | No había una regla para respaldar los originales sustituidos o retirados | Resuelto y aprobado por el director (2026-12-02) | `CLAUDE.md` §3: `contenido/respaldo/<fecha>_<motivo>/`, nunca se borra |
| INST-05 | No había un principio pedagógico común para clases y videos | Resuelto (decisión del director, 2026-12-02) | MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR en `CLAUDE.md` §2, `AMA_QUALITY_CONTROL.md` §2 punto 11 y el plan de ejecución |
| INST-06 | Las 4 Skills no incluían el principio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR (SMI-05) | Resuelto en SMI-06, integrado en `main` (validación operativa pendiente) | Sección propia en `ama-auditar` §4 y en las otras tres Skills |
| INST-07 | `ama-validar` tenía 10 de los 14 criterios y el control de calidad repetía el número 11 (SMI-05) | Resuelto en SMI-06, integrado en `main` (validación operativa pendiente) | `ama-validar` §1; `AMA_QUALITY_CONTROL.md` §1 (cuatro resultados) y §2 (criterios 1 a 14) |
| INST-08 | Las Skills no citaban los seis documentos de AMA Music Lab ni el sistema de producción de videos (SMI-05) | Resuelto en SMI-06, integrado en `main` (validación operativa pendiente) | `ama-crear` §4 y §5; `ama-actualizar` §2; `ama-validar` §1 |
| INST-09 | El sistema de producción no tiene documento de storyboard ni control de calidad visual de videos | Pendiente (dependencia) | Registrado en `ama-crear` §5 y `AMA_QUALITY_CONTROL.md` §2; no se inventan especificaciones. Confirmado en SMI-07: `ama-production-system` (`e0bc8cc`) no tiene ninguno de los dos |
| INST-10 | SMI-06.1 (O1): la sesión no podía leer `ama-production-system` | Resuelto (SMI-07, autorizado por el director, solo lectura) | Clon de lectura en `e0bc8cc`: existen el Protocolo AMA Motion & Sound §1–§7, `pedagogia.mjs`, `inspect_voice.mjs`, `probe_media.js` y `CLASE_PLANTILLA.config.json` |
| INST-11 | Music Lab figura como «no implementada» (`AMA_MUSIC_LAB_MASTER.md` línea 2 y `CLAUDE.md` §0.4), pero su primer incremento ya está publicado: el mástil interactivo G1-MASTIL (`contenido/plataforma/mastil.js`, «Primer incremento de AMA Music Lab»), clases 3, 4, 6 y 7, v173 y v175, aprobado por el director | Decisión del director | Discrepancia confirmada. Propuesta: «Generación 1 en curso: mástil (G1-MASTIL) publicado; lo demás, propuesta». No se cambia el texto sin su «sí» |
| INST-12 | SMI-06.1 (O2): la fila de AMA Music Lab en `CLAUDE.md` §0.4 no tenía la sangría de la tabla | Resuelto (SMI-07) | Sangría corregida; el texto no cambió |
| INST-14 | No había una norma que protegiera los videos de las mejoras pedagógicas | Resuelto (SMI-07.1, decisión del director); validación operativa pendiente (INST-15) | `CLAUDE.md` §3.1; las 4 Skills; `AMA_QUALITY_CONTROL.md` §2 y §3; `AMA_EXECUTION_PLAN.md` §3 |
| INST-15 | Las Skills editadas en una sesión no se cargan hasta la sesión siguiente | Pendiente | Validar en una sesión nueva las Skills de SMI-07 y SMI-07.1 antes de declararlas operativas |
| INST-16 | `subir_diseno_n1.js` copia siempre láminas de `contenido/diseno/muestra/` a `contenido/plataforma/*_img/` (aunque no se use `--repo`). Al correrlo en SMI-08.1 reescribió 114 láminas (31 de guitarra) con versiones anteriores a correcciones como G1-16; el HTML generado no cambiaba | Pendiente (decisión del director) | Detectado y revertido con `git checkout` en el mismo paso; sumas de las fotos del video C02 verificadas. G1-OIDO usa `subir_oido.js`, que no escribe láminas. Propuesta: que la copia de láminas sea opcional y no pise archivos corregidos. **Impacto audiovisual:** el script puede tocar láminas de video; no se usa hasta corregirlo |
| INST-13 | SMI-06.1 (O3): «los 10 aspectos de calidad pedagógica» no estaban nombrados en ningún documento | Resuelto (SMI-07) | Lista del director en `AMA_QUALITY_CONTROL.md` §2 (criterio 4); referencia en `ama-auditar` §3 y `ama-validar` §1 |

## 4. Recursos de Guitarra Nivel 1 clasificados

- **CONSERVAR:** la estructura de la clase; las 4 fotos con números (clase 2); el Juego de los grados; ¿Qué suena?; Entreno mi oído; Canción con cifrado; las láminas de acordes N1 (Em, E, Am, A, D); los 12 guiones de video.
- **MEJORAR:** `G1_grados.svg` (colores, G1-12); el contraste y los avisos del explorador (G1-13 y G1-14); las láminas con foto de 180–210 KB; la extensión de las clases 3 a 11 donde falte explicación.
- **TRANSFORMAR:** las láminas de cuerdas, acordes y ritmo (G1-05 a G1-07).
- **SUSTITUIR:** ninguno.
- **RETIRAR:** ninguno.
- **CREAR:** el mástil interactivo; una misión por clase.
- **Láminas usadas en videos** (protegidas por `CLAUDE.md` §3.1; inventario de solo lectura del 2026-12-02 en `ama-production-system` `e0bc8cc`):
  - video C02: `G02_partes_guitarra.jpg`, `G03_postura.jpg`, `G04_mano_izquierda.jpg` y `G05_mano_derecha.jpg` (misma suma SHA-1 que en `contenido/plataforma/guitarra_img/`). Si la clase 2 necesita cambiarlas, se crea una versión independiente;
  - videos C01 y C03: láminas y escenas propias, sin láminas académicas compartidas;
  - **guiones de las 12 clases** («Guiones de video · Guitarra Nivel 1», Claude Docs, rev 16, consultado en lectura el 2026-12-02): cada guion nombra las láminas académicas de su clase. Entre ellas: `G1_grados`, `AMA_elementos`, `G1_accesorios`, `fig_*`, `N1_cualidades_sonido`, `N1_cuerdas`, `N1_pentagrama_basico`, `N1_cuerda1`, `N1_cuerda2`, `N1_cuerdas_1y2`, `N1_ritmo_*`, `N1_figuras`, `N1_arana`, `N1_compases`, `N1_oda_alegria`, `N1_que_es_acorde`, `N1_acorde_*`, `N1_semitonos`, `AMA_cifrado_letra`, `G13_rasgueo`, `N1_rasgueo`, `N1_tablatura`, `N1_escala_do` y `N1_acordes`. **Todas las láminas de Guitarra N1 se tratan como láminas de video:** no se sustituyen; si hace falta un cambio, se crea una versión independiente;
  - el guion de la clase 9 dice «EM es Em más el dedo 1»: cambiar el cifrado de la clase 9 tiene impacto audiovisual.

## 5. Auditoría general de la academia · SMI-09 (2026-12-02, solo lectura)

Recorrido automático de las 180 clases de instrumento en la candidata v180 (copia local), pasos «Leer» y «Practicar», a 375 px; Nivel 4 leído desde `contenido/nivel-4/`. No se modificó ninguna otra carrera.

**Comunes:** 0 imágenes faltantes · 0 imágenes sin texto alternativo · 0 errores de código · «Entreno mi oído» en 180 de 180 · el paso «Ver» no se pudo verificar en la copia local (los videos no se cargan allí: **PENDIENTE DE VERIFICACIÓN** en la plataforma, A4) · botones de menos de 44 px en las diapositivas (T-01).

| Carrera | Nivel | Palabras (mín–prom–máx) | Clases con interactivo de AMA Music Lab | Sin «🎵» | Sin «✏️» | Observaciones |
| --- | --- | --- | --- | --- | --- | --- |
| Guitarra | 1 | 544–895–1.936 | 12 de 12 (v180) | 1, 2, 4 | 8, 9, 12 (evaluaciones o sin ejercicio escrito) | Ver §2 y la auditoría final del bloque en `AMA_EXECUTION_PLAN.md` |
| Guitarra | 2 | 504–896–1.429 | 0 | 19, 20 | 16, 20, 24 | A++ desborda en las clases 15 (438 px) y 20 (399 px; G2-01) |
| Guitarra | 3 | 456–754–1.460 | 0 | 33, 35, 36 | 28, 32, 36 | A++ desborda en la clase 26 (438 px) |
| Piano | 1 | 341–601–1.022 | 1 (clase 2) | 1, 2, 3, 5, 7 | 2, 12 | Misma teoría que guitarra N1: los ritmos, el oído y la escala pueden reutilizarse |
| Piano | 2 | 424–547–674 | 0 | 7, 8 | 12 | |
| Piano | 3 | 279–490–650 | 0 | 2, 5, 11 | 12 | Clases cortas (desde 279 palabras) |
| Bajo | 1 | 458–614–1.032 | 6 | 9 de 12 | 2, 8, 12 | 65 botones pequeños |
| Bajo | 2 | 454–546–637 | 6 | 1, 2, 5, 10 | 9 de 12 | |
| Bajo | 3 | 394–479–565 | 8 | 10 de 12 | 11 de 12 | 84 botones pequeños |
| Batería | 1 | 421–732–1.286 | 9 (batería digital y ritmos) | 8 de 12 | 8, 12 | |
| Batería | 2 | 365–516–695 | 9 | 10 de 12 | 4, 8, 12 | 97 botones pequeños |
| Batería | 3 | 419–493–585 | 10 | 12 de 12 | 5 de 12 | |
| Canto | 1 | 461–585–933 | 4 | 9 de 12 | 2, 8, 12 | |
| Canto | 2 | 324–376–474 | 0 | 8 de 12 | 12 de 12 | Las clases más cortas de la academia |
| Canto | 3 | 301–391–486 | 1 | 9 de 12 | 12 de 12 | |

**Nivel 4 (solo lectura):** 24 clases y 6 módulos con contenido (1.063–1.718 palabras por clase) y fundamento bíblico en todas. La versión **RVR1960** se nombra en 16 clases; en los módulos 1 y 3 (clases 1 a 4 y 9 a 12) los pasajes se citan con libro, capítulo y versículo, pero sin la versión y con una explicación en lugar del texto del versículo. Requiere la decisión del director (N4-01): no se cambia ningún texto sin él.

**Plan integral por bloques** (cada bloque con su orden, candidata, revisión directa y aprobación del director):

| Bloque | Alcance | Impacto audiovisual | Contenido |
| --- | --- | --- | --- |
| G-0 | Publicar la v180 | Complementaria | Bloque SMI-09 de Guitarra N1, con su aprobación |
| G-1 | Cierre de Guitarra N1 | Complementaria | G1-28 (🎵 en las clases 1, 2 y 4), G1-29 (cualidades del sonido que suenan), decisión G1-30 |
| T-1 | Transversal | Sin impacto | T-01 (botones de 44 px), evidencia de ejecución en la entrega de todas las clases (G1-21), verificación del paso «Ver» en la plataforma (A4) |
| G-2 | Guitarra N2 y N3 | Complementaria (ninguna lámina ni video cambia) | **Publicado en v183** (aprobado por el director): escalas en c15, c19, c25 y c32; acordes que suenan en c16, c20, c21, c22, c26 y c28; rasgueos c17 y c20; 🎵 en c19 y c20; A++ sin desbordes. Pendiente: ritmos de c23 y c30; 🎵 en c33, c35 y c36 (decisión) |
| P-1 | Piano N1 (teoría común) | Complementaria | **Publicado en v183** (aprobado por el director): teclado que suena en c4, c5, c8 y c11; ritmos con piano en c2, c5, c6 y c7; 🎵 en c2, c5 y c7. Pendiente: cualidades en c3, 🎵 en c1 y c3, tríadas C F G (c9 a c12) |
| G-3 | Guitarra: consolidación | Complementaria (ninguna lámina ni video cambia) | **Publicado en v184** (aprobado por el director): rasgueos que suenan en c23 (semicorcheas, dinámicas p–mf–f, crescendo, «Canción del puente») y c30 (balada, pop, vals, caribeño con golpe apagado, shuffle); 🎵 «Estudio en Do» en c33 (melodía y obra completa). c35 y c36: no aplica (ensayo y presentación; la evidencia de ejecución ya está desde T-1). Digitación de Sol: se conserva la de la lámina (decisión del director, 2026-12-02) |
| P-2 | Piano: consolidación integral | Complementaria | **Publicado en v184** (aprobado por el director): cualidades del sonido con intensidad en c3; acordes C, F y G que suenan en c9 a c12 (mano derecha e izquierda, bajo y patrones 1–3); escala de Sol con Desafío en c19; tríadas de Do en c20; I–IV–V7–I en Do, Sol y Fa en c29 (sin color, Nivel 3); 🎵 nuevas en c1, c3, c19, c20 y c29. 🎵 en c26 y c35: **no aplica** (decisión del director, 2026-12-03: la práctica de c26 cumple el objetivo técnico y el ensayo general de c35 cumple esa función) |
| J-1 | Bajo | Complementaria (ninguna lámina ni video cambia) | **Publicado en v185** (aprobado por el director): mástil de 5 cuerdas (SI–MI–LA–RE–SOL, sonido real, dedos por posición, aviso de 4 cuerdas) en c3, c4, c6, c7, c10, c11, c14, c16, c18 y c19; 🎵 nuevas en c1–3, c5–7, c9–11, c13, c14, c17, c22, c25–27, c29–31, c33 y c34; ✏️ en c2, c8, c12, c15, c16, c18–24 y c26–36; corregidas c8 y c12 (traían evaluaciones de piano y batería) |
| B-1 | Batería | Complementaria | **Publicado en v185** (aprobado por el director): «🎯 Interpreta» en todos los reproductores de ritmos (el estudiante toca bombo, redoblante o platillo y la plataforma el resto; golpes a tiempo, adelantado o atrasado, racha de 3 para subir 5 BPM); 🎵 nuevas en c1–3, c5–7, c9, c11, c13, c14, c17–19, c21, c22, c25–27, c29–31 y c33; ✏️ en c28, c32 y c34–36; c12 vuelve a tener su evaluación final |
| C-1 | Canto | Complementaria | **Publicado en v185** (aprobado por el director): solfeo que se ve (cada nota con nombre y color, iluminada al sonar); «🎤 Canto y compruebo» y afinador del Laboratorio con micrófono analizado en el teléfono (no se graba ni se envía); ✏️ en c13–36. **Pendiente:** «más explicación en N2 y N3» necesita el texto o la aprobación del director (no se inventa contenido) |
| N4-1 | Nivel 4 | Sin impacto | N4-01 opción A aprobada como procedimiento (SMI-10): lista de 49 referencias sin texto en `contenido/nivel-4/N4-01_referencias_pendientes.md`; se espera el texto RVR1960 del director |
| SMI-10 | Canto N2/N3 y Laboratorio | Complementaria | **Publicado en v186** (aprobado por el director): 7 ejemplos sonoros en canto c13, c18, c22, c29 y c31; afinador de bajo con 5 cuerdas; micrófono que se apaga al retirar el permiso o cambiar de vista |

## 6. Auditoría preliminar de Audio Técnica y Música e IA · SMI-11 (2026-12-03, solo lectura)

Preparación de SMI-12. No se cambió nada.

**Dónde está.** La carrera vive solo en la plataforma, no en el repositorio: el plan en `const AT=[…]` y los módulos en `ATC['N-s-k']`, dentro de `publicada/plataforma.html`. Tiene su vista propia, la «cabina» (`atView`).

**Cantidad.** 3 niveles × (11 semanas + 1 evaluación) = **36 módulos** con **207 temas** en el plan y **211 lecciones** en los módulos (corregido en SMI-12: el informe de SMI-11 decía 213 temas):

| Nivel | Nombre | Evaluación |
| --- | --- | --- |
| 1 | Fundamentos del sonido | Evaluación del Nivel 1 |
| 2 | Control y procesamiento del audio | Evaluación del Nivel 2 |
| 3 | Aplicación profesional y trabajo en equipo | Proyecto práctico final |

**Qué tiene cada semana:**
- presentación, objetivos y de 6 a 8 temas;
- ejemplos, actividades y un ejercicio «¿qué harías?»;
- glosario, 10 preguntas y una entrega;
- de 1.000 a 3.000 palabras.

Las evaluaciones tienen 40, 40 y 34 preguntas, y el Nivel 3 cierra con un proyecto práctico.

**Pruebas hechas.** Los 36 módulos, en sus 4 pasos y a 375 px: 0 errores, sin desplazamiento horizontal y 0 botones de menos de 44 px. El avance semana a semana se bloquea bien.

**Datos técnicos revisados (por muestreo): correctos.**
- 343 m/s y λ = v/f.
- −6 dB al duplicar la distancia al aire libre.
- 85 dB durante 8 h, con la regla de 3 dB (NIOSH).
- Sensibilidad del oído entre 2 y 5 kHz.
- La seguridad eléctrica es correcta: nunca se quita la tierra, se usa el *ground lift* de la caja directa y las reparaciones las hace un electricista.

| Momento | Estado | Evidencia |
| --- | --- | --- |
| MOSTRAR | **Parcial** | 0 láminas y 0 fotos en los 36 módulos. 20 de las 33 semanas tienen una demostración visual (esquemas SVG o HTML: generador, dosis de ruido, patrones polares, consola, EQ…). **13** no tienen demostración interactiva en «Ver»: N1 b5–b6, N2 b2–b6 y N3 b2–b7 (corregido en SMI-12: el informe de SMI-11 decía 11). De esas 13, 11 sí tienen un esquema fijo en «Leer»; solo los repasos N1 b6 y N2 b6 no tenían nada visual |
| ESCUCHAR | **Débil** | Solo 3 demostraciones suenan: generador de tonos (N1 s1), ecualizador con ruido rosa (N2) y efectos reverb/delay/chorus (N2). No suenan el compresor, la compuerta, el acople, la fase, los patrones polares, la acústica de la sala ni el in-ear |
| COMPRENDER | **Cumple** | Explicaciones claras, ejemplos de culto y evento, glosario |
| PRACTICAR | **Parcial** | Ejercicio en las 33 semanas, pero casi siempre es elegir una opción. No hay simulación práctica de consola, ganancia ni prueba de sonido |

**Videos:** ninguno. El paso «Ver» muestra la presentación y la demostración. Crear videos corresponde a SMI-14.

**Riesgos:**
- No había copia en `.md` (resuelto en SMI-12: `contenido/audio-tecnica/`).
- El micrófono del teléfono no sirve para medir dB SPL reales. No se debe presentar como sonómetro.

### 6.1 Auditoría técnica y académica completa · SMI-12 (2026-12-03)

Sin cambios de currículo. Resultado:

- **Datos técnicos:** unas 420 afirmaciones numéricas revisadas (dB, Hz, ms, distancias, potencias, dosis de ruido): correctas.
- **Seguridad eléctrica:** correcta. Única ambigüedad: en la Semana 5 «ground lift corta la tierra» podía leerse como la tierra eléctrica. **Corregido en v187** (3 frases): separa la tierra del audio; la tierra eléctrica sigue conectada (coherente con la Semana 6).
- **Aplicaciones:** se presentan como guía, no como medición calibrada. Correcto.
- **PRACTICAR:** 32 de las 33 prácticas eran de elegir una opción; solo 4 lugares tenían sonido real (generador, EQ, efectos y mezcla de la cabina).
- **Agregado en v187 (AMA Audio Lab, `audiolab.js`):** 14 herramientas con sonido generado en el teléfono (generador y osciloscopio, fase, consola de 4 canales, monitores, saturación, EQ, compresor, limitador, compuerta, reverb, delay, oído técnico, prueba de sonido guiada, búsqueda de fallas, lista de entradas y 4 juegos de relacionar). Demostración en las 13 semanas que no tenían; reto optativo en las 3 evaluaciones (no cambia la nota).
- **Seguridad del laboratorio:** solo suena al tocar; volumen 40 % por defecto, silencio, limitador final, máximo 30 s por demostración, acople simulado y limitado (sin micrófono); los medidores dicen «dBFS (señal digital), no dB SPL».

**Componentes reutilizables de AMA Music Lab:**
- contexto de audio `AC()`;
- generador (`sg*`) y ecualizador con ruido (`eq*`);
- efectos (`fx*`);
- ejercicios `chBox`;
- metrónomo y pulso;
- afinador con micrófono (`voz.js`, solo para medir altura relativa);
- «Alto o bajo» e intervalos;
- el esquema de bandas de frecuencia (`oiBands`), que sirve de base para entrenar el oído por bandas.

**Música e Inteligencia Artificial:**
- en la plataforma solo existen los títulos de las 3 materias, con 4 temas cada una (`LEV`, `IAD`);
- no hay clases ni contenido, y no se muestra en «Clases» ni en «Inicio»;
- en `index.html` está oculta en un comentario (A5).

Estado: **en preparación**. No tiene plan aprobado (`CLAUDE.md` §5.7).

## 7. Piano Niveles 1 a 3 · auditoría previa a las locuciones · P01 (2026-12-14, solo lectura)

Fuente: «Auditoría Piano N1–N3 antes de las locuciones», https://claude.ai/artifact/7ZoYUTGV5zBghm7DvUL3XU (copia en `contenido/respaldo/2026-12-14_evidencias_recuperacion/`). Las 36 clases son musicalmente correctas y la plataforma muestra el mismo texto que el repositorio. Ninguna tiene todavía guion de narración, locución ni video.

| ID | Prioridad | Hallazgo | Evidencia | Estado |
| --- | --- | --- | --- | --- |
| P-PRE-01 | Alta | El mapa de los Niveles 2 y 3 estaba en borrador | `contenido/piano/MAPA.md` | **Resuelto:** el director aprobó el mapa de las 36 clases el 2026-12-14 (comentario `8779a6b9-1d9f` en el documento P01); `MAPA.md` actualizado |
| P-PRE-02 | Alta | No hay guion de narración: el texto de la clase está hecho para leer (tablas, casillas, espacios) | Las 36 clases | Pendiente · orden P02 autorizada el 2026-12-14 y pausada por el director |
| P-PRE-03 | Alta | Tres láminas de piano las usan videos de guitarra: `N1_ritmo_silencios.svg` (c6), `N1_ritmo_corcheas.svg` (c7) y `AMA_cifrado_letra.svg` (c10) | `ama-production-system`, rama `n3-c12-produccion` | Protegidas por `CLAUDE.md` §3.1 · Pendiente |
| P-PRE-04 | Media | 11 clases sin ejemplo sonoro de lo nuevo: 13, 15, 17, 18, 21, 23, 25, 27, 30, 32 y 33 | Tabla del principio del documento P01 | Pendiente |
| P-PRE-05 | Media | «Cascabeles» aparece con dos ritmos en la misma frase | `nivel-2/clase-22.md`, líneas 39 y 43 | Pendiente · corrección de texto sujeta a autorización |
| P-PRE-06 | Media | El bajo simplificado del «Minueto en Sol» no se pudo cotejar con la fuente | `nivel-3/clase-33.md`, línea 37 | Pendiente |
| P-PRE-07 | Baja | «FA justo debajo del DO central» (es el FA3) puede confundir dicho en voz | `nivel-2/clase-14.md`, línea 22 | Pendiente · corrección de texto sujeta a autorización |
| P-PRE-08 | Baja | «Estrellita» a dos manos: la marca ¹ aparece recién en el compás 4 | `nivel-2/clase-24.md`, líneas 23 y 29 | Pendiente · corrección de texto sujeta a autorización |
| P-PRE-09 | Baja | Las clases 12, 24 y 36 son evaluaciones: su guion sigue el formato de evaluación | Estructura de las 3 clases | Pendiente (se aplica en P02) |
