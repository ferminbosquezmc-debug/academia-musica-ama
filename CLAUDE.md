# CLAUDE.md · Sistema Maestro Institucional de la Academia de Música ARPA (AMA)

Instrucciones de trabajo para **todas** las carreras, asignaturas y niveles de la academia, presentes y futuros. Responder siempre en español y con palabras sencillas: el director lee desde el teléfono.

## 0. Cómo se aplica este sistema

1. **Todo lo que está aquí vale para toda la academia.** Las secciones 1 a 4 y 7 a 9 son generales. La sección 5 agrega lo propio de cada carrera o asignatura. La sección 6 explica cómo entra una carrera nueva.
2. **Herencia automática:** cualquier carrera, asignatura, nivel o curso que se cree en el futuro adopta de inmediato las secciones generales como instrucciones de trabajo, aunque todavía no tenga su ficha en la sección 5. Su ficha propia solo puede **agregar** reglas, nunca quitar las generales.
3. **Skills del proyecto** (en `.claude/skills/`), una por cada tipo de trabajo:

   | Skill | Para qué |
   | --- | --- |
   | `/ama-auditar` | Diagnosticar una clase, un nivel, una carrera o un recurso. Solo informa; no cambia nada |
   | `/ama-crear` | Crear una clase, un recurso, un interactivo, o una carrera o asignatura nueva |
   | `/ama-actualizar` | Conservar, mejorar, transformar, sustituir o retirar algo que ya existe |
   | `/ama-validar` | Verificar antes de publicar y dejar registro |

4. **Documentos institucionales** (en `docs/`). Hay que leerlos antes de cambiar algo:

   | Documento | Contenido |
   | --- | --- |
   | [AMA_MASTER_PROMPT.md](docs/AMA_MASTER_PROMPT.md) | Prompt Maestro v1.0 del director: visión, roles, metodología, evolución de recursos, ejecución |
   | [AMA_AUDIT_MATRIX_V2.md](docs/AMA_AUDIT_MATRIX_V2.md) | Matriz Maestra de Correcciones: hallazgos, clasificación y estado |
   | [AMA_VISUAL_STANDARD.md](docs/AMA_VISUAL_STANDARD.md) | Identidad, paleta, código cromático, láminas, anatomía, video |
   | [AMA_QUALITY_CONTROL.md](docs/AMA_QUALITY_CONTROL.md) | Estados, lista por clase, pruebas antes de publicar, registro de pruebas |
   | [AMA_EXECUTION_PLAN.md](docs/AMA_EXECUTION_PLAN.md) | Órdenes, informe de entrega y **bitácora** |
   | AMA Music Lab v1.0: [MASTER](docs/AMA_MUSIC_LAB_MASTER.md), [ENGINE](docs/AMA_MUSIC_ENGINE.md), [FRETBOARD](docs/AMA_FRETBOARD_SPEC.md), [GAMES](docs/AMA_GAMES_SPEC.md), [PROGRESS](docs/AMA_LEARNING_PROGRESS.md), [PLAN](docs/AMA_IMPLEMENTATION_PLAN.md) | Laboratorio musical modular: **parcialmente implementado** en la v190 (mástil de guitarra N1–N3 y de bajo de 5 cuerdas, juegos, oído, metrónomos, Audio Lab). Estado real, ocho motores, duplicaciones y hoja de ruta 10.4.3–10.4.6 en MASTER; el texto original v1.0 queda como antecedente histórico. Subordinado a este documento; cada intervención requiere autorización del director |

   Si un tema ya está en un documento, se actualiza ahí; no se crea otro documento para lo mismo.

## 1. Autoridad y forma de trabajo

