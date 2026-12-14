# Plan de implementación y aceptación

> **Actualización AMA-EXP-10.4.2 (2026-12-14), autorizada por el director.** Arriba: estado real en la plataforma oficial **v190**. Abajo: el texto original v1.0, conservado palabra por palabra como **antecedente histórico** (solo se bajó un nivel a sus títulos). Si difieren, manda el estado real; las propuestas del texto original siguen siendo propuestas.
>
> Leyenda: ✅ Implementado · 🟡 Parcialmente implementado · 📝 Propuesto · 🔒 Pendiente de autorización (requiere orden expresa del director).

## Estado real de las puertas (v190)

| Puerta | Estado | Evidencia |
| --- | --- | --- |
| Puerta 0 · Integración documental | ✅ | Documentos en `docs/` y referencia en `CLAUDE.md` |
| Puerta 1 · Primer incremento (mástil de guitarra) | ✅ | `mastil.js`, órdenes AMA-ML-01 y ML-09 a ML-11; integrado en guitarra N1 clase 3 y siguientes |
| Puerta 2 · Expansión controlada | 🟡 | Mástil en guitarra N1–N3 y bajo de 5 cuerdas N1–N2 (J-1); escala de Do e intervalos auditivos; juegos del mástil. Interval, Scale y Chord Lab completos, entrenador de acordes y progreso por ejercicio: 📝 |
| Publicación | ✅ en uso | Procedimiento de `CLAUDE.md` §9 en cada versión |
| Generaciones 2 y 3 (detección acústica avanzada, tutor IA del laboratorio) | 🔒 | No autorizadas |

## Hoja de ruta propuesta (AMA-EXP-10.4.2)

Cada intervención requiere autorización independiente del director (🔒):

1. **AMA-EXP-10.4.3 · Núcleo musical compartido:** notas, frecuencias, colores y funciones sonoras comunes, sin unificar a la fuerza los motores de sonido ni cambiar lo que el estudiante ve ni oye (propuesta en `AMA_MUSIC_ENGINE.md`).
2. **AMA-EXP-10.4.4 · Consolidación de metrónomos:** los seis en un componente, con el mismo comportamiento en cada lugar.
3. **AMA-EXP-10.4.5 · Completar y validar el mástil interactivo de bajo de cinco cuerdas** (redefinida el 2026-12-14): parte del bloque J-1 (10 clases de N1–N2); su extensión a N3 responde al contenido curricular.
4. **AMA-EXP-10.4.6 · Validación y cierre.**

---

## Antecedente histórico · texto original v1.0 (sin cambios)

## Plan de implementación y aceptación
### Puerta 0 — Integración documental
Verificar rama/HEAD y estado de trabajo; no tocar archivos ajenos ni respaldos locales. Leer reglas institucionales y únicamente archivos relevantes al motor/mástil. Identificar funciones reutilizables y conflictos. Incorporar documentación a docs/ tras aprobación; añadir referencia breve en CLAUDE.md sin duplicar reglas. No implementar ni publicar en esta puerta. Informe breve con archivos, conflictos y siguiente orden.
### Puerta 1 — Primer incremento
Proponer alcance exacto y criterios antes de editar. Reutilizar motor musical/audio y crear/adaptar mástil configurable con afinación guitarra, 0–5, notas naturales/cromáticas, selección y audio. Integrar en una sola clase autorizada (candidata G1-C03; confirmar currículo y dependencia, no asumir). Mantener v172 y clase 1 intactas. Pruebas unitarias musicales y funcionales, móvil, teclado, lector, contraste, A/A++, movimiento reducido, sin errores consola. Respaldar contenido reemplazado en contenido/respaldo/<fecha>_<motivo>/. Registrar matriz y bitácora. No publicar sin autorización.
### Puerta 2 — Expansión controlada
Intervalos, escalas básicas y juegos necesarios; integrar clase por clase según currículo (candidatas 3,4,6,7; verificar). Validar cada incremento. No activar funciones fuera de nivel. Luego acordes/digitación, entrenador, evaluación y progreso; bajo/piano y otras carreras tras validación. IA y micrófono futuros con aprobación independiente.
### Publicación
Usar proceso institucional; comparar artefacto vivo y publicada/plataforma.html, validar en wrapper real, conservar reglas de datos, no habilitar capacidades nuevas, registrar versión/commit. No declarar pruebas no realizadas. Usuario valida móvil y audio. Si falla, detener, informar y conservar versión estable.
### Eficiencia
Lectura puntual, reutilizar pruebas recientes cuando código no cambió, agrupar operaciones coherentes, no repetir auditoría general, informes breves. No omitir controles críticos por ahorrar tokens. Cada puerta requiere autorización explícita. Nombres y rutas físicas se adaptan al repositorio; no imponer framework ni migración.
