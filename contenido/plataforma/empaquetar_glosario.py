# AMA-EXP-10.5.3 (2026-12-15): arma AMA_GLOSSARY_EDITORIAL_BASE_V01.zip con archivos existentes del repositorio.
# Uso: node volcar_glosario.js > datos.json ; python3 empaquetar_glosario.py datos.json SALIDA.zip
# Solo lee: no cambia el repositorio, la plataforma ni las clases.
import csv, io, json, os, re, sys, zipfile, hashlib
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
D = json.load(open(sys.argv[1], encoding='utf-8')); OUT = sys.argv[2]
B = 'AMA_GLOSSARY_EDITORIAL_BASE_V01/'
F = {}
def put(p, s): F[B + p] = s.encode('utf-8') if isinstance(s, str) else s
def cp(src, dst): put(dst, open(os.path.join(R, src), 'rb').read())
def tabla(rows):
    b = io.StringIO(); w = csv.writer(b, lineterminator='\n'); [w.writerow(r) for r in rows]; return '﻿' + b.getvalue()
CAMPOS = ['id', 'termino', 'sinonimos', 'categoria', 'carreras', 'nivel', 'definicion', 'clases', 'visual', 'sonoro', 'interactivo', 'relacionados', 'estado']
T = D['t']
# ---------- 01 · Términos ----------
put('01_terminos/glosario_40_terminos.json', json.dumps({'nombre': D['nombre'], 'version': 'v01 · base editorial (2026-12-15)', 'fuente': 'contenido/plataforma/diccionario.js (AMA-EXP-10.5.2, aprobado; denominación 10.5.3)',
    'terminos': [{k: x[k] for k in CAMPOS} | {'pendiente': x['pendiente']} for x in T]}, ensure_ascii=False, indent=1))
put('01_terminos/glosario_40_terminos.csv', tabla([CAMPOS + ['pendiente']] + [[('; '.join(x[k]) if isinstance(x[k], list) else x[k]) for k in CAMPOS + ['pendiente']] for x in T]))
md = ['# AMA Music Glossary — Glosario Musical AMA · 40 términos publicados', '',
      'Nombres y definiciones **exactos** de la plataforma oficial v191 (no se editan). Categoría: provisional, pendiente de revisión editorial. Carreras: solo cuando la definición nombra el instrumento o la materia.', '',
      '| # | id | Término | Definición | Categoría | Carreras | Ver | Escuchar | Practicar |', '|---|---|---|---|---|---|---|---|---|']
for i, x in enumerate(T, 1):
    md.append('| %d | `%s` | %s | %s | %s | %s | %s | %s | %s |' % (i, x['id'], x['termino'], x['definicion'], x['categoria'], ', '.join(x['carreras']) or 'general',
              ', '.join(v.split('/')[-1] for v in x['visual']) or '—', ', '.join(x['sonoro']) or '—', ', '.join(x['interactivo']) or '—'))
