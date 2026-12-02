---
name: ama-validar
description: Valida un cambio de la Academia de Música ARPA (AMA) antes de publicarlo o darlo por terminado — exactitud musical, calidad pedagógica, principio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR, accesibilidad, interactivos, 375 px, consola, comparación con la versión anterior y versión viva del artifact — y deja el registro. Úsala antes de cada publicación de la plataforma o cuando el director pida verificar, probar o confirmar algo de AMA.
---

# /ama-validar · Control de calidad AMA

Sigue `docs/AMA_QUALITY_CONTROL.md`. Un estado solo cambia con evidencia:

- **Desarrollada → Probada:** cuando pasan las pruebas de esta skill.
- **Probada → Aprobada:** solo con el «sí» del director.

## 0. Cómo se informa cada resultado

Cada criterio y cada prueba termina en uno de cuatro resultados (`AMA_QUALITY_CONTROL.md` §1), siempre con su evidencia:

| Resultado | Cuándo |
| --- | --- |
| **Cumple** | Se ejecutó y pasó: archivo y línea, medición, captura o salida del comando |
| **Fallida** | Se ejecutó y no pasó: qué y dónde |
| **Pendiente** | Aplica pero no se ejecutó: quién lo hará (por ejemplo, el director en su teléfono) |
| **No aplica** | No corresponde: por qué |

**Nunca declares «Cumple» sin evidencia verificable**, ni «Aprobada» sin la palabra del director.

## 1. Lista por clase: los 14 criterios (§2 del control de calidad)

1. **Exactitud:** notas, figuras, compases, claves, intervalos, escalas, acordes, tablaturas, digitaciones, afinaciones y frecuencias. Calcula las frecuencias con 440 × 2^((m−69)/12), por ejemplo DO4 = 261,63 Hz. En Audio Técnica, los datos técnicos y la seguridad. En Música e IA, que todo lo producido con IA esté verificado. En el Nivel 4, que el texto y las citas RVR1960 coincidan **exactamente** con lo que entregó el director.
2. **Anatomía:** guitarra 6 y 6, bajo 5 y 5, manos y posturas correctas.
3. **Correspondencia:** el texto, la lámina y el sonido dicen lo mismo.
4. **Calidad pedagógica:**
   - un objetivo claro y un solo paso nuevo;
   - profundidad y claridad de las explicaciones;
   - progresión y continuidad con la clase anterior, la siguiente, el nivel y las otras carreras;
   - correspondencia entre teoría y práctica;
   - ejemplos visuales y sonoros;
   - ejercicios progresivos.

   Informa también los **10 aspectos de calidad pedagógica** que define `AMA_QUALITY_CONTROL.md` §2, en el criterio 4. No uses la cantidad de palabras como único indicador.
5. **Identidad:** paleta, código cromático y nunca solo color (`AMA_VISUAL_STANDARD.md`).
6. **Interactivos:** suenan y responden de verdad, tienen un propósito pedagógico y están integrados en la clase (AMA Music Lab).
7. **Accesibilidad:**
   - texto alternativo;
   - Tab y Enter;
   - foco visible;
   - A++ sin cortes;
   - subtítulos;
   - `prefers-reduced-motion`.
8. **Dispositivos:** a 375 px no hay desplazamiento horizontal; también en escritorio y con conexión lenta.
9. **Rendimiento:** láminas de menos de 150 KB y consola sin errores.
10. **Aprendizaje:** la misión o la evaluación exige un logro demostrado (competencias).
11. **Principio MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR:** los cuatro momentos, según el objetivo de la clase, cada uno con su resultado y su evidencia. Si un momento no corresponde, «No aplica» con el motivo.
12. **Edades:** lenguaje y tono para niños, jóvenes, adultos y adultos mayores, sin infantilizar; dificultad acorde al nivel.
13. **Ficha de la carrera:** se cumplen las reglas de su sección en `CLAUDE.md` §5. Si no tiene ficha, se aplican las generales y se avisa al director.
14. **Respaldo:** todo original sustituido o retirado está en `contenido/respaldo/` o en el historial de Git, y anotado en la bitácora.

**Protección audiovisual (`CLAUDE.md` §3.1), obligatoria en toda validación:** confirma con evidencia (diferencias de Git y sumas de verificación) que no cambió ningún video, guion, locución, audio, lámina usada en un video ni recurso de `ama-production-system`. Si algo cambió sin autorización expresa del director, el resultado es «Fallida» y no se publica.

**Videos:** además, los controles del sistema de producción `ama-production-system`: control pedagógico (Protocolo AMA Motion & Sound §6, `scripts/audit/pedagogia.mjs`), sonoro (§3 y §4, `scripts/inspect_voice.mjs`) y técnico (`scripts/audit/probe_media.js`). El control visual no tiene script propio: se revisa con `AMA_VISUAL_STANDARD.md` §7 y el Protocolo §1, y se informa como dependencia pendiente.

## 2. Pruebas de publicación (§3 del control de calidad)

1. Construye con el script `subir_*.js` y córrelo dos veces: el resultado debe ser idéntico (idempotente).
2. Compara con `contenido/plataforma/publicada/plataforma.html`: solo debe cambiar lo que pide la orden.
3. Levanta una copia local (servidor en el scratchpad, con el envoltorio de claude.ai) y recorre la clase como estudiante nuevo en el navegador, a 375 px y en escritorio. Revisa la consola.
4. Haz las pruebas propias de la orden: estados, sonido y datos guardados.
5. Comprueba que las otras carreras no cambiaron.
6. Arma la copia privada de prueba con el Modo de Revisión del Director (`AMA_QUALITY_CONTROL.md` §3.1) y entrega su enlace con los puntos modificados. Antes de publicar la oficial, comprueba que no lleva el modo.
7. Lee la versión viva del artifact y confirma que es igual a `publicada/plataforma.html`. Si no lo es, **detente**: otra sesión publicó y hay que fusionar.
8. Solo con la autorización del director:
   - publica sin pasar `capabilities`;
   - guarda la versión en `publicada/plataforma.html`;
   - haz commit «Plataforma vN: …».

## 3. Registro

- Suma una fila por prueba a `docs/AMA_QUALITY_CONTROL.md` §4: fecha, orden, versión, prueba, resultado y estado.
- Anota en la bitácora de `docs/AMA_EXECUTION_PLAN.md`.
- Entrega una tabla con los 14 criterios y su resultado (Cumple, Fallida, Pendiente o No aplica).
- Di con claridad lo que **no** pudiste probar: el sonido en un teléfono real y el guardado con cuenta de estudiante. Eso queda «Pendiente» de la prueba del director.
- Nunca declares probado lo que no ejecutaste.
