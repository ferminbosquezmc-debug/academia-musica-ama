/* SMI-13 · Control B (2026-12-07). Inserta la CAPA DE REVISIÓN del Nivel 4 en una COPIA PRIVADA de la candidata.
   Uso: node subir_capa_revision_n4.js <candidata.html> <copia_privada.html>
   Después se puede pasar preparar_revision.js sobre la salida. Lee las fichas y documentos de contenido/nivel-4/SMI-13/.
   Nunca escribe en publicada/; exige que la entrada ya tenga el Centro de Desarrollo Integral (subir_n4_cdi.js);
   se niega si los datos traen claves de evaluación. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_capa_revision_n4.js <candidata.html> <copia_privada.html>'); process.exit(1); }
if (/publicada/.test(path.resolve(OUT))) { console.error('ALTO: la capa de revisión no se escribe en publicada/.'); process.exit(1); }
let h = fs.readFileSync(IN, 'utf8');
if (!h.includes('window.cdiLinks')) { console.error('ALTO: la entrada no tiene el Centro de Desarrollo Integral (subir_n4_cdi.js).'); process.exit(1); }
if (h.includes('id="ama-capa-smi13"')) { console.error('ALTO: la entrada ya tiene la capa de revisión.'); process.exit(1); }
const N4 = path.join(__dirname, '..', 'nivel-4'), SMI = path.join(N4, 'SMI-13');
const lee = (...p) => fs.readFileSync(path.join(...p), 'utf8').replace(/\r\n/g, '\n');
const emp = lee(SMI, 'AMA_SMI-13.12.02.A', '01_Matriz_empresarial_24_clases.md');
const REF = /(?:[123] )?[A-ZÁÉÍÓÚ][a-záéíóúñ]+ \d+:\d+(?:[-–]\d+)?(?:[,;] ?\d+(?::\d+)?(?:[-–]\d+)?)*/;
const D = { c: {}, modelo: lee(SMI, 'AMA_SMI-13.12.02.A', '02_Modelo_virtual_y_presencial.md').replace(/^# /gm, '## '), tfi: lee(SMI, 'AMA_SMI-13.12.02.A', '03_Manual_Trabajo_Final_Integrador.md').replace(/^# /gm, '## ') };
const fichas = fs.readdirSync(path.join(SMI, 'AMA_SMI-13.12'));
for (let n = 1; n <= 24; n++) {
  const v = fichas.filter(f => new RegExp('_C' + String(n).padStart(2, '0') + '_Enriquecimiento_v').test(f)).sort().pop();
  const m = fs.readdirSync(N4).filter(d => /^modulo-\d$/.test(d)).map(d => path.join(N4, d, 'clase-' + n + '.md')).find(f => fs.existsSync(f));
  const L = lee(m).split('\n'), b = [];
  L.forEach((l, i) => { if (l.startsWith('#') && REF.test(l)) { const nx = (L.slice(i + 1, i + 6).find(x => x.trim()) || '').trim(), cita = /^[“"«]/.test(nx);
    b.push([l.match(REF)[0], i + 1, cita ? 'c' : /RVR1960/.test(l) ? 'r' : 'e']) } });
  const e = emp.split(/\n(?=### C\d\d )/).find(s => s.startsWith('### C' + String(n).padStart(2, '0') + ' ')) || '';
  D.c[n] = { v: v.replace(/^AMA_N4_M0\d_(C\d\d)_Enriquecimiento_(v[\d.]+)\.md$/, '$1 · $2'), f: lee(SMI, 'AMA_SMI-13.12', v).replace(/^# /gm, '## '), e, b };
}
const js = JSON.stringify(D);
if (/"correct"|EV-K-/.test(js)) { console.error('ALTO: claves de evaluación en los datos.'); process.exit(1); }
const mod = fs.readFileSync(path.join(__dirname, 'n4_capa_revision.js'), 'utf8');
const bloque = '<script id="ama-capa-smi13">\nconst N4REV = ' + js.replace(/</g, '\\u003c') + ';\n' + mod.replace(/<\/script/gi, '<\\/script') + '</script>\n';
const k = h.lastIndexOf('</body>'); if (k < 0) { console.error('No se encontró </body>'); process.exit(1); }
fs.writeFileSync(OUT, h.slice(0, k) + bloque + h.slice(k));
const r = Object.values(D.c).reduce((a, x) => a + x.b.filter(y => y[2] === 'r').length, 0);
console.log('Capa de revisión SMI-13:', OUT, '· 24 clases ·', (bloque.length / 1024).toFixed(0) + ' KB · rótulos por revisar', r);
