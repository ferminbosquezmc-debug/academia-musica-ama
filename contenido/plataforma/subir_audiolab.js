/* SMI-12 · Fases 4 a 6 (2026-12-03, autorizado por el director). Uso: node subir_audiolab.js IN OUT
   Se aplica DESPUÉS de subir_piano_eval.js sobre la v186. Idempotente. Solo toca Audio Técnica:
   1) Inserta audiolab.js (AMA Audio Lab) después del bloque SMI-10.
   2) Agrega la vista v-alab, la detiene y la abre desde go(), y pone el botón «🔬 AMA Audio Lab» en la vista de la carrera.
   3) Semana 5 (cableado): aclara que el ground lift separa la tierra del AUDIO, no la eléctrica (coherente con la Semana 6).
   Las demostraciones de las 13 semanas sin una y los retos de las 3 evaluaciones se agregan desde audiolab.js (ATC[k].demo / .prac),
   sin cambiar textos, preguntas ni el currículo. No toca láminas, videos, Nivel 4, cuentas ni la base de datos. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_audiolab.js IN OUT'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8'); const T0 = t;
const lee = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\r\n/g, '\n');
const una = (a, b, donde) => { if (t.includes(b)) return; const k = t.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + a.slice(0, 70));
  t = t.replace(a, () => donde === 'antes' ? b + a : donde === 'cambia' ? b : a + b); };
/* 1) Módulo */
{ const INI = '/* ===== SMI-12 · AMA Audio Lab (2026-12-03): módulo ===== */', FIN = '/* ===== /SMI-12 · módulo ===== */', ANC = '/* ===== /SMI-10 ===== */', MOD = INI + '\n' + lee('audiolab.js') + '\n';
  if (MOD.includes('</script')) throw new Error('El módulo no puede contener </script');
  const a = t.indexOf(INI); if (a >= 0) { const b = t.indexOf(FIN, a); t = t.slice(0, a) + MOD + FIN + t.slice(b + FIN.length); }
  else { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo final de SMI-10'); t = t.replace(ANC, () => ANC + '\n' + MOD + FIN); } }
/* 2) Vista, navegación y acceso */
una('<section class="view" id="v-lab" hidden></section>\n', '<section class="view" id="v-alab" hidden></section>\n');
una("if(typeof qsStop==='function')qsStop();", "if(typeof alStop==='function')alStop();");
una("if(v==='lab')lbView();", "if(v==='alab')alView();");
una("((v==='asig'||v==='cabina')&&b.dataset.go==='home')", "((v==='asig'||v==='cabina'||v==='alab')&&b.dataset.go==='home')", 'cambia');
una('<small>Recorre una cabina de sonido y mezcla una canción</small></span></button>',
  '<button class="m4home cvhome" data-go="alab"><span class="em" aria-hidden="true">🔬</span><span>AMA Audio Lab<small>Generador, consola, procesadores, oído técnico y prueba de sonido guiada</small></span></button>');
/* 3) Precisión de seguridad en la Semana 5 */
una("'Ground lift: corta la tierra para quitar el zumbido'", "'Ground lift: separa la tierra del audio (no la eléctrica) para quitar el zumbido'", 'cambia');
una('esta llave corta la conexión de tierra que lo provoca.', 'esta llave corta la conexión de tierra del audio que lo provoca. La tierra eléctrica del enchufe sigue conectada.', 'cambia');
una("'Llave de la caja directa que corta la tierra para quitar zumbidos.'", "'Llave de la caja directa que separa la tierra del audio para quitar zumbidos. La tierra eléctrica sigue conectada.'", 'cambia');
/* Integridad: no se pierde nada de lo que había fuera de los puntos tocados */
for (const m of ['const PNC=', 'const ATC={};', "ATC['2-6-ev']=", 'function atView(', '<section class="view" id="v-lab" hidden></section>', '/* ===== /SMI-10 ===== */'])
  if (t.split(m).length !== T0.split(m).length) throw new Error('Cambió la cantidad de: ' + m);
fs.writeFileSync(OUT, t); console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB', t === T0 ? '(sin cambios)' : '');