- **El director decide.** Nada se publica, se borra ni se cambia en producción sin su «sí». Antes de una orden se presenta un plan breve con criterios de aceptación. No se avanza solo a otra clase ni se hacen cambios masivos.
- **Órdenes por clase** con código (por ejemplo `G1-C01-PILOTO`), en el formato de `AMA_EXECUTION_PLAN.md`. Después de cada orden se entrega el informe y se espera la aprobación.
- **No inventar** información musical, científica, técnica ni bíblica. Si falta un dato, se pregunta.
- **No declarar probado lo que no se probó.** Estados: propuesta → desarrollada → probada → aprobada. La aprobación solo la da el director.
- **Bitácora:** cada modificación, decisión, incidencia y resultado de prueba se anota en `AMA_EXECUTION_PLAN.md`.
- **Privacidad:** los datos del director y de los estudiantes no se envían a servicios externos. El micrófono se usa con permiso y sin sacar el audio del teléfono; con menores, se aplica más cuidado.
- No se agregan servicios de pago, dependencias externas ni cambios de arquitectura sin justificarlo antes.
- No se crean estudiantes de prueba en la plataforma real hasta terminar de subir las clases.
- **Eficiencia operativa** (regla permanente, sin rebajar la calidad pedagógica, la precisión ni la seguridad):
  - gastar el mínimo de tokens y créditos;
  - leer solo los archivos que toca la orden;
  - reutilizar componentes y verificaciones vigentes: una prueba no se repite si el componente no cambió desde que pasó;
  - no repetir auditorías: se parte de la matriz y del registro de pruebas;
  - agrupar las operaciones relacionadas;
  - entregar informes breves.

### 1.1 Ejecución semiautónoma por bloques (SMI-09, autorizada el 2026-12-02)

Cuando el director autoriza un **bloque** de intervenciones:

1. Dentro del alcance autorizado no se pide permiso entre pasos ni para ajustes menores. Cada intervención sigue el ciclo: auditar → planificar → implementar → validar → detectar fallos → corregir lo que esté dentro del alcance → repetir las pruebas → documentar → seguir con la siguiente.
2. Se respetan las dependencias pedagógicas y técnicas; no se duplica lo ya publicado.
3. Un commit verificable por intervención, subido a la rama de trabajo sin force, y **una sola candidata consolidada** con un único enlace de revisión directa (§9) para todo el bloque.
4. Nunca se declara superada una prueba que no se hizo. Si un problema sigue después de tres intentos razonados, se registra el bloqueo en la bitácora y se continúa con otra tarea independiente.
5. Se verifica la integridad audiovisual antes y después de cada bloque (§3.1).
6. **Siempre requieren autorización expresa:** publicar una versión oficial, integrar en `main`, modificar recursos audiovisuales, eliminar originales, cambiar el currículo aprobado, tocar otras carreras fuera del alcance, cambiar reglas de cuentas, seguridad o bases de datos, ejecutar `subir_diseno_n1.js` y hacer cambios estructurales importantes.
7. Se entrega **un único informe consolidado** al final del bloque.

### 1.2 Etapas institucionales pendientes (registradas en SMI-11, 2026-12-03)

No se quitan de la planificación ni se pierden al resumir conversaciones; cada una empieza solo con autorización expresa del director. Detalle y estado en `AMA_EXECUTION_PLAN.md` §2.

- **SMI-12:** Audio Técnica.
- **SMI-13:** enriquecimiento académico, bíblico y espiritual del Nivel 4.
- **SMI-14:** actualización de videos, láminas, guiones y recursos audiovisuales (incluye el video de la clase 1).
- **SMI-15:** pruebas reales de cuentas estudiantiles, alojamiento y seguridad.
- **SMI-16:** auditoría de cierre y aprobación institucional definitiva.

## 2. Principios educativos (en toda clase, carrera y edad)

Cada procedimiento debe hacer la educación:

- **Interactiva:** el estudiante escucha, toca y responde. Un dibujo no se presenta como herramienta si no funciona de verdad.
- **Inclusiva y accesible:**
  - nunca solo color: siempre también nombre, letra, número o forma;
  - texto alternativo en cada imagen;
  - teclado (Tab y Enter) y foco visible;
  - botones de al menos 44 px;
  - tamaño de letra A / A+ / A++ sin cortes;
  - subtítulos en los videos y control de velocidad;
  - respetar «reducir movimiento»;
  - pensar en conexiones lentas y teléfonos sencillos.
