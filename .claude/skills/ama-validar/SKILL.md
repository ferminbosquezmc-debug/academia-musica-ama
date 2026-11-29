---
name: ama-validar
description: Valida un cambio de la Academia de Música ARPA (AMA) antes de publicarlo o darlo por terminado — exactitud musical, accesibilidad, interactivos, 375 px, consola, comparación con la versión anterior y versión viva del artifact — y deja el registro. Úsala antes de cada publicación de la plataforma o cuando el director pida verificar, probar o confirmar algo de AMA.
---

# /ama-validar · Control de calidad AMA

Sigue `docs/AMA_QUALITY_CONTROL.md`. Un estado solo cambia con evidencia:

- **Desarrollada → Probada:** cuando pasan las pruebas de esta skill.
- **Probada → Aprobada:** solo con el «sí» del director.

## 1. Lista por clase (§2 del control de calidad)

Comprueba cada punto y anota el resultado:

1. **Exactitud:** notas, figuras, claves, acordes, digitaciones, afinaciones y frecuencias. Calcula las frecuencias con 440 × 2^((m−69)/12), por ejemplo DO4 = 261,63 Hz. En Audio Técnica, los datos técnicos. En el Nivel 4, que el texto y las citas RVR1960 coincidan **exactamente** con lo que entregó el director.
2. **Anatomía:** guitarra 6 y 6, bajo 5 y 5, manos y posturas correctas.
3. **Correspondencia:** el texto, la lámina y el sonido dicen lo mismo.
4. **Pedagogía:** un paso nuevo, lenguaje claro para todas las edades, sin infantilizar.
5. **Identidad:** paleta, código cromático y nunca solo color.
6. **Interactivos:** suenan y responden de verdad.
7. **Accesibilidad:**
   - texto alternativo;
   - Tab y Enter;
   - foco visible;
   - A++ sin cortes;
   - subtítulos;
   - `prefers-reduced-motion`.
8. **Dispositivos:** a 375 px no hay desplazamiento horizontal; también en escritorio.
9. **Rendimiento:** láminas de menos de 150 KB y consola sin errores.
10. **Aprendizaje:** la misión o la evaluación exige un logro demostrado.

## 2. Pruebas de publicación (§3 del control de calidad)

1. Construye con el script `subir_*.js` y córrelo dos veces: el resultado debe ser idéntico (idempotente).
2. Compara con `contenido/plataforma/publicada/plataforma.html`: solo debe cambiar lo que pide la orden.
3. Levanta una copia local (servidor en el scratchpad) y recorre la clase como estudiante nuevo en el navegador, a 375 px y en escritorio. Revisa la consola.
4. Haz las pruebas propias de la orden: estados, sonido y datos guardados.
5. Comprueba que las otras carreras no cambiaron.
6. Lee la versión viva del artifact y confirma que es igual a `publicada/plataforma.html`. Si no lo es, **detente**: otra sesión publicó y hay que fusionar.
7. Solo con la autorización del director:
   - publica sin pasar `capabilities`;
   - guarda la versión en `publicada/plataforma.html`;
   - haz commit «Plataforma vN: …».

## 3. Registro

- Suma una fila por prueba a `docs/AMA_QUALITY_CONTROL.md` §4: fecha, orden, versión, prueba, resultado y estado.
- Anota en la bitácora de `docs/AMA_EXECUTION_PLAN.md`.
- Di con claridad lo que **no** pudiste probar: el sonido en un teléfono real y el guardado con cuenta de estudiante. Eso queda pendiente de la prueba del director.
- Nunca declares probado lo que no ejecutaste.
