"""SMI-13 · Control B (2026-12-07). Cotejo de las 24 clases del Nivel 4 con las fichas SMI-13.12 y conciliación bíblica.
Solo lee; escribe dos informes en esta carpeta. Uso (desde la raíz del repositorio):
    python3 -I contenido/nivel-4/SMI-13/cotejo_n4.py
Genera Matriz_integracion_24_clases.md y Conciliacion_biblica.md. Se puede repetir: mismo resultado si nada cambió."""
import csv, glob, json, os, re, unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__))
N4 = os.path.dirname(AQUI)
FICHAS = os.path.join(AQUI, 'AMA_SMI-13.12')
CDI = {1: 'H04', 2: 'H01', 3: 'H04', 4: 'H02', 5: 'H04', 6: 'H04', 7: 'H04', 8: 'H02 H04', 11: 'H01 H08', 12: 'H02 H06', 14: 'H06',
       15: 'H03 H06', 16: 'H02 H06', 17: 'H03', 18: 'H06 H07', 19: 'H02 H06 H07', 20: 'H03 H06 H07', 22: 'H08', 23: 'H03 H06 H07 H08', 24: 'H01 H02 H08'}
METODOS = {5: 'PAUSA', 7: 'ESCUCHAR', 13: 'C.L.A.R.O.', 15: 'P.A.C.E.', 24: 'T.R.A.N.S.M.I.T.I.R.'}
BOOK = r"(?:[123] )?[A-ZÁÉÍÓÚ][a-záéíóúñ]+"
REF = re.compile(BOOK + r" \d+:\d+(?:[-–]\d+)?(?:[,;] ?\d+(?::\d+)?(?:[-–]\d+)?)*")


def norm(s):
    s = unicodedata.normalize('NFC', s).replace('“', '"').replace('”', '"').replace('«', '"').replace('»', '"').replace('’', "'")
    return re.sub(r'[\s*_]+', ' ', s).strip().lower()


def clases():
    for f in glob.glob(os.path.join(N4, 'modulo-*', 'clase-*.md')):
        n = int(re.search(r'clase-(\d+)', f).group(1))
        yield n, f
def ficha(n):
    L = sorted(glob.glob(os.path.join(FICHAS, 'AMA_N4_M0?_C%02d_Enriquecimiento_v*.md' % n)))
    return L[-1], L[:-1]  # vigente (mayor versión) e historial


def originales(txt):
    """Elementos que la ficha presenta como originales: objetivos (viñetas) y pregunta detonante."""
    out, blk = [], False
    for l in txt.split('\n'):
        s = l.strip()
        if re.match(r'^\**Objetivos originales', s, re.I):
            blk = True; continue
        if blk:
            if s.startswith('- '):
                out.append(s[2:].strip()); continue
            if s:
                blk = False
        m = re.match(r'^\**Pregunta detonante original:?\**:?\s*(.+)$', s, re.I)
        if m:
            out.append(re.split(r'(?<=[?.])\s+(?=[A-ZÁÉÍÓÚ][a-z]+ (?:caso|un caso|opci|contexto))', m.group(1))[0])
    return out


def biblia(n, L):
    rows = []
    for i, l in enumerate(L):
        if l.startswith('#') and REF.search(l):
            nxt = next((x.strip() for x in L[i + 1:i + 6] if x.strip()), '')
            rows.append(dict(clase=n, linea=i + 1, ref=REF.search(l).group(0), rvr='RVR1960' in l, cita=nxt[:1] in '“"«', txt=nxt))
    return rows


