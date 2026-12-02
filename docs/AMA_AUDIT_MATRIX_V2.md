# Matriz Maestra de Correcciones AMA · V2

Actualizada: 2026-12-02 (G1-HIMNO publicada) · plataforma v179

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
| A4 | Alto | El paso «Ver» no tiene videos | En curso | Guitarra N1 clase 3: máster 1080p aprobado (V2, Release `AMA_G_N1_C03-final-9`, `ama-production-system`). Clase 1 de guitarra: sin video cargado (G1-15). 12 guiones de Guitarra N1 listos (https://claude.ai/artifact/44L5yheoKrQvdcGK4yNWXw); carpetas de producción en `videos/` (sin commit); clase 9 en prueba |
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
| G1-06 | 9, 10, 11 | Acordes como láminas fijas | TRANSFORMAR → diagrama que suena (acorde y nota por nota) | Pendiente |
| G1-07 | 5, 6, 7 | Ritmos sin sonido sincronizado | TRANSFORMAR → ritmo con metrónomo | Pendiente |
| G1-08 | 3 a 11 | Ningún interactivo dentro de la clase | MEJORAR → llevar instrumento virtual, metrónomo y partitura al paso donde se usan | Pendiente |
| G1-09 | 3 a 11 | 340–560 palabras frente a 940–1.116 de las clases 1 y 2 | MEJORAR → solo donde falte explicación | Pendiente |
| G1-10 | 1 | El afinador en la clase 1 | Descartado | La afinación no se enseña en el Nivel 1; complicaba la clase |
| G1-11 | Todas (copia local) | El cuadro de comentarios `#opi` tapa y oscurece la pantalla en la copia local, pero no en la plataforma publicada | CONSERVAR (no es un defecto publicado) | Causa encontrada (2026-11-30): el envoltorio de claude.ai agrega `[hidden]{display:none!important}`, que gana al estilo en línea `display:flex` de `comentarios.js:23`. La copia del repositorio no tiene ese envoltorio. Las pruebas locales deben agregarlo (`AMA_QUALITY_CONTROL.md` §3). No se modificó el componente |
| G1-12 | 1 (y clase 1 de piano, bajo, batería y canto, que comparten la lámina) | `G1_grados.svg` con 6 de 7 colores fuera del estándar | MEJORAR → colores de `AMA_VISUAL_STANDARD.md` §2 | Resuelto (v172, también en piano, bajo, batería y canto, autorizado). Original en `contenido/respaldo/2026-11-30_colores-estandar/` |
| G1-13 | 1 | Explorador: letra del botón encendido con poco contraste (LA 2,98:1, SI 4,10:1, DO 4,45:1) | MEJORAR → letra negra, blanca sobre LA y SI | Resuelto (v172, `piloto.js`). Ahora: DO 4,81 · RE 7,60 · MI 12,69 · FA 7,36 · SOL 9,07 · LA 6,53 · SI 4,74 |
| G1-14 | 1 | Explorador: el lector de pantalla anunciaba cada nota mientras sonaba la escala | MEJORAR → un aviso al empezar y uno al terminar con todas las notas | Resuelto (v172, `piloto.js`) |
| G1-19 | 5 (también 7 y 9) | Falta la sección «🎵 Interpreto» (formato de `CLAUDE.md` §4): la clase no tiene una pieza musical que interpretar. Clases 3 y 6 sí la tienen; 8, 10, 11 y 12 tienen canción o melodía | CREAR → pieza breve con lo de la clase | Confirmado (SMI-06.1 y SMI-07): `clase-5.md`, `clase-7.md` y `clase-9.md` sin «🎵»; texto publicado igual al del repositorio. Pendiente de orden |
| G1-20 | 5 | La lámina `N1_figuras` muestra la corchea y los silencios, que el texto de la clase 5 no menciona (los silencios se enseñan en la clase 6) | MEJORAR → una línea de texto que la presente como repaso de la clase 2 | Confirmado, prioridad baja: es coherente con la tabla de figuras de la clase 2, pero el texto de la clase 5 no la explica. Pendiente de orden |
| G1-21 | 5 (y todas sin evaluación mensual) | «¿Lo logré?» es una autoevaluación y la entrega no pide evidencia de tocar | MEJORAR → evidencia breve de ejecución con metrónomo | Confirmado en el código (SMI-07): `entCard` pide solo «Toca cómo te fue»; grabar es opcional y va por WhatsApp. **Falta comprobar** cómo lo revisa el docente con una cuenta de estudiante (M8) |
| G1-15 | 1 | La clase 1 no tiene video en el paso «Ver» (la pestaña se oculta sola cuando no hay video) | Parte de A4 | Pendiente por decisión del director (2026-11-30): el guion está en Claude Docs según la bitácora; el video no está cargado en la plataforma. La auditoría del 2026-11-30 decía por error que la pestaña se veía |

| G1-22 | 2 | Correa, capotraste y púa: faltaba mostrar cada accesorio solo y puesto, los puntos de sujeción de la correa, dónde no va el capotraste (encima del traste ni sobre la cejuela) y el papel del pulgar y el índice con la púa | CREAR (complementaria) → láminas del director + tres pantallas, práctica y pregunta | Resuelto (v177, aprobado por el director el 2026-12-02 tras 7 de 7 pruebas en su teléfono): púa, capotraste y correa completados. Láminas del video C02 sin cambios |
| G1-23 | 8, 10 y 11 | Prácticas interactivas con contenido adelantado (SMI-07, H3): D.C./Fine/Coda y octava en las cuerdas 5–3 (clase 8); posiciones, «espejos» y Dm (clase 10); C, G, F con cejilla, escala de Sol mayor y Fa♯ (clase 11) | MEJORAR (G1-ALCANCE) → retirar de esas clases, reubicar en el Nivel 2 y poner prácticas equivalentes al nivel | Resuelto (v178, aprobado por el director el 2026-12-02 tras 8 de 8 pruebas en su teléfono). Lecciones retiradas conservadas y reubicadas en el Nivel 2 (clases 14, 20 y 21). «Leer la partitura» (D.C., Fine, Coda): ver G1-24 |
| G1-24 | — | La lección «Leer la partitura y tocar con claridad» (D.C., Fine, Coda, barra de repetición) no tiene clase del método que enseñe esas marcas | CONSERVAR como recurso pendiente de asignación curricular | Pendiente (decisión del director, 2026-12-02): conservada en la plataforma (`LD['0-0guitarra-9']`) sin mostrarse en ninguna clase; se asigna cuando el mapa curricular incluya esas marcas |
| G1-25 | 8 | El «Himno de la alegría» no sonaba en la clase (SMI-07, H2: ESCUCHAR fallido) y solo se practicaba con láminas | TRANSFORMAR (G1-HIMNO) → mástil interactivo con tres modalidades: escucha y observa, lee y toca, interpreta (con metrónomo y logro) | **Resuelto**: aprobado por el director el 2026-12-02 (9 pruebas pedagógicas en su teléfono) y publicado en v179. Láminas originales conservadas |
| G1-26 | 11 | La escala de Do usa seis notas de las cuerdas 3.ª, 4.ª y 5.ª (DO, RE, MI, FA, SOL, LA) que ninguna clase anterior enseña (las clases 3 a 8 solo pisan notas en las cuerdas 1 y 2); la escala y los dos rasgueos solo se veían en láminas y en cuadros sin sonido (G1-ALCANCE, práctica de la clase 11) | CREAR + TRANSFORMAR (G1-C11-PREP) → mástil de las notas nuevas, escala interactiva con tres modalidades y rasgueo con sonido y metrónomo; la escala y el cuadro de rasgueos de la práctica G1-ALCANCE salen de esa práctica para no duplicar | Desarrollada y probada en copia local (SMI-08.9, candidata v180); espera la revisión del director. Láminas originales conservadas |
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
