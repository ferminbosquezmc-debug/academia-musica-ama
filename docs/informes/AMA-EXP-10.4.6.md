# AMA-EXP-10.4.6 · Validación y cierre del bloque 10.4 (2026-12-14)

Candidata consolidada **v191** = núcleo F0–F2 (10.4.3) + metrónomos (10.4.4 y 10.4.4.1) + mástil de bajo (10.4.5). Copia privada de prueba versión 8: https://claude.ai/artifact/AgeiXaMwjpua9FU4nwbg9W. **No se publicó la versión oficial.**

## Pruebas de `AMA_QUALITY_CONTROL.md` §3 y §3.1

| Paso | Resultado |
| --- | --- |
| 1 · Construcción repetible | Cadena `subir_nucleo → subir_f1 → subir_f2 → subir_metro → subir_j5` desde `publicada/plataforma.html`, dos veces en carpetas distintas: mismo SHA256 (cee5b00a…), igual a la copia v8 ya probada; segunda pasada de `subir_j5` sin cambios (idempotente) |
| 2 · Solo cambia lo pedido | `regresion_f1` v190 ↔ v191: 21 comparaciones; la única diferencia es la lista de mástiles, que agrega los 14 de bajo al final (los 32 anteriores, idénticos). `regresion_f2`: 63 valores sonoros idénticos, un solo contexto tras el gesto. `regresion_metro`: 7 metrónomos con sonidos y tiempos idénticos (desfase 0), silencio al salir. `pruebas_metro_bpm`: 40–200, ±5, 500 ms a 120 BPM. `pruebas_nucleo`: 496/496 |
| 3 · 375 px y consola | 10 clases de bajo abiertas como estudiante desde la copia de revisión: cada mástil en el paso «Leer», sin desborde a 375 px ni con A++; consola sin errores de la plataforma |
| 4 · Pruebas de la orden | `pruebas_j5` 235/235 sobre el mismo archivo (no se repitió: SHA igual); `pruebas_pulso`: ronda completa igual a la v190, ronda abandonada cancelada sin guardar ni cambiar «arp», ronda nueva al volver |
| 5 · Otras carreras y audiovisual | GNC1, PNC, BNC y CNC idénticos a la v190; solo cambia JNC (líneas de marcador). 0 archivos cambiados en láminas (`*_img`), `publicada/`, `videos/` y `diseno/` desde 45c4cf5 |
| 6 · Versión viva oficial | Leída: igual a `publicada/plataforma.html` (v190), 20 reglas vigentes |
| 3.1 · Copia de revisión | 16 puntos; la copia sin el bloque `ama-revision` es idéntica a la candidata; la candidata no contiene `ama-revision`, `REVDIR` ni `rv-pill` |

**Lo que Claude no puede probar:** sonido y tacto en un teléfono real, y guardado con cuenta de estudiante (queda para el director y SMI-15).

## Estado del bloque

| Orden | Estado |
| --- | --- |
| 10.4.3 núcleo (F0–F2) | ✅ aprobada · F3 opcional |
| 10.4.4 y 10.4.4.1 metrónomos | ✅ aprobadas |
| 10.4.5 mástil de bajo | ✅ aprobada (v8, 8d3e8fb) |
| 10.4.6 validación y cierre | ✅ aprobada técnicamente (75c4c50) · pendiente: validación sonora y táctil en teléfono real |

## Pendientes que se conservan (no se ejecutan sin autorización)

- Bajo: c13, c21, c26 y c31 sin posiciones en el texto (c31 solo en la lámina J3_transporte_mastil); c23 «A7, D7 y E7 con la misma forma» sin posiciones; ligados de c27 y «patrones en DO» de c34 sin sonido propio en el mástil.
- F3 del núcleo (opcional).
- Publicar la v191 como versión oficial e integrar en `main`: requieren autorización expresa (`CLAUDE.md` §1.1.6 y §9).
- Incorporación permanente de AMA-TEP-01 a `CLAUDE.md` y skills: propuesta presentada, sin autorizar.
- Etapas SMI-12 a SMI-16, P02 (pausada) y J3.
