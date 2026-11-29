# CLAUDE.md · Academia de Música ARPA (AMA)

Instrucciones para trabajar en este repositorio. Responder siempre en español, con palabras sencillas: el director lee desde el teléfono.

## Documentos institucionales (leer antes de cambiar algo)

| Documento | Para qué |
| --- | --- |
| [docs/AMA_MASTER_PROMPT.md](docs/AMA_MASTER_PROMPT.md) | Prompt Maestro v1.0: roles, visión, metodología de 10 pasos, principio de evolución de recursos, reglas de ejecución |
| [docs/AMA_AUDIT_MATRIX_V2.md](docs/AMA_AUDIT_MATRIX_V2.md) | Matriz Maestra de Correcciones: hallazgos, clasificación y estado |
| [docs/AMA_VISUAL_STANDARD.md](docs/AMA_VISUAL_STANDARD.md) | Paleta, código cromático, láminas, anatomía instrumental y formato de video |
| [docs/AMA_QUALITY_CONTROL.md](docs/AMA_QUALITY_CONTROL.md) | Estados (propuesta, desarrollada, probada, aprobada), lista por clase, pruebas antes de publicar y registro |
| [docs/AMA_EXECUTION_PLAN.md](docs/AMA_EXECUTION_PLAN.md) | Órdenes por clase, informe de entrega y **bitácora** (anotar ahí cada cambio, decisión e incidencia) |

## Reglas de trabajo

- **Nada sin autorización:** se presenta la orden con un plan breve y criterios de aceptación, y se espera el «sí» del director. No se avanza solo a otra clase ni se hacen cambios masivos.
- **Precisión musical innegociable:** guitarra con 6 cuerdas y 6 clavijas; bajo principal de 5 y 5. Nunca diagramas de acordes, partituras ni digitaciones generados con IA sin verificarlos nota por nota.
- **Simplicidad para el estudiante:** Inicio mínimo, «Volver» siempre visible, una idea por pantalla; cambios «solo si aplica y es necesario».
- **No inventar** información musical, científica ni técnica. No declarar probado lo que no se probó.
- **Respaldar antes de sustituir:** retirar un recurso de la clase no es borrar su archivo.
- Sin servicios de pago ni dependencias externas nuevas sin justificarlo antes.
- Privacidad: los datos del director y de los estudiantes no salen a servicios externos.

## Cómo está armado

- **Página pública:** `index.html`, `afinador.html` e `img/`. GitHub Pages publica solo eso (`.github/workflows/publicar.yml`).
- **Plataforma del estudiante:** un HTML único publicado como artifact de claude.ai: https://claude.ai/artifact/WJNwYKDShseYxAFLTbHmxS
  - La copia viva está en `contenido/plataforma/publicada/plataforma.html`; ver su `README.md`.
  - Se modifica con módulos `contenido/plataforma/*.js` y scripts `subir_*.js` que se pueden repetir: `node subir_X.js <entrada.html> <salida.html> [--repo]`.
  - `subir_diseno_n1.js` reemplaza todo lo que hay entre su bloque y `perfil()`. Los módulos nuevos van antes de ese bloque (ver `subir_piloto.js`).
  - Lector de Markdown: `mdR`. Marcadores como `[[grados]]` deben ir en una línea propia. En «🏠 Mi tarea» solo se conservan las líneas de lista; «✅ ¿Lo logré?» se muestra en el paso Entregar.
- **Contenido:** `contenido/<carrera>/nivel-N/clase-N.md` (guitarra, piano, bajo, batería, canto) y `contenido/nivel-4/`. Láminas en `contenido/plataforma/<carrera>_img/` (se publican como `<carrera>/img/`). Fuentes de diseño en `contenido/diseno/muestra/`.
- **Videos del paso «Ver»:** guiones en Claude Docs; las carpetas de producción en `videos/` no se suben al repositorio.

## Al publicar una versión

1. Leer la versión viva del artifact y confirmar que es igual a `publicada/plataforma.html`. **Otra sesión también publica: nunca publicar encima sin fusionar.**
2. Seguir las pruebas de `docs/AMA_QUALITY_CONTROL.md` §3.
3. Publicar sin pasar `capabilities` (así se conservan las 20 reglas de la base de datos).
4. Guardar la versión en `publicada/plataforma.html`, anotar en la bitácora y hacer commit «Plataforma vN: …» en el mismo paso.
5. No crear estudiantes de prueba en la plataforma real hasta terminar de subir las clases.
