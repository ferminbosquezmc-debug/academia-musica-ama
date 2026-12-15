/* AMA-EXP-10.5.2 (2026-12-15) y 10.5.3: AMA Music Glossary — Glosario Musical AMA (diccionario musical institucional único). Uso: node subir_diccionario.js IN OUT   Idempotente.
   1) Inserta (o reemplaza) el bloque de diccionario.js después del bloque AMA Metrónomo.
   2) GLOSS pasa a leerse de AMA.dic.gloss(): mismos 40 términos, mismo orden; se quita el GLOSS.push de las 4 palabras.
   3) Biblioteca (biblio) y Music Start (msGl) usan la misma búsqueda y los mismos filtros (AMA.dic.pintar).
   El Vocabulario de la lección (glossIn/glossCard) no cambia. No toca texto curricular, láminas, videos ni la base. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_diccionario.js IN OUT'); process.exit(1); }
if (path.resolve(OUT).includes(path.join('plataforma', 'publicada'))) throw new Error('No se escribe en publicada/');
let t = fs.readFileSync(IN, 'utf8');
const M = fs.readFileSync(path.join(__dirname, 'diccionario.js'), 'utf8').replace(/\r\n/g, '\n').trimEnd() + '\n';
const uno = (a, b, msg) => { const i = t.indexOf(a); if (i < 0 || t.indexOf(a, i + 1) >= 0) throw new Error(msg); t = t.replace(a, () => b); };
// 1) Módulo
{ const I0 = '/* ===== AMA Diccionario musical institucional', F = '/* ===== /AMA Diccionario ===== */\n', a = t.indexOf(I0);
  if (a >= 0) { const b = t.indexOf(F, a); if (b < 0) throw new Error('Bloque del diccionario sin cierre'); t = t.slice(0, a) + M + t.slice(b + F.length); }
  else uno('/* ===== /AMA Metrónomo ===== */\n', '/* ===== /AMA Metrónomo ===== */\n' + M, 'Bloque AMA Metrónomo'); }
// 2) GLOSS
{ const a = t.indexOf('const GLOSS=[');
  if (a >= 0) { const b = t.indexOf('\n];', a); if (b < 0) throw new Error('Fin de GLOSS'); t = t.slice(0, a) + 'const GLOSS=AMA.dic.gloss();' + t.slice(b + 3); }
  else if (t.indexOf('const GLOSS=AMA.dic.gloss();') < 0) throw new Error('No encuentro GLOSS');
  const P = "GLOSS.push(['tríada','Acorde de tres notas: raíz, tercera y quinta.'],['séptima','Cuarta nota que se agrega a una tríada; da un sonido más rico.'],['caja','Forma de dedos de la escala que se puede mover por el mástil.'],['célula rítmica','Grupo corto de figuras dentro de un pulso, que se repite como patrón.']);\n";
  if (t.indexOf(P) >= 0) uno(P, '', 'GLOSS.push'); }
// 3) Búsqueda única
{ const B0 = "{const nq=nrm(q),gs=GLOSS.filter(g=>!nq||nrm(g[0]+' '+g[1]).includes(nq));$('#gln').textContent=gs.length+' palabras';$('#gl').innerHTML=gs.map(g=>'<div class=\"gl\"><b>'+g[0]+'</b>: '+g[1]+'</div>').join('')||'<p class=\"mute\">Sin resultados.</p>';if(nq&&gs.length)$('#gld').open=true}";
  const B1 = "{const n=AMA.dic.pintar('b',q,$('#gl'),$('#gln'));if(nrm(q)&&n)$('#gld').open=true}";
  if (t.indexOf(B1) < 0) uno(B0, B1, 'Bloque del diccionario en biblio()');
  const M0 = "function msGl() { const q = nrm(MS.q), gs = GLOSS.filter(g => !q || nrm(g[0] + ' ' + g[1]).includes(q)), l = document.getElementById('ms-gl'), c = document.getElementById('ms-gln'); if (!l) return;\n  if (c) c.textContent = gs.length + ' palabras'; l.innerHTML = gs.map(g => '<div class=\"gl\"><b>' + esc(g[0]) + '</b>: ' + esc(g[1]) + '</div>').join('') || '<p class=\"mute\">Sin resultados.</p>'; }";
  const M1 = "function msGl() { const l = document.getElementById('ms-gl'); if (!l) return; AMA.dic.pintar('m', MS.q, l, document.getElementById('ms-gln')); }";
  if (t.indexOf(M1) < 0) uno(M0, M1, 'msGl() de Music Start'); }
// 4) Estilos (filtros y botones de 44 px)
{ const C0 = '.gl{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-top:8px}.gl b{color:var(--gold2)}';
  const C1 = '.dic-f{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.dic-f label{flex:1 1 140px;display:flex;flex-direction:column;gap:4px;font-size:14px}.dic-f select{min-height:44px;font-size:16px;border-radius:10px;padding:6px 10px;background:#000;color:var(--ivory);border:1px solid var(--line);max-width:100%}.dic-r{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.dic-b{min-height:44px;min-width:44px;width:auto;flex:0 0 auto;margin:0;padding:10px 16px}.dic-v img{display:block;max-width:100%;height:auto;margin-top:8px}';
  if (t.indexOf(C1) < 0) uno(C0, C0 + C1, 'Estilo .gl'); }
// 5) Denominación (AMA-EXP-10.5.3): título visible del glosario en Biblioteca y Music Start
{ const D0 = '<span class="grow">Diccionario musical</span>', D1 = '<span class="grow">Glosario Musical AMA</span>';
  const n = t.split(D0).length - 1; if (n && n !== 2) throw new Error('Títulos del diccionario: ' + n); t = t.split(D0).join(D1);
  if (t.split(D1).length - 1 !== 2) throw new Error('Título del glosario'); }
fs.writeFileSync(OUT, t);
console.log('subir_diccionario: OK', OUT, t.length);
