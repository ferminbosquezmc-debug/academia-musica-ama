// Prepara la COPIA PRIVADA DE PRUEBA con el Modo de Revisión del Director.
// Uso: node preparar_revision.js <candidata.html> <copia_prueba.html> <revision/vNNN.json>
// Nunca escribir la salida en publicada/ ni publicarla en el artifact oficial.
const fs = require('fs'), path = require('path');
const [, , ent, sal, js] = process.argv;
if (!ent || !sal || !js) { console.error('Uso: node preparar_revision.js <candidata.html> <copia_prueba.html> <revision/vNNN.json>'); process.exit(1); }
if (/publicada/.test(path.resolve(sal))) { console.error('ALTO: la copia de prueba no se escribe en publicada/.'); process.exit(1); }
let h = fs.readFileSync(ent, 'utf8');
if (/id="ama-revision"/.test(h)) { console.error('ALTO: la entrada ya tiene el modo de revisión; usar la candidata limpia.'); process.exit(1); }
const datos = JSON.parse(fs.readFileSync(js, 'utf8'));
for (const p of datos.puntos) if (!p.id || !p.titulo || !p.ruta) { console.error('Punto incompleto:', JSON.stringify(p)); process.exit(1); }
const mod = fs.readFileSync(path.join(__dirname, 'revision.js'), 'utf8');
const bloque = '<script id="ama-revision">\nconst REVDIR = ' + JSON.stringify(datos).replace(/</g, '\\u003c') + ';\n' + mod.replace(/<\/script/gi, '<\\/script') + '</script>\n';
const n = h.lastIndexOf('</body>'); if (n < 0) { console.error('No se encontró </body>'); process.exit(1); }
h = h.slice(0, n) + bloque + h.slice(n);
fs.writeFileSync(sal, h);
console.log('Copia de prueba con revisión:', sal, '·', datos.puntos.length, 'puntos ·', datos.version);
