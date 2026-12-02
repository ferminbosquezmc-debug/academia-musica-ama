---
name: ama-actualizar
description: Actualiza contenido existente de la Academia de Música ARPA (AMA) — conservar, mejorar, transformar, sustituir o retirar clases, láminas, interactivos, videos, documentos o la plataforma — respaldando siempre los originales. Úsala cuando el director pida corregir, cambiar, reemplazar, quitar, mejorar o convertir en interactivo algo que ya existe en AMA.
---

# /ama-actualizar · Evolución de recursos AMA

## 1. Antes de cambiar

1. Lee `CLAUDE.md` §2 (principios, incluido el **principio obligatorio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR**), §3 (evolución y respaldo) y la ficha de la carrera (§5).
2. Lee el recurso real y, si es una clase, también lo publicado en `contenido/plataforma/publicada/plataforma.html`.
3. Clasifícalo y di el beneficio pedagógico de cada cambio:

   | Clasificación | Qué se hace | Respaldo |
   | --- | --- | --- |
   | CONSERVAR | Nada | — |
   | MEJORAR | Ajuste en su lugar | Historial de Git |
   | TRANSFORMAR | Versión nueva, más interactiva | El original se conserva en el repositorio |
   | SUSTITUIR | La alternativa nueva toma su lugar | El original va a `contenido/respaldo/<AAAA-MM-DD>_<motivo>/<misma ruta>` |
   | RETIRAR | Sale de la clase | El original va a `contenido/respaldo/<AAAA-MM-DD>_<motivo>/<misma ruta>` |

4. Di qué momento del principio mejora el cambio (MOSTRAR, ESCUCHAR, COMPRENDER o PRACTICAR) y comprueba que no se pierde ninguno de los que la clase ya cumplía.
5. Presenta la orden con su plan breve y sus criterios de aceptación. **Espera el «sí» del director.** No hagas cambios masivos ni pases a otra clase.

## 2. Reglas al ejecutar

- **Nunca borres un original:** se mueve a `contenido/respaldo/` (con `git mv`) y se anota en la bitácora.
- No cambies algo que funciona solo por meter tecnología.
- **Calidad pedagógica:** si amplías una clase, que sea porque falta una explicación, un ejemplo o una práctica que su objetivo necesita, no para llegar a un número de palabras. Cuida la progresión y la continuidad con la clase anterior y la siguiente.
- **Interactivos (AMA Music Lab):** sigue los seis documentos oficiales (`docs/AMA_MUSIC_LAB_MASTER.md`, `AMA_MUSIC_ENGINE.md`, `AMA_FRETBOARD_SPEC.md`, `AMA_GAMES_SPEC.md`, `AMA_LEARNING_PROGRESS.md` y `AMA_IMPLEMENTATION_PLAN.md`; ver `ama-crear` §4). Cada interactivo tiene un propósito pedagógico definido y va integrado en el paso de la clase donde se usa. Convertir una lámina en interactivo es TRANSFORMAR: la lámina se conserva.
- **Videos: protegidos (`CLAUDE.md` §3.1).** Una actualización pedagógica no toca videos, guiones, locuciones, audios, láminas de video, animaciones ni paquetes de producción, y no vuelve a renderizar. `ama-production-system` se usa solo en lectura. Cambiar un video es una orden audiovisual aparte, con autorización expresa del director.
- **Antes de cambiar una lámina,** comprueba si la usa un video (Matriz §4). Si la usa, no se sustituye: se crea una versión independiente para la clase y el original queda igual.
- Cada cambio propuesto declara su clase de impacto audiovisual: SIN IMPACTO, COMPLEMENTARIA, IMPACTO AUDIOVISUAL o PENDIENTE DE VERIFICACIÓN.
- **En la plataforma:**
  - cambia con módulos y scripts `subir_*.js` repetibles, nunca a mano en el HTML;
  - antes de publicar, lee la versión viva y confirma que es igual a `publicada/plataforma.html`, porque otra sesión también publica;
  - si una lámina sale de uso pero sigue publicada, no la quites del artifact sin autorización: otras carreras pueden usarla (piano y canto comparten láminas de guitarra).
- **En el Nivel 4:** solo se aplican los cambios que el director entrega, con el texto y las citas RVR1960 exactos.
- Si cambias una clase en la plataforma, actualiza también su `.md` en el mismo paso (opción `--repo` de los scripts).

## 3. Documentos institucionales

- Actualiza el documento que ya cubre el tema; **no crees duplicados**.
- Al cerrar una orden:
  - cambia el estado en `docs/AMA_AUDIT_MATRIX_V2.md`;
  - suma las pruebas a `docs/AMA_QUALITY_CONTROL.md` §4;
  - anota la orden en la bitácora de `docs/AMA_EXECUTION_PLAN.md`.

## 4. Cierre

Pasa `/ama-validar`. Entrega el informe: correcciones, archivos modificados y nuevos, recursos conservados y sustituidos (con la ruta del respaldo), mejoras (con el momento del principio que fortalecen), pruebas, pendientes y recomendaciones. Espera la aprobación.
