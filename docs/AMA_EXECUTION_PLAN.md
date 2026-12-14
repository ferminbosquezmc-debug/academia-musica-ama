# Plan de ejecución AMA

Actualizado: 2026-12-03 · plataforma v186 publicada (SMI-10, aprobada); SMI-11 en curso

Base: Prompt Maestro §13 y §16. Vale para todas las carreras, asignaturas y niveles, incluidos los futuros. Las órdenes se preparan y se ejecutan con las Skills `/ama-auditar`, `/ama-crear`, `/ama-actualizar` y `/ama-validar` (ver `CLAUDE.md` §0). Se trabaja con órdenes por curso, nivel y clase. Antes de cada orden se presenta un plan breve, y no se ejecuta nada sin la autorización del director. No se avanza solo a otra clase.

**Principio pedagógico obligatorio · MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR** (`CLAUDE.md` §2, decisión del director del 2026-12-02). Toda orden de clase o de video lo incluye en sus criterios de aceptación, y se verifica con el punto 11 de la lista de `AMA_QUALITY_CONTROL.md` §2.

## 1. Orden de trabajo

1. Guitarra Nivel 1, clase por clase, empezando por la clase piloto 1.
2. Guitarra Niveles 2 y 3.
3. Las demás carreras: piano, bajo, batería y canto.
4. Recién entonces, el recorrido completo como estudiante nuevo y la prueba con cuenta real (M8).

En paralelo, si el director lo pide: los guiones y videos del paso «Ver» (A4), por carrera y nivel. Avance: el video de Guitarra N1 clase 3 está aprobado (2026-12-02); la clase 1 espera la decisión del director (G1-15).

## 2. Órdenes

### Etapas institucionales pendientes (registradas por orden del director, SMI-11, 2026-12-03)

**Permanentes en la planificación:** no se quitan de este plan ni se pierden al resumir conversaciones. Cada etapa empieza solo con la autorización expresa del director.

| Etapa | Contenido | Estado |
| --- | --- | --- |
| **SMI-12** | Audio Técnica: intervención pedagógica de la carrera, a partir de la auditoría preliminar de SMI-11 | **Cerrada:** aprobada formalmente por el director (diez pruebas desde su teléfono, sonido incluido), publicada en v187 e integrada en `main` (2026-12-03) |
| **SMI-13** | Enriquecimiento académico, bíblico y espiritual del Nivel 4 (incluye N4-01: textos RVR1960 que entrega el director) | **Cerrada técnica y documentalmente el 2026-12-07** (director): candidata v188 validada en el teléfono del director (9/9, sin observaciones) en la copia privada; commits locales en `smi13-control-b` (`b3cae8e`, `1566561`, `d7b7cec` y el de cierre), conservados como respaldo sin push ni merge; `c0a679f` (rama `ccr-6a5ee8f6-jvdzga`) también conservado. La plataforma pública sigue en v187: integrar y publicar la v188 requiere una orden propia. Pendientes trasladados: ver bitácora del 2026-12-07 (Cierre) |
| **SMI-14** | Actualización de videos, láminas, guiones y recursos audiovisuales (incluye el video de la clase 1, G1-15). Hasta su autorización, §3.1 de `CLAUDE.md` sigue vigente y `ama-production-system` es de solo lectura. Necesidades de Audio Técnica detectadas en SMI-12: fotos reales de consola (analógica y digital), caja directa, cables XLR/TRS/TS, micrófonos dinámico y de condensador, monitores de piso e in-ear, stage plot, sala con tratamiento acústico; láminas de cadena de señal y de patrones polares; videos de prueba de sonido y de armado de escenario | **En curso.** El director aprobó SMI-14 y sus ocho etapas el 2026-12-07 (12:32 p. m., hora de Panamá, según su historial de ChatGPT). **El documento íntegro de las ocho etapas está pendiente de recuperación**: no está en ningún registro del proyecto y no se reconstruye. **Técnicamente cerrada el 2026-12-14** (acta firmada por el director en AMA-RI-11: `contenido/audiovisual/SMI-14_Acta_cierre_tecnico.md`). **El cierre documental definitivo sigue abierto**: documento original de las ocho etapas y transferencia de respaldos externos pendientes; 21 másteres y la V2 de C02 siguen NO VERIFICADO. SMI-14.01 (inventario audiovisual de solo lectura, 2026-12-07) está **aprobado por el director** (2026-12-14, AMA-RI-08) como registro histórico: 127 archivos con huella más la línea de encabezado. La producción ordinaria de videoclases sigue aparte: terminarla no es requisito para cerrar la institucionalización |
| **SMI-15** | Pruebas reales de cuentas estudiantiles, alojamiento (A2) y seguridad: registro, ingreso, recuperación de acceso, permisos de la base | Pendiente |
| **SMI-16** | Auditoría de cierre y aprobación institucional definitiva | Pendiente |

### Bloques J-1 (Bajo), B-1 (Batería) y C-1 (Canto), niveles 1 a 3 (Aprobados por el director y publicados en v185)

- **Autorizados** por el director el 2026-12-03 en ejecución semiautónoma (§1.1), junto con el cierre documental de la digitación de Sol.
- **J-1 · Bajo:**
  - `mastil.js` admite el bajo de 5 cuerdas (`bajo: true`): cuerdas SOL–RE–LA–MI–SI (1.ª a 5.ª), sonido real, nombres «4.ª (MI)», dedos por posición (`dedoP`) y aviso «Si tu bajo es de 4 cuerdas, omite la cuerda SI»;
  - mástiles con notas y dedos de cada lámina: c3 (cuerdas al aire), c4 (MI–FA–SOL), c6 (LA–SI–DO), c7 (RE–MI–FA), c10 (SI–DO–RE), c11 (escala de Do), c14 (raíz y quinta), c16 (SOL mayor móvil), c18 (arpegios C y G), c19 (Am y Dm);
  - 🎵 y ✏️ que faltaban, hechos con la práctica y las preguntas de repaso de cada clase;
  - **defecto heredado corregido:** las clases 8 y 12 traían, además de las suyas, secciones de evaluación de piano y de batería (`evaluaciones.js` las unía por título). Se cargan desde sus `.md`, que estaban bien. No se tocó `subir_diseno_n1.js`.
- **B-1 · Batería:** `interpreta.js` agrega «🎯 Interpreta» a cada reproductor: un compás de clics, la plataforma toca el ritmo sin la parte elegida y el estudiante la toca en un botón grande (o Espacio/Enter); resultado con golpes a tiempo, golpes de más y si va adelantado o atrasado; regla AMA de 3 veces limpio para subir 5 BPM. 🎵 que faltaban (las clases con taller, evaluación o ensayo ya lo cubren); ✏️ que faltaban en N3; c12 recupera su evaluación final.
- **C-1 · Canto:** `voz.js`: el solfeo `[[escuchar:…]]` muestra cada nota con su color y nombre y la ilumina al sonar; «🎤 Canto y compruebo» (afinada ✓, alta ↑, baja ↓, cualquier octava) y afinador en vivo en Laboratorio › Afinador. El micrófono se usa con permiso, se analiza en el teléfono, no se graba ni se envía y se apaga al terminar o salir. ✏️ en las clases 13 a 36.
- **Sin hacer, con motivo:** «más explicación en N2 y N3» de canto (contenido nuevo: requiere texto o aprobación del director); 🎵 de bajo c35–c36 y batería c16, c20, c23, c24, c28, c32, c34–c36 (ya tienen taller, evaluación, ensayo o presentación).
- **Impacto audiovisual:** COMPLEMENTARIA. Ninguna lámina, video ni sistema de producción cambia (carpetas de láminas sin cambios en git; huella de guitarra `09fb45363311`; producción `e0bc8cc`, 0 cambios).
- **Candidata v185:** cadena de la v184 y después `subir_jbc.js` (repetible). Revisión directa: 21 puntos en 10 grupos por carrera y nivel (`revision/v185.json`), copia de prueba versión `1796258403-eed1`.
- **Aprobados** por el director el 2026-12-03 (SMI-10: «Apruebo formalmente la candidata v185»; diez pruebas en su teléfono, incluido el reconocimiento de afinación con voz real) y **publicados como v185** (versión `1796272032-1f35` del artifact oficial). Respaldo funcional de la v184 en `contenido/respaldo/2026-12-03_v184-antes-de-v185/`.

### Bloques G-3 (Guitarra: consolidación) y P-2 (Piano: consolidación integral) (Aprobados por el director y publicados en v184)

- **Autorizados** por el director el 2026-12-02 junto con la publicación de la v183, en ejecución semiautónoma (§1.1).
- **G-3** `7af8144`:
  - c23: semicorcheas ↓↑↓↑ («ti-ri-ti-ri»), escalera de dinámicas p–mf–f, crescendo y «Canción del puente» (A suave, B fuerte con acento);
  - c30: los cinco estilos de la lámina sobre G–Em–C–D (balada, pop, vals 3/4, caribeño con golpe apagado ✕, shuffle en tresillo con E7–A7);
  - c33: 🎵 «Estudio en Do» en el mástil: la melodía sola (DO MI FA MI · DO DO SI DO) y las 24 notas de la tablatura en 3/4;
  - c35 y c36: **no aplica** (ensayo general y presentación final; la evidencia de ejecución existe desde T-1).
- **P-2** `c38a565`:
  - c3: «Las 4 cualidades» con piano (altura, duración con apagador, **intensidad** con más o menos peso, timbre) y «¿Cuál fue?»; `viPiano` admite volumen y duración (sin ellos suena igual que antes);
  - c9 a c12: acordes C, F y G que suenan (`kbacordes.js`), con colores, nombres y dedos, mano derecha e izquierda, bajo, patrones 1–3 y metrónomo; «¿Melodía o armonía?» en c9;
  - c19: escala de Sol mayor con FA♯ en tecla negra, dedos de la tabla y Desafío AMA con evidencia en Entregar;
  - c20: las 7 tríadas de Do y mayor ↔ menor (sin repetir el juego «Mayor o menor» que la clase ya tiene);
  - c29: I–IV–V7–I con acordes vecinos en Do, Sol y Fa, con bajo; teclas sin color (Nivel 3); «¿Abierta o cierra?»;
  - 🎵 nuevas en c1, c3, c19, c20 y c29; en los desafíos de piano la evidencia dice «tu piano» (antes decía «guitarra»).
- **Sin hacer, con motivo:** 🎵 en piano c26 (lectura a dos manos, necesita un componente polifónico) y c35 (repaso final).
- **Observación para el director (digitación de Sol, guitarra):** la lámina `G2_escala_sol` usa dedo 1 en el traste 2, 2 en el 3 y 4 en el 4 (tocable). La digitación más común en primera posición es dedo = traste (2 en el 2, 3 en el 3, 4 en el 4). Se conserva la de la lámina; si prefiere la otra, se cambia en el mástil, no en la lámina. **Decisión del director (2026-12-02): se conserva la digitación de la lámina**; el mástil de la plataforma ya la sigue, no hay que cambiar nada.
- **Impacto audiovisual:** COMPLEMENTARIA. Ninguna lámina, video ni sistema de producción cambia (huella de láminas `09fb45363311`; producción `e0bc8cc`, 0 cambios).
- **Candidata v184:** SHA-256 `ed00f66f5a6478ba…`; se arma con la cadena de la v183 y después `subir_g3p2.js`. Revisión directa: 14 puntos (`revision/v184.json`), copia de prueba versión `1796255530-7079`.
- **Aprobados** por el director el 2026-12-02 («Apruebo G-3 y P-2, publica la v184») y **publicados como v184** (versión `1796255764-fd8c` del artifact oficial). Respaldo funcional de la v183 en `contenido/respaldo/2026-12-02_v183-antes-de-v184/`.

### Bloques G-2 (Guitarra N2 y N3) y P-1 (Piano N1) (Aprobados por el director y publicados en v183)

- **Autorizados** por el director el 2026-12-02 («Sigue con G-2 y P-1») sobre la v182 (`f9040f6`).
- **G-2** `6aec9f5`:
  - escalas que suenan, con dedos y las modalidades de G1-HIMNO: Sol mayor (c15), Do con grados y Desafío 🎵 (c19), La menor y Mi menor (c25), pentatónica caja 1 (c32);
  - acordes que suenan con su diagrama: c16 (G C D Em Am), c20 (C Dm Em F G Am), c21 (cejilla F y Bm), c22 (séptimas), c26 (quintas con 1-5-8), c28 (A7 y B7 móviles);
  - rasgueos de la lámina con acento y vals 3/4 con bajo (c17) y Desafío 🎵 I–IV–V–I en Do (c20);
  - A++: rejillas antiguas de práctica y fichas de acordes sin desbordes.
- **P-1** `da8904a`: teclado que suena con colores, nombres y dedos (DO RE MI c4, cinco dedos c5, Himno de la alegría con «Interpreta» c8, escala de Do mano derecha c11); ritmos con piano y metrónomo (c5, c6); 🎵 nuevas con Desafío y evidencia en la entrega (c2, c5, c7).
- **Sin hacer, con motivo:** G-2: ritmos de c23 (semicorcheas y síncopa) y c30 (estilos y tresillo), porque sus figuras están solo en la lámina; 🎵 en c33, c35 y c36 (clases de interpretación y análisis: no aplica o lo decide el director). P-1: cualidades del sonido en c3 (el piano virtual no tiene control de volumen); 🎵 en c1 y c3; tríadas C, F y G que suenan (c9 a c12), para un bloque siguiente.
- **Observación para el director:** la lámina `G2_escala_sol` pone el dedo 1 en el traste 2, el 2 en el 3 y el 4 en el 4. El mástil la sigue tal cual; si prefiere otra digitación, se cambia en el mástil, no en la lámina.
- **Impacto audiovisual:** COMPLEMENTARIA. Ninguna lámina ni video cambia (la plataforma no tiene videos en estas clases: A4); los componentes van al lado de las láminas.
- **Candidata v183:** SHA-256 `f92de8b110c7955d…`; se arma con la cadena de la v182 y después `subir_g2p1.js`. Revisión directa: 22 puntos (`revision/v183.json`), copia de prueba versión `1796253850-40e5`. La copia de prueba ahora abre también los Niveles 2 y 3 sin el candado de nivel (`revision.js`; solo en esa copia).
- **Aprobados** por el director el 2026-12-02 (8 pruebas representativas en su teléfono, satisfactorias) y **publicados como v183** (versión `1796254337-97a2` del artifact oficial). Respaldo funcional de la v182 en `contenido/respaldo/2026-12-02_v182-antes-de-v183/`.

### Bloque T-1 · Transversal (Aprobado por el director y publicado en v182)

- **Autorizado** por el director el 2026-12-02 sobre la v181 (`551ae3a`).
- **T-01** `d2b5608`: `t1.js` agrega CSS al final de la plataforma (sin tocar `diseno_n1.js`): puntos de las diapositivas con área de 44 px en su propia fila, ←, «Siguiente», «Ver todo», números de las fotos, botones del reproductor de batería y «Ver respuestas» con al menos 44 px. Resultado: 0 botones de menos de 44 px en los pasos 1 a 4 de las 180 clases (antes: 1.110 apariciones).
- **G1-21** `fbd069f`: en la entrega de todas las clases de instrumento, recuadro «Evidencia de ejecución» (20–30 s con el metrónomo; «cantando el ejercicio» en canto), botón «Abrir Mi portafolio» (función existente) y «Ya grabé mi evidencia», que se agrega al texto de la entrega. En las clases con Desafío AMA se conserva su recuadro y se agrega la marca. Nivel 4 y Audio Técnica no cambian; la base y sus reglas no cambian.
- **A4 verificado:** ninguna clase de instrumento define video en la plataforma (el paso «Ver» está oculto en las 180). Cargar videos es una orden audiovisual aparte.
- **Impacto audiovisual:** SIN IMPACTO.
- **Candidata v182:** SHA-256 `d2c208da91981163…`; se arma con `subir_alcance_g1.js` → `subir_mastil.js` → `subir_g1_bloque.js` → `subir_t1.js`. Revisión directa: 6 puntos (`revision/v182.json`), copia de prueba versión `1796243888-db35`.

