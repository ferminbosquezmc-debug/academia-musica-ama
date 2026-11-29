# Control de calidad AMA

Actualizado: 2026-11-29. Base: Prompt Maestro §12 y §14.

Vale para todas las carreras, asignaturas y niveles, presentes y futuros. La Skill `/ama-validar` aplica este documento paso a paso, y `/ama-auditar` lo usa para diagnosticar. Las comprobaciones propias de cada carrera (por ejemplo, la salud vocal en canto o las citas RVR1960 en el Nivel 4) están en la ficha de `CLAUDE.md` §5.

## 1. Estados de una funcionalidad

| Estado | Significa | Quién lo da |
| --- | --- | --- |
| **Propuesta** | Está descrita en una orden con criterios de aceptación | Claude |
| **Desarrollada** | El código o recurso existe en el repositorio | Claude |
| **Probada** | Pasó las pruebas de la sección 3 y quedó registrada | Claude, con evidencia |
| **Aprobada** | El director la revisó en su teléfono y la aceptó | Solo el director |

Nunca se declara «probada» una prueba que no se ejecutó, ni «aprobada» sin la palabra del director.

## 2. Lista de verificación por clase

Una clase no está terminada hasta cumplir todo:

1. **Exactitud:**
   - **Carreras de instrumento:** notas, figuras, compases, claves, intervalos, escalas, acordes, tablaturas, digitaciones, afinaciones y frecuencias.
   - **Audio Técnica:** datos técnicos y seguridad.
   - **Música e IA:** todo lo producido con IA se verifica.
   - **Nivel 4:** el texto y las citas RVR1960 coinciden exactamente con lo que entregó el director, sin nada inventado.
2. **Anatomía:** 6 cuerdas y 6 clavijas (guitarra); 5 y 5 (bajo); manos y posturas correctas.
3. **Correspondencia:** lo que dice el texto, lo que muestra la lámina y lo que suena son lo mismo.
4. **Claridad pedagógica:** un objetivo claro, lenguaje sencillo, una idea por diapositiva.
5. **Identidad:** paleta y código cromático de `AMA_VISUAL_STANDARD.md`; nunca solo color.
6. **Interactivos:** cada componente suena o responde de verdad, no es solo un dibujo.
7. **Accesibilidad:** texto alternativo, teclado (Tab y Enter), foco visible, A++ sin cortes.
8. **Dispositivos:** 375 px sin desplazamiento horizontal; escritorio; conexión lenta.
9. **Rendimiento:** láminas de menos de 150 KB; sin errores de consola.
10. **Aprendizaje:** la misión o evaluación exige logro demostrado, no tiempo en la plataforma.
11. **Edades:** el lenguaje y el tono sirven a niños, jóvenes, adultos y adultos mayores, sin infantilizar.
12. **Ficha de la carrera:** se cumplen las reglas propias de su sección en `CLAUDE.md` §5. Si la carrera aún no tiene ficha, se aplican las generales y se avisa al director.
13. **Respaldo:** todo original sustituido o retirado está en `contenido/respaldo/` o en el historial de Git, y anotado en la bitácora.

## 3. Pruebas antes de publicar una versión

1. Construir con el script `subir_*.js` sobre `publicada/plataforma.html` y comprobar que se repite igual (idempotente).
2. Comparar la versión nueva con la anterior: solo debe cambiar lo que pide la orden.
3. Abrir la copia local a 375 px y en escritorio: recorrido de la clase como estudiante nuevo, consola sin errores.
4. Pruebas propias de la orden (por ejemplo, frecuencias exactas, estados de una misión).
5. Revisar que las demás carreras no cambiaron.
6. **Antes de publicar, leer la versión viva del artifact** y confirmar que es igual a `publicada/plataforma.html`: otra sesión también publica.
7. Publicar, guardar la versión nueva en `publicada/plataforma.html` y hacer commit en el mismo paso (regla A1).

**Lo que Claude no puede probar:** el sonido y el tacto en un teléfono real y el guardado con cuenta de estudiante. Eso lo prueba el director, y la funcionalidad queda en «probada» hasta su aprobación.

## 4. Registro de pruebas

| Fecha | Orden | Versión | Prueba | Resultado | Estado |
| --- | --- | --- | --- | --- | --- |
| 2026-11-29 | G1-C01-PILOTO | v171 | Frecuencias del explorador (DO4 261,63 Hz … DO5 523,25 Hz) | Correctas en los 8 grados | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | 375 px y A++ | Sin desplazamiento horizontal | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | Misión con 8/10 en grados y 5/5 en ¿Qué suena? | Se marca sola y queda guardada | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | Pregunta con sonido: sin escuchar, acierto y error | Respuestas y explicación correctas | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | Consola y comparación con v170 | Sin errores; solo cambió la clase 1 de guitarra | Probada |
| 2026-11-29 | G1-C01-PILOTO | v171 | Teléfono real del director | — | Pendiente de aprobación |
| 2026-11-29 | SMI-01 | — | Las 4 Skills tienen nombre y descripción válidos, y `.claude/skills/` no está ignorado por Git | Correcto | Probada |
| 2026-11-29 | SMI-01 | — | Los enlaces de `CLAUDE.md` a `docs/` y a las rutas de contenido existen | Correcto | Probada |
| 2026-11-29 | SMI-01 | — | La unión con `main` no tiene conflictos (prueba en seco) y no cambia la página pública ni la plataforma | Correcto | Probada |