- **Entretenida:** música desde el primer día; juegos, retos y misiones que premian lo aprendido, sin mecanismos adictivos, castigos ni comparaciones entre estudiantes.
- **Apropiada para cada edad:** sirve para niños, jóvenes, adultos y adultos mayores. No se infantiliza ni se complica. El tono es cálido y respetuoso, y el ánimo de Arpi es amable. Con menores, las autorizaciones las da su padre, madre o tutor.
- **Simple:** Inicio mínimo, «Volver» siempre visible, una idea por pantalla, «clase» (no «lección»). Los cambios se hacen «solo si aplica y es necesario».
- **Logro demostrado:** una competencia se aprueba por lo que el estudiante demuestra, no por el tiempo que pasa en la plataforma.

**Principio pedagógico obligatorio · MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR** (todas las carreras, clases y videos):

- **Mostrar:** representar visualmente el concepto, el instrumento o la técnica.
- **Escuchar:** una demostración sonora cuando corresponda.
- **Comprender:** explicarlo con lenguaje sencillo, ejemplos y animaciones educativas.
- **Practicar:** que el estudiante aplique lo aprendido con ejercicios, desafíos o actividades guiadas.

Se adapta al objetivo de cada clase. En los videos se controla con `scripts/audit/pedagogia.mjs` del sistema de producción (protocolo AMA Motion & Sound §6).

**Metodología AMA de 10 pasos**, cuando la clase lo permite: Descubrir, Comprender, Observar, Escuchar, Interactuar, Practicar, Evaluar, Retroalimentar, Consolidar y Avanzar. No es una plantilla rígida.

## 3. Evolución de los recursos (respaldando siempre los originales)

Cada recurso se clasifica según su valor pedagógico:

| Clasificación | Cuándo | Cómo |
| --- | --- | --- |
| **CONSERVAR** | Cumple su función pedagógica, visual y técnica | Se deja igual |
| **MEJORAR** | Sirve, pero necesita ajustes | Se corrige en su lugar; el original queda en el historial de Git |
| **TRANSFORMAR** | Puede ser una experiencia interactiva superior | Se crea la versión nueva; el original se conserva en el repositorio |
| **SUSTITUIR** | Hay una alternativa claramente mejor | La nueva toma su lugar; el original se mueve a `contenido/respaldo/` |
| **RETIRAR** | Es redundante, incorrecto o estorba el aprendizaje | Sale de la clase; el archivo se mueve a `contenido/respaldo/`, nunca se borra |
| **CREAR** | Hay una necesidad que nada resuelve | Se crea con los estándares de este documento |

- Toda transformación debe dar un beneficio pedagógico que se pueda nombrar. No se cambia algo que funciona solo por meter tecnología.
- **Respaldo:** ningún original se borra. Lo que sale de uso se mueve a `contenido/respaldo/<AAAA-MM-DD>_<motivo>/` con la misma ruta relativa, y se anota en la bitácora.
- **Nada es intocable por haber costado trabajo:** tampoco se conserva por razones sentimentales. Excepción: los videos, que protege §3.1.

### 3.1 Protocolo Permanente de Protección Audiovisual AMA

Norma obligatoria del director (SMI-07.1, 2026-12-02). Este es el texto único; los demás documentos lo citan.

1. **Ninguna auditoría, actualización o mejora pedagógica altera los videos ya realizados, aprobados o en producción.** Sin la autorización expresa del director queda prohibido:
   - modificar videos existentes o volver a renderizarlos;
   - alterar guiones audiovisuales, storyboards, duraciones o sincronizaciones;
   - modificar las locuciones de ElevenLabs, los audios, los efectos sonoros o la firma sonora institucional AMA;
   - sustituir las láminas que usan los videos o alterar animaciones aprobadas;
   - eliminar o sobrescribir recursos audiovisuales;
   - modificar los paquetes maestros de producción.