### Bloque G-1 · Cierre de Guitarra N1 (Aprobado por el director y publicado en v181)

- **Autorizado** por el director el 2026-12-02 sobre la v180 (`c9eb0f2`), con la metodología de `CLAUDE.md` §1.1.
- **G1-29** `df923e6`: `cualidades.js` en la clase 3. Altura (1.ª frente a 6.ª cuerda), duración (dejar sonar frente a apagar a 0,3 s), intensidad (fuerte frente a suave) y timbre (DO4 en guitarra y en piano), con los ejemplos de la tabla de la clase. Juego «¿Cuál fue?»: 10 preguntas, logro con 8 de 10.
- **G1-28** `7f50130`: «🎵 Interpreto» en las clases 1 (la escala que canto, con el explorador), 2 (Desafío de las figuras con el pulso: la redonda, las dos blancas, las cuatro negras y las ocho corcheas de «Practico»; logro 14 de 15) y 4 (Desafío MI–FA–SOL–FA–MI de `N1_cuerda1`, |MI FA SOL FA|MI redonda|, dos veces; logro 9 de 10). La entrega de las clases 2 y 4 muestra el resultado.
- **G1-30** (carga de la clase 11): sigue como decisión del director; no se tocó.
- **Impacto audiovisual:** COMPLEMENTARIA. Láminas `N1_cualidades_sonido` y `N1_cuerda1` sin cambios; suma `09fb45363311`; producción sin cambios.
- **Candidata v181:** SHA-256 `e2284a761a181624…`; se arma igual que la v180 (`subir_alcance_g1.js` → `subir_mastil.js` → `subir_g1_bloque.js`). Revisión directa: 7 puntos (`revision/v181.json`), copia de prueba versión `1796243160-3bd8`.

### SMI-09 · Sistema Maestro de Ejecución Semiautónoma y Auditoría Integral (Aprobada por el director y publicada en v180)

- **Autorizada** por el director el 2026-12-02 sobre la v179 (`be7db13`), con la metodología de ejecución semiautónoma (`CLAUDE.md` §1.1).
- **Intervenciones, en orden de dependencia** (un commit verificable cada una; script `subir_g1_bloque.js`, grupos `AMA_GRUPOS`):
  1. **G1-C11-PREP (cierre)** `74c3802`: `[[rasgueo-c10]]`, el rasgueo hacia abajo explicado y con sonido antes de «Paso a paso» (criterio de SMI-07: «rasgueo explicado antes de la clase 10»). `rasgueo.js` admite varias configuraciones.
  2. **G1-EXPLICA** `f2443f3`: clase 4 (SOL encima del pentagrama), 7 (ayuda del ejercicio de la cuenta), 9 («Cómo afinar con el afinador» y «E = EM»), 12 («Repaso del Nivel 1» en el paso Leer). Solo texto nuevo.
  3. **G1-07** `459b6a0`: `ritmo.js`, las 5 láminas de ritmo suenan a 60 BPM con el 1 acentuado (clases 5, 6 y 7); Interpreta con logro.
  4. **G1-06** `b10a403`: `acordes.js`, Em, EM, Am, A y D completos, nota por nota y «Comparar» (clases 9 a 12).
  5. **G1-RETOS** `4074b44`: «🎵 Interpreto · Desafío AMA» en las clases 5, 7 y 9 y la evidencia en la entrega (`desafios.js`).
- **Incidencia corregida:** el primer nombre del módulo de desafíos (`retos.js`) pisaba el archivo existente de recompensas semanales; se recuperó desde Git antes de cualquier commit y el módulo se llama `desafios.js`. La candidata no cambió (comparada byte a byte).
- **Impacto audiovisual:** COMPLEMENTARIA en todas. Láminas (suma `09fb45363311`), guiones y producción (`e0bc8cc`) sin cambios. «EM» de la clase 9 se conserva (su guion lo usa).
- **Candidata v180 consolidada:** SHA-256 `bf946532b1536112…`; se arma con `subir_alcance_g1.js` → `subir_mastil.js` → `subir_g1_bloque.js` sobre `publicada/plataforma.html`. Revisión directa: 24 puntos en 5 grupos (`revision/v180.json`), con «Aprobar», «Observación» y «Copiar mi informe».
- **Auditoría final de Guitarra N1** (MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR; ✔ cumple · ◐ parcial):

  | Clase | M | E | C | P | Pendiente |
  | --- | --- | --- | --- | --- | --- |
  | 1 | ✔ | ✔ | ✔ | ✔ | Sin «🎵» (G1-28) |
  | 2 | ✔ | ✔ | ✔ | ✔ | Muy cargada (así lo pide el mapa); sin «🎵» |
  | 3 | ✔ | ◐ | ✔ | ✔ | Las cualidades del sonido no suenan (G1-29) |
  | 4 | ✔ | ✔ | ✔ | ✔ | Sin «🎵» (clase de evaluación) |
  | 5 | ✔ | ✔ | ✔ | ✔ | G1-20 (lámina de figuras sin texto, prioridad baja) |
  | 6 | ✔ | ✔ | ✔ | ✔ | — |
  | 7 | ✔ | ✔ | ✔ | ✔ | — |
  | 8 | ✔ | ✔ | ✔ | ✔ | — |
  | 9 | ✔ | ✔ | ✔ | ✔ | — |
  | 10 | ✔ | ✔ | ✔ | ✔ | — |
  | 11 | ✔ | ✔ | ◐ | ✔ | Cinco temas nuevos (G1-30, decisión del director) |
  | 12 | ✔ | ✔ | ✔ | ✔ | — |

  Exactitud musical: sin errores (alturas, digitaciones, acordes y ritmos comprobados contra las láminas). Transversal: botones de las diapositivas (T-01) y el paso «Ver», no verificable en la copia local.
- **Auditoría general de la academia** (solo lectura): `AMA_AUDIT_MATRIX_V2.md` §5, con el plan por bloques.

### SMI-08.9 · G1-C11-PREP · Escala de Do, notas de las cuerdas 3 a 5 y rasgueos · Clase 11 de Guitarra N1 (Resuelta: aprobada y publicada en v180, dentro de SMI-09)

- **Autorizada** por el director el 2026-12-02, sobre la v179 (`be7db13`). Solo la clase 11.
- **Diagnóstico:**
  - la escala de Do de la lámina `N1_escala_do` (primera posición) pide DO, RE, MI, FA, SOL y LA en las cuerdas 3.ª, 4.ª y 5.ª. Ninguna clase anterior las enseña (3: cuerdas al aire; 4, 6, 7 y 8: cuerdas 1 y 2);
  - tonos y semitonos ya se enseñan en la clase 10 (T T S T T T S);
  - los dos rasgueos del currículo (↓ ↓ ↓ ↓ con A A D D E E A A; ↓↑ ×4 con Em Em Am Am) solo estaban en láminas y en un cuadro sin sonido;
  - G1-ALCANCE ya retiró de la clase 11 lo avanzado (C, G, F con cejilla, escala de Sol, Fa♯) y dejó una práctica con la escala sin modalidades, D, A y E, y el cuadro de rasgueos. No se repite.
- **Qué hace (todo en el paso Practicar de la clase 11):**
  - `[[mastil-c11n]]`, antes de la lámina de la escala: las seis notas nuevas con nombre, color, cuerda, traste, dedo y sonido real con su octava (DO3 a LA3). Tiene Explorar, «Encuentra la nota» (logro: 8 de 10) y la secuencia DO–RE–MI–FA–SOL–LA;
  - `[[mastil-c11]]`, debajo de la lámina: la escala de 16 negras (subiendo y bajando).
    - **1 · Escucha y observa:** completa, subiendo, bajando, cada compás y cada nota; pausa, seguir, detener y repetir; botones **T/S** que suenan la distancia;
    - **2 · Lee y toca:** las 16 notas en orden;
    - **3 · Interpreta:** metrónomo desde 60 BPM; logro: 15 de 16; sube de 5 en 5 después de lograrlo;
  - `[[rasgueo-c11]]`, al empezar «🎸 Practico»: primero la explicación (↓, ↑, pulso y muñeca).
    - **1 · Escucha y observa:** suena con el metrónomo y resalta el tiempo, la flecha y el acorde; los botones ↓ y ↑ suenan un golpe suelto;
    - **2 · Interpreta:** el estudiante toca ↓ o ↑ en cada golpe; logro: 29 de 32; empieza a 60 BPM y sube de 5 en 5 después de lograrlo;
  - la práctica G1-ALCANCE de la clase 11 conserva D, A, E y los consejos. La escala sin modalidades y el cuadro de rasgueos salen de ella porque ahora son interactivos arriba; el original queda en el historial de Git.
- **Archivos:**
  - `contenido/plataforma/mastil.js`: dos configuraciones y extensiones reutilizables (sonido real con octava, T/S, nombres de frase y textos por obra);
  - `rasgueo.js` (nuevo);
  - `subir_mastil.js`: lleva `rasgueo.js` y los marcadores de la clase 11;
  - `alcance_g1.js`: práctica de la clase 11;
  - `contenido/guitarra/nivel-1/clase-11.md`: solo tres líneas de marcador;
  - `revision/v180.json`: 7 puntos de revisión directa.
- **Impacto audiovisual:** COMPLEMENTARIA. Las láminas `N1_escala_do`, `N1_rasgueo`, `G13_rasgueo`, `N1_acorde_D` y `N1_tablatura` no cambian. Guiones, videos y producción sin cambios.
- **Candidata v180:**
  - se arma con `node contenido/plataforma/subir_alcance_g1.js publicada/plataforma.html <tmp>` y después `node contenido/plataforma/subir_mastil.js <tmp> <salida> [--repo]`;
  - SHA-256 `a5b74a69b0073cef…`;
  - sin publicar. Copia privada de prueba con revisión directa: versión `1796240792-6ee7`.

### Protocolo Permanente de Revisión Directa AMA (Aprobado por el director el 2026-12-02; procedimiento institucional permanente)

- **Pedido** por el director el 2026-12-02: toda versión candidata se entrega con acceso directo a lo modificado. Vale para todas las intervenciones futuras (procedimiento en `AMA_QUALITY_CONTROL.md` §3.1).
- **Qué hace el Modo de Revisión del Director** (`contenido/plataforma/revision.js`): aviso fijo «COPIA DE PRUEBA»; panel que se abre solo con los puntos pendientes (ruta carrera · nivel · clase · sección, qué revisar, «Ir ▶» y «Marcar revisado»); botones ◀ ▶ para pasar de un punto a otro; un toque abre la clase, el paso, la modalidad del interactivo y el tamaño de letra del punto, sin completar clases anteriores; enlaces directos `#rev-N`, si el entorno conserva el `#`.
- **Solo en la copia de prueba:** `node contenido/plataforma/preparar_revision.js <candidata.html> <copia.html> contenido/plataforma/revision/vNNN.json`. El script se niega a escribir en `publicada/` y a aplicarse dos veces. La candidata y la oficial no lo llevan. No toca `S.done`, notas, evaluaciones ni la base de datos: solo quita el candado de las clases en esa copia, cuyo guardado es del navegador y aparte de la oficial.
- **Puntos de la v179:** `contenido/plataforma/revision/v179.json` (5 puntos de G1-HIMNO en la clase 8).
- **Impacto audiovisual:** SIN IMPACTO.
- **Aprobación (2026-12-02):** el director aprobó el modo tras 5 pruebas en su teléfono y lo consolidó con estas **reglas permanentes**: 1) toda candidata futura abre un panel de revisión directa con los puntos modificados; 2) el director no tiene que completar clases anteriores para revisar una mejora; 3) el sistema es exclusivo de la copia privada de prueba; 4) no afecta cuentas, evaluaciones ni progresión de los estudiantes; 5) se mantiene `CLAUDE.md` §3.1; 6) no se modifican videos, guiones, locuciones, láminas originales ni sincronizaciones; 7) `ama-production-system` sigue en solo lectura; 8) no se ejecuta `subir_diseno_n1.js`. Los archivos fuente quedan en el repositorio y la plataforma oficial no los incluye (comprobado en la v179 publicada: ningún rastro del modo y el candado original de las clases intacto).

### SMI-01 · Sistema Maestro Institucional (Cerrada el 2026-12-02: aprobada por el director, junto con su consolidación SMI-04)

- **Objetivo:** que las instrucciones institucionales valgan para todas las carreras, asignaturas y niveles, presentes y futuros.
- **Archivos:**
  - `CLAUDE.md`, completo;
  - `.claude/skills/ama-auditar`, `ama-crear`, `ama-actualizar` y `ama-validar`;
  - actualizados sin duplicar: `AMA_VISUAL_STANDARD.md`, `AMA_QUALITY_CONTROL.md`, `AMA_AUDIT_MATRIX_V2.md` y este plan. `AMA_MASTER_PROMPT.md` no cambia: es el texto del director.
- **Incluye:**
  - fichas de guitarra, piano, bajo, batería, canto, Audio Técnica, Música e IA y Nivel 4 (solo con el contenido del director y citas RVR1960);
  - principios de educación interactiva, inclusiva, entretenida, accesible y apropiada para cada edad;
  - evolución de recursos con respaldo en `contenido/respaldo/`;
  - herencia automática para carreras nuevas;
  - identidad institucional sin cambios.
- **No toca:** clases, plataforma publicada ni página pública.
- **Continuidad:** SMI-03 (diagnóstico del 2026-12-02) y SMI-04 (sincronización por avance directo y consolidación documental del 2026-12-02; cerrada el mismo día). Siguiente: SMI-05, validación operativa de las cuatro Skills.

### SMI-08.7 · G1-HIMNO · Clase 8 de Guitarra N1 (Resuelta: aprobada por el director y publicada en v179)

- **Autorizada** por el director el 2026-12-02, sobre la v178 (`ee45b54`). Solo la clase 8.
- **Qué hace:** `[[mastil-c8]]` debajo de la partitura y de la lámina de notas (las dos se conservan): el mismo mástil interactivo (AMA Music Lab, G1-MASTIL) con Explorar y tres modalidades: **1 · Escucha y observa** (melodía completa, cada frase, cada compás y cada nota; pausa, seguir, detener, repetir; tempo desde 60 BPM; la nota que suena se resalta en la tira y el mástil con su lugar, dedo y figura), **2 · Lee y toca** (las 30 notas en orden; logro sin errores ni ayuda) y **3 · Interpreta** (4 clics de entrada y metrónomo; el estudiante toca cada nota a su tiempo; logro: 27 de 30 correctas y a tiempo; el tempo sube de 5 en 5 solo después de lograrlo; señala los compases que hay que repasar).
- **Exactitud:** melodía tomada de la lámina institucional `N1_oda_alegria.svg` (pentagrama y tablatura): 8 compases de 4/4, 30 notas; negras salvo el RE final de la frase 1 y el DO final (blancas). Alturas reales: MI4, FA4, SOL4 (1.ª cuerda), DO4, RE4 (2.ª cuerda); dedos aire, 1 y 3. Comprobado el sonido nota por nota y las duraciones (1,00 s y 2,00 s a 60 BPM).
- **Archivos:** `contenido/plataforma/mastil.js` (configuración de la clase 8 y dos modalidades reutilizables), `subir_mastil.js` (marcador de la clase 8) y `contenido/guitarra/nivel-1/clase-8.md` (solo la línea `[[mastil-c8]]`).
- **Impacto audiovisual:** COMPLEMENTARIA: las láminas `N1_oda_alegria` y `N1_cuerdas_1y2` (que usa el guion C08) no cambian; guiones, videos y producción sin cambios.
- **Candidata v179:** `node contenido/plataforma/subir_mastil.js contenido/plataforma/publicada/plataforma.html <salida> [--repo]` sobre la v178; resultado (v179) con SHA-256 `eefbe6665527d5d6…`.
- **Aprobada** por el director el 2026-12-02 (9 pruebas pedagógicas en su teléfono, satisfactorias) y **publicada como v179** (versión `1796239645-4972` del artifact oficial). Respaldo funcional de la v178 en `contenido/respaldo/2026-12-02_v178-antes-de-v179/`.

