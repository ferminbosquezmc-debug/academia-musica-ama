# SMI-13 · Diplomado en Formación Integral y Cultura de Servicio AMA · documentos autorizados

Incorporados el 2026-12-07 (Control B, decisión 7 del director) desde el paquete privado `AMA_SMI-13.12.07_Paquete_Maestro_Consolidado_v1.0.zip`.
El director los declaró contenido institucional autorizado (decisión 2). Esa autorización **no** sustituye los permisos de terceros.

- **61 archivos**, copias idénticas al paquete: cada huella coincide con su `SHA256SUMS.txt`.
- **Versiones históricas conservadas:**
  - Documento Maestro SMI-13.10 «Definitivo» (v1.0) junto al v1.1 vigente;
  - C21 v1.0 junto a la v1.1 vigente.
- **Precedencia:** `03_Acta_y_precedencia.md`. Los rótulos antiguos («pendiente de aprobación», títulos anteriores) no se editan; el acta resuelve su vigencia.

## Excluidos a propósito
| Archivo del paquete | Motivo |
|---|---|
| `AMA_SMI-13.12.05/01_Banco_conocimientos.json` y `02_Banco_conocimientos_revisor.md` | Banco de evaluación formal con sus respuestas: restringido hasta SMI-15 (decisión 5) |
| `01_PROMPT_MAESTRO_CLAUDE_CODE.md` y `02_MENSAJE_DE_ARRANQUE.txt` | Instrucciones de trabajo para Claude, no documentos institucionales |
| `*.docx` | Copias en Word de los mismos `.md` |
| Los seis `.zip` | Entregas históricas; su contenido ya está extraído aquí |
| Libros y PDF de terceros | No venían en el paquete; solo su inventario (`AMA_SMI-13.12.06/02_Biblioteca_y_derechos.csv`) |

## Generados en el repositorio
- `cotejo_n4.py`: script de solo lectura que genera estos dos informes.
- `Matriz_integracion_24_clases.md`: cotejo de las 24 clases con sus fichas.
- `Conciliacion_biblica.md`: 33 citas, 19 rótulos por revisar y permisos pendientes.

## Dónde se usan
- **Plataforma (candidata v188):**
  - `contenido/plataforma/n4_cdi.js` y `n4_h05.js`, que sale del archivo `AMA_SMI-13.12.04/01_Banco_H05_v1.0.json` de esta carpeta;
  - se insertan con `subir_n4_cdi.js`.
- **Capa de revisión (solo la copia privada del director):** `n4_capa_revision.js` y `subir_capa_revision_n4.js` leen esta carpeta.