put('01_terminos/glosario_40_terminos.md', '\n'.join(md) + '\n')
# ---------- 02 · Esquema ----------
lista = {'type': 'array', 'items': {'type': 'string'}}
schema = {'$schema': 'https://json-schema.org/draft/2020-12/schema', 'title': 'AMA Music Glossary · término', 'type': 'object', 'additionalProperties': False,
  'required': CAMPOS, 'properties': {
    'id': {'type': 'string', 'pattern': '^[a-z0-9-]+$', 'description': 'Identificador único y permanente: minúsculas sin tildes, palabras con guion. Nunca se reutiliza ni se cambia.'},
    'termino': {'type': 'string', 'description': 'Término principal tal como se muestra.'},
    'sinonimos': lista | {'description': 'Sinónimos y equivalencias (por ejemplo, cifrado americano). Vacío si no hay dato comprobado.'},
    'categoria': {'type': 'string', 'enum': D['cat'], 'description': 'Una de las categorías (lista provisional, ampliable con autorización).'},
    'carreras': {'type': 'array', 'items': {'type': 'string', 'enum': list(D['car'].keys())}, 'description': 'Vacío = término general.'},
    'nivel': {'type': 'string', 'enum': ['', '1', '2', '3', '4'], 'description': 'Nivel de aprendizaje en que se presenta. Vacío si no está comprobado.'},
    'definicion': {'type': 'string', 'description': 'Definición en lenguaje sencillo, apta para todas las edades.'},
    'clases': lista | {'description': 'Referencias comprobadas a clases, formato <carrera>-c<N> (ej. piano-c3) o nivel-4-c<N>.'},
    'visual': lista | {'description': 'Rutas de láminas YA publicadas (ver 05_recursos). No se inventan láminas.'},
    'sonoro': lista | {'description': 'Claves de demostración sonora existentes: ' + ', '.join(D['son']) + '. Una clave nueva requiere desarrollo aprobado.'},
    'interactivo': lista | {'description': 'Claves de práctica existentes: ' + ', '.join(D['pra']) + '.'},
    'relacionados': lista | {'description': 'ids de otros términos del glosario.'},
    'estado': {'type': 'string', 'enum': ['propuesta', 'revisada', 'aprobada', 'publicada'], 'description': 'Solo «publicada» se muestra en la plataforma.'},
    'pendiente': lista | {'description': 'Campos que esperan revisión editorial (opcional).'}}}
put('02_esquema/esquema_glosario.schema.json', json.dumps(schema, ensure_ascii=False, indent=1))
car = '\n'.join('| `%s` | %s |' % (k, v) for k, v in D['car'].items())
put('02_esquema/esquema_glosario.md', f'''# Esquema de datos · AMA Music Glossary — Glosario Musical AMA

Fuente técnica: `contenido/plataforma/diccionario.js` (objeto `AMA.dic`). Validación formal: `esquema_glosario.schema.json`.

## Los 13 campos
| Campo | Qué guarda | Regla |
|---|---|---|
| id | Identificador único y permanente | minúsculas, sin tildes, guiones; nunca se reutiliza |
| termino | Término principal | como se mostrará |
| sinonimos | Sinónimos y equivalencias | vacío si no hay dato comprobado |
| categoria | Categoría | una de la lista |
| carreras | Carreras relacionadas | vacío = término general |
| nivel | Nivel de aprendizaje | 1, 2, 3, 4 o vacío |
| definicion | Definición | lenguaje sencillo, todas las edades |
| clases | Referencias a clases | solo comprobadas: `piano-c3`, `guitarra-c14`, `nivel-4-c21` |
| visual | Recursos visuales | solo láminas ya publicadas (`05_recursos/inventario_laminas.csv`) |
| sonoro | Recursos sonoros | solo claves existentes |
| interactivo | Recursos interactivos | solo claves existentes |
| relacionados | Términos relacionados | ids del glosario |
| estado | Estado editorial | propuesta → revisada → aprobada → publicada |

Campo auxiliar opcional: `pendiente` (lista de campos por revisar).

## Clasificación por carreras (seis carreras, la asignatura de IA y el Nivel 4)
| Clave | Nombre |
|---|---|
{car}

## Categorías actuales (provisionales)
{chr(10).join('- ' + c for c in D['cat'])}

## Reglas editoriales para la ampliación
1. Los 40 términos publicados no se modifican: nombre y definición quedan exactos.
2. Cada término nuevo entra con un `id` nuevo y `estado: "propuesta"`; solo el director aprueba.
3. Un campo sin información comprobada queda vacío. No se inventan referencias, clases, láminas ni sonidos.
4. Recursos: solo los del inventario `05_recursos`. Si un término necesita un recurso nuevo, se anota como necesidad, no se inventa.
5. Exactitud musical (notas, figuras, compases, claves, intervalos, escalas, acordes, afinaciones, frecuencias) y técnica (Audio Técnica): verificable.
6. Nivel 4: términos de formación y servicio solo a partir del contenido aprobado (`04_nivel4`); citas bíblicas solo RVR1960 como referencia (libro, capítulo y versículo), sin citas literales nuevas.
7. No se copian letras ni partituras protegidas. Canto: sin diagnósticos médicos. IA: la IA ayuda, no reemplaza.
8. Todo lo que produzca una IA se revisa término por término antes de proponerlo.
''')
# ---------- 03 · Mapas ----------
mapas = [('contenido/MAPA_NIVEL_1.md', 'MAPA_NIVEL_1_teoria_comun.md'), ('contenido/guitarra/MAPA.md', 'guitarra_MAPA.md'), ('contenido/piano/MAPA.md', 'piano_MAPA.md'),
         ('contenido/bajo/MAPA.md', 'bajo_MAPA.md'), ('contenido/bateria/MAPA.md', 'bateria_MAPA.md'), ('contenido/canto/MAPA.md', 'canto_MAPA.md'), ('contenido/audio-tecnica/MAPA.md', 'audio-tecnica_MAPA.md')]