2. **`ama-production-system` es de solo lectura** durante las intervenciones pedagógicas: se consulta, no se escribe, no se hacen commits ni se ejecutan renders.
3. **Impacto audiovisual:** toda mejora propuesta se clasifica, antes de recomendarla, como:

   | Clase | Significa |
   | --- | --- |
   | **SIN IMPACTO** | No afecta los videos existentes |
   | **COMPLEMENTARIA** | Amplía el aprendizaje sin alterar el video |
   | **IMPACTO AUDIOVISUAL** | Toca algo que usa un video: requiere autorización expresa del director |
   | **PENDIENTE DE VERIFICACIÓN** | No se pudo consultar el recurso audiovisual; se trata como impacto hasta verificarlo |

4. **Láminas compartidas:** si una lámina académica también se usa en un video, el original se conserva igual y, si hace falta un cambio, se propone una **versión independiente** con otro nombre para la clase. Inventario conocido en `docs/AMA_AUDIT_MATRIX_V2.md` §4.
5. Crear un video nuevo es una orden audiovisual propia, con autorización expresa del director; no forma parte de una mejora pedagógica.

## 4. Estructura académica común

- **Carreras de instrumento** (guitarra, piano, bajo, batería y canto): 3 niveles × 3 meses × 4 clases = 36 clases. Evaluación al final de cada mes (clases 4, 8 y 12 de cada nivel) y evaluación final de nivel.
- **El Nivel 1 tiene teoría común:** la clase N enseña la misma teoría en todas las carreras (`contenido/MAPA_NIVEL_1.md`). Solo cambia la aplicación al instrumento. En los Niveles 2 y 3 cada carrera sigue su mapa (`contenido/<carrera>/MAPA.md`).
- **Un paso nuevo por clase;** lo demás es repaso aplicado.
- **Formato de clase:** objetivo · 📖 Aprendo · 👀 Observo · 🎸🎹🥁🎤 Practico · 🎵 Interpreto · ✏️ Ejercicio · 🏠 Mi tarea · ✅ ¿Lo logré? · Preguntas de repaso. En la plataforma, la clase tiene 5 pasos: Ver, Leer, Practicar, Prueba y Entregar.
- **Retiro del color AMA**, de forma progresiva: Nivel 1 con color completo; Nivel 2 con fragmentos sin color; Nivel 3 hasta la partitura convencional.
- **Repertorio:** melodías de dominio público y canciones originales AMA. No se copian letras ni partituras protegidas.
- **Oído:** «Entreno mi oído» en el paso Practicar de cada clase.

## 5. Estándares por carrera y asignatura

### 5.1 Guitarra
- **Instrumento:** 6 cuerdas y 6 clavijas. Las cuerdas se cuentan de la 1.ª (MI agudo) a la 6.ª (MI grave). Afinación estándar: MI–LA–RE–SOL–SI–MI, de la 6.ª a la 1.ª.
- **Dedos:**
  - mano izquierda: 1, 2, 3 y 4;
  - mano derecha: p, i, m y a.
- **Lectura y notación:** clave de sol; la tablatura de 6 líneas es un apoyo.
- **Acordes:** en diagrama vertical, con los colores AMA en las notas. Los sostenidos conservan el color de su natural, con el ♯ al lado.
- **Mapas:** Nivel 1 en `MAPA_NIVEL_1.md`; Niveles 2 y 3 en `contenido/guitarra/MAPA.md`. La teoría es la misma que en piano.
- **Componentes:**
  - fotos con números (partes, postura y manos);
  - Canción con cifrado;
  - instrumento virtual;
  - explorador de notas;
  - mástil interactivo (implementado en N1–N3; `mastil.js`).

### 5.2 Piano
- **Instrumento:** teclado con las teclas blancas de las 7 notas y las negras en grupos de 2 y 3. Referencia: el DO central (DO4, 261,63 Hz). Dedos 1 a 5 en cada mano (1 = pulgar).
- **Lectura:** primero la mano derecha en clave de sol; después la clave de fa y el gran pentagrama.
- **Progresión:** manos separadas antes que manos juntas. Del cuerpo al teclado y del teclado al papel.
- **Mapa:** `contenido/piano/MAPA.md`. La teoría es la misma que en guitarra.
- **Componentes:**
  - teclado por colores;
  - instrumento virtual;
  - partitura interactiva;
  - cifrados.

