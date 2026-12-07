/* SMI-13 · Control B (2026-12-07, autorizado por el director con alcance reducido).
   Genera n4_h05.js (banco de PRÁCTICA H05, 150 casos, sin nota) desde el JSON aprobado en SMI-13.12.04.
   Uso: node generar_n4_h05.js <01_Banco_H05_v1.0.json> [salida=n4_h05.js]
   - El JSON está en el paquete privado SMI-13.12.07 (fuera del repositorio); aquí solo queda el formato compacto.
   - Comprueba que el compacto devuelve exactamente cada caso (texto, opciones, retroalimentación y recomendada).
   - Se niega a procesar un archivo con claves de evaluación (banco .05): esas claves nunca van al cliente. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const [IN, OUT0] = process.argv.slice(2);
if (!IN) { console.error('Uso: node generar_n4_h05.js <01_Banco_H05_v1.0.json> [salida]'); process.exit(1); }
const OUT = OUT0 || path.join(__dirname, 'n4_h05.js');
const raw = fs.readFileSync(IN), sha = crypto.createHash('sha256').update(raw).digest('hex');
const d = JSON.parse(raw.toString('utf8'));
if (d.tool !== 'H05' || !Array.isArray(d.cases) || d.cases.length !== d.caseCount) throw new Error('No es el banco H05 esperado');
const CTX = ['EMP', 'COM', 'MIN', 'EDU', 'FAM', 'CIV'];
const S = [], ix = new Map(), s = x => { x = String(x); if (!ix.has(x)) { ix.set(x, S.length); S.push(x) } return ix.get(x) };
const ids = new Set(), C = d.cases.map(c => {
  if (c.mode !== 'practice' || c.grade !== false) throw new Error('Caso que no es de práctica: ' + c.id);
  if ('correct' in c) throw new Error('Clave de evaluación en ' + c.id + ': no va al cliente');
  if (ids.has(c.id)) throw new Error('ID repetido ' + c.id); ids.add(c.id);
  const n = +String(c.classId).replace(/\D/g, ''), k = CTX.indexOf(c.contextCode);
  if (!(n >= 1 && n <= 24) || k < 0 || c.options.length !== 4) throw new Error('Caso fuera de formato ' + c.id);
  const r = c.options.findIndex(o => o.recommended === true);
  if (r < 0 || c.options.filter(o => o.recommended).length !== 1 || c.options[r].id !== c.recommendedOption) throw new Error('Recomendada inválida ' + c.id);
  return [c.id, n, k, c.difficulty === 'avanzada' ? 1 : 0, s(c.title), s(c.scenario), s(c.prompt), c.options.map(o => [s(o.text), s(o.feedback)]), r, s(c.transfer), s(c.safety), s(c.objective)];
});
/* Verificación de ida y vuelta */
C.forEach((x, i) => { const c = d.cases[i];
  const ok = x[0] === c.id && S[x[5]] === c.scenario && S[x[6]] === c.prompt && S[x[9]] === c.transfer && S[x[10]] === c.safety && S[x[11]] === c.objective && S[x[4]] === c.title
    && x[7].every((o, j) => S[o[0]] === c.options[j].text && S[o[1]] === c.options[j].feedback) && c.options[x[8]].recommended;
  if (!ok) throw new Error('La compresión alteró ' + c.id) });
const js = '/* AMA · SMI-13.12.04 · Banco H05 «Laboratorio de Situaciones» v' + d.version + ' · PRÁCTICA LIBRE, SIN NOTA.\n'
  + '   Generado por generar_n4_h05.js; no editar a mano. Fuente: 01_Banco_H05_v1.0.json (SHA-256 ' + sha + ').\n'
  + '   150 casos ficticios (144 variantes + 6 avanzados), 600 alternativas con retroalimentación. Sin claves de evaluación.\n'
  + '   Caso: [id, clase, ámbito (índice de CDI_H05.X), avanzado, título, escenario, pregunta, [[opción, retroalimentación]×4], recomendada, transferencia, protección, objetivo] (textos: índices de CDI_H05.S). */\n'
  + 'const CDI_H05=' + JSON.stringify({ v: d.version, sha: sha.slice(0, 12), X: CTX, S, C }).replace(/</g, '\\u003c') + ';\n';
fs.writeFileSync(OUT, js);
console.log('ok', OUT, C.length, 'casos,', S.length, 'textos,', (js.length / 1024).toFixed(1) + ' KB, sha', sha.slice(0, 12));