est = ['# Mapas curriculares · estado de aprobación (2026-12-15)', '', 'Copias exactas de los mapas del repositorio. El estado se toma del encabezado de cada mapa; no se modificó ni aprobó ninguno.', '',
       '| Archivo | Origen | Encabezado (estado declarado) | SHA-256 (12) |', '|---|---|---|---|']
for src, dst in mapas:
    b = open(os.path.join(R, src), 'rb').read(); put('03_mapas/' + dst, b)
    h1 = next((l for l in b.decode('utf-8').splitlines() if l.strip()), '').lstrip('# ').strip()
    est.append('| %s | `%s` | %s | %s |' % (dst, src, h1.replace('|', '/'), hashlib.sha256(b).hexdigest()[:12]))
est += ['', 'Notas:', '- El Nivel 1 enseña la misma teoría en todas las carreras de instrumento (`MAPA_NIVEL_1_teoria_comun.md`).',
        '- Lo que el encabezado declara «pendiente» o «borrador» no está aprobado: sirve solo como referencia de vocabulario, sin fijar niveles ni clases.',
        '- Nivel 4: ver `04_nivel4`.']
put('03_mapas/estado_mapas.md', '\n'.join(est) + '\n')
# ---------- 04 · Nivel 4 (contenido aprobado y vigente) ----------
n4 = []
for m in range(1, 7):
    d = 'contenido/nivel-4/modulo-%d' % m
    for f in sorted(os.listdir(os.path.join(R, d))):
        if f.endswith('.md'): cp(d + '/' + f, '04_nivel4/clases/modulo-%d/%s' % (m, f)); n4.append(d + '/' + f)
S13 = 'contenido/nivel-4/SMI-13/'
for f in ['AMA_SMI-13.10_Documento_Maestro_v1.1.md', 'Matriz_integracion_24_clases.md', 'Conciliacion_biblica.md', '03_Acta_y_precedencia.md']:
    cp(S13 + f, '04_nivel4/documentos/' + f); n4.append(S13 + f)
