---
name: ama-actualizar
description: Actualiza contenido existente de la Academia de Música ARPA (AMA) — conservar, mejorar, transformar, sustituir o retirar clases, láminas, interactivos, documentos o la plataforma — respaldando siempre los originales. Úsala cuando el director pida corregir, cambiar, reemplazar, quitar, mejorar o convertir en interactivo algo que ya existe en AMA.
---

# /ama-actualizar · Evolución de recursos AMA

## 1. Antes de cambiar

1. Lee `CLAUDE.md` §3 (evolución y respaldo) y la ficha de la carrera (§5).
2. Lee el recurso real y, si es una clase, también lo publicado en `contenido/plataforma/publicada/plataforma.html`.
3. Clasifícalo y di el beneficio pedagógico de cada cambio:

   | Clasificación | Qué se hace | Respaldo |
   | --- | --- | --- |
   | CONSERVAR | Nada | — |
   | MEJORAR | Ajuste en su lugar | Historial de Git |
   | TRANSFORMAR | Versión nueva, más interactiva | El original se conserva en el repositorio |
   | SUSTITUIR | La alternativa nueva toma su lugar | El original va a `contenido/respaldo/<AAAA-MM-DD>_<motivo>/<misma ruta>` |
   | RETIRAR | Sale de la clase | El original va a `contenido/respaldo/<AAAA-MM-DD>_<motivo>/<misma ruta>` |

4. Presenta la orden con su plan breve y sus criterios de aceptación. **Espera el «sí» del director.** No hagas cambios masivos ni pases a otra clase.

## 2. Reglas al ejecutar

- **Nunca borres un original:** se mueve a `contenido/respaldo/` (con `git mv`) y se anota en la bitácora.
- No cambies algo que funciona solo por meter tecnología.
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

Pasa `/ama-validar`. Entrega el informe: correcciones, archivos modificados y nuevos, recursos conservados y sustituidos (con la ruta del respaldo), mejoras, pruebas, pendientes y recomendaciones. Espera la aprobación.
