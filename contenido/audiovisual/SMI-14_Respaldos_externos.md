# SMI-14 · Lista operativa de respaldos externos (AMA-RI-10, 2026-12-14)

Lista única. Sale de los inventarios ya hechos (SMI-14.01, AMA-RI-08 §4 y AMA-RI-09 §8), sin búsquedas nuevas. **Estado de todos: PENDIENTE DE TRANSFERENCIA.** Un recurso pasa a «Respaldado» solo cuando su huella se comprueba en el destino.

**Destino institucional recomendado (D1):** Release privada `respaldo-maestros` del repositorio privado `ama-production-system`. Es un Release de archivo: no lleva video de clase, no ejecuta flujos y acepta hasta 2 GB por archivo. **Copia secundaria (D2):** carpeta institucional de Google Drive `AMA · Respaldo institucional / Maestros`.

| # | Nombre exacto | Ubicación conocida | Destino | Huella SHA-256 conocida | Prioridad |
|---|---|---|---|---|---|
| 1 | `AMA_Sonic_Pack-1.zip` (7 archivos) | PC del director; extraído en `originals/sonic_pack/` del equipo de producción | D1 + D2 | `a3069d35bf493968d1f23e8a9a089e6ca807da3dc3108bea3082e838932f183f` | Alta (firma institucional) |
| 2 | «Master» y MP3 originales de la firma sonora | Solo en el PC del director | D1 + D2 | Sin huella: se calcula al subir | Alta |
| 3 | `AMA_G_N1_C01_Paquete_Maestro.zip` (27) | PC del director; `originals/paquete_maestro/` | D1 + D2 | `5e58dafacadc7b766b01aafbdfb182edbbbb9d274b02a41710436544c4fdd3b0` | Alta |
| 4 | `oficial_voces_narracion_AMA_Voice_Production_Pack_L07-L16(2).zip` (10) | PC del director (`originals/voice_pack_oficial/`) y Google Drive (4 736 432 bytes) | D1 + D2 | `64631a42be8f16ac4c8defecc1a11f87a48e99d7c8686c98b2af87e44ded7996` (falta cotejar la copia de Drive) | Media |
| 5 | `AMA_Studio_611.zip` (15) | PC del director | D1 + D2 | `9a5c03ecbf591b934ae62f33da74c312adbed6fc14f02fe3671bee9e388d3151` | Media |
| 6 | Carpeta `originals/` (incluye la voz publicada v1 de C02) | Equipo de producción local (fuera de Git por diseño) | D1 (un ZIP por subcarpeta) | Sin huella: se calcula al comprimir | Media |
| 7 | MP3 de narración C02–C07 (C05–C07 solo aquí) y ZIP de C03/C04 | Google Drive del director | D2 (+ D1 si se quiere copia en GitHub) | Sin huella | Media |
| 8 | `AMA_STUDENT_EXPERIENCE_VOICE_PRODUCTION_PACK_V1.0.zip` (12 locuciones AMA Voice V4 + 4 documentos) | Archivos entregados al director (2026-12-09/10) | D1 + D2 | `834fe6aa…fd5c3` (huella completa en el entregable original) | Media |
| 9 | Guiones de video · Guitarra N1 (rev. 16) | Claude Docs | Exportación MD/PDF a `contenido/audiovisual/guiones/` del proyecto académico | Se calcula al exportar | Baja (con autorización) |
| 10 | `renders/` y caché local de render | Equipo de producción local | No se respalda: es regenerable y los másteres ya están en Releases | — | — |

## AMA Voice V4 · voz institucional en ElevenLabs
- Se conserva en la cuenta de ElevenLabs de la academia. **No se borra, no se reentrena y no se cambia su configuración** sin autorización del director.
- Datos por documentar (el director los copia desde ElevenLabs; no están en ningún repositorio y no se inventan):
  - nombre de la voz;
  - Voice ID;
  - modelo;
  - estabilidad, similitud, estilo y *speaker boost*;
  - velocidad;
  - cuenta titular;
  - fecha de creación.
- Dónde se guardan: una tabla en esta sección. **Nunca la clave API**: va como secreto del entorno, no en documentos.

## Procedimiento de transferencia (por recurso)
1. **Antes de subir**, en el PC: calcular la huella. En Windows: `certutil -hashfile <archivo> SHA256`. Si hay huella conocida, debe coincidir; si no coincide, no se sube y se informa.
2. **D1:**
   - en GitHub, abrir `ama-production-system` → Releases → «Draft a new release»;
   - etiqueta `respaldo-maestros`;
   - marcarla como pre-release, no como «latest»;
   - adjuntar el archivo y publicar.
   - Subir archivos no cambia el código ni ejecuta flujos de render.
3. **Comprobación:** Claude lee el `digest` SHA-256 de cada adjunto por la API, en solo lectura, y lo compara con la huella del paso 1.
4. **D2:** subir la misma copia a la carpeta institucional de Drive y anotar el tamaño en bytes.
5. **Registro:** solo con la comprobación del paso 3 superada, la fila pasa a «Respaldado (fecha, destino, huella)» en esta lista y en la bitácora. Hasta entonces sigue «Pendiente».
6. El original del PC no se borra.