fe = sorted(f for f in os.listdir(os.path.join(R, S13 + 'AMA_SMI-13.12')) if f.endswith('.md') and 'C21_Enriquecimiento_v1.0' not in f)
for f in fe: cp(S13 + 'AMA_SMI-13.12/' + f, '04_nivel4/fichas_enriquecimiento/' + f)
for f in ['01_Especificaciones_H01-H08.md']: cp(S13 + 'AMA_SMI-13.12.03/' + f, '04_nivel4/documentos/' + f)
put('04_nivel4/LEEME_nivel4.md', f'''# Nivel 4 · Diplomado en Formación Integral y Cultura de Servicio AMA

Contenido aprobado y vigente (SMI-13, cerrada el 2026-12-07; integrada en main el 2026-12-14). Copias exactas del repositorio.

- `clases/`: las 24 clases publicadas (6 módulos × 4), copia de `n4plan` en la plataforma.
- `documentos/`: Documento Maestro **v1.1 vigente**, Matriz de integración de 24 clases, Conciliación bíblica, Acta y precedencia, especificaciones H01–H08.
- `fichas_enriquecimiento/`: {len(fe)} fichas vigentes (C21 en su **v1.1**, título «Historia, raíces y cultura del servicio»).

**No se incluyen** (restringido o no vigente): reglamento de evaluación, banco de preguntas y claves (SMI-13.12.05, reservado hasta SMI-15); banco H05 y demostradores HTML; Documento Maestro «Definitivo» v1.0 y C21 v1.0 (históricos); archivos DOCX duplicados; libros o PDF de terceros.

Reglas: el Nivel 4 es formación de liderazgo y servicio, no técnica musical. Solo contenido del director o declarado autorizado. Biblia: RVR1960, referencias con libro, capítulo y versículo; no se reproducen citas literales nuevas sin permiso del titular. Uso interno.
''')
# ---------- 05 · Recursos reutilizables ----------
PROT = re.compile(r'^(G02_partes_guitarra\.jpg|G03_postura\.jpg|G04_mano_izquierda\.jpg|G05_mano_derecha\.jpg)$')
usa = {}
for x in T:
    for v in x['visual']: usa.setdefault(v, []).append(x['id'])
rows = [['ruta_publicada', 'carrera', 'titulo', 'texto_de_apoyo', 'archivo_en_repositorio', 'uso_en_video', 'usada_por_terminos']]
for k, v in sorted(D['imgtx'].items()):
    car_, f = k.split('/')[0], k.split('/')[-1]
    src = next((p for p in ['contenido/plataforma/%s_img/%s' % (car_, f), 'contenido/plataforma/publicada/' + k] if os.path.exists(os.path.join(R, p))), '')
    vid = 'sí (protegida §3.1: solo se reutiliza sin cambios)' if PROT.match(f) or (car_ == 'guitarra' and (f.startswith(('N1_', 'fig_', 'G1_', 'AMA_elementos', 'AMA_cifrado_letra', 'G13_rasgueo')))) else 'no consta'
    rows.append([k, car_, v[0] if v else '', ' · '.join(v[1:4]) if len(v) > 1 else '', src, vid, ', '.join(usa.get(k, []))])
put('05_recursos/inventario_laminas.csv', tabla(rows))
SON = {'pulso': '4 clics a 60 BPM', 'notas': 'DO RE MI FA SOL LA SI', 'escala': 'escala de DO (DO4–DO5)', 'melodia': 'DO RE MI FA SOL, una tras otra', 'acorde': 'DO+MI+SOL juntos',
       'arpegio': 'DO, MI, SOL uno por uno', 'octava': 'DO4 y DO5', 'semitono': 'MI y FA (teclas vecinas)', 'dinamica': 'DO suave y DO fuerte'}
PRA = {'metronomo': 'Metrónomo (vista Práctica)', 'afinador': 'Afinador del Laboratorio', 'instrumento': 'Instrumento virtual (guitarra, piano, bajo)'}
r2 = [['tipo', 'clave', 'que_hace', 'motor', 'usada_por_terminos']]
for k in D['son']: r2.append(['sonoro', k, SON.get(k, ''), 'AMA.son.tono + AMA.metro (sin archivos de audio)', ', '.join(x['id'] for x in T if k in x['sonoro'])])
for k in D['pra']: r2.append(['interactivo', k, PRA.get(k, ''), 'go(vista existente)', ', '.join(x['id'] for x in T if k in x['interactivo'])])
put('05_recursos/recursos_sonoros_e_interactivos.csv', tabla(r2))
MK = {}
for c in ['guitarra', 'piano', 'bajo', 'bateria', 'canto']:
    for n in (1, 2, 3):
        d = os.path.join(R, 'contenido', c, 'nivel-%d' % n)
        for f in sorted(os.listdir(d)):
            if not f.endswith('.md'): continue
            for m in re.findall(r'^\[\[([a-z0-9-]+)', open(os.path.join(d, f), encoding='utf-8').read(), re.M):
                base = re.sub(r'-[a-z]*\d[0-9a-z]*$', '', m); MK.setdefault((base, c), []).append(f.replace('.md', '').replace('clase-', 'c'))
