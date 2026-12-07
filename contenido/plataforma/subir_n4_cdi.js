/* SMI-13 · Control B (2026-12-07, autorizado por el director con alcance reducido). Uso: node subir_n4_cdi.js IN OUT
   Se aplica sobre la v187. Idempotente. Solo toca el Nivel 4, de forma aditiva:
   1) Inserta n4_h05.js (banco de práctica H05, sin claves) y n4_cdi.js (Centro de Desarrollo Integral, H01–H08) después del módulo SMI-12.
   2) Agrega la vista v-cdi y la abre desde go().
   3) Pone la tarjeta del Centro en la portada del Nivel 4 y «Practica esta clase» en cada clase, antes de «Marcar clase como completada».
   4) Nombre adoptado del diplomado y título de C21 en los valores por defecto (decisiones 1 y 3 del director, 2026-12-07).
   No cambia textos de clases (n4plan), cuentas, reglas, base de datos, otras carreras, láminas ni videos. No guarda datos nuevos. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_n4_cdi.js IN OUT'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8'); const T0 = t;
const lee = f => fs.readFileSync(path.join(__dirname, f), 'utf8').replace(/\r\n/g, '\n');
const una = (a, b, donde) => { if (t.includes(b)) return; const k = t.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + a.slice(0, 70));
  t = t.replace(a, () => donde === 'antes' ? b + a : donde === 'cambia' ? b : a + b); };
/* 1) Módulos */
{ const INI = '/* ===== SMI-13 · Centro de Desarrollo Integral AMA (2026-12-07): módulo ===== */', FIN = '/* ===== /SMI-13 · módulo ===== */', ANC = '/* ===== /SMI-12 · módulo ===== */';
  const MOD = INI + '\n' + lee('n4_h05.js') + lee('n4_cdi.js') + '\n';
  if (/<\/script/i.test(MOD)) throw new Error('El módulo no puede contener </script');
  if (/"correct"|EV-K-/.test(MOD)) throw new Error('ALTO: claves de evaluación en el módulo');
  if (/localStorage|sessionStorage|indexedDB|fetch\(|XMLHttpRequest|DB4\.|claude\.use/.test(lee('n4_cdi.js').replace(/\/\*[\s\S]*?\*\//g, ''))) throw new Error('ALTO: el módulo no puede guardar ni enviar datos');
  const a = t.indexOf(INI); if (a >= 0) { const b = t.indexOf(FIN, a); t = t.slice(0, a) + MOD + FIN + t.slice(b + FIN.length); }
  else { if (t.split(ANC).length !== 2) throw new Error('Esperaba un solo final del módulo SMI-12'); t = t.replace(ANC, () => ANC + '\n' + MOD + FIN); } }
/* 2) Vista y navegación */
una('<section class="view" id="v-alab" hidden></section>\n', '<section class="view" id="v-cdi" hidden></section>\n');
una("if(v==='m4')m4();", "if(v==='cdi'&&typeof cdiView==='function')cdiView();");
una("(['n4','u4','a4','m4'].includes(v)&&b.dataset.go==='clases')", "(['n4','u4','a4','m4','cdi'].includes(v)&&b.dataset.go==='clases')", 'cambia');
/* 3) Accesos desde la portada del Nivel 4 y desde cada clase */
una("+'<h2>Plan de estudios</h2>", "+(typeof cdiCard==='function'?cdiCard(A):'')", 'antes');
una("+'<button class=\"btn\" id=\"u4-ok\"", "+(typeof cdiLinks==='function'?cdiLinks(u.num,k):'')", 'antes');
/* 4) Decisiones del director (2026-12-07): nombre del diplomado (portada y texto de la solicitud) y título de C21 en N4DEF.
   Con la base de datos, el título de C21 sale de n4plan, que no se toca: se actualiza después desde Administración, con autorización. */
for (const [a, b] of [['<p class="m4sub">Diplomado en Formación Integral del Músico y Líder Ministerial</p>', '<p class="m4sub">Diplomado en Formación Integral y Cultura de Servicio AMA</p>'],
  ["'Solicitud de ingreso · ARPA | Formación Ministerial','Diplomado en Formación Integral del Músico y Líder Ministerial'", "'Solicitud de ingreso · ARPA | Formación Ministerial','Diplomado en Formación Integral y Cultura de Servicio AMA'"],
  ["'Historia de la música cristiana y nuestras raíces'", "'Historia, raíces y cultura del servicio'"]]) una(a, b, 'cambia');
if (t.includes('Formación Integral del Músico y Líder Ministerial')) throw new Error('Quedó el nombre anterior del diplomado');
/* Integridad: no se pierde nada de lo que había fuera de los puntos tocados */
for (const m of ['function n4(', 'function u4(', 'function m4(', 'function a4(', 'n4resp/', 'n4plan', '/* ===== /SMI-12 · módulo ===== */', 'function alView(', 'const N4DEF='])
  if (t.split(m).length !== T0.split(m).length) throw new Error('Cambió la cantidad de: ' + m);
fs.writeFileSync(OUT, t); console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB', t === T0 ? '(sin cambios)' : '+' + ((t.length - T0.length) / 1024).toFixed(1) + ' KB');
