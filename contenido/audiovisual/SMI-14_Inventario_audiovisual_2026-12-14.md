# Inventario audiovisual institucional actualizado (AMA-RI-08 · 2026-12-14)

Inspección de **solo lectura** de `ama-production-system` (main `627e0e4`, 21 ramas `*-produccion` y 41 Releases por API). No se descargó ningún video: las huellas son las SHA-256 que publica GitHub. El inventario histórico SMI-14.01 (2026-12-07) se conserva sin cambios en `contenido/respaldo/2026-12-14_evidencias_recuperacion/SMI-14.01/`.
Tabla completa de másteres con huella y enlace de descarga: `masteres_guitarra_1080p.csv`.

## 1. Másteres Full HD (Releases) · solo Guitarra
| Nivel | Clases con máster 1080p | Faltan |
|---|---|---|
| N1 | C01–C12 (12) | — |
| N2 | C01, C02, C03, C09, C10, C12 (6) | C04–C08, C11 |
| N3 | C01, C02, C03, C04, C12 (5) | C05–C11 |
| **Total** | **23 de 36** | 13 |

- Cada Release trae el MP4, SRT y VTT, el informe de audio (−16 LUFS) y el ffprobe.
- Versiones 1080p anteriores conservadas: N1 C02 (final-13), N2 C09 (-34), N3 C01 (-38) y N3 C02 (-40).
- Preliminares 720p conservados: N1 C01 (-2, -3), C02 (-4), C03 (-5 a -8), C04 (-11, -12, -14) y C05 (-17). Además, escenas sueltas de N1 C01 L08 (-1, -10) y la caché de 479 escenas (`cache-escenas`).
- **Aprobación con evidencia:**
  - N1 C03: aprobado (V2, 2026-12-02).
  - N1 C02: aprobado por escenas; la V2 cambió las láminas L07–L09 con autorización; el visto bueno final de la V2 no consta.
- **Los otros 21: NO VERIFICADO.** Sus informes dicen «la aprobación definitiva corresponde al director». No se clasifican como desaprobados.

## 2. Ramas de producción (21, ninguna integrada en main)
- Las ramas son **acumulativas** (`c05` → `n3-c03` en cadena). `n3-c03-produccion` (8338bae, 2026-12-14) contiene todo hasta N3 C03.
- Ramas aparte: `n3-c04` (aaf1191) y `n3-c12` (4e29cb7).
- `c03` y `c04` son anteriores (e0bc8cc y 666ea45).
- El clon local es superficial, así que se comparó el contenido de cada rama, no su historial.

| Clase | Locuciones WAV | Guion/escaleta (`src/data`) | Subtítulos | Config | Informes | Está en main |
|---|---:|---:|---:|---:|---:|---|
| N1 C01 | 14 | 2 | 4 | — | 3 | Sí |
| N1 C02 | 19 | 2 | 2 | 1 | 23 | Sí (+10 láminas) |
| N1 C03 | 15 | 2 | 2 | 1 | 18 | Sí |
| N1 C04 | 16 | 2 | 2 | 1 | 19 | No |
| N1 C05 | 17 | 2 | 2 | 1 | 20 | No |
| N1 C06–C11 | 10–11 c/u | 2 | 2 | 1 | 13–14 | No |
| N1 C12 | 12 | 2 | 2 | 1 | 15 | No |
| N2 C01, 02, 03, 09, 10, 12 | 10–13 c/u | 2 | 2 | 1 | 14–17 | No |
| N3 C01, 02, 03, 04, 12 | 11 c/u | 2 | 2 | 1 | 14–15 | No |

- **Láminas:** solo N1 C02 tiene láminas como imagen (7 originales + 3 `_v2`). Las demás clases usan las láminas comunes L01–L16 y escenas generadas por el motor (proyecto editable en `src/`).
- **Demostraciones sonoras:** 34 en main y unas 141 más en la rama acumulada.
- **Proyectos editables:**
  - motor Remotion (`src/`, `src/ext`);
  - `scripts/configs/gen_*.mjs`;
  - `src/data/*.config.json` y `*.matrix.json` por clase;
  - plantilla `plantillas/CLASE_PLANTILLA.config.json`.