r3 = [['componente_marcador', 'carrera', 'veces', 'clases']] + [[k[0], k[1], len(v), ' '.join(v)] for k, v in sorted(MK.items())]
put('05_recursos/interactivos_en_clases.csv', tabla(r3))
put('05_recursos/LEEME_recursos.md', f'''# Recursos pedagógicos reutilizables (inventario, 2026-12-15)

- `inventario_laminas.csv`: {len(D['imgtx'])} láminas publicadas en la v191 (ruta, título, texto de apoyo, archivo de origen). Para el campo `visual` solo se usan estas rutas.
- **Láminas de video** (CLAUDE.md §3.1): las de Guitarra N1 y las fotos de la clase 2 de guitarra se marcan «protegida». El glosario puede **mostrarlas tal como están**; nunca se modifican ni sustituyen.
- `recursos_sonoros_e_interactivos.csv`: las {len(D['son'])} demostraciones sonoras y las {len(D['pra'])} prácticas que el glosario ya usa (campos `sonoro` e `interactivo`).
- `interactivos_en_clases.csv`: componentes interactivos que ya están en las clases (marcadores `[[...]]`), por carrera y clase. Sirven para proponer referencias a clases y prácticas.
- Motores comunes (no se duplican): `AMA.mus` (notas, nombres, frecuencias, colores), `AMA.son` (sonido sin reproducción automática), `AMA.metro` (un solo sonido a la vez), mástil (`mastil.js`), instrumento virtual, teclado por colores, batería digital, Audio Lab.
- No se generan locuciones, sonidos grabados ni láminas nuevas sin autorización.
''')
# ---------- 00 · LEEME ----------
put('00_LEEME.md', f'''# AMA_GLOSSARY_EDITORIAL_BASE_V01 · AMA Music Glossary — Glosario Musical AMA

Paquete de base editorial para la **ampliación autorizada a 300 términos** (orden AMA-EXP-10.5.3, 2026-12-15). Academia de Música ARPA (AMA). Uso interno.

## Contenido
1. `01_terminos/`: los 40 términos publicados con sus 13 campos (JSON, CSV y tabla).
2. `02_esquema/`: esquema de datos (JSON Schema) y reglas editoriales.
3. `03_mapas/`: mapas curriculares existentes y su estado de aprobación.
4. `04_nivel4/`: contenido aprobado del Nivel 4 (Formación Integral y Cultura de Servicio AMA).
5. `05_recursos/`: inventario de láminas, sonidos, prácticas e interactivos reutilizables.
6. `SHA256SUMS.txt`: huellas de todos los archivos.

## Estado
- AMA-EXP-10.5.2 (glosario único de 40 términos, commit `cf422dd`): **aprobado por el director**.
- En la plataforma oficial v191 siguen los 40 términos; la v192 (glosario único) está solo en copia de prueba.
- El banco original de 200 términos **no se reconstruye**; la ampliación a 300 es un trabajo nuevo.

## Cómo entregar la ampliación
- Mismo formato que `01_terminos/glosario_40_terminos.json`, válido con `02_esquema/esquema_glosario.schema.json`.
- Los 40 términos actuales se conservan sin cambios; los nuevos llevan `estado: "propuesta"`.
- Campos sin información comprobada: vacíos. No inventar referencias a clases, láminas, sonidos ni citas.
- Clasificación por las seis carreras (guitarra, piano, bajo, batería, canto, audio técnica), la asignatura de IA y el Nivel 4.
- La aprobación es exclusiva del director; después Claude Code valida y carga solo lo aprobado.
''')
lines = [hashlib.sha256(v).hexdigest() + '  ' + k[len(B):] for k, v in sorted(F.items())]
put('SHA256SUMS.txt', '\n'.join(lines) + '\n')
with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as z:
    for k in sorted(F): z.writestr(k, F[k])
print('OK', OUT, len(F), 'archivos')