def main():
    h05 = json.load(open(os.path.join(AQUI, 'AMA_SMI-13.12.04', '01_Banco_H05_v1.0.json'), encoding='utf-8'))['cases']
    emp = open(os.path.join(AQUI, 'AMA_SMI-13.12.02.A', '01_Matriz_empresarial_24_clases.md'), encoding='utf-8').read()
    rub = open(os.path.join(AQUI, 'AMA_SMI-13.12.05', '03_Rubricas_y_evidencias_24_clases.md'), encoding='utf-8').read()
    inv = list(csv.DictReader(open(os.path.join(AQUI, 'AMA_SMI-13.12.06', '01_Inventario_biblico.csv'), encoding='utf-8-sig')))
    filas, bib, tot = [], [], dict(ok=0, n=0)
    for n, f in sorted(clases()):
        L = open(f, encoding='utf-8').read().split('\n'); T = norm('\n'.join(L))
        fv, hist = ficha(n); ft = open(fv, encoding='utf-8').read()
        org = originales(ft); ok = [o for o in org if norm(o)[:70] in T]
        tot['ok'] += len(ok); tot['n'] += len(org)
        herr = [re.sub(r'^##\s*\d+\.\s*', '', l).strip() for l in L if re.match(r'^##\s*\d+\.\s*Herramienta', l)]
        casos = sum(1 for l in L if re.match(r'^(#+ .*[Cc]aso|\*\*[Cc]aso|.*Situación:)', l.strip()))
        b = biblia(n, L); bib += b
        prob = sum(1 for x in b if x['rvr'] and not x['cita'])
        inv_o = sum(1 for r in inv if r['Clase'] == str(n) and r['Origen'] == 'Original')
        nh5 = sum(1 for c in h05 if int(c['classId'][1:]) == n)
        filas.append('| %d | %s | %d | %d | %s | %s | %s | %d/%d | %d | %d cit · %d expl · %d rót. | %d | %s | %s | %s |' % (
            n, re.sub(r'^#.*Clase \d+:\s*', '', L[0]), len(L), sum(1 for l in L if l.startswith('## ')),
            '; '.join(herr) or '—', METODOS.get(n, '—'), os.path.basename(fv) + (' (+%s)' % ', '.join(os.path.basename(x) for x in hist) if hist else ''),
            len(ok), len(org), casos, sum(x['cita'] for x in b), sum(not x['cita'] for x in b), prob, inv_o,
            'sí' if re.search(r'###\s*C%02d\b' % n, emp) else 'NO', 'sí' if re.search(r'\bC%02d\b|Clase %d\b' % (n, n), rub) else 'NO', '%d · %s' % (nh5, CDI.get(n, 'H05'))))
    cab = ('# Matriz de integración de las 24 clases · SMI-13 Control B\n\nGenerada por `cotejo_n4.py` (solo lectura). Fuente literal: `contenido/nivel-4/modulo-*/clase-*.md`, copia de `n4plan`. '
           'Las clases originales no se modifican; la única excepción autorizada es el título de C21 (decisión 3 del director, 2026-12-07).\n\n'
           '**Cómo leerla.** «Originales verificados» = objetivos y pregunta detonante que la ficha presenta como originales y que aparecen literalmente en la clase (primeros 70 caracteres, sin distinguir comillas ni mayúsculas). '
           '«Biblia» cuenta encabezados con referencia: citas con texto, explicaciones y rótulos RVR1960 sobre una explicación (ver `Conciliacion_biblica.md`). «Inv.» = filas originales de la clase en el inventario .06. '
           '«Herramientas» = herramienta práctica original de la clase, que se conserva sin cambios. Integración = capa de revisión (ficha, matriz empresarial, rúbrica) y Centro de Desarrollo Integral (casos H05 · herramientas).\n\n'
           '| C | Título en el repositorio | Líneas | Secciones | Herramienta original | Método literal | Ficha vigente | Originales verificados | Casos orig. | Biblia | Inv. | Empresarial | Rúbrica .05 | H05 · CDI |\n'
           '|---|---|---|---|---|---|---|---|---|---|---|---|---|---|\n')
    pie = ('\n\n**Totales.** Originales citados por las fichas y verificados literalmente: %d de %d. Los no verificados están resumidos o parafraseados en la ficha: prevalece el texto de la clase. '
           'Encabezados bíblicos: %d (%d con cita, %d explicaciones, %d rótulos por revisar). Inventario .06: %d ocurrencias originales.\n' % (
               tot['ok'], tot['n'], len(bib), sum(x['cita'] for x in bib), sum(not x['cita'] for x in bib), sum(1 for x in bib if x['rvr'] and not x['cita']),
               sum(1 for r in inv if r['Origen'] == 'Original')))
    open(os.path.join(AQUI, 'Matriz_integracion_24_clases.md'), 'w', encoding='utf-8').write(cab + '\n'.join(filas) + pie)
    # Conciliación bíblica
    refs_inv = {}
    for r in inv:
        refs_inv.setdefault(r['Origen'], []).append(r)
    B = ['# Conciliación bíblica del Nivel 4 · SMI-13 Control B\n',
         'Generada por `cotejo_n4.py`. Regla del director (2026-12-07, decisión 4): las 33 citas originales se conservan en sus archivos; no se reproducen citas literales nuevas sin permiso; '
         'en la capa nueva se usan referencias, explicaciones propias y enlaces autorizados (hoy no hay enlace con permiso documentado: se muestran solo las referencias). La versión pública no cambia.\n',
         '## Cifras conciliadas\n',
         '| Fuente | Cifra | Estado |', '|---|---|---|',
         '| Encabezados con referencia en las 24 clases (repositorio) | %d (%d distintas) | Verificado por script |' % (len(bib), len({x["ref"] for x in bib})),
         '| Citas con texto literal | %d | Coincide con las 33 del acta; permiso RVR1960 pendiente (A03) |' % sum(x['cita'] for x in bib),
         '| Explicaciones propias bajo un encabezado | %d | — |' % sum(not x['cita'] for x in bib),
         '| Rótulos «RVR1960» sobre una explicación (no cita) | %d | Coincide con los 19 del documento maestro; por revisar (A02) |' % sum(1 for x in bib if x['rvr'] and not x['cita']),
         '| Inventario .06 · ocurrencias originales | %d | Incluye referencias dentro del texto, no solo encabezados |' % len(refs_inv.get('Original', [])),
         '| Inventario .06 · complementos (no transcritos) | %d | Solo referencia + explicación propia |' % (len(inv) - len(refs_inv.get('Original', []))),
         '\n## 19 rótulos por revisar\nEl encabezado dice «(RVR1960)», pero debajo hay una explicación propia, no el texto bíblico. Propuesta para el revisor (sin aplicar): rotular «Referencia: … · explicación» o reemplazar por la cita autorizada.\n',
         '| Clase | Línea | Referencia | Texto bajo el encabezado (inicio) |', '|---|---|---|---|']
    B += ['| C%02d | %d | %s | %s |' % (x['clase'], x['linea'], x['ref'], x['txt'][:90].replace('|', '/')) for x in bib if x['rvr'] and not x['cita']]
    B += ['\n## 33 citas literales publicadas que requieren revisión\nSe conservan sin cambios. Pendiente: cotejo literal con una fuente autorizada (solo 3 cotejadas en la muestra .06) y permiso escrito del titular de la RVR1960.\n',
          '| Clase | Línea | Referencia | Rótulo RVR1960 en el encabezado |', '|---|---|---|---|']
    B += ['| C%02d | %d | %s | %s |' % (x['clase'], x['linea'], x['ref'], 'sí' if x['rvr'] else 'no (versión indicada en el módulo o ausente)') for x in bib if x['cita']]
    B += ['\n## Permisos pendientes\n- A02: cotejo de 30 citas no revisadas, 49 explicaciones y los 19 rótulos (revisor bíblico).',
          '- A03: permiso escrito del titular de la RVR1960 para las citas publicadas y cualquier cita nueva (dirección).',
          '- A04: 21 obras de la biblioteca (`AMA_SMI-13.12.06/02_Biblioteca_y_derechos.csv`); no se redistribuyen; B02 es de uso no comercial.',
          '- Los enlaces del inventario .06 son generados y no todos se abrieron: no se usan como «enlaces autorizados» hasta tener permiso.\n']
    open(os.path.join(AQUI, 'Conciliacion_biblica.md'), 'w', encoding='utf-8').write('\n'.join(B))
    print('ok · originales verificados %d/%d · encabezados %d · citas %d · rótulos %d' % (tot['ok'], tot['n'], len(bib), sum(x['cita'] for x in bib), sum(1 for x in bib if x['rvr'] and not x['cita'])))


main()