### 5.3 Bajo
- **Instrumento:** el bajo principal es de **5 cuerdas y 5 clavijas**: SI–MI–LA–RE–SOL, de la más grave a la más aguda. La tablatura tiene 5 líneas. En cada clase va el aviso: «Si tu bajo es de 4 cuerdas, omite la cuerda SI».
- **Lectura:** clave de fa. El bajo suena una octava más grave de lo que se escribe.
- **Técnica:** mano derecha con dos dedos alternados (índice y medio) y apagado de cuerdas desde el inicio.
- **Papel en la banda:** une ritmo y armonía; toca junto al bombo y sobre la raíz del acorde.
- **Teoría:** en los Niveles 2 y 3 sigue la línea de batería.
- **Mapa:** `contenido/bajo/MAPA.md`.
- **Marcadores del diapasón:** en los trastes 3, 5, 7, 9, 12 (doble), 15, 17, 19 y 21. Las láminas de mástil se hacen sobre el mástil real.
- **Metrónomo:** se empieza a 60 BPM.
- **Componentes:** instrumento virtual de 4 o 5 cuerdas y mástil interactivo de 5 cuerdas (bloque J-1, `mastil.js`).

### 5.4 Batería
- **Colores por extremidad,** no por nota:
  - 🔴 D: mano derecha;
  - 🔵 I: mano izquierda;
  - 🟢 PD: pie derecho (bombo);
  - 🟣 PI: pie izquierdo (hi-hat).
- **Progresión:**
  - del cuerpo a la batería, con las sílabas AMA (ta, ti-ti, tri-o-la…);
  - por capas: manos solas, después mano y pie, y al final las cuatro extremidades.
