# SMI-14.01 · Validación del inventario audiovisual (AMA-RI-07, 2026-12-14)

Solo lectura sobre `ama-production-system` (main `627e0e4`, Releases por API). Nada se modificó, renderizó ni generó.

## 1. Integridad y trazabilidad
- CSV `inventario_produccion.csv`: SHA-256 `66741dcb…0a55`, 17.455 bytes, igual al entregado por la sesión de origen (2026-12-07).
- **Cuenta real: 127 archivos + 1 línea de encabezado = 128 líneas.** El «128 archivos» del inventario cuenta el encabezado.
- 127 de 127 rutas existen hoy en main y coinciden en bytes y SHA-256. 0 distintas, 0 faltantes.
- Nota de metadatos: los 2 `*-OFL.txt` (licencias de fuentes) muestran datos de ffprobe sin sentido («ansi,640,400»); son de texto y no afecta a la huella.

## 2. Identificación (todo es Guitarra · Nivel 1)
| Tipo | Archivos | Clase | Uso |
|---|---:|---|---|
| Locuciones WAV | 48 | C01 14 · C02 19 · C03 15 | Propio de la clase |
| Láminas de video | 26 | 7 fotos de C02 + 19 compartidas (L01–L16) | Propio / compartido |
| Subtítulos SRT/VTT | 8 | C01, C01 prototipo, C02, C03 | Propio de la clase |
| Demostraciones sonoras + manifest | 34 + 1 | C02, C03 y L04–L14 | Reutilizable |
| Firma sonora (Intro, Outro, Microfirma, Transición) | 4 | Todas | **Maestro institucional reutilizable** |
| Marca (logo, 2 fuentes, 2 licencias) | 5 | Todas | **Maestro institucional reutilizable** |
| Plantilla de clase | 1 | Todas | Reutilizable |

Los **másteres de video** no están en el CSV: viven en Releases (ver §3).

## 3. Inventario histórico frente a producción actual
- **Histórico (2026-12-07, 17:45 UTC):** 4 videos de Guitarra N1 (C01–C04): C03 terminado y aprobado; C01, C02 y C04 preliminares.
- **Actual (Releases al 2026-12-14):** 23 másteres 1080p de Guitarra: N1 C01–C12 (12), N2 C01, 02, 03, 09, 10 y 12 (6), N3 C01, 02, 03, 04 y 12 (5). De ellos, 22 se produjeron después del inventario (2026-12-07/08); C03 (final-9) ya estaba.
- **Aprobación con evidencia:** N1 C03 (V2, 2026-12-02) y N1 C02 (máster final, informe AMA-C02-05; `approvals/AMA_G_N1_C02.json`). Los demás: **NO VERIFICADO** (sin pendiente automático). Se conservan.
- Después del inventario entraron a main 3 láminas nuevas de C02 (`capo_v2`, `correa_v2`, `pua_v2`). Las originales siguen intactas (huella igual).

## 4. Protección audiovisual
- Los 127 recursos y los Releases no se tocaron. Las láminas originales de C02 se conservaron junto a sus versiones v2.
- Las 21 ramas `*-produccion` (C03–C12, N2 y N3) **no están integradas en main**. Sus locuciones, láminas y subtítulos (C04 en adelante) no están en el CSV y solo existen en esas ramas y en los Releases.

## 5. Faltantes reales
1. Recursos de las ramas de producción C04–N3: sin inventario ni huellas en main (se pueden inventariar por API sin tocarlos).
2. Fuera de Git por diseño, sin verificar: ZIP maestros (C01, Sonic Pack, Studio 611, voces L07–L16), `originals/`, `renders/`, MP3 de Drive C05–C07.
3. Aprobación individual de 21 másteres: NO VERIFICADO.
4. Videos de Piano, Bajo, Batería, Canto, Audio Técnica y Nivel 4: no existen. Es producción ordinaria pendiente, **no un incumplimiento** de la institucionalización audiovisual.
5. El documento de las 8 etapas de SMI-14 sigue pendiente de recuperación (no se reconstruyó).

**Resultado:** el inventario es íntegro y trazable como **registro histórico del 2026-12-07**. No describe el estado actual de producción; para eso hace falta un complemento (punto 1).