## 3. Recursos institucionales maestros y reutilizables (en main)
- **Firma sonora:** Intro, Outro, Microfirma y Transición (4 WAV, 24 bit). El «Master» y el MP3 originales están solo en el PC del director.
- **Marca:** logo, Cormorant Garamond, Jost y sus licencias OFL.
- **Otros:** plantilla de clase, protocolo `docs/PROTOCOLO_AMA_MOTION_SOUND.md` y controles `scripts/inspect_voice.mjs`, `scripts/audit/pedagogia.mjs`, `probe_media.js` y `verify_pitch.js`.
- **Flujo de render:** `.github/workflows/render-clase.yml` (planificar, renderizar por escena, ensamblar y publicar).

## 4. Recursos externos (requieren Google Drive, el PC del director u otra cuenta)
- ZIP maestros: C01 Paquete Maestro, AMA Sonic Pack, AMA Studio 611 y voces L07–L16 (huellas conocidas en `reports/FASE_A`).
- `originals/`, `renders/` y caché local de render (fuera de Git por diseño).
- MP3 de Drive C02–C07 (C05–C07 solo en Drive) y ZIP de C03/C04 en Drive.
- Guiones: Claude Docs «Guiones de video · Guitarra Nivel 1» (rev. 16). Los de N2 y N3 solo están en `src/data` de las ramas.
- AMA Voice V4 (12 locuciones de Student Experience, 2026-12-09/10): entregadas como archivos, fuera de los repositorios.

## 5. Otras carreras
Piano, Bajo, Batería, Canto, Audio Técnica, Música e IA y Nivel 4: **sin recursos audiovisuales de producción**. Es producción ordinaria pendiente, no un incumplimiento.

## 6. Estándares AMA en todas las carreras (según la documentación vigente, sin nuevas auditorías)
| Estándar | Dónde está | ¿Sirve para todas las carreras? | Brecha que impide el cierre |
|---|---|---|---|
| Plantilla audiovisual maestra | `plantillas/CLASE_PLANTILLA.config.json` (main) | Parcial: el ejemplo es de Guitarra N1 C01 | Falta declararla neutra o tener una variante por carrera |
| AMA Motion & Sound | `docs/PROTOCOLO_AMA_MOTION_SOUND.md` §1–7 | Dice «guitarra, bajo, piano, canto y futuros cursos» | No nombra Batería, Audio Técnica ni Nivel 4 |
| Voz y firma sonora | Protocolo §2 y §4; Sonic Pack en main | Sí: una voz institucional y una firma | El «Master» de la firma y los ZIP solo están en el PC del director (sin respaldo institucional) |
| Identidad visual | `AMA_VISUAL_STANDARD.md` §7 y Protocolo §1 | Sí | Hay 2 colores de resaltado distintos (`#E5312B` en el estándar, dorado `#F2A31B` en el Protocolo); no hay control visual automático (dependencia ya registrada) |
| MOSTRAR · ESCUCHAR · COMPRENDER · PRACTICAR | `CLAUDE.md` §2 y Protocolo §6 (`pedagogia.mjs`) | Sí | Ninguna (los informes Full HD lo registran) |
| Nomenclatura y organización | README de producción: `AMA_<G/B/P/V>_N_C` | Parcial | Faltan los códigos de Batería, Audio Técnica, Música e IA y Nivel 4 |
| Control de calidad | Protocolo §3–4; informes de inspección sonora y Full HD por clase; `AMA_QUALITY_CONTROL.md` | Sí | Ninguna documental |
| Versionado, aprobación y respaldo | Protocolo §4 (prototipo → 720p → auditoría → 1080p, con el director en cada paso); Releases | Sí | Las aprobaciones no tienen registro único: solo C02 y C03 tienen `approvals/`; las 21 ramas no están integradas |
| Protección de lo existente | `CLAUDE.md` §3.1 | Sí | Ninguna |

## 7. Propuesta mínima para cerrar SMI-14 (institucionalización, no producción)
Ninguno de estos pasos toca videos, locuciones ni láminas.

Cada paso requiere autorización del director:
1. **Recuperar el documento de las 8 etapas** de SMI-14, que está en el historial de ChatGPT del director, para comprobar el cierre contra su texto. Es el único bloqueo que no se puede resolver aquí.
2. **Registro único de aprobaciones:**
   - el director confirma o deja pendiente cada uno de los 21 másteres NO VERIFICADO;
   - se anota en una tabla de la Matriz V2;
   - lo pendiente no impide el cierre.