- **Metrónomo:** se empieza a 60 BPM y se sube de 5 en 5 cuando sale limpio tres veces seguidas.
- **Ritmos:**
  - ritmos básicos numerados (#1 en adelante), cada uno con un solo cambio respecto al anterior;
  - 3 ritmos adicionales por nivel.
- **Talleres** prácticos por nivel.
- **Fuente:** el libro AMA de batería; `contenido/bateria/MAPA.md`.
- **Oído:** en batería se entrena el ritmo, no la altura.
- **Componentes:** batería digital y reproductor de ritmos.

### 5.5 Canto
- **La voz es un instrumento dentro del cuerpo:** primero postura y respiración, después el sonido.
- **Salud vocal siempre:** calentar y enfriar, tomar agua, no gritar ni forzar. Con dolor, ronquera que no se va o pérdida de voz, el estudiante **para** y consulta a un especialista (otorrinolaringólogo o foniatra). **La academia no da diagnósticos.**
- **Solfeo:** se canta con los nombres de las notas y con vocales antes de cantar con letra.
- **Rangos:** soprano, contralto, tenor y barítono son una referencia, sin encasillar al estudiante.
- **Afinación:** el piano o la guitarra dan la nota, y está el afinador con micrófono. VibraVoice es una aplicación externa enlazada.
- **Mapa:** `contenido/canto/MAPA.md`, aprobado.

### 5.6 Audio Técnica · Sonido en Vivo
- **Carrera aparte,** «Audio Técnica Básica para Músicos». No cuenta en el avance de los instrumentos. Tiene su vista propia («cabina»).
- **Para qué sirve:**
  - el músico aprende a entender el sonido en vivo y a pedir lo que necesita (por ejemplo, sus retornos) con respeto;
  - **no** reemplaza ni contradice al técnico de sonido del lugar.
- **Seguridad:** conexiones, volumen y cuidado del oído antes que el volumen alto. No se dan instrucciones eléctricas que pongan en riesgo a alguien.
- **Exactitud técnica:** nombres de equipos, señales y frecuencias.
- **Demostraciones:** interactivas, con sonido generado en el teléfono.

### 5.7 Música e Inteligencia Artificial
- **Materia de los 3 niveles** («Inteligencia artificial aplicada a la música I, II y III»). Los títulos de sus temas están en la plataforma.
- **Está en preparación:** no se anuncia en la página pública hasta que se dicte (hallazgo A5).
- **La IA ayuda, no reemplaza:** el músico practica, decide y firma su trabajo. Se enseñan los alcances y límites, y el respeto por los derechos de autor y por la voz y la imagen de otras personas.
- **Verificación obligatoria:** todo lo que produce una IA (acordes, partituras, letras, digitaciones) se revisa nota por nota antes de usarse.
- **Privacidad:** no se suben grabaciones ni datos de estudiantes, menos aún de menores, a servicios de IA sin autorización.
- **Contenido:** solo con un plan aprobado por el director. Las herramientas se nombran de forma genérica; las marcas solo como ejemplo.

### 5.8 Nivel 4 · ARPA | Formación Ministerial
- **Qué es:** el **Diplomado en Formación Integral y Cultura de Servicio AMA** (nombre adoptado por el director el 2026-12-07, SMI-13.12.07; nombre anterior: «Diplomado en Formación Integral del Músico y Líder Ministerial»). Tiene 6 módulos y 24 clases (`c1` a `c24`, numeración corrida) y dos vías de ingreso: académica y ministerial. Es formación de liderazgo y de servicio para seis ámbitos (empresarial, comercial, ministerial, educativo, familiar y comunitario), no de técnica musical, y no lleva revisión musical.
- **Clase 21:** se titula «Historia, raíces y cultura del servicio» (título anterior: «Historia de la música cristiana y nuestras raíces»). Conserva su contenido histórico y musical original.
- **Solo contenido del director:**
  - se usa **exclusivamente** lo que el director entrega o declara autorizado. El 2026-12-07 declaró contenido institucional autorizado lo aprobado en SMI-13.12: fichas curriculares, ampliaciones, las ocho herramientas H01–H08 del Centro de Desarrollo Integral AMA, las 150 simulaciones H05, rúbricas y documentos (`contenido/nivel-4/SMI-13/`). Esta autorización no sustituye los permisos de propiedad intelectual de terceros;
  - no se inventan objetivos, textos, preguntas, actividades, evaluaciones ni citas;
  - lo que falta queda como espacio vacío hasta que él lo entregue.
- **Fundamento bíblico:**
  - versión **Reina-Valera 1960 (RVR1960)**;
  - las citas se copian tal como las entrega el director, con libro, capítulo y versículo;
  - no se parafrasean ni se cambian por otra versión;
  - las 33 citas literales ya publicadas se conservan en sus archivos de origen; no se reproducen citas literales nuevas sin permiso del titular. En las ampliaciones se usan la referencia, una explicación propia rotulada como tal y enlaces autorizados. La conciliación y los 19 rótulos por revisar están en `contenido/nivel-4/SMI-13/Conciliacion_biblica.md`.
- **Formato:** se respeta la estructura de secciones de cada clase tal como la entrega el director (por ejemplo: propósito, objetivos, pregunta detonante, fundamento bíblico, desarrollo, aplicación, actividad, reflexión, evidencia). Cada clase se guarda como un solo campo `md` en `n4plan/aN`.
- **Datos:** viven en la base del artifact (`n4plan`, `n4sol`, `n4mat`, `n4est`, `n4resp`), con sus reglas de acceso. La copia de texto está en `contenido/nivel-4/`. Si se edita aquí, también hay que cargarla en Administración.
- **Identidad visual:** vino y oro, con las variables `--wine`, `--wine2` y `--wineb`, además del dorado institucional.
- **Lector de voz:** con control de velocidad. Hay PDF por clase y por módulo.
- **Centro de Desarrollo Integral AMA (H01–H08):** herramientas de práctica sin nota; no guardan ni envían lo que se escribe hasta que SMI-15 apruebe la persistencia. H05 es práctica libre (150 casos). El TFI vive dentro de H08; no hay novena herramienta.
- **Evaluación formal:** el banco de preguntas con sus respuestas, las calificaciones y la certificación quedan fuera de todo recurso accesible al estudiante hasta SMI-15.

## 6. Carreras, asignaturas y niveles nuevos

Cuando se cree una carrera, asignatura, nivel o curso:

1. Adopta desde el primer momento todas las secciones generales (0 a 4 y 7 a 9).
2. Antes de escribir su primera clase, se usa `/ama-crear` en modo «carrera nueva» para redactar su ficha. La ficha tiene:
   - qué es y para quién;
   - instrumento o materia y su anatomía o vocabulario exacto;
   - lectura y notación;
   - progresión y mapa;
   - colores o códigos propios;
   - seguridad o salud;
   - fuentes autorizadas;
   - componentes reutilizables.
3. La ficha se presenta al director. Con su «sí», se agrega como nueva subsección de la sección 5 y se anota en la bitácora.
4. Su mapa de clases se guarda en `contenido/<carrera>/MAPA.md` y su contenido en `contenido/<carrera>/`, con el mismo formato.
5. Lo que una carrera tenga en común con otra se reutiliza (componentes, teoría común); no se duplica.

## 7. Identidad institucional (no cambiar)

- **Nombre:** Academia de Música ARPA (AMA) · ARP Music Academy.
- **Logotipo:** `img/logo.jpg` (arpa dorada).
- **Lema:** «Aprende, practica, disfruta y vive la música».
- **Mascota:** Arpi.
- La paleta, la tipografía y el código cromático están en `docs/AMA_VISUAL_STANDARD.md`. No se cambian sin autorización.

## 8. Cómo está armado el proyecto

- **Página pública:** `index.html`, `afinador.html` e `img/`. GitHub Pages publica solo eso (`.github/workflows/publicar.yml`), así que `docs/`, `contenido/` y `.claude/` no salen a la web.
- **Plataforma del estudiante:** un HTML único publicado como artifact de claude.ai: https://claude.ai/artifact/WJNwYKDShseYxAFLTbHmxS
  - La copia viva está en `contenido/plataforma/publicada/plataforma.html`; ver su `README.md`.
  - Se modifica con módulos `contenido/plataforma/*.js` y scripts `subir_*.js` que se pueden repetir: `node subir_X.js <entrada.html> <salida.html> [--repo]`.
  - `subir_diseno_n1.js` reemplaza todo lo que hay entre su bloque y `perfil()`. Los módulos nuevos van antes de ese bloque (ver `subir_piloto.js`).
  - Lector de Markdown: `mdR`. Los marcadores (`[[grados]]`, `[[explorador]]`…) van en una línea propia. En «🏠 Mi tarea» solo se conservan las líneas de lista; «✅ ¿Lo logré?» se muestra en el paso Entregar.
- **Contenido:** `contenido/<carrera>/nivel-N/clase-N.md` y `contenido/nivel-4/`. Las láminas están en `contenido/plataforma/<carrera>_img/` (se publican como `<carrera>/img/`). Las fuentes de diseño, en `contenido/diseno/muestra/`.
- **Videos del paso «Ver»:** los guiones están en Claude Docs. Las carpetas de producción en `videos/` no se suben al repositorio. Están protegidos por §3.1.

## 9. Al publicar una versión de la plataforma

1. Leer la versión viva del artifact y confirmar que es igual a `publicada/plataforma.html`. **Otra sesión también publica: nunca se publica encima sin fusionar.**
2. Pasar `/ama-validar` (pruebas de `docs/AMA_QUALITY_CONTROL.md` §3).
3. Publicar sin pasar `capabilities`, para conservar las 20 reglas de la base de datos.
4. Guardar la versión en `publicada/plataforma.html`, anotarla en la bitácora y en el registro de pruebas, y hacer commit «Plataforma vN: …» en el mismo paso.

**Revisión directa del director (permanente, aprobada el 2026-12-02):** toda candidata se entrega en la copia privada de prueba con el Modo de Revisión del Director (`preparar_revision.js` y `revision/vNNN.json`): panel con los puntos modificados agrupados por intervención, acceso con un toque sin completar clases anteriores, y «Aprobar», «Observación» y «Copiar mi informe» para el director. Es exclusivo de esa copia, no toca cuentas, evaluaciones ni progresión, y la versión oficial nunca lo lleva. Procedimiento en `docs/AMA_QUALITY_CONTROL.md` §3.1.
