---
name: ama-auditar
description: Audita una clase, un nivel, una carrera, una asignatura o un recurso de la Academia de Música ARPA (AMA) con el protocolo institucional y entrega un diagnóstico sin modificar nada. Úsala cuando el director pida revisar, auditar, diagnosticar o evaluar contenido, láminas, interactivos o la plataforma de AMA.
---

# /ama-auditar · Diagnóstico institucional AMA

**Solo diagnostica: no modifica archivos, no publica y no hace commits.**

## 1. Antes de empezar

1. Lee `CLAUDE.md`, en especial la sección 2 (principios), la 5 (ficha de la carrera o asignatura) y la 3 (evolución de recursos).
2. Lee `docs/AMA_AUDIT_MATRIX_V2.md`: qué está registrado y en qué estado. No la tomes como infalible.
3. Define el alcance con el director: carrera, nivel, clases o recurso. Si no lo dijo, propón el más pequeño que tenga sentido.

## 2. Reúne la evidencia real

- Lee el texto de la clase: `contenido/<carrera>/nivel-N/clase-N.md`; para el Nivel 4, `contenido/nivel-4/modulo-N/clase-N.md`.
- Revisa lo que ve el estudiante en `contenido/plataforma/publicada/plataforma.html`. Puede diferir del `.md`: manda lo publicado.
- Revisa las láminas que cita: `contenido/plataforma/<carrera>_img/` o `publicada/<carrera>/img/`. Anota su peso y su texto alternativo.
- Busca los interactivos de la clase: los marcadores `[[…]]` y los módulos `contenido/plataforma/*.js`.
- Verifica cada observación contra el archivo real. Si una fila de la matriz no corresponde al recurso, anótalo como discrepancia.

## 3. Revisa las 10 dimensiones (Prompt Maestro §12)

1. **Contenido académico:** exactitud musical (notas, figuras, compases, claves, intervalos, escalas, acordes, tablaturas, digitaciones, afinaciones, frecuencias) o técnica (Audio Técnica). En el Nivel 4: fidelidad al texto del director y citas RVR1960 exactas.
2. **Metodología:** los 10 pasos AMA donde apliquen, un paso nuevo por clase y lo que conecta con la clase siguiente.
3. **Recursos gráficos:** anatomía (6 y 6 en guitarra, 5 y 5 en bajo), código cromático (`AMA_VISUAL_STANDARD.md`), nunca solo color, peso de menos de 150 KB.
4. **Narraciones:** guion del paso «Ver», si existe.
5. **Recursos sonoros:** que suene lo que se enseña.
6. **Interactividad:** qué funciona de verdad y qué es solo un dibujo.
7. **Accesibilidad:** texto alternativo, teclado, A++, subtítulos.
8. **Experiencia:** simplicidad, lenguaje apropiado para todas las edades, 375 px.
9. **Funcionamiento técnico:** errores de consola, enlaces e imágenes que no cargan.
10. **Evaluación:** si mide un logro demostrado.

## 4. Clasifica cada recurso

CONSERVAR · MEJORAR · TRANSFORMAR · SUSTITUIR · RETIRAR · CREAR (`CLAUDE.md` §3), con el beneficio pedagógico de cada cambio propuesto.

## 5. Entrega

- Un informe con: estado, hallazgos con prioridad (alto, medio o bajo), evidencia (archivo y línea), clasificación de recursos, oportunidades de interactividad y la propuesta de orden siguiente con criterios de aceptación.
- Si el informe es para que lo lea el director, publícalo como documento y dale el enlace.
- Propón las filas nuevas para `AMA_AUDIT_MATRIX_V2.md`, pero escríbelas solo si el director lo autoriza.
- Diferencia lo comprobado de lo supuesto. Termina preguntando qué se autoriza.