3. **Cierre documental de estándares** (un solo commit en `ama-production-system`, que hoy es de solo lectura):
   - códigos de nomenclatura para las 8 carreras;
   - alcance del Protocolo a todas las carreras;
   - plantilla declarada neutra;
   - un solo color de resaltado.
4. **Respaldo institucional:** copiar a un lugar institucional el «Master» de la firma sonora y los ZIP maestros, con su huella.
5. **Ramas de producción:** decidir si se integran en main (`n3-c03`, `n3-c04` y `n3-c12`) o si se declaran como el archivo oficial junto a los Releases. Integrar no es requisito: basta con que la decisión quede registrada.

Quedan fuera del cierre: los 13 másteres de Guitarra que faltan y los videos de las demás carreras (producción ordinaria).

## 8. Seguimiento AMA-RI-09 (2026-12-14)
- **Hecho** (commit documental `a54f9a8` en `ama-production-system`, solo documentación):
  - nomenclatura de las 8 carreras;
  - protocolo ampliado a todas las carreras (§8);
  - estándar cromático armonizado;
  - ratificación de protocolos y archivo oficial (§9);
  - plantilla neutra `docs/PLANTILLA_AUDIOVISUAL_INSTITUCIONAL.md`.
- **Registro único de aprobaciones:** `REGISTRO_APROBACIONES_AUDIOVISUALES.csv`, con los 23 másteres (1 aprobado, 1 aprobado por escenas con la V2 NO VERIFICADO, 21 NO VERIFICADO). Se le agrega una fila por cada máster nuevo de cualquier carrera.
- **Archivo oficial:** las 21 ramas `*-produccion` y los 41 Releases se conservan sin integrar como respaldo técnico versionado. No equivalen a una aprobación pedagógica.

### Maestros externos que requieren respaldo institucional (no respaldados todavía)
| Recurso | Ubicación conocida | Huella conocida | Destino recomendado |
|---|---|---|---|
| AMA_G_N1_C01_Paquete_Maestro.zip (27 archivos) | PC del director (auditado en FASE A) | `5e58dafa…fdd3b0` | Release privada `respaldo-maestros` de `ama-production-system` + carpeta institucional de Drive |
| AMA_Sonic_Pack-1.zip (7) y el «Master»/MP3 original de la firma | PC del director | ZIP `a3069d35…f183f`; Master sin huella | Ídem (prioridad alta: firma institucional) |
| AMA_Studio_611.zip (15) | PC del director | `9a5c03ec…8d3151` | Ídem |
| oficial_voces_narracion_AMA_Voice_Production_Pack_L07-L16(2).zip (10) | PC del director y Drive (4 736 432 bytes) | `64631a42…44ded7996` (falta cotejar el ZIP de Drive) | Ídem, después de cotejar |
| `originals/` (p. ej. voz publicada v1 de C02) y `renders/` | Equipo de producción local (fuera de Git) | — | Release privada, con SHA-256 al subir |
| MP3 de Drive C02–C07 (C05–C07 solo en Drive) y ZIP de C03/C04 | Google Drive del director | — | Carpeta institucional de Drive + huellas en este registro |
| Guiones N1 (Claude Docs, rev. 16) | Claude Docs | — | Exportación MD/PDF en `contenido/audiovisual/` |
| AMA Voice V4 (12 locuciones de Student Experience) | Archivos entregados al director | Verificados 12/12 (2026-12-10) | Release privada o carpeta institucional, con su huella |

Ninguno se declara respaldado hasta que el archivo esté disponible y su huella se compruebe.

### Pendientes estrictos para cerrar SMI-14
1. Documento de las 8 etapas (historial de ChatGPT del director), para comprobar el cierre contra su texto.
2. Respaldo institucional de los maestros externos de la tabla (lo hace el director o se autoriza la subida).
3. Decisión del director sobre los 21 másteres NO VERIFICADO y la V2 de C02: confirmar o dejar pendientes en el registro (lo pendiente no impide el cierre).
4. Aprobación del director de la nomenclatura (`BT`, `AT`, `IA`, `FM`) y del estándar cromático.