### SMI-08.5 · G1-ALCANCE · Progresión de las prácticas de Guitarra N1 (Resuelta: aprobada por el director y publicada en v178)

- **Autorizada** por el director el 2026-12-02, sobre la v177 (`cca97f9`).
- **Retirado de la práctica activa** (lecciones antiguas conservadas, no se borra nada): clase 8 «Leer la partitura y tocar con claridad» (D.C., Fine, Coda, barra de repetición, octava en las cuerdas 5–3); clase 10 «Tonos, semitonos y el mástil» (posiciones, espejos) y «Acordes menores: Em, Am y Dm»; clase 11 «Escala mayor y acordes C, G y F» (cejilla, Sol mayor, Fa♯).
- **Reubicado en el Nivel 2** (`G23MAP`): «Tonos, semitonos y el mástil» → clase 14 (octavas entre cuerdas, primera posición); «Acordes menores» → clase 20 (Dm); «Escala mayor y acordes C, G y F» → clase 21 (F con cejilla). «Leer la partitura» no tiene clase que enseñe D.C./Fine/Coda: **conservada y sin asignar, a decisión del director**.
- **Prácticas equivalentes** (componentes existentes): clase 8, las notas del himno en el mástil que suena y errores comunes; clase 10, tonos y semitonos en la 1.ª cuerda, los dedos, Em, Am, E y A, y errores comunes; clase 11, la escala de Do que suena, D, A y E, los dos rasgueos y errores comunes. Se agregan los diagramas de E y A, que faltaban.
- **Seguridad del avance:** `G1MAP` no cambia (lo usa la migración del avance; una lista vacía marcaría la clase como hecha). Comprobado: un estudiante nuevo no recibe clases marcadas.
- **Archivos:** `contenido/plataforma/alcance_g1.js` y `subir_alcance_g1.js` (repetible; no escribe en el repositorio). Textos de clases, láminas y videos sin cambios.
- **Impacto audiovisual:** SIN IMPACTO, comprobado: los guiones no mencionan esos contenidos y no se toca ninguna lámina.
- **Candidata v178:** `node contenido/plataforma/subir_alcance_g1.js contenido/plataforma/publicada/plataforma.html <salida>` sobre la v177 (SHA-256 `103b91b107b5f6c3…`). Publicada el 2026-12-02 (versión del artifact `1796236980-814a`). Respaldo funcional de la v177 en `contenido/respaldo/2026-12-02_v177-antes-de-v178/`. 8 de 8 pruebas del director en su teléfono. La lección de D.C., Fine y Coda queda como recurso pendiente de asignación curricular (G1-24).

### SMI-08.3 · Guitarra N1 · Clase 2 · Correa, capotraste y púa (Aprobada por el director y publicada en v177)

- **Autorizada** por el director el 2026-12-02. Solo la clase 2.
- **Láminas del director** (originales en `contenido/diseno/director/2026-12-02_c2_accesorios/`): `G1_pua_sujecion.svg`, `G1_capo_posicion.svg` y `G1_correa_instalada.svg`, generadas con `laminas_c2_accesorios.py` (1100 px, 115–128 KB, con texto alternativo). Revisadas: colocación y anatomía correctas.
- **Texto:** «Mis accesorios» pasa a una pantalla de presentación y tres pantallas (púa, capotraste, correa), cada una con la lámina nueva, sus puntos clave y la lámina paso a paso que ya tenía. Una práctica de accesorios, «¿Lo logré?» ajustado y una pregunta nueva (dónde va el capotraste). Script repetible `subir_c2_accesorios.js` (con `--repo` actualiza `clase-2.md`).
- **Impacto audiovisual:** COMPLEMENTARIA. `G1_accesorios`, `G1_pua`, `G1_capo` y `G1_correa` (video C02) y las fotos del video se conservan sin cambios; las láminas del director se agregan, no sustituyen. Videos, guiones y producción intactos.
- **Candidata v177:** `node contenido/plataforma/subir_c2_accesorios.js contenido/plataforma/publicada/plataforma.html <salida>` sobre la v176 (SHA-256 `898881195f9d87b9…`). Publicada el 2026-12-02 en la v177 (versión del artifact `1796231844-6338`), con las 3 láminas nuevas. Respaldo funcional de la v176 en `contenido/respaldo/2026-12-02_v176-antes-de-v177/`. **Completados:** los ajustes de la púa, el capotraste y la correa de la clase 2 (7 de 7 pruebas del director en su teléfono).

### G1-OIDO · «Entreno mi oído» en las 36 clases de guitarra (SMI-08.1 · Aprobada por el director y publicada en v176)

- **Autorizada** por el director el 2026-12-02, al aprobar el informe SMI-07.
- **Causa:** `odTipo` (`contenido/plataforma/oido.js`) solo aceptaba claves `<nivel>-0<carrera>-<índice>`; las clases del Método Integral de guitarra usan `<nivel>-0guitarra-c<N>`, con N corrido de 1 a 36.
- **Solución:** `odTipo` reconoce también `…-cN` y calcula el índice dentro del nivel (N − 1 − 12 × nivel). Reutiliza el mismo ejercicio, sus textos y su retroalimentación; no agrega componentes.
- **Archivos:** `contenido/plataforma/oido.js` (MEJORAR) y `contenido/plataforma/subir_oido.js` (nuevo: sube solo este módulo, es repetible y no escribe láminas; ver INST-16).
- **v176:** generada con `node contenido/plataforma/subir_oido.js <v175> <salida>` (SHA-256 `3b6490727e31dade…`), publicada el 2026-12-02 (versión del artifact `1796228646-ed6a`) y guardada en `publicada/plataforma.html`. Respaldo funcional de la v175 en `contenido/respaldo/2026-12-02_v175-antes-de-v176/`.
- **Momento del principio:** ESCUCHAR y PRACTICAR (entrenamiento auditivo con retroalimentación) en las 36 clases de guitarra.
- **Impacto audiovisual:** SIN IMPACTO, comprobado: solo código de la plataforma; láminas, guiones, videos y producción sin cambios.
- **Pruebas:** `AMA_QUALITY_CONTROL.md` §4 (11 filas, incluidas las 36 clases una por una). El director hizo 8 pruebas en su teléfono, todas satisfactorias, y aprobó la orden.
- **Copia de prueba:** https://claude.ai/artifact/RBvY9CEKic9QCbFap71FKN (independiente de la oficial, sin capacidades).

### SMI-07.1 · Protección audiovisual y continuidad pedagógica (Desarrollada; espera la aprobación del director)

- **Autorizada** por el director el 2026-12-02.
- **Consolidación:** commit `61b42a9` (Fase 1 de SMI-07) verificado y subido solo a la rama `ccr-2c8b2d7b-b5lyol`, con avance directo y sin force. `main` sigue en `366ac65`.
- **Protocolo Permanente de Protección Audiovisual AMA:** texto único en `CLAUDE.md` §3.1, citado en las 4 Skills, en `AMA_QUALITY_CONTROL.md` §2 y §3, en el formato de informe (§3 de este plan) y en la Matriz (INST-14 y el inventario de láminas compartidas en §4).
- **Validación operativa de las Skills modificadas: pendiente.** Una sesión carga las Skills al empezar, así que esta sesión no prueba sus versiones nuevas. Hay que probarlas en una sesión nueva (INST-15).
- **No incluye:** cambios en clases, plataforma v175, videos ni producción; G1-07; integración en `main`; push de commits nuevos.

### SMI-07 · Auditoría Pedagógica Integral AMA · Guitarra Nivel 1 (Fase 1 hecha; informe entregado, espera la decisión del director)

- **Autorizada** por el director el 2026-12-02, junto con la aprobación de SMI-06.1.
- **Fase 1 (cierre institucional):** O2 y O3 corregidos (INST-12 e INST-13); C2, C3 y C4 en la Matriz (G1-19 a G1-21); lectura de `ama-production-system` (INST-10); discrepancia de Music Lab verificada (INST-11, decisión del director).
- **Fases 2 a 6:** auditoría de las 12 clases con `/ama-auditar`, solo diagnóstico. Sin cambios en clases, plataforma ni recursos. Los hallazgos nuevos se proponen en el informe y se escriben en la Matriz solo con autorización.
- **No incluye:** G1-07, push ni publicación.

### SMI-06 · Fortalecimiento del Sistema Maestro (Integrada en `main` el 2026-12-02; validación operativa SMI-06.1 aprobada por el director)

- **Origen:** validación operativa SMI-05 del 2026-12-02 (hallazgos INST-06 a INST-09).
- **Archivos:** las 4 Skills de `.claude/skills/` y `AMA_QUALITY_CONTROL.md`; registro en la Matriz y en este plan. No toca clases, plataforma, `index.html`, `afinador.html` ni `img/`.
- **Resultado:**
  - principio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR aplicado en las 4 Skills según su función;
  - `ama-validar` con los 14 criterios y cuatro resultados posibles (Cumple, Fallida, Pendiente, No aplica), siempre con evidencia;
  - numeración del control de calidad corregida (criterios 11 a 14) y calidad pedagógica ampliada (sin usar solo la cantidad de palabras);
  - los seis documentos de AMA Music Lab en `ama-crear` y `ama-actualizar`;
  - el sistema de producción `ama-production-system` en `ama-crear`, `ama-actualizar` y `ama-validar`, con dos dependencias pendientes: storyboard y control visual de videos.
- **Validación operativa (SMI-06.1): aprobada por el director el 2026-12-02.** Hecha en una sesión nueva sobre `366ac65`: las 4 Skills cargadas y coherentes con `CLAUDE.md`; observaciones O1 a O3 cerradas en SMI-07.

### G1-C01-PILOTO · Guitarra N1 · Clase 1 (Desarrollada y probada; falta la aprobación del director)

- **Objetivo pedagógico:** reconocer las 7 notas por su nombre, cifrado, grado y sonido, y distinguir melodía, armonía y ritmo escuchándolos.
- **Archivos:**
  - nuevos: `contenido/plataforma/piloto.js` y `contenido/plataforma/subir_piloto.js`;
  - modificados: `contenido/guitarra/nivel-1/clase-1.md` y `contenido/plataforma/publicada/plataforma.html`.
- **Se conserva:** las diapositivas, ¿Qué suena?, el Juego de los grados, las preguntas de repaso y el ánimo de Arpi.
- **Se crea:**
  - Descubrir, con la escala que suena;
  - el explorador de notas;
  - una pregunta con sonido;
  - una misión por logro demostrado;
  - el aviso de la clase 2;
  - el tamaño de letra para toda la plataforma.
- **Criterios de aceptación:** frecuencias exactas; sin depender del color; 375 px y teclado; misión solo con 8/10 y 5/5; A++ sin cortes; sin errores y sin cambios en otras carreras.
- **Resultado:** publicada en v171 (commit 098692c). Las pruebas están en `AMA_QUALITY_CONTROL.md`.
- **Cambios respecto al plan:** no se agregó el afinador (la afinación no se enseña en el N1), y la pregunta con sonido va en «✅ ¿Lo logré?» (paso Entregar), no en Prueba.

### G1-C01-PERFECCIONAMIENTO · Guitarra N1 · Clase 1 (Aprobada por el director; publicada en v172)

- **Origen:** auditoría de la v171 del 2026-11-30 (hallazgos G1-11 a G1-15).
- **Objetivo:** que la clase piloto cumpla el estándar visual y de accesibilidad sin cambiar lo que funciona.
- **Archivos:**
  - modificados: `contenido/plataforma/piloto.js` y `contenido/plataforma/guitarra_img/G1_grados.svg`;
  - respaldo: `contenido/respaldo/2026-11-30_colores-estandar/plataforma/guitarra_img/G1_grados.svg`;
  - registro: `AMA_AUDIT_MATRIX_V2.md`, `AMA_QUALITY_CONTROL.md` y este plan.
- **No cambia:** el texto de la clase, el cuadro de comentarios ni las otras clases. La lámina compartida cambia de color en la clase 1 de las 5 carreras, con autorización del director.
- **Resultado:**
  1. cuadro de comentarios: la causa es el envoltorio de claude.ai; en la plataforma publicada no hay defecto y no se tocó (G1-11);
  2. `G1_grados.svg` con los colores del estándar (G1-12);
  3. contraste del explorador de al menos 4,5:1 en los 8 grados (G1-13);
  4. el lector de pantalla da un aviso al empezar y uno al terminar la escala (G1-14);
  5. el video de la clase 1 sigue pendiente dentro de A4 (G1-15).

### G1-MASTIL · Guitarra N1 · Clases 3, 4, 6 y 7 (Completada: aprobada por el director y publicada en v173 y v175)

- **Objetivo pedagógico:** ubicar y escuchar las cuerdas al aire y las notas de la 1.ª y 2.ª cuerda tocándolas en un mástil.
- **Idea:** un mástil interactivo reutilizable (guitarra de 6 cuerdas y bajo de 5) que suena al tocar cada nota, con nombre, letra y color.
- **Transforma:** N1_cuerdas, N1_cuerda1, N1_cuerda2 y N1_cuerdas_1y2. Las láminas se conservan como respaldo.
- **Resultado:**
  - clase 3: publicada en v173 (AMA-ML-01), aprobada con 8 de 8 pruebas en el teléfono del director;
  - clases 4, 6 y 7: publicadas en v175 (commit `c4b6eeb`, órdenes AMA-ML-09 a 11 y 12), aprobadas con 8/8, 8/8 y 10/10 pruebas;
  - láminas N1_cuerdas, N1_cuerda1, N1_cuerda2 y N1_cuerdas_1y2 conservadas; hallazgo G1-05 resuelto.

### Siguientes órdenes candidatas (sin plan todavía)

- G1-ACORDES y G1-RITMO: desarrolladas en SMI-09 (candidata v180).
- Plan por bloques de la academia: `AMA_AUDIT_MATRIX_V2.md` §5.
- G1-C02 en adelante: misión por clase.

## 3. Formato del informe de entrega

Después de cada orden se informa:

- correcciones realizadas;
- archivos modificados y nuevos;
- recursos conservados y sustituidos;
- impacto audiovisual de cada cambio (`CLAUDE.md` §3.1): SIN IMPACTO, COMPLEMENTARIA, IMPACTO AUDIOVISUAL o PENDIENTE DE VERIFICACIÓN, y la confirmación de que ningún video ni recurso de producción cambió;
- mejoras pedagógicas;
- interactivos incorporados;
- pruebas ejecutadas y sus resultados;
- problemas pendientes;
- recomendaciones;
- el enlace de la copia de prueba con el Modo de Revisión del Director y su lista de puntos (`AMA_QUALITY_CONTROL.md` §3.1).

Después se espera la aprobación del director.

## 4. Bitácora

Registro de modificaciones, decisiones, incidencias y pruebas. Lo más nuevo va arriba.

