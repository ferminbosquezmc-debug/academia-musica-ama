/* G1-C01-PILOTO: sube el piloto de la Clase 1 de Guitarra.  Uso: node subir_piloto.js IN OUT [--repo]
   - Agrega los marcadores [[descubre]], [[explorador]], [[pregunta-sonido]], [[mision]] y [[avanzar]] SOLO a la clase 1 de guitarra (GNC1);
     con --repo también a contenido/guitarra/nivel-1/clase-1.md.
   - Inserta piloto.js antes del bloque del rediseño (diseno_n1.js); si la página ya lo trae, lo reemplaza (se puede correr varias veces). */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..');
let t = fs.readFileSync(IN, 'utf8');
const CAMBIOS = [
  ['**Música** = sonidos + silencios + tiempo.\n', '**Música** = sonidos + silencios + tiempo.\n\n[[descubre]]\n'],
  ['El color AMA te ayuda a reconocer la nota; **lo importante es el nombre**.\n', 'El color AMA te ayuda a reconocer la nota; **lo importante es el nombre**.\n\n[[explorador]]\n'],
  /* «✅ ¿Lo logré?» se muestra en el paso Entregar; «🏠 Mi tarea» solo conserva las líneas de lista, por eso todo va aquí */
  ['### ✅ ¿Lo logré?\n', '### ✅ ¿Lo logré?\n[[pregunta-sonido]]\n\n'],
  ['(grave y aguda). ☐ Distingo melodía, armonía y ritmo.', '(grave y aguda). ☐ Distingo melodía, armonía y ritmo.\n\n[[mision]]\n\n[[avanzar]]'],
];
const aplica = (s, json) => { for (const [a0, b0] of CAMBIOS) { const a = json ? JSON.stringify(a0).slice(1, -1) : a0, b = json ? JSON.stringify(b0).slice(1, -1) : b0;
    if (s.includes(b)) continue; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Esperaba 1 y hay ' + k + ': ' + a0.slice(0, 60)); s = s.replace(a, b); } return s; };

/* 1) Solo la clase 1 de guitarra: el primer objeto de GNC1 */
const i0 = t.indexOf('const GNC1=[{"n":1,'); if (i0 < 0) throw new Error('No encuentro GNC1');
const i1 = t.indexOf('},{"n":2,', i0); if (i1 < 0) throw new Error('No encuentro el final de la clase 1');
t = t.slice(0, i0) + aplica(t.slice(i0, i1), true) + t.slice(i1);
if (process.argv.includes('--repo')) { const f = path.join(R, 'guitarra', 'nivel-1', 'clase-1.md'); let m = fs.readFileSync(f, 'utf8'); const crlf = m.includes('\r\n');
  m = aplica(m.replace(/\r\n/g, '\n'), false); fs.writeFileSync(f, crlf ? m.replace(/\n/g, '\r\n') : m); }

/* 2) Módulo piloto.js */
const mod = fs.readFileSync(path.join(__dirname, 'piloto.js'), 'utf8'), MARCA = mod.slice(0, 40), ya = t.indexOf(MARCA), FIN = '/* ===== /G1-C01-PILOTO ===== */';
if (ya >= 0) { const fin = t.indexOf(FIN, ya); if (fin < 0) throw new Error('No encuentro el final del piloto'); t = t.slice(0, ya) + mod + FIN + t.slice(fin + FIN.length); }
/* Va ANTES del bloque del rediseño: subir_diseno_n1.js reemplaza todo lo que hay entre su bloque y perfil(), y lo borraría. */
else { const DZ = '/* ===== Rediseño de Guitarra Nivel 1 (2026-11-18)', k = t.split(DZ).length - 1; if (k !== 1) throw new Error('El bloque del rediseño aparece ' + k + ' veces'); t = t.replace(DZ, mod + FIN + '\n' + DZ); }
fs.writeFileSync(OUT, t);
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
