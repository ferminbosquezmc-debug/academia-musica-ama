# Plan de ejecución AMA

Actualizado: 2026-11-29 · plataforma v171

Base: Prompt Maestro §13 y §16. Se trabaja con órdenes por curso, nivel y clase. Antes de cada orden se presenta un plan breve, y no se ejecuta nada sin la autorización del director. No se avanza solo a otra clase.

## 1. Orden de trabajo

1. Guitarra Nivel 1, clase por clase, empezando por la clase piloto 1.
2. Guitarra Niveles 2 y 3.
3. Las demás carreras: piano, bajo, batería y canto.
4. Recién entonces, el recorrido completo como estudiante nuevo y la prueba con cuenta real (M8).

En paralelo, si el director lo pide: los guiones y videos del paso «Ver» (A4), por carrera y nivel.

## 2. Órdenes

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

### G1-MASTIL · Guitarra N1 · Clases 3, 4, 6 y 7 (Propuesta, sin autorizar)

- **Objetivo pedagógico:** ubicar y escuchar las cuerdas al aire y las notas de la 1.ª y 2.ª cuerda tocándolas en un mástil.
- **Idea:** un mástil interactivo reutilizable (guitarra de 6 cuerdas y bajo de 5) que suena al tocar cada nota, con nombre, letra y color.
- **Transforma:** N1_cuerdas, N1_cuerda1, N1_cuerda2 y N1_cuerdas_1y2. Las láminas se conservan como respaldo.
- **Falta:** el plan detallado y los criterios de aceptación, para presentarlos al director.

### Siguientes órdenes candidatas (sin plan todavía)

- G1-ACORDES (clases 9 a 11): diagramas de acordes que suenan.
- G1-RITMO (clases 5 a 7): ritmos con metrónomo sincronizado.
- G1-C02 en adelante: misión por clase.

## 3. Formato del informe de entrega

Después de cada orden se informa:

- correcciones realizadas;
- archivos modificados y nuevos;
- recursos conservados y sustituidos;
- mejoras pedagógicas;
- interactivos incorporados;
- pruebas ejecutadas y sus resultados;
- problemas pendientes;
- recomendaciones.

Después se espera la aprobación del director.

## 4. Bitácora

Registro de modificaciones, decisiones, incidencias y pruebas. Lo más nuevo va arriba.

| Fecha | Tipo | Detalle |
| --- | --- | --- |
| 2026-11-29 | Decisión | El director pidió crear `CLAUDE.md` y los cinco documentos AMA (esta carpeta `docs/`) |
| 2026-11-29 | Modificación | v171 publicada: G1-C01-PILOTO (commit 098692c) |
| 2026-11-29 | Incidencia | Los marcadores puestos en «🏠 Mi tarea» no se mostraban: la plataforma solo toma las líneas de lista de esa sección. Se movieron a «✅ ¿Lo logré?» |
| 2026-11-29 | Decisión | El director autorizó completa la orden G1-C01-PILOTO |
| 2026-11-29 | Decisión | El director entregó el Prompt Maestro AMA v1.0; diagnóstico de Guitarra N1 en https://claude.ai/artifact/KS7DGsbxa3t6juukVWfNfw |
| 2026-11-29 | Modificación | 12 guiones de video de Guitarra N1 (https://claude.ai/artifact/44L5yheoKrQvdcGK4yNWXw) y carpetas de producción en `videos/` |
| 2026-11-28 | Decisión | Auditoría integral; fase 1 autorizada y ejecutada (A1, A5, A6, A7, M1) |

## 5. Pendientes de decisión del director

- ¿Existe otra Matriz Maestra de Correcciones además de la auditoría del 2026-11-28?
- La aprobación de la v171 después de probarla en su teléfono.
- La autorización de G1-MASTIL.
- El alojamiento definitivo con cuentas de estudiante (A2).