| Fecha | Tipo | Detalle |
| --- | --- | --- |
| 2026-12-14 | Publicación | **AMA-EXP-10.2.4 · Plataforma v189 oficial (AMA Music Start).** El director aprobó la copia de prueba después de revisarla. Respaldo de la v188 en `contenido/respaldo/2026-12-14_v188_oficial/` (con SHA256SUMS). La v189 es la candidata probada, byte a byte, sin Modo de Revisión. Se publicó en https://claude.ai/artifact/WJNwYKDShseYxAFLTbHmxS (versión 1797279394-5032) sin `capabilities`: 20 reglas, 265 archivos y datos conservados. El panel de comentarios oculto no bloquea la navegación en el visor real. Sin cambios en videos, guiones, locuciones, clases ni recursos maestros |
| 2026-12-14 | Prueba | **AMA-EXP-10.2.3 · AMA Music Start en copia de prueba.** Módulo `contenido/plataforma/music_start.js` + `subir_music_start.js` (idempotente) + `revision/v189.json` (7 puntos). Copia privada con Modo de Revisión: https://claude.ai/artifact/BPYwRy68gyqybQryNL7PL2 (mismas capacidades y 20 reglas, base propia, solo las 9 láminas que usa Music Start). Puerta opcional con 6 espacios (3+5+6+7+2+2 = 25 min, sin contar la prueba de ubicación). Reutiliza descubre, pregunta-sonido, explorador, diccionario, láminas, instrumento virtual, afinador y ubicación. Modo sin efectos: lo que hagan esas herramientas se deshace al salir y no se sincroniza con `prog`. Registro local de visitas `amaMSv`, separado por estudiante. Sin cambios en la vista infantil, las clases, los videos, las reglas ni la v188 oficial. Observación previa, no tocada: en la v188 el panel `#opi` oculto conserva `display:flex` y en una prueba local sin el reinicio del visor bloquea los toques; verificar en el visor real |
| 2026-12-14 | Decisión | El director aprobó AMA-EXP-10.2.1 y el plan AMA-EXP-10.2.2 con sus textos. **Locuciones:** las 12 locuciones existentes de AMA Student Experience están en Google Drive › `AMA_STUDENT_EXPERIENCE/04_RECURSOS_AUDIOVISUALES`; no se generan ni se integran todavía. El banco original de 200 términos (AMA-EXP-10.2.1) sigue pendiente de recuperación; Music Start usa el diccionario existente. AMA Music Journey conserva la autoridad sobre la orientación y la convalidación |
| 2026-12-14 | Prueba | **AMA-RI-12 · SMI-15 entorno de pruebas.** Copia privada https://claude.ai/artifact/1ptqUyb2S6pjZ8YT9Ur9Px: v188 con franja «COPIA DE PRUEBA SMI-15», mismas capacidades y 20 reglas, base propia sin datos reales. Datos ficticios «Estudiante Ficticio B» en `prog`, `eval` y `port`. Verificación por la API: con nivel `interact`, `prog` vacío, la nota de B ilegible y la escritura en `eval` rechazada; con `admin`, el avance visible. Instrucciones D1–D3 y propuestas de menores, roles y A2 en `contenido/plataforma/smi15/`. La oficial v188 y sus reglas, sin cambios. Pendiente: pruebas del director en el teléfono |
| 2026-12-14 | Decisión | El director aprobó el diagnóstico de AMA-RI-11; `main` por fast-forward a `904556c`. **Política de menores:** claude.ai exige 18 años; no se habilitan cuentas de menores en claude.ai. El alojamiento definitivo debe contemplar cuentas propias, consentimiento verificable del tutor, protección de datos y grabaciones, y acceso restringido. Roles con privilegio mínimo: los profesores sin publicación, sin cambio de reglas y sin acceso indiscriminado. A2: propuesta técnica sin contratar ni implementar |
| 2026-12-14 | Prueba | **AMA-RI-11 · SMI-15 diagnóstico operativo** (solo lectura de la v188, de las 20 reglas vivas y del contrato 0.2.92; sin datos reales, sin cuentas nuevas, sin cambios): identidad y sesión delegadas en claude.ai; perfil sensible solo en el teléfono; reglas coherentes con las 11 colecciones, sin exposición entre estudiantes. Riesgos: menores (edad mínima de claude.ai, tutor sin registro, grabaciones), falta el rol de profesor (hoy solo como editor con poder total), registro por invitación manual (A2), perfil local que se pierde, y posible rechazo de audios en el portafolio para colaboradores de fuera de la organización (por comprobar). Pruebas D1–D5 del director en `contenido/plataforma/smi15/SMI-15_Diagnostico_operativo.md` |
| 2026-12-14 | Decisión | **SMI-14 técnicamente cerrada.** El director aprobó AMA-RI-10 y firmó el cierre técnico de SMI-14 (AMA-RI-11); `main` por fast-forward a `8e54a32`. Siguen abiertos el cierre documental definitivo (las ocho etapas originales y la transferencia de los respaldos externos) y las aprobaciones individuales NO VERIFICADO; no son fallos del sistema audiovisual. La v188 sigue como oficial; `ama-production-system` en solo lectura. Se autoriza el diagnóstico operativo de SMI-15 sin modificar la plataforma ni las reglas |
| 2026-12-14 | Modificación | **AMA-RI-10 · cierre técnico de SMI-14 (propuesta).** Acta `contenido/audiovisual/SMI-14_Acta_cierre_tecnico.md`, que separa el cierre técnico (propuesto) del cierre documental definitivo (abierto). Lista operativa única de 10 recursos maestros externos con nombre, ubicación, destino (Release privada `respaldo-maestros` + Drive institucional), huella conocida y procedimiento con comprobación por API (`SMI-14_Respaldos_externos.md`): todos PENDIENTES DE TRANSFERENCIA. AMA Voice V4: se conserva en ElevenLabs; sus datos de configuración están por documentar (no están en ningún repositorio). Pendientes registrados que no son fallos: las 8 etapas, las transferencias, 21 másteres NO VERIFICADO y la V2 de C02 |
| 2026-12-14 | Decisión | El director aprobó AMA-RI-09: `main` por fast-forward a `0694a1a`; ratificó las nomenclaturas `G`, `P`, `B`, `V`, `BT`, `AT`, `IA` y `FM`; aprobó el estándar cromático, la plantilla audiovisual transversal y el registro único de aprobaciones; ratificó las ramas de producción y sus Releases como archivo técnico institucional versionado, sin integrarlas. Producción sigue en solo lectura; la v188 sigue como oficial |
| 2026-12-14 | Modificación | **AMA-RI-09 · estandarización audiovisual.** (A) `main` por fast-forward a `609c091`; la plataforma oficial sigue en v188. (B) Un solo commit documental en `ama-production-system` (`a54f9a8`, autorización excepcional; el repositorio vuelve a ser de solo lectura): README con la nomenclatura de las 8 carreras (`G`, `P`, `B`, `BT`, `V`, `AT`, `IA`, `FM`); Protocolo AMA Motion & Sound con alcance a todas las carreras según su estado curricular (§8), estándar cromático armonizado (dorado = identidad y énfasis; rojo `#E5312B` = señalización pedagógica; colores de nota sin cambios) y ratificación de metodología, calidad, accesibilidad, sincronización, Full HD, versionado y respaldo (§9); nueva `docs/PLANTILLA_AUDIOVISUAL_INSTITUCIONAL.md`. Espejo cromático en `AMA_VISUAL_STANDARD.md` §1 y §7. (C) Registro único `contenido/audiovisual/REGISTRO_APROBACIONES_AUDIOVISUALES.csv` con los 23 másteres (1 aprobado, C02 por escenas con la V2 NO VERIFICADO, 21 NO VERIFICADO). (D) Ramas de producción y Releases conservados como archivo técnico, sin integrar; 8 maestros externos identificados, ninguno declarado respaldado. Sin cambios en videos, guiones, locuciones, láminas, configuraciones, motor ni flujos |
| 2026-12-14 | Decisión | El director aprobó AMA-RI-08 y autorizó AMA-RI-09 (estandarización documental, registro de aprobaciones y protección de la producción), con autorización excepcional y limitada sobre la documentación de `ama-production-system` |
| 2026-12-14 | Prueba | **AMA-RI-08 · inventario audiovisual actualizado** (solo lectura, sin descargas): 23 másteres 1080p de Guitarra en Releases (N1 12, N2 6, N3 5), con huella y enlace en `contenido/audiovisual/masteres_guitarra_1080p.csv`; aprobación con evidencia solo en N1 C03 y N1 C02 (por escenas); 21 NO VERIFICADO. Ninguna de las 21 ramas de producción está integrada en main; son acumulativas (`n3-c03`, más `n3-c04` y `n3-c12`). Estándares: brechas de nomenclatura, alcance del Protocolo, plantilla, color de resaltado, registro único de aprobaciones y respaldo de maestros externos. Propuesta mínima de cierre de SMI-14 en `contenido/audiovisual/SMI-14_Inventario_audiovisual_2026-12-14.md` §7 |
| 2026-12-14 | Decisión | El director aprobó AMA-RI-07 y la validación técnica de **SMI-14.01** (inventario histórico del 2026-12-07: **127 archivos más la línea de encabezado**; el «128» se corrigió en el plan y en las evidencias; los archivos originales del inventario no se modificaron). Autorizó AMA-RI-08: `main` por fast-forward a `a44a584`, inventario audiovisual actualizado de solo lectura y preparación del cierre de SMI-14, sin integrar ramas de producción ni tocar recursos audiovisuales |
| 2026-12-14 | Prueba | **AMA-RI-07 · validación de SMI-14.01** (solo lectura, `ama-production-system` main `627e0e4`): CSV íntegro (`66741dcb…0a55`). Son **127 archivos más el encabezado** (el «128» contaba esa línea). 127/127 existen y coinciden en bytes y SHA-256; todo es Guitarra N1 (48 locuciones, 26 láminas, 8 subtítulos, 35 demos, 4 de firma sonora, 5 de marca, 1 plantilla). Es un inventario histórico: desde entonces hay 23 másteres 1080p de Guitarra en Releases (N1 12, N2 6, N3 5), 22 de ellos posteriores. Aprobación con evidencia: C02 y C03 de N1; los demás NO VERIFICADO. Las 21 ramas de producción no están integradas en main y sus recursos no están inventariados. Detalle: `contenido/respaldo/2026-12-14_evidencias_recuperacion/SMI-14.01/SMI-14.01_Validacion_2026-12-14.md` |
| 2026-12-14 | Modificación | **AMA-RI-07 · fase A:** `main` avanzó por fast-forward de `36f51e0` a `e3aacdc` (v188 oficial). `publicada/plataforma.html` en main = v188 viva (`82e07f86…8e75`); respaldo v187 verificado; 20 reglas de la base conservadas; sin ejecución de Pages |
| 2026-12-14 | Modificación | **AMA-RI-06 · Plataforma v188 publicada como versión oficial** (https://claude.ai/artifact/WJNwYKDShseYxAFLTbHmxS, versión `1797263756-efaf`), sin pasar `capabilities`: se conservan las 20 reglas de la base. Construida desde la v187 con `subir_n4_cdi.js` del `main` consolidado (`36f51e0`), sin la capa de revisión ni el Modo de Revisión del Director. SHA-256 de `publicada/plataforma.html`: `82e07f86819d9de89bf7cfedd1866b8badc0b4f20a220410b442ebf573258e75` (2.544.351 bytes). Respaldo recuperable de la v187 en `contenido/respaldo/2026-12-14_v187_oficial/` (SHA-256 `af2017db…3e46`), además del historial de Git (`3656d88`). Sin funciones nuevas ni cambios pedagógicos o audiovisuales |
| 2026-12-14 | Prueba | **AMA-RI-06 · comprobaciones antes y después de publicar.** (1) Integridad: la v188 reconstruida, con la capa y el Modo de Revisión (`revision/v188.json`), es idéntica byte a byte a la copia aprobada por el director el 2026-12-07 (respaldo `2ef0ad3a…7f0a`); solo cambia el envoltorio de claude.ai. (2) Compatibilidad: construcción idempotente sobre la v187 del `main` consolidado; la versión viva era igual a `publicada/plataforma.html` (v187) antes de publicar. (3) Regresión mínima, sin repetir la batería del 2026-12-07 (mismos bytes): las diferencias con la v187 están solo en el Nivel 4 y su navegación; a 375 px, sin red y sin base, Inicio, Clases, Nivel 4, Asignaturas, Cabina y Biblioteca abren igual que en la v187, sin desbordes y con 0 errores de consola; el Centro (H01–H08) abre con acceso al Nivel 4 y, sin acceso, vuelve a la portada. (4) Después de publicar: la versión viva es idéntica a `publicada/plataforma.html` y no contiene `ama-revision`, `REVDIR`, `rv-pill` ni `ama-capa-smi13` |
| 2026-12-14 | Decisión | El director aprobó AMA-RI-05 (`main` en `36f51e0`) y autorizó AMA-RI-06: publicar la v188 con comprobaciones, sin funciones nuevas, sin cambios pedagógicos ni audiovisuales, sin iniciar SMI-15 ni SMI-16, sin reanudar P02 |
| 2026-12-14 | Modificación | **AMA-RI-05 · consolidación.** (1) `main` avanzó por fast-forward de `26bb4cd` a `f191196`: entran los cuatro commits originales de SMI-13 (`b3cae8e`, `1566561`, `d7b7cec` y `f191196`), sin reescribirlos. (2) DOCX de los 4 documentos de trabajo del Nivel 4 (de `d70c7ee`) junto a sus MD idénticos en `contenido/nivel-4/SMI-13/n4_review/`; los MD de `d70c7ee` no se duplican. (3) Respaldos en `contenido/respaldo/2026-12-14_recuperacion_v188/` (v188 candidata, SHA-256 `2ef0ad3ab2063f564e50261e360fb08fafe643d2a31bf12fdd53103bd93f7f0a`) y `contenido/respaldo/2026-12-14_evidencias_recuperacion/` (P01, SMI-14.01 y Student Experience). (4) Matriz V2 §7 (P-PRE-01 a 09). (5) `contenido/piano/MAPA.md` aprobado. Sin publicar: la plataforma oficial sigue en la v187 |
| 2026-12-14 | Decisión | El director aprobó los informes AMA-RI-01 a 04 y autorizó la consolidación AMA-RI-05: integrar SMI-13 por fast-forward, un único commit documental, sin publicar la v188, sin tocar videos, guiones, locuciones ni láminas, sin reanudar P02 |
| 2026-12-14 | Modificación | **AMA-RI-03 · respaldo.** Ramas originales de SMI-13 subidas a GitHub sin force por la sesión del 2026-12-07, con la autorización escrita del director: `smi13-control-b` → `f191196d1385172a030d55c15fce899e7cce5bc8` y `ccr-6a5ee8f6-jvdzga` → `c0a679f5b95c2062b478849cb78cd758b70af4bb` (primera versión del Control B, reemplazada por `b3cae8e`). Rama `recuperacion-v188-candidata` con la copia íntegra de la v188 (copia privada de revisión, versión `1796658958-acfa`) y las evidencias |
| 2026-12-14 | Prueba | Videoclases de Guitarra en `ama-production-system`: hay Releases de máster final de N1 C01–C12, N2 C01, C02, C03, C09, C10 y C12, y N3 C01, C02, C03, C04 y C12. Aprobación con evidencia: **N1 C03** (V2, 2026-12-02) y **N1 C02** (máster final, informe AMA-C02-05). El resto: **NO VERIFICADO** (sin registro de aprobación en los repositorios). No se revisaron ni se renderizaron videos |
| 2026-12-14 | Pendiente | **SMI-14:** aprobada por el director el 2026-12-07 con ocho etapas; el documento de las etapas está pendiente de recuperación (historial de ChatGPT del director). **SMI-14.01:** inventario consolidado y CSV de 127 huellas (más la línea de encabezado; el «128» original contaba esa línea, corrección AMA-RI-08) entregados el 2026-12-07 por la sesión «AMA institutional project diagnosis»; copiados al repositorio, validados (AMA-RI-07) y aprobados (AMA-RI-08). **AMA Student Experience** (2026-12-09 y 10): pack de 12 locuciones AMA Voice V4 aprobado por el director y verificado 12/12 (SHA-256); inventario sonoro, matriz de originalidad, auditoría de la Biblioteca, Diccionario v187 (40 términos) y controles MGB entregados como archivos, fuera del repositorio; AMA-EXP-10.2.1 (banco de 200 términos) sin recuperar |
| 2026-12-14 | Decisión | Piano: el director aprobó el mapa de las 36 clases (comentario en el documento P01, 02:39 UTC) y autorizó la orden **P02** (guiones de narración de las 36 clases para ElevenLabs); P02 quedó pausada sin empezar por decisión del director |
| 2026-12-14 | Prueba | **Piano P01** (auditoría pedagógica y audiovisual previa a las locuciones, solo lectura): 36 clases correctas y publicadas idénticas al repositorio; 9 hallazgos P-PRE (Matriz V2 §7). Documento: https://claude.ai/artifact/7ZoYUTGV5zBghm7DvUL3XU |
| 2026-12-07 | Decisión | El director aprobó el informe del Control A y autorizó **solo el Control B** (implementación local aislada), con siete decisiones: (1) nombre «Diplomado en Formación Integral y Cultura de Servicio AMA» en `CLAUDE.md` §5.8 y en la copia de revisión; (2) lo aprobado en SMI-13.12 es contenido institucional autorizado (sin sustituir permisos de terceros); (3) C21 se titula «Historia, raíces y cultura del servicio»; (4) las 33 citas se conservan, no hay citas literales nuevas sin permiso, y se concilian inventarios y los 19 rótulos; (5) evaluación formal, respuestas, notas y certificación fuera hasta SMI-15; (6) rama local aislada desde `26bb4cd`; (7) documentos autorizados en `contenido/nivel-4/SMI-13/`. Sin commits, push, merge, deploy ni publicación |
| 2026-12-07 | Modificación | SMI-13 Control B en la rama local `smi13-control-b`, sin commit: `CLAUDE.md` §5.8 (nombre, C21, contenido autorizado, regla bíblica, Centro de Desarrollo Integral y evaluación fuera); título de C21 en `clase-21.md` y en el README del módulo 6 (en la plataforma oficial falta cargarlo en `n4plan` desde Administración, con autorización); `contenido/nivel-4/SMI-13/` (61 documentos con huella verificada; README; `cotejo_n4.py`; matriz de integración; conciliación bíblica); plataforma: `n4_h05.js` y su generador, `n4_cdi.js`, `subir_n4_cdi.js` (también nombre y título de C21 en los valores por defecto), capa de revisión solo para la copia privada (`n4_capa_revision.js` y `subir_capa_revision_n4.js`), y `revision/v188.json` (9 puntos). El commit `c0a679f` de la ronda anterior sigue sin push en la rama `ccr-6a5ee8f6-jvdzga` |
| 2026-12-07 | Prueba | Cotejo de las 24 clases: 65 de 65 elementos que las fichas citan como originales aparecen literalmente en el repositorio; los 5 métodos literales están localizados; 53 encabezados bíblicos (33 citas, 20 explicaciones, **19 rótulos por revisar**, reconstruidos) |
| 2026-12-07 | Prueba | Candidata v188 (+69,6 KB): idéntica a la v187 salvo los añadidos y 3 textos (nombre ×2 y C21). Pruebas con la red bloqueada (solo `file:`) y sin `window.claude`, es decir, sin base de datos: candidata y copia de revisión a 375 px sin desbordes en las 24 clases; «Practica esta clase» en las 24; capa de revisión solo en la copia (3 secciones por clase y 19 ⚠️); 8 herramientas; H05; descarga; nada escrito queda en `localStorage`; 0 errores. Pendiente: Control C |
| 2026-12-07 | Incidencia | La prueba local de la v187 mostró el cuadro de comentarios tapando la pantalla: es la incidencia conocida del 2026-11-30 (solo copias locales). Se neutralizó solo dentro de la prueba |
| 2026-12-07 | Prueba | SMI-13 Control A (solo lectura): manifiesto SMI-13.12.07 con 77 de 77 huellas correctas; 24 clases inventariadas; 0 cambios en Git. Informe A1–A12 entregado |
| 2026-12-07 | Prueba | SMI-13 Control C (local, datos ficticios, base simulada en memoria, red bloqueada): las 24 clases conservan sus campos de respuesta igual que la v187; «Marcar clase como completada» funciona; teclado y foco visibles en el Centro; voz en español; H05 revisado completo: 150 casos y 600 respuestas con la retroalimentación y la recomendada correctas, 0 fallos; descarga solo con los campos elegidos; nada escrito queda en el teléfono; contraste sin fallos; A++ sin desbordes nuevos (los de la portada del Nivel 4 ya estaban en la v187); carga con CPU ×4: v187 923 ms, v188 823 ms; la capa no reproduce ninguna de las 33 citas; pruebas de cálculo del paquete .05: 17 de 17 |
| 2026-12-07 | Modificación | Control C: en `n4_cdi.js` las listas «Ámbito de aplicación» y «Caso» perdían el vínculo con su etiqueta al cambiarles el id (lectores de pantalla). Se corrigió y se repitió la batería: 0 campos sin etiqueta. Candidata y copia de revisión regeneradas |
| 2026-12-07 | Incidencia | Control C: la única escritura en la base simulada durante el Centro fue el guardado de avance que la plataforma ya hace (`prog/`, hora de actividad); no lleva nada de lo escrito en las herramientas. Sin cambios |
| 2026-12-07 | Pendiente | Control C: no se pueden probar aquí y quedan pendientes: teléfono real del director, revisión humana (pedagógica, bíblica, legal), piloto de equivalencia virtual/presencial y publicación de la copia privada (requiere autorización) |
| 2026-12-07 | Decisión | El director aprobó el informe técnico del Control C (sujeto a su validación final) y autorizó el Control D: commit local en `smi13-control-b` sin push, copia privada de revisión v188 solo con acceso restringido, datos ficticios y sin base de producción, y conservar `c0a679f` y la rama `ccr-6a5ee8f6-jvdzga` como respaldo histórico (sin borrar, fusionar ni reescribir) |
| 2026-12-07 | Prueba | Control D: copia de revisión con los enriquecimientos de las 24 clases (ficha y aplicación empresarial en las 24), 8 herramientas H01–H08 y 150 casos H05 distintos de las 24 clases; corrección de etiquetas incluida; 0 claves de examen, 0 correos, 0 credenciales. Regresión: las 239 clases de Guitarra, Piano, Bajo, Batería, Canto y teoría muestran exactamente el mismo texto que en la v187, igual que AMA Audio Lab, laboratorio, cabina, inicio y clases; 0 errores |
| 2026-12-07 | Modificación | Control D: copia de revisión v188 cargada en la copia de prueba privada https://claude.ai/artifact/RBvY9CEKic9QCbFap71FKN (versión `1796658958-acfa`): solo visible para el director, sin capacidades (sin base de datos, cuentas, descargas ni recursos reales), solo cambió `index.html`; imágenes sin cambios. La oficial sigue en v187; `main` sin cambios; sin push |
| 2026-12-07 | Pendiente | Ajuste posterior: con letra A++ la portada del Nivel 4 se sale unos 11 px (recuadros de vías de ingreso y una etiqueta). Ya ocurría en la v187; no lo causa SMI-13 |
| 2026-12-07 | Pendiente | Siguen pendientes las revisiones especializadas bíblica, jurídica y académica, la prueba en el teléfono del director y el piloto de equivalencia virtual/presencial |
| 2026-12-07 | Decisión | El director validó la v188 desde su teléfono en la copia privada: 9 de 9 pruebas satisfactorias, sin observaciones. Aprobó el Control D y autorizó el **cierre técnico y documental de SMI-13** y solo el commit local del registro de cierre. Sin push, merge, deploy ni publicación oficial; la pública sigue en v187; no se inicia SMI-14 |
| 2026-12-07 | Cierre | SMI-13 cerrada. Respaldo: rama `smi13-control-b` con sus commits y `c0a679f` en `ccr-6a5ee8f6-jvdzga`, sin borrar, fusionar ni reescribir |
| 2026-12-07 | Pendiente | Trasladados desde SMI-13: **Académico:** cargar en `n4plan` el título de C21 desde Administración e integrar/publicar la v188 (orden propia); piloto de equivalencia virtual/presencial y validación de las 150 horas provisionales. **Bíblico:** revisor para los 19 rótulos, 30 citas sin cotejar y 49 explicaciones (A02); permiso escrito del titular de la RVR1960 (A03). **Jurídico:** derechos de las 21 obras de la biblioteca (A04) y de los enlaces del inventario .06. **Privacidad (SMI-15):** persistencia de las herramientas H01–H08 y cuentas reales. **Certificación (SMI-15):** banco formal, claves, notas y certificados, fuera de todo recurso del estudiante. **Accesibilidad:** desborde de ~11 px de la portada del Nivel 4 con A++ (preexistente en v187); lector de pantalla real en teléfono |
| 2026-12-03 | Modificación | SMI-13 F1: v187 integrada en `main` por avance rápido desde la rama de trabajo (sin force). SMI-12 cerrada documentalmente. `subir_diseno_n1.js` sigue bloqueado |
| 2026-12-03 | Decisión | SMI-13 autorizado: el director aprobó formalmente la v187 (diez pruebas representativas desde su teléfono, satisfactorias, incluida la escucha), autorizó integrarla en `main` y ordenó la preparación de solo lectura del Nivel 4 (documento maestro, matriz de enriquecimiento, referencias bíblicas y recursos audiovisuales pendientes) en Markdown y DOCX. No se modifica ningún texto del Nivel 4 ni se publica versión nueva |
| 2026-12-03 | Modificación | **Plataforma v187 publicada** (SMI-12): versión `1796302529-f4ea` del artifact oficial, sin pasar `capabilities` (20 reglas conservadas). Antes: viva = `publicada/plataforma.html` (v186, `1796278599-2aae`). Reconstrucción `subir_piano_eval.js` → `subir_audiolab.js` idéntica dos veces (sha256 `af2017db…`) e igual a la candidata probada; sin Modo de Revisión. Respaldo de la v186 en `contenido/respaldo/2026-12-03_v186-antes-de-v187/`. Copia `contenido/audio-tecnica/` regenerada (respaldo de la anterior en `contenido/respaldo/2026-12-03_audio-tecnica-copia/`) |
| 2026-12-03 | Decisión | El director aprobó la candidata v187 («Sí») y autorizó su publicación oficial. No se integró en `main` |
| 2026-12-03 | Decisión | SMI-12 autorizado (Audio Técnica). Cierres: v171 aprobada por inclusión; `subir_diseno_n1.js` sigue bloqueado; Música e IA sigue como proyecto pendiente |
| 2026-12-03 | Modificación | SMI-12 F1: `subir_piano_eval.js` (commit bb19afe) agrega título y sección ⭐ de evaluación a piano c8, 12, 16, 24, 32 y 36; solo cambia la línea PNC; idempotente |
| 2026-12-03 | Prueba | SMI-12 F1: comparación con v186 en el navegador: solo cambian `t` y `fin` de esas 6 clases; la sección aparece una vez en Entregar, como en guitarra y batería; bajo y canto sin cambios; 0 errores |
| 2026-12-03 | Modificación | SMI-12 F2: copia fiel de Audio Técnica en `contenido/audio-tecnica/` y `sincronizar_audio.js` (commit 0307a58). Regenerada con la v187 |
| 2026-12-03 | Modificación | SMI-12 F4–F6: AMA Audio Lab (`audiolab.js`, `subir_audiolab.js`): 14 herramientas, demostración en las 13 semanas que no tenían, retos optativos en las 3 evaluaciones y aclaración del *ground lift* en la Semana 5. Sin cambiar preguntas, notas ni currículo |
| 2026-12-03 | Prueba | SMI-12: 14 herramientas a 375 px y A++ sin desbordes ni botones pequeños; volumen inicial 0,096, máximo 0,6, silencio 0, limitador; `go()` detiene el sonido; prueba de sonido guiada, oído 5/5, fallas, lista y retos; 13 semanas suenan; comparación con v186: solo cambia lo previsto; 0 errores. Sonido probado sin altavoz (navegador sin pantalla) |
| 2026-12-03 | Modificación | SMI-12 F9: candidata v187 con Modo de Revisión (39 puntos, `revision/v187.json`) publicada en la copia privada de prueba (versión `1796299577-bf1e`). La oficial sigue en v186 |
| 2026-12-03 | Modificación | SMI-12 F1: tarjeta oculta de Música e IA quitada de `index.html` y respaldada en `contenido/respaldo/2026-12-03_ia-tarjeta-oculta/` |
| 2026-12-03 | Incidencia | El informe de SMI-11 dijo «11 semanas» de Audio Técnica sin demostración visual; son **13** (N1 b5–b6, N2 b2–b6, N3 b2–b7). Corregido en `AMA_AUDIT_MATRIX_V2.md` §6 |
| 2026-12-03 | Prueba | SMI-11 · `subir_diseno_n1.js` corregido y probado en una copia aislada (8 pruebas). Sobre la v186: 0 líneas, 0 `.md` y 0 láminas cambiadas, y salida idéntica byte a byte. Escribir sin autorización o en `publicada/`: bloqueado. Las evaluaciones faltantes de piano caen en piano (ninguna en otra carrera), con segunda pasada idéntica. Las protecciones detienen la escritura ante una lámina duplicada o un módulo ajeno. Original en `contenido/respaldo/2026-12-03_subir_diseno_n1-original/`. Sigue bloqueado. |
| 2026-12-03 | Prueba | SMI-11 · Auditoría preliminar de Audio Técnica (solo lectura): 36 módulos abiertos en el navegador a 375 px, sin errores. Música e IA: solo títulos, oculta. Detalle en `AMA_AUDIT_MATRIX_V2.md` §6. |
| 2026-12-03 | Modificación | **Plataforma v186 publicada** (SMI-10): versión `1796278599-2aae` del artifact oficial, sin pasar `capabilities` (20 reglas conservadas). Antes: viva = `publicada/plataforma.html` (v185, `1796272032-1f35`). Reconstrucción `subir_mastil.js` → `subir_smi10.js` idéntica dos veces (sha256 `49fcad45…`) e igual a la candidata probada; sin Modo de Revisión. Respaldo de la v185 en `contenido/respaldo/2026-12-03_v185-antes-de-v186/`. |
| 2026-12-03 | Decisión | SMI-11: el director aprobó formalmente la v186 (nueve pruebas desde su teléfono) y autorizó publicarla, corregir `subir_diseno_n1.js` con condiciones, revisar pendientes, auditar Audio Técnica en solo lectura (preparación de SMI-12) y registrar las etapas SMI-12 a SMI-16. El video de la clase 1 pasa a SMI-14. |
| 2026-12-03 | Prueba | SMI-10 · auditoría final: 180 clases renderizadas sin errores (todas con video, oído, sonido o interactivo, ≥3 preguntas, evidencia en Entregar y «¿Lo logré?»; 0 imágenes sin texto alternativo); Laboratorio (6 herramientas); micrófono (permiso negado, retirado y cambio de vista); progresión y guardado en las 5 carreras; 13 láminas publicadas comparadas con el repo: mismo contenido (solo cambia el final de línea CRLF); `ama-production-system` sin cambios (`e0bc8cc`). No se pudo probar: registro e ingreso reales, recuperación de acceso y permisos con cuentas reales (identidad de claude.ai; no se crean estudiantes de prueba). |
| 2026-12-03 | Incidencia | `subir_diseno_n1.js` (bloqueado) auditado en una copia aislada: sobre la v185 cambiaría 5 líneas (quita `[[acordes-c10]]` y `[[kbac-p10]]`, duplica «Cinco formas de tocar FA», vuelve a poner la evaluación de piano en bajo/batería c8 y c12) y sobrescribiría 114 láminas (31 de guitarra, 39 de bajo, 40 de piano, 4 de canto) con copias de `diseno/muestra/`. Sigue bloqueado; estrategia propuesta en el informe SMI-10. |
| 2026-12-03 | Modificación | SMI-10 · candidata v186 en la copia de prueba privada (versión `1796273490-23ae`, 9 puntos de revisión directa; la oficial sigue en v185): G1-30 opción B (clase 10 de guitarra con `[[mastil-c10p]]` y una línea en la tarea; clase 11 y su video sin cambios); canto c13, c18, c22, c29 y c31 con 7 ejemplos sonoros y «👂 Escucha»; Laboratorio: afinador de bajo con la 5.ª cuerda (SI) y texto al día; el micrófono se apaga si se retira el permiso o al cambiar de vista. Lista N4-01 en `contenido/nivel-4/N4-01_referencias_pendientes.md` (49 referencias sin texto). Commits `91836fa`, `e6ec812`, `7d0e5f4`. |
| 2026-12-03 | Modificación | **Plataforma v185 publicada** (bloques J-1, B-1 y C-1): versión `1796272032-1f35` del artifact oficial, sin pasar `capabilities` (20 reglas conservadas). Antes: viva = v184 local (idéntica); v185 regenerada desde `publicada/` = la candidata probada (byte a byte); respaldo de la v184 en `contenido/respaldo/2026-12-03_v184-antes-de-v185/`. Después: viva contiene la v185; sin rastros del Modo de Revisión. Láminas y producción sin cambios |
| 2026-12-03 | Decisión | SMI-10: el director aprobó formalmente la v185 (diez pruebas desde su teléfono, incluida la afinación con voz real) y autorizó publicarla e integrarla en `main`. Decidió: G1-30 opción B (adelantar en la clase 10 las seis notas nuevas de la clase 11 con el mástil existente, sin quitar nada de la clase 11 ni tocar su video); piano c26 y c35 «No aplica»; N4-01 opción A como procedimiento, con los textos RVR1960 pendientes hasta que él los entregue; canto N2/N3: explicaciones complementarias sin cambiar el currículo ni contradecir los videos. Pidió la auditoría final integral (fases 3 a 8) |
| 2026-12-03 | Modificación | Bloques J-1, B-1 y C-1: candidata v185 en la copia de prueba privada con 21 puntos de revisión directa (versión `1796258403-eed1`). No se publicó la oficial ni se tocó `main` |
| 2026-12-03 | Incidencia | Bajo c8 y c12 mostraban secciones de evaluación de piano («Himno de la alegría» con la mano derecha) y de batería, y batería c12 no mostraba la suya: venía de `evaluaciones.js` (unión por título) desde la v163. Corregido en `subir_jbc.js` cargando las tres clases desde sus `.md` |
| 2026-12-03 | Decisión | El director aprobó el cierre documental de la digitación de Sol y autorizó los bloques de Bajo, Batería y Canto (N1 a N3). Pidió un informe sin ejecutar sobre G1-30, N4-01 y la sección 🎵 de piano c26 y c35 |
| 2026-12-02 | Decisión | Digitación de la escala de Sol (guitarra, c15): el director decidió conservar la de la lámina `G2_escala_sol` (dedo 1 en el traste 2, 2 en el 3, 4 en el 4). La plataforma ya la usa: sin cambios en la lámina, el mástil ni la v184 |
| 2026-12-02 | Decisión | El director autorizó integrar la v184 en `main` («integra en main»): avance rápido desde la rama de trabajo, sin force |
| 2026-12-02 | Modificación | **Plataforma v184 publicada** (bloques G-3 y P-2): versión `1796255764-fd8c` del artifact oficial, sin pasar `capabilities` (20 reglas conservadas). Antes: viva = v183 local; v184 regenerada desde `publicada/` = la candidata probada (`ed00f66f5a6478ba…`); respaldo de la v183 en `contenido/respaldo/2026-12-02_v183-antes-de-v184/`. Después: viva = `publicada/plataforma.html`; sin rastros del Modo de Revisión. Láminas y producción sin cambios |
| 2026-12-02 | Decisión | El director aprobó los bloques G-3 y P-2 y autorizó publicar la v184. G1-30, N4-01 y la digitación de Sol siguen pendientes de su decisión |
| 2026-12-02 | Modificación | Bloques G-3 y P-2: candidata v184 (SHA-256 `ed00f66f5a6478ba…`) en la copia de prueba privada con 14 puntos de revisión directa (versión `1796255530-7079`). Commits `7af8144` (G-3) y `c38a565` (P-2). Oficial v183 sin cambios; G1-30 y N4-01 siguen pendientes de decisión |
| 2026-12-02 | Modificación | **Plataforma v183 publicada** (bloques G-2 y P-1): versión `1796254337-97a2` del artifact oficial, sin pasar `capabilities` (20 reglas conservadas). Antes: viva = v182 local; v183 regenerada desde `publicada/` = la candidata probada; respaldo de la v182 en `contenido/respaldo/2026-12-02_v182-antes-de-v183/`. Después: viva = `publicada/plataforma.html`; sin rastros del Modo de Revisión; candados originales de clase y de nivel intactos. Láminas y producción sin cambios |
| 2026-12-02 | Decisión | El director aprobó los bloques G-2 y P-1 (8 pruebas en su teléfono), autorizó publicar la v183 e integrarla en `main`, y autorizó el bloque siguiente: G-3 (consolidación de guitarra) y P-2 (consolidación integral de piano) |
| 2026-12-02 | Modificación | Bloques G-2 y P-1: candidata v183 (SHA-256 `f92de8b110c7955d…`) en la copia de prueba privada con 22 puntos de revisión directa (versión `1796253850-40e5`). Commits `6aec9f5` (G-2) y `da8904a` (P-1). Oficial v182 y `main` sin cambios |
| 2026-12-02 | Verificación | Bloques G-2 y P-1: escalas, melodías y 20 acordes suenan con las notas correctas; rasgueo patrón 3 y vals; Desafíos c20 48/48, piano c7 10/10, himno en piano 30/30; evidencia en la entrega; A++ y 375 px sin desbordes; regresión de 360 pasos frente a v182: solo cambian las clases del bloque (y el número al azar del oído); script repetible; 0 errores. Láminas (`09fb45363311`) y producción (`e0bc8cc`) sin cambios |
| 2026-12-02 | Incidencia | Bloque G-2: las fichas largas de acordes (por ejemplo «F · Fa mayor con cejilla (traste 1)») ensanchaban la página en A++ (c21, c26, c28). Corregido: las fichas pasan a otra línea. También el Modo de Revisión no abría los Niveles 2 y 3 por el candado de nivel; corregido en `revision.js` (solo en la copia de prueba) |
| 2026-12-02 | Decisión | El director autorizó los bloques G-2 y P-1 |
| 2026-12-02 | Modificación | **Plataforma v182 publicada** (bloque T-1): versión `1796251651-01eb` del artifact oficial, sin pasar `capabilities` (20 reglas conservadas). Antes: viva = v181 local; v182 regenerada = la candidata probada; respaldo de la v181 en `contenido/respaldo/2026-12-02_v181-antes-de-v182/`. Después: viva = `publicada/plataforma.html`; sin rastros del Modo de Revisión; candado original intacto. Láminas y producción sin cambios |
| 2026-12-02 | Decisión | El director autorizó publicar la v182 e integrarla en `main` |
| 2026-12-02 | Modificación | Bloque T-1: candidata v182 (SHA-256 `d2c208da91981163…`) en la copia de prueba privada con 6 puntos de revisión directa (versión `1796243888-db35`). Commits `d2b5608` (T-01) y `fbd069f` (G1-21). Oficial v181 y `main` sin cambios |
| 2026-12-02 | Verificación | Bloque T-1: 0 botones de menos de 44 px en los pasos 1 a 4 de las 180 clases; los puntos de las diapositivas siguen funcionando (toque en el punto 3 y «Siguiente»); evidencia en entregas de guitarra, piano, bajo, batería y canto; «Ya grabé» se guarda y entra en el texto de la entrega; «Mi portafolio» abre; A++ sin desbordes; regresión de 360 pasos frente a v181: sin cambios de texto; 0 errores. A4: ninguna clase de instrumento define video |
| 2026-12-02 | Decisión | El director autorizó el bloque T-1 |
| 2026-12-02 | Modificación | **Plataforma v181 publicada** (bloque G-1): versión `1796243284-ce38` del artifact oficial, sin pasar `capabilities` (20 reglas conservadas). Antes: viva = v180 local; v181 regenerada = la candidata probada; respaldo de la v180 en `contenido/respaldo/2026-12-02_v180-antes-de-v181/`. Después: viva = `publicada/plataforma.html`; sin rastros del Modo de Revisión; candado original intacto. Láminas y producción sin cambios |
| 2026-12-02 | Decisión | El director aprobó la v181 y autorizó publicarla e integrarla en `main` |
| 2026-12-02 | Modificación | Bloque G-1: candidata v181 (SHA-256 `e2284a761a181624…`) en la copia de prueba privada con 7 puntos de revisión directa (versión `1796243160-3bd8`). Commits `df923e6` (G1-29) y `7f50130` (G1-28). Oficial v180 y `main` sin cambios |
| 2026-12-02 | Verificación | Bloque G-1: cualidades sonadas (agudo MIDI 64, grave 40; largo y corto de 0,3 s; fuerte 1,3 y suave 0,2; DO4 guitarra y piano); «¿Cuál fue?» 10/10 logrado y 7/10 no logrado; el orden de los sonidos coincide con la respuesta correcta; clase 2: 15 figuras en sus tiempos e Interpreta 15/15; clase 4: MI-FA-SOL-FA-MI (64, 65, 67, 65, 64) con el MI de 4 tiempos e Interpreta 10/10; evidencia en las entregas 2 y 4; A++ sin desbordes; teclado; regresión de 360 pasos frente a v180: solo cambian las clases 1 a 4 (y el número al azar de la clase 1); 0 errores tras corregir una pregunta vacía al terminar la ronda |
| 2026-12-02 | Decisión | El director autorizó el bloque G-1 (G1-28, G1-29 y la decisión G1-30) |
| 2026-12-02 | Modificación | **Plataforma v180 publicada** (SMI-09): versión `1796242579-08b5` del artifact oficial, sin pasar `capabilities` (20 reglas conservadas). Antes: viva = v179 local; v180 regenerada desde `publicada/` = la candidata probada; respaldo de la v179 en `contenido/respaldo/2026-12-02_v179-antes-de-v180/`. Después: viva = `publicada/plataforma.html`; sin rastros del Modo de Revisión; candado original de clases intacto. Láminas (`09fb45363311`) y producción (`e0bc8cc`) sin cambios |
| 2026-12-02 | Decisión | El director aprobó la solicitud de SMI-09: publicar oficialmente la v180 e integrar los commits en `main` sin force |
| 2026-12-02 | Modificación | SMI-09: candidata v180 consolidada (SHA-256 `bf946532b1536112…`) cargada en la copia de prueba privada con 24 puntos de revisión directa (versión `1796242194-bd0f`). Commits `74c3802`, `f2443f3`, `459b6a0`, `b10a403` y `4074b44` subidos a la rama de trabajo (`00a596c..4074b44`, sin force). `publicada/`, la oficial v179 y `main` sin cambios |
| 2026-12-02 | Incidencia | SMI-09: el módulo nuevo de desafíos se escribió primero como `retos.js`, nombre de un módulo existente (recompensas semanales). Se detectó en la revisión de archivos, se recuperó el original desde Git antes de hacer commit y el módulo nuevo pasó a `desafios.js`; la candidata quedó igual byte a byte |
| 2026-12-02 | Verificación | SMI-09: ritmos sonados con las duraciones de las láminas y el 1 acentuado (negras, figuras, silencios, 2/4, 3/4, 4/4, corcheas); acordes Em 40-47-52-55-59-64, EM 40-47-52-56-59-64, Am 45-52-57-60-64, A 45-52-57-61-64, D 50-57-62-66, con los dedos de las láminas; Desafíos 5, 7 y 9 con logro; tocar en un silencio cuenta como error; evidencia en la entrega; textos G1-EXPLICA presentes; regresión de 360 pasos frente a v179: solo cambian las clases del bloque (y el número al azar del juego de grados de la clase 1); oído 180/180; A++ sin desbordes en Guitarra N1; 0 errores; revisión directa 24/24 puntos; auditoría general de 180 clases |
| 2026-12-02 | Decisión | El director autorizó SMI-09: metodología de ejecución semiautónoma, el bloque de Guitarra N1 (G1-C11-PREP, G1-EXPLICA, G1-RETOS, G1-06, G1-07), la auditoría final de las 12 clases y la auditoría general de solo lectura. Sin publicar, sin `main`, sin force, sin tocar recursos audiovisuales ni otras carreras |
| 2026-12-02 | Modificación | G1-C11-PREP: candidata v180 (SHA-256 `a5b74a69b0073cef…`) cargada con el Modo de Revisión (7 puntos) en la copia de prueba privada (versión `1796240792-6ee7`, sin capacidades). La copia sin el bloque de revisión es idéntica a la candidata; la candidata no contiene el modo. `publicada/`, la oficial v179 y `main` sin cambios |
| 2026-12-02 | Verificación | G1-C11-PREP en copia local. **Exactitud:** notas = MIDI 48, 50, 52, 53, 55, 57 (DO3 130,81 Hz … LA3 220,00 Hz); escala sonada 48-50-52-53-55-57-59-60-60-59-57-55-53-52-50-48, una por segundo a 60 BPM; T/S = T T S T T T S y S T T T S T T; acordes A, D, E, Em y Am con sus notas reales; golpes ↑ solo en las 4 cuerdas agudas. **Logros:** Encuentra 10/10; Lee y toca con error y sin error; Interpreta 16/16 (abre 65) y 14/16 (compases 1 y 4); rasgueo 32/32 (abre 65) y 28/32 (compases 1, 2 y 3). **Regresiones:** 360 pasos de 180 clases frente a v179: solo cambia Practicar de la clase 11; himno (clase 8) igual; oído 180/180; v177 y v178 conservadas; 0 errores. 375 px y A++ sin desbordes (se corrigió el ancho de los botones de rasgueo) |
| 2026-12-02 | Decisión | El director autorizó SMI-08.9 G1-C11-PREP sobre la v179 (`be7db13`): solo la clase 11, con subida a la rama de trabajo tras verificar, copia de prueba con revisión directa, candidata v180, sin publicar, sin `main` y sin force |
| 2026-12-02 | Modificación | **Plataforma v179 publicada** (G1-HIMNO): versión `1796239645-4972` del artifact oficial, sin pasar `capabilities` (20 reglas conservadas). Antes: viva = v178 local; v179 regenerada desde `publicada/` = la probada e idempotente; respaldo de la v178 en `contenido/respaldo/2026-12-02_v178-antes-de-v179/`. Después: viva = `publicada/plataforma.html`; la oficial no contiene el Modo de Revisión (0 rastros; candado original de clases intacto). Láminas (suma `09fb45363311`) y producción (`e0bc8cc`) sin cambios |
| 2026-12-02 | Decisión | El director aprobó G1-HIMNO v179 y el Modo de Revisión Directa tras 14 pruebas satisfactorias en su teléfono (9 pedagógicas y 5 del sistema de revisión). Autorizó publicar la v179, integrar en `main` sin force, respaldar la v178 y consolidar la revisión directa como procedimiento permanente (8 reglas). Pidió no iniciar G1-C11-PREP sin su autorización |
| 2026-12-02 | Modificación | Commit `0af4b9b` (Modo de Revisión) verificado y subido a la rama de trabajo (`8575660..0af4b9b`, sin force), con autorización del director |
| 2026-12-02 | Modificación | Protocolo Permanente de Revisión Directa: Modo de Revisión del Director (`revision.js`, `preparar_revision.js`, `revision/v179.json`) cargado en la copia de prueba privada (versión `1796239077-1781`, sin capacidades). La copia sin el bloque de revisión es idéntica a la candidata v179; `publicada/`, la oficial v178 y `main` sin cambios; láminas y producción sin cambios |
| 2026-12-02 | Modificación | G1-HIMNO: candidata v179 cargada en la copia de prueba privada https://claude.ai/artifact/RBvY9CEKic9QCbFap71FKN (versión `1796238553-de02`), idéntica a la candidata y sin capacidades. Antes: commit `b18c489` verificado (candidata regenerada = probada; solo archivos autorizados) y subido a la rama de trabajo (`ee45b54..b18c489`, sin force). `main` y la oficial siguen en v178 |
| 2026-12-02 | Verificación | G1-HIMNO: candidata v179 en copia local. Melodía sonada igual a la lámina (30 notas, duraciones 1,00 y 2,00 s a 60 BPM); pausa, seguir, detener, repetir, frases, compases, nota sola y tempo; Lee y toca con error y con logro; Interpreta en tiempo real: 30/30 con logro y desbloqueo de 65 BPM, 26/30 sin logro con compases a repasar (1, 3 y 6); teclado; A++ y 375 px sin desbordes ni botones menores de 44 px; consola sin errores. Regresiones: de 360 pasos (Leer y Practicar de 180 clases) solo cambia Practicar de la clase 8 (la clase 1 de cada carrera muestra un número al azar, igual entre dos cargas de la v178); mástiles de las clases 3, 4, 6 y 7 intactos; oído 180/180; clase 2 (v177) y práctica de G1-ALCANCE (v178) conservadas |
| 2026-12-02 | Modificación | G1-HIMNO: `mastil.js`, `subir_mastil.js` y `clase-8.md` (marcador). COMPLEMENTARIA: láminas originales, guiones (rev 16), videos y producción sin cambios; `subir_diseno_n1.js` no se usó. Sin publicar |
| 2026-12-02 | Decisión | El director autorizó SMI-08.7 · G1-HIMNO sobre la v178 (`ee45b54`), solo la clase 8; subir sus commits verificados a la rama de trabajo y actualizar la copia privada; sin integrar en `main` ni publicar |
| 2026-12-02 | Incidencia | Al registrar la v178, un script de documentos se detuvo a medias y el último paso de la misma orden integró en `main` los commits ya verificados `09f1f6f` y `8b6f98f` (avance directo `cca97f9..8b6f98f`, sin force) antes del commit oficial. Integración autorizada por el director en esta orden; el commit oficial se hizo a continuación. Corregida también una línea del plan dañada por un reemplazo de texto («SHA-256») en el commit `09f1f6f` |
| 2026-12-02 | Modificación | **Plataforma v178 publicada** (G1-ALCANCE): versión del artifact `1796236980-814a`, sin pasar `capabilities` (20 reglas conservadas), sin archivos nuevos. Verificado en vivo: página idéntica a la candidata probada (SHA-256); `G1_accesorios` y las láminas de la v177 con las mismas sumas. Respaldo funcional de la v177. Láminas, guiones (rev 16), locuciones, videos y producción sin cambios; `subir_diseno_n1.js` no se usó. Integración en `main` por avance directo, sin force. G1-ALCANCE resuelta; G1-24 (D.C., Fine, Coda) pendiente de asignación curricular |
| 2026-12-02 | Decisión | El director aprobó formalmente G1-ALCANCE (8 de 8 pruebas satisfactorias en su teléfono), autorizó integrar en `main` y publicar la v178, y pidió conservar la lección de D.C., Fine y Coda como recurso pendiente de asignación curricular |
| 2026-12-02 | Modificación | G1-ALCANCE: candidata v178 cargada en la copia de prueba privada https://claude.ai/artifact/RBvY9CEKic9QCbFap71FKN (versión `1796233401-3f69`), idéntica a la candidata y sin capacidades. La oficial sigue en v177. Antes: commit `09f1f6f` subido a la rama de trabajo (`cca97f9..09f1f6f`, sin force); `main` sin cambios; ejercicios propios de las clases 8, 10 y 11 iguales; lecciones reubicadas visibles en las clases 14, 20 y 21; láminas (suma conjunta), guiones (rev 16) y producción sin cambios |
| 2026-12-02 | Decisión | El director autorizó subir `09f1f6f` a la rama de trabajo, crear la copia privada de prueba de la v178 y subir los commits documentales de esta validación, sin integrar en `main` |
| 2026-12-02 | Verificación | G1-ALCANCE: candidata v178 en copia local. Clases 8, 10 y 11 sin contenido adelantado (antes: D.C., Posición 3, acordes C, G y F); prácticas equivalentes con sonido; las demás clases de las 5 carreras sin cambios en Practicar; Nivel 2 clases 14, 20 y 21 con las lecciones reubicadas; oído 180/180 (v176) y clase 2 (v177) conservados; 375 px y A++ sin desbordes; sin errores de código; un estudiante nuevo no recibe clases marcadas. Script repetible |
| 2026-12-02 | Modificación | G1-ALCANCE: `alcance_g1.js` y `subir_alcance_g1.js` nuevos. SIN IMPACTO audiovisual: láminas, guiones (rev 16), videos y producción sin cambios; `subir_diseno_n1.js` no se usó. Sin publicar ni push |
| 2026-12-02 | Decisión | El director aprobó el cierre de SMI-08.3 y autorizó SMI-08.5 · G1-ALCANCE sobre la v177 (`cca97f9`), sin publicar, sin push y sin integrar en `main` |
| 2026-12-02 | Modificación | **Plataforma v177 publicada** (SMI-08.3): versión del artifact `1796231844-6338`, sin pasar `capabilities` (20 reglas conservadas), con las 3 láminas nuevas. Verificado en vivo: página idéntica a `publicada/plataforma.html`; láminas nuevas iguales al repositorio (SHA-256); `G1_accesorios` y `G1_capo` con las mismas sumas que antes; clase 2 a 375 px y A++ sin fallas, 5 preguntas, consola sin errores. Respaldo funcional de la v176. Video C02, guiones (rev 16), locuciones y producción sin cambios; `subir_diseno_n1.js` no se usó. Integración en `main` por avance directo, sin force |
| 2026-12-02 | Decisión | El director aprobó formalmente SMI-08.3 (7 de 7 pruebas satisfactorias en su teléfono) y autorizó integrar en `main` y publicar la v177 |
| 2026-12-02 | Modificación | SMI-08.3: candidata v177 cargada en la copia de prueba privada https://claude.ai/artifact/RBvY9CEKic9QCbFap71FKN (versión `1796231408-5151`), sin capacidades, con las 3 láminas nuevas (sumas iguales a las del repositorio). La oficial sigue en v176. Antes: commit `c8a1b37` subido a la rama de trabajo (`d428c7f..c8a1b37`, sin force); `main` sin cambios; guiones (rev 16), láminas y fotos del video C02 y producción sin cambios |
| 2026-12-02 | Decisión | El director autorizó subir `c8a1b37` a la rama de trabajo y probar la candidata v177 en una copia privada, sin integrar en `main` |
| 2026-12-02 | Verificación | SMI-08.3: candidata v177 en copia local. Clase 2: 11 pantallas (antes 8), 17 imágenes sin fallas, las 3 nuevas con texto alternativo y lista de texto; 375 px y A++ sin desplazamiento horizontal; Practicar con la práctica de accesorios; Prueba con 5 preguntas; consola sin errores. Las otras 11 clases sin cambios. Script repetible (dos corridas iguales). Pendiente: revisión del director |
| 2026-12-02 | Modificación | SMI-08.3: láminas del director para la clase 2 (púa, capotraste, correa) agregadas como `G1_pua_sujecion`, `G1_capo_posicion` y `G1_correa_instalada`; `clase-2.md` ajustada; `subir_c2_accesorios.js` y `laminas_c2_accesorios.py` nuevos. COMPLEMENTARIA: láminas y fotos del video C02, videos, guiones y producción sin cambios. Sin publicar ni push |
| 2026-12-02 | Decisión | El director autorizó SMI-08.3: ajustes de la clase 2 de Guitarra N1 (correa, capotraste y púa) con sus láminas de referencia, sin tocar videos ni otras clases, sin publicar ni hacer push |
| 2026-12-02 | Incidencia | Flujo «Publicar sitio» (GitHub Pages) de `de0d2f3`: falló en `deploy-pages` por un error de GitHub («Fetching artifact metadata failed»). Un reintento falló por artefacto duplicado. La página pública no cambia entre `366ac65` y `de0d2f3` (`index.html`, `afinador.html`, `img/` y el flujo, iguales), así que sigue publicada con el mismo contenido. No afecta a la plataforma v176 (artifact). Pendiente: volver a correr «Publicar sitio» manualmente desde GitHub Actions |
| 2026-12-02 | Modificación | **Plataforma v176 publicada** (G1-OIDO): versión del artifact `1796228646-ed6a`, publicada sin pasar `capabilities` (20 reglas conservadas), 262 archivos, imágenes sin cambios. Versión viva verificada: idéntica a `publicada/plataforma.html`. Antes de publicar: versión viva = v175 (`1796088340-e1c4`) y respaldo funcional en `contenido/respaldo/2026-12-02_v175-antes-de-v176/`. M4 «Resuelto». Videos, guiones, locuciones, láminas y producción sin cambios; `subir_diseno_n1.js` no se usó. Integración en `main` por avance directo, sin force |
| 2026-12-02 | Decisión | El director aprobó formalmente G1-OIDO (8 de 8 pruebas satisfactorias en su teléfono, en la copia de prueba) y autorizó integrar en `main` y publicar la v176 |
| 2026-12-02 | Modificación | G1-OIDO: copia de prueba independiente publicada con autorización del director (opción A): https://claude.ai/artifact/RBvY9CEKic9QCbFap71FKN (privada). Página idéntica a la candidata v176, sin capacidades (sin base de datos ni cuentas reales) y con las 261 imágenes copiadas desde la oficial. La plataforma oficial sigue en v175, sin cambios. `subir_diseno_n1.js` no se usó |
| 2026-12-02 | Verificación | G1-OIDO antes del push: candidata regenerada desde `07a0a64`, idéntica a la probada; 36/36 clases de guitarra con pregunta, sonido y retroalimentación; las otras 4 carreras sin cambios (144/144); láminas, fotos del video C02, videos y producción intactos. Commit `07a0a64` subido a `ccr-2c8b2d7b-b5lyol` (`6bf4ca0..07a0a64`, sin force) |
| 2026-12-02 | Decisión | El director autorizó subir `07a0a64` a la rama de trabajo y publicar una copia de prueba independiente de G1-OIDO (opción A), sin tocar la v175 ni `main` |
| 2026-12-02 | Verificación | G1-OIDO: candidata v176 probada en una copia local (8 pruebas en `AMA_QUALITY_CONTROL.md` §4): guitarra 36/36 con «Entreno mi oído» (antes 0/36); las otras 4 carreras sin cambios (144/144); consola sin errores; 375 px, teclado y A++ correctos. Versión viva = v175. No se publicó. Pendiente: prueba del director en su teléfono y su aprobación |
| 2026-12-02 | Modificación | G1-OIDO: `oido.js` (`odTipo` reconoce las claves `…-cN`) y `subir_oido.js` nuevo. Sin cambios en textos de clases, láminas, videos ni producción (SIN IMPACTO audiovisual, comprobado). M4 pasa a «En curso» |
| 2026-12-02 | Incidencia | G1-OIDO: `subir_diseno_n1.js` reescribió 114 láminas de `*_img/` al generar la línea de base, aunque se corrió sin `--repo`. Se revirtió de inmediato con `git checkout` (0 cambios; fotos del video C02 con las mismas SHA-1). No se usa ese script para esta orden (INST-16) |
| 2026-12-02 | Incidencia | Corrección del informe SMI-07: en ESCUCHAR cumplen **4** de 12 clases (1, 2, 4 y 10), no 5; 5 cumplen en parte (3, 6, 7, 11 y 12) y 3 fallan (5, 8 y 9) |
| 2026-12-02 | Decisión | El director aprobó el informe SMI-07 (auditoría de Guitarra N1) y autorizó SMI-08.1: la orden G1-OIDO, sin publicar, sin push y sin tocar textos de clases, láminas, videos ni el cifrado |
| 2026-12-02 | Modificación | SMI-07.1: commit `6bf4ca0` subido a `ccr-2c8b2d7b-b5lyol` con autorización del director (avance directo `61b42a9..6bf4ca0`, sin force); `main` sigue en `366ac65` |
| 2026-12-02 | Incidencia | SMI-07.1: las Skills con el protocolo audiovisual se editaron en esta sesión, que sigue usando las versiones cargadas al empezar. Su validación operativa **no** está hecha: queda para una sesión nueva (INST-15) |
| 2026-12-02 | Verificación | SMI-07.1: inventario audiovisual de solo lectura en `ama-production-system` (`e0bc8cc`). El video C02 usa 4 fotos idénticas (misma suma SHA-1) a las de la clase 2: `G02_partes_guitarra.jpg`, `G03_postura.jpg`, `G04_mano_izquierda.jpg` y `G05_mano_derecha.jpg`. Los videos C01 y C03 usan láminas y escenas propias. De C04 a C12 no hay configuración en producción. El documento de guiones de Claude Docs (rev 16, solo lectura) nombra las láminas académicas de las 12 clases: todas se tratan como láminas de video. El guion de la clase 9 usa «EM» |
| 2026-12-02 | Modificación | SMI-07.1: Protocolo Permanente de Protección Audiovisual AMA en `CLAUDE.md` §3.1 (texto único), las 4 Skills, `AMA_QUALITY_CONTROL.md`, este plan y la Matriz. Sin cambios en clases, plataforma, videos ni producción |
| 2026-12-02 | Modificación | SMI-07.1: commit `61b42a9` subido a `ccr-2c8b2d7b-b5lyol` con autorización del director (la rama no existía en GitHub y se creó de nuevo; sin force). No se integró en `main` (`366ac65`) |
| 2026-12-02 | Decisión | El director autorizó SMI-07.1: subir `61b42a9` solo a la rama de trabajo, adoptar el Protocolo Permanente de Protección Audiovisual AMA y continuar SMI-07 con la clasificación del impacto audiovisual. Pidió no integrar en `main` ni subir commits nuevos sin autorización |
| 2026-12-02 | Verificación | SMI-07 (Fases 2 a 5): auditoría de las 12 clases de Guitarra N1 en una copia local de v175 (`publicada/plataforma.html`, con `[hidden]` del envoltorio). 12 de 12 textos publicados iguales al repositorio; 44 imágenes con texto alternativo, todas cargan; 375 px sin desplazamiento horizontal en los pasos Leer, Practicar y Prueba, también con A++; consola sin errores. Sin cambios en clases ni plataforma. Pendiente con teléfono real y cuenta de estudiante: sonido, videos del paso «Ver» y entrega |
| 2026-12-02 | Incidencia | SMI-07: «Entreno mi oído» no aparece en las 36 clases del Método Integral de guitarra (claves `…-cN`): `odTipo` solo acepta claves que terminan en número. Contradice M4 («Resuelto», 180 clases). Piano, bajo, batería y canto lo muestran en sus 36 clases. Propuesto como hallazgo nuevo; no se corrigió |
| 2026-12-02 | Verificación | SMI-07, Fase 1: discrepancia de AMA Music Lab confirmada (INST-11): `mastil.js` es su primer incremento, publicado en v173 y v175, pero `AMA_MUSIC_LAB_MASTER.md` y `CLAUDE.md` §0.4 dicen «no implementada». Queda para la decisión del director |
| 2026-12-02 | Modificación | SMI-07, Fase 1: sangría de la fila de Music Lab en `CLAUDE.md` §0.4 (O2); los 10 aspectos de calidad pedagógica del director en `AMA_QUALITY_CONTROL.md` §2, con referencia en `ama-auditar` y `ama-validar` (O3); G1-19 a G1-21 (C2 a C4) e INST-10 a INST-13 en la Matriz |
| 2026-12-02 | Verificación | SMI-07, Fase 1: lectura autorizada de `ama-production-system` (`e0bc8cc`, solo lectura). Existen el Protocolo AMA Motion & Sound y los scripts de control. `pedagogia.mjs`: C03 «Principio pedagógico cubierto»; C01 y C02 «falta config.pedagogia». Sin configuraciones de C04 a C12. No hay storyboard ni control visual (INST-09) |
| 2026-12-02 | Decisión | El director aprobó formalmente SMI-06.1 (validación operativa de las 4 Skills) y autorizó SMI-07: Auditoría Pedagógica Integral AMA, empezando por Guitarra Nivel 1. Pidió no modificar clases, recursos ni plataforma, no publicar ni hacer push sin autorización y no iniciar G1-07 |
| 2026-12-02 | Modificación | SMI-06 integrada en `main` con autorización del director (commit `8b5249b` y este registro), solo por avance directo. Carpeta principal actualizada. Plataforma v175 sin cambios. Validación operativa pendiente en una sesión nueva |
| 2026-12-02 | Incidencia | SMI-06.1: en la misma sesión, las 4 Skills se invocaron con su versión anterior (se cargan al empezar la sesión). No es un fallo de las Skills; la prueba queda para una sesión nueva |
| 2026-12-02 | Modificación | SMI-06: 4 Skills y `AMA_QUALITY_CONTROL.md` fortalecidos (principio, 14 criterios, resultados con evidencia, AMA Music Lab y sistema de producción). Pruebas de SMI-05 repetidas. Commit local, sin push |
| 2026-12-02 | Decisión | El director autorizó SMI-06 con las correcciones de SMI-05. Pidió no iniciar G1-07 ni corregir la lámina de B3 |
| 2026-12-02 | Verificación | SMI-05: las 4 Skills se reconocen y se invocan; respetan las restricciones; no incluían el principio pedagógico, `ama-validar` tenía 10 de los 14 criterios, el control de calidad repetía el número 11 y faltaban Music Lab y el sistema de producción |
| 2026-12-02 | Cierre | SMI-01 y SMI-04 cerradas oficialmente por orden del director. `main`, la carpeta principal y la rama de trabajo sincronizadas; `clases de piano/` y `videos/` intactos; plataforma en v175 sin cambios |
| 2026-12-02 | Decisión | El director aprobó formalmente SMI-01 (Sistema Maestro Institucional) y su consolidación SMI-04. Pidió no iniciar G1-07 ni otras modificaciones pedagógicas todavía |
| 2026-12-02 | Modificación | SMI-04 integrado en `main` con autorización del director: commit `0ac3475` por avance directo, sin force push (`ffba214..0ac3475`). Solo 3 documentos de `docs/`. GitHub Pages se ejecutó con éxito sin cambios en la página pública; la plataforma sigue en v175 |
| 2026-12-02 | Modificación | SMI-04: consolidación documental. Este plan, `AMA_AUDIT_MATRIX_V2.md` y `AMA_QUALITY_CONTROL.md` al día con v175, G1-MASTIL completada, el video de la clase 3 y el principio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR (INST-05). Sin cambios en la plataforma ni en las clases |
| 2026-12-02 | Verificación | SMI-04: carpeta principal y rama de trabajo avanzadas de `96c7a2c` a `ffba214` solo por avance directo, con autorización del director. Sin conflictos ni sesiones activas. `clases de piano/` (3 PDF) y `videos/` (209 archivos) intactos, comprobado con sha256 |
| 2026-12-02 | Modificación | Video Guitarra N1 Clase 03 «El sonido de mi guitarra»: versión oficial V2 aprobada por el director; máster `AMA_G_N1_C03_FINAL_1080p.mp4` (7:22,2; −16,0 LUFS; −2,4 dBTP) en la Release privada `AMA_G_N1_C03-final-9` del repositorio `ama-production-system`; V2 de respaldo en `AMA_G_N1_C03-preliminar720-8`. Producción consolidada en `main` de ese repositorio (e0bc8cc), sin reescribir historial |
| 2026-12-02 | Decisión | El director incorporó el principio obligatorio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR (`CLAUDE.md` §2, control de calidad §2.11, protocolo AMA Motion & Sound §6) y los componentes reutilizables de video: vibración de cuerdas, recorrido del sonido, comparador de timbres, mástil didáctico y octavas (protocolo §7) |
| 2026-12-01 | Modificación | v175 publicada: G1-MASTIL en Guitarra N1 clases 4, 6 y 7 (clase 3 sin cambios). Versión viva idéntica a `publicada/plataforma.html`; 20 reglas de la base conservadas; láminas sin cambios. Punto de restauración: v174 (`334accb`) |
| 2026-12-01 | Decisión | El director aprobó la clase 7 de G1-MASTIL (10 de 10 pruebas en su teléfono, sin observaciones) y autorizó la v175 |
| 2026-11-30 | Incidencia | AMA-ML-11A (G1-18): la lámina N1_cuerdas_1y2 es correcta (MI final con plica = blanca; 4/4 en los 4 compases; pentagrama y tablatura coinciden). El error fue del análisis anterior. Lámina sin cambios; corregida solo la duración del MI en la reproducción de Lee y toca. Lee y toca evalúa la identificación y el orden de las notas, no el ritmo |
| 2026-11-30 | Modificación | AMA-ML-11: G1-MASTIL en Guitarra N1 clase 7 (`[[mastil-c7]]`, cuerdas 1 y 2), sin commit ni publicación: Explorar, Encuentra la nota, Escucha y encuentra (referencia MI al aire) y Lee y toca (12 notas de N1_cuerdas_1y2). Láminas, corcheas y evaluaciones conservadas |
| 2026-11-30 | Incidencia | N1_cuerdas_1y2: el compás 2 del primer sistema suma 6 tiempos en 4/4 (DO y RE negras + MI hueca sin plica). No se modificó la lámina; hallazgo G1-18 |
| 2026-11-30 | Decisión | El director aprobó la clase 6 de G1-MASTIL (8 de 8 pruebas en su teléfono) y autorizó la clase 7 |
| 2026-11-30 | Modificación | AMA-ML-10: G1-MASTIL en Guitarra N1 clase 6 (`[[mastil-c6]]`, 2.ª cuerda SI–DO–RE), sin commit ni publicación; Encuentra la nota generalizado por cuerda. Lámina N1_cuerda2 y contenido de silencios conservados |
| 2026-11-30 | Decisión | El director aprobó la clase 4 de G1-MASTIL (8 de 8 pruebas en su teléfono) y autorizó la clase 6 |
| 2026-11-30 | Modificación | AMA-ML-09: G1-MASTIL en Guitarra N1 clase 4 (`[[mastil-c4]]`), sin commit ni publicación: `mastil.js` configurable por clase (`MLCFG`), opción `only` en `viFB` (sin ella dibuja igual), Explorar, Encuentra la nota (8 de 10, práctica) y secuencia MI–FA–SOL–FA–MI. Lámina N1_cuerda1 conservada |
| 2026-11-30 | Incidencia | `subir_mastil.js` localizaba el módulo por sus primeros 40 caracteres e insertó una segunda copia al cambiar el encabezado; ahora usa un marcador fijo |
| 2026-11-30 | Modificación | v174 publicada: G1-16 cerrado (paleta única `NCOL`/`NTXT` y 114 láminas con los colores oficiales). Punto de restauración: v173 (`a45eb29`) |
| 2026-11-30 | Decisión | El director validó la v174 en su teléfono (9 de 9 pruebas, 5 carreras, sin observaciones) y autorizó publicarla. Las 256 imágenes citadas y las 261 de la vista previa no son una inconsistencia: 5 fotos de guitarra se citan con nombre armado en el código |
| 2026-11-30 | Prueba | AMA-ML-06: validación conjunta de las fases A y B (60 clases N1 de 5 carreras, 157 imágenes, mástil 36/36); regla de fuente única `NCOL`/`NTXT` en `AMA_VISUAL_STANDARD.md` §2; G1-17 registrada como propuesta futura; vista previa privada para el director |
| 2026-11-30 | Modificación | AMA-ML-05C (G1-16): 33 láminas mixtas corregidas solo en lo que identifica notas (701 colores, 45 letras); 107 usos con otra función conservados. Inventario definitivo de las 173 en `contenido/respaldo/2026-11-30_paleta-laminas/EXCEPCIONES.md`. Sin commit ni publicación |
| 2026-11-30 | Modificación | AMA-ML-05B (G1-16 fase B), sin commit ni publicación: 81 láminas con los colores del estándar (piano 27, guitarra 28, bajo 26); 225 letras ajustadas a contraste ≥ 4,5:1. Respaldo y excepciones en  |
| 2026-11-30 | Incidencia | Las láminas con colores antiguos son 173, no 138 (el conteo previo solo buscó 4 tonos). 92 no se modificaron: 59 usan esos tonos para otra cosa y 33 son mixtas |
| 2026-11-30 | Modificación | AMA-ML-05A (G1-16 fase A), sin commit ni publicación: `NCOL`/`NTXT` con los 7 colores del estándar (`subir_paleta.js`); `piloto.js` e `instrumento.js` leen esa fuente (se retira `VISTD`). Respaldo en `contenido/respaldo/2026-11-30_paleta-unica/`. No se publica hasta completar la fase B (138 láminas) |
| 2026-11-30 | Modificación | v173 publicada: G1-MASTIL (mástil interactivo en Guitarra N1 clase 3). Versión viva idéntica a `publicada/plataforma.html`; 20 reglas de la base conservadas; G1-16 sin corregir por decisión del director |
| 2026-11-30 | Decisión | El director validó G1-MASTIL en su teléfono (8 de 8 pruebas, sin observaciones), lo aprobó y autorizó la v173, el commit a `main` y la incorporación oficial de AMA Music Lab |
| 2026-11-30 | Prueba | Vista previa temporal privada de G1-MASTIL para el teléfono del director: https://claude.ai/artifact/GKaZ6hjVx4P7qVCSM3Y9HX |
| 2026-11-30 | Modificación | AMA-ML-01 (G1-MASTIL) desarrollada y probada, sin commit ni publicación: `[[mastil]]` en Guitarra N1 clase 3 con `viFB`/`viMark` ampliados (sin opciones dibujan igual), `mastil.js` y `subir_mastil.js`. La imagen N1_cuerdas se conserva |
| 2026-11-30 | Modificación | AMA-ML-00: seis documentos de AMA Music Lab v1.0 en `docs/` y referencia en `CLAUDE.md` §0 |
| 2026-11-30 | Modificación | v172 publicada: G1-C01-PERFECCIONAMIENTO (`piloto.js` y `G1_grados.svg` para las 5 carreras); cambios integrados en `main` |
| 2026-11-30 | Modificación | `CLAUDE.md` §1: regla permanente de eficiencia operativa |
| 2026-11-30 | Decisión | El director aprobó G1-C01-PERFECCIONAMIENTO, autorizó la lámina corregida para las 5 carreras, la unión con `main` y la v172; agregó la regla de eficiencia operativa y dejó pendiente la producción del video |
| 2026-11-30 | Prueba | G1-C01-PERFECCIONAMIENTO validada con `/ama-validar` sobre una copia local con el envoltorio de claude.ai: 9 pruebas, 8 probadas y 1 pendiente (teléfono real) |
| 2026-11-30 | Modificación | G1-C01-PERFECCIONAMIENTO: `piloto.js` (contraste y lector de pantalla) y `G1_grados.svg` (colores del estándar, original respaldado). Sin publicar |
| 2026-11-30 | Incidencia | El cuadro de comentarios tapa la pantalla solo en copias locales sin el envoltorio de claude.ai. Regla agregada a `AMA_QUALITY_CONTROL.md` §3 |
| 2026-11-30 | Incidencia | La auditoría del 2026-11-30 decía que la pestaña «Ver» se veía sin video; era un error de la prueba: la pestaña se oculta sola |
| 2026-11-30 | Decisión | El director autorizó la orden G1-C01-PERFECCIONAMIENTO; no publicar ni tocar otras clases o carreras. No eligió opción sobre la lámina compartida `G1_grados.svg`: se corrigió en el repositorio y la publicación queda a su decisión |
| 2026-11-30 | Prueba | El director informó que sus seis pruebas de la v171 en el teléfono fueron satisfactorias |
| 2026-11-29 | Decisión | El director autorizó unir a `main` el Sistema Maestro Institucional, después de verificar la coherencia, los conflictos y las pruebas. Pidió no actualizar todavía la carpeta local, no tocar la plataforma y no borrar archivos |
| 2026-11-29 | Modificación | SMI-01: `CLAUDE.md` completo para toda la academia, 4 Skills en `.claude/skills/` y documentos actualizados. Todo en la rama `claude/piano-classes-content-review-3b2362`, sin unir a `main` |
| 2026-11-29 | Decisión | El director autorizó completar el Sistema Maestro Institucional antes de unir la rama a `main`; pidió no tocar las clases ni la plataforma, no unir ramas y no borrar archivos |
| 2026-11-29 | Verificación | La unión de la rama con `main` no tiene conflictos (prueba en seco). La carpeta principal local está 153 commits atrás de GitHub y no se actualizó |
| 2026-11-29 | Decisión | El director pidió crear `CLAUDE.md` y los cinco documentos AMA (esta carpeta `docs/`) |
| 2026-11-29 | Modificación | v171 publicada: G1-C01-PILOTO (commit 098692c) |
| 2026-11-29 | Incidencia | Los marcadores puestos en «🏠 Mi tarea» no se mostraban: la plataforma solo toma las líneas de lista de esa sección. Se movieron a «✅ ¿Lo logré?» |
| 2026-11-29 | Decisión | El director autorizó completa la orden G1-C01-PILOTO |
| 2026-11-29 | Decisión | El director entregó el Prompt Maestro AMA v1.0; diagnóstico de Guitarra N1 en https://claude.ai/artifact/KS7DGsbxa3t6juukVWfNfw |
| 2026-11-29 | Modificación | 12 guiones de video de Guitarra N1 (https://claude.ai/artifact/44L5yheoKrQvdcGK4yNWXw) y carpetas de producción en `videos/` |
| 2026-11-28 | Decisión | Auditoría integral; fase 1 autorizada y ejecutada (A1, A5, A6, A7, M1) |

## 5. Pendientes de decisión del director

Depurado en SMI-11 y en SMI-12 (2026-12-03). Cerrados en SMI-12 por orden del director:

- **v171:** cerrada como aprobada por inclusión. Sus pruebas fueron satisfactorias (2026-11-30) y todo su contenido sigue en las versiones aprobadas v172 a v186.
- **Evaluaciones de piano** (clases 8, 12, 16, 24, 32 y 36): hechas con `subir_piano_eval.js`, un cambio específico que solo toca esas 6 clases. Entran en la candidata v187.
- **Matriz Maestra de Correcciones:** verificado que existe una sola, `AMA_AUDIT_MATRIX_V2.md`. Se completa ahí; no se crea otra.
- **Tarjeta oculta de Música e IA:** quitada de `index.html` (solo en la rama de trabajo; la página pública sale de `main`). Respaldo completo en `contenido/respaldo/2026-12-03_ia-tarjeta-oculta/index.html`. La materia sigue como proyecto institucional pendiente (§5.7 de CLAUDE.md).

Siguen pendientes:

- **Bloqueo de `subir_diseno_n1.js`:** se mantiene por orden del director. Ya está corregido y probado; solo se usa en simulación.
- **Etapas registradas (§2):**
  - SMI-12: Audio Técnica;
  - SMI-13: Nivel 4, incluida la N4-01 (textos RVR1960 de 49 referencias, lista en `contenido/nivel-4/N4-01_referencias_pendientes.md`);
  - SMI-14: audiovisual, incluidos el video de la clase 1 (G1-15) y las dependencias de storyboard y control visual (INST-09);
  - SMI-15: cuentas, alojamiento (A2) y seguridad;
  - SMI-16: cierre.
