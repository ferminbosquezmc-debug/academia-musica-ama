# SMI-14.01 · Inventario audiovisual consolidado (solo lectura) · 2026-12-07
Fuente: `ama-production-system` (GitHub privado, clon de solo lectura en `main` e0bc8cc; rama `c04-produccion` 3062a92 leída por API), Releases del mismo repositorio y el inventario preliminar de Drive. Nada se modificó, renombró, renderizó ni ejecutó. Huellas y metadatos de 128 archivos: `inventario_produccion.csv`.

## 1. Videos (Releases de ama-production-system; huella SHA-256 que publica GitHub)
| Clase | Archivo | Release | Bytes | Formato | Duración | SHA-256 | Drive | Estado |
|---|---|---|---:|---|---|---|---|---|
| C01 | AMA_G_N1_C01_PRELIMINAR_720p.mp4 | preliminar720-3 | 27754433 | H.264 1280×720 30 fps · AAC 48 kHz | 502,5 s | d8d8b120…4e97 | Igual (mismos bytes) | Preliminar; final completo no existe (solo escena L08 1080p, Release final-1) · espera decisión G1-15 |
| C02 | AMA_G_N1_C02_PRELIMINAR_720p.mp4 | preliminar720-4 | 19948208 | 1280×720 30 fps | 524,1 s | e62e99d5…65a | Igual | Preliminar; sin registro de aprobación (approvals sin C02) |
| C03 | AMA_G_N1_C03_FINAL_1080p.mp4 | final-9 | 29102935 | 1920×1080 30 fps · −16 LUFS | 442,2 s | ca6c730b…cad3 | Igual | **Terminado y aprobado** (V2, director 2026-12-02) |
| C03 | AMA_G_N1_C03_PRELIMINAR_720p_V2.mp4 | preliminar720-8 | 18153073 | 1280×720 | 442,2 s | 26e1f15b…c8e6 | No está en Drive | Respaldo aprobado de la V2 |
| C04 | AMA_G_N1_C04_PRELIMINAR_720p.mp4 | preliminar720-12 | 16130648 | 1280×720 | 399,1 s | 8475fce5…d5d5 | **No está en Drive** | En producción: rama `c04-produccion` sin integrar en main; sin aprobación |
| C05–C12 | — | — | — | — | — | — | — | Pendientes: solo guion y láminas |
Versiones anteriores conservadas en Releases: C01 -2, C03 -5/-6/-7, C04 -11, escenas C01 L08 (720p y 1080p) y caché de escenas.

## 2. Audio
| Recurso | Ubicación | Cantidad | Duración | Formato | Estado |
|---|---|---:|---|---|---|
| Locuciones C01 | public/voice/AMA_G_N1_C01 | 14 | 418,1 s | WAV 48 kHz mono | Usadas en el preliminar |
| Locuciones C02 | public/voice/AMA_G_N1_C02 | 19 | 373,5 s | WAV 48 kHz mono | Usadas en el preliminar |
| Locuciones C03 | public/voice/AMA_G_N1_C03 | 15 | 334,7 s | WAV 48 kHz mono | Aprobadas con el video |
| Locuciones C04 | rama c04-produccion | 16 | — | WAV 48 kHz mono | En producción |
| Firma sonora (Sonic Pack) | public/music 02_Intro, 03_Outro, 05_Microfirma; public/sfx 04_Transition | 4 | 17,2 s | WAV 48 kHz 24 bit estéreo | Vigente; el «Master»/MP3 original solo en el PC |
| Demostraciones sonoras | public/music/demos (+8 de C04 en rama) | 34 + manifest | 209,4 s | WAV 48 kHz estéreo | Vigentes |
Drive tiene MP3 (L01–L19, L00) de C02–C07: los WAV del repositorio son conversiones de esos MP3; C05–C07 solo existen en Drive.

## 3. Imagen, guion y montaje
- Láminas de video: public/slides (26: 7 fotos C02 + otras) y branding (logo, fuentes). Drive respaldo: 78 imágenes en 12 carpetas `laminas/` (no equivalen a láminas aprobadas).
- Storyboards/escaletas: `src/data/*.matrix.json` (C01 16 escenas, C02 21, C03 17; C04 en rama) y `*.config.json`; plantilla `plantillas/CLASE_PLANTILLA.config.json`.
- Guiones: Claude Docs «Guiones de video · Guitarra Nivel 1» rev 16 (12 clases) y respaldo Drive (guion.txt + narracion.txt ×12).
- Subtítulos: SRT/VTT de C01–C03 en el repositorio; C04 en su Release.
- AMA Motion & Sound: motor Remotion (`src/`, 16 tsx) y protocolo `docs/PROTOCOLO_AMA_MOTION_SOUND.md`; auditoría `scripts/audit/pedagogia.mjs` y `probe_media.js` (no ejecutados).
- Aprobaciones: `approvals/AMA_G_N1_C03.json` (escenas preliminar y final); `AMA_G_N1_C01.json` vacío.

## 4. Inaccesibles desde aquí (excluidos de Git por diseño: `originals/`, `*.zip`, `renders/`, `tools/`)
| Recurso | Huella conocida (reports/FASE_A) |
|---|---|
| AMA_G_N1_C01_Paquete_Maestro.zip (27 archivos) | 5e58dafa…dd3b0 |
| AMA_Sonic_Pack-1.zip (7) | a3069d35…183f |
| AMA_Studio_611.zip (15) | 9a5c03ec…3151 |
| oficial_voces_narracion_AMA_Voice_Production_Pack_L07-L16(2).zip (10) | 64631a42…7996 (cotejar con el ZIP de Drive de 4 736 432 bytes) |
| originals/voz_publicada_v1_AMA_G_N1_C02/ | — |
| renders/ y caché local (proyectos de render) | — |
| MP3 C05–C07 y ZIP de C03/C04 de Drive | sin huella (no descargados) |
| Videoteca de Piano, Bajo, Batería, Canto, Audio Técnica y Nivel 4 | sin contenido visible |

## 5. Diferencias con el inventario preliminar
1. Los 3 MP4 de Drive son idénticos en bytes a los Releases (C01 -3, C02 -4, C03 final-9).
2. Falta en Drive el preliminar de C04 (y el respaldo 720p V2 de C03).
3. «Final no localizado» de C01 se confirma: solo existe la escena L08 final.
4. El ZIP L07–L16 de Drive está en el repositorio como paquete oficial de voces (con huella); falta cotejar su huella.
5. Las anomalías de nombres en C05 (Drive) no afectan al repositorio (no hay C05 en producción). No se corrigieron.
