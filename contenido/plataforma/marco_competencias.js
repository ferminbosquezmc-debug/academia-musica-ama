/* Regenera contenido/MARCO_COMPETENCIAS.md desde los datos de la plataforma (CMP) y el calendario de evaluaciones.
   Uso: node contenido/plataforma/marco_competencias.js contenido/plataforma/publicada/plataforma.html
   Así el documento nunca se desactualiza: la fuente es la plataforma publicada (auditoría 2026-11-28, M6). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const s = fs.readFileSync(process.argv[2], 'utf8'), a = s.indexOf('const CMP={'), b = s.indexOf('};', a);
const CMP = vm.runInNewContext('(' + s.slice(a + 10, b + 1) + ')');
const CMA = ['Técnica', 'Pulso y ritmo', 'Lectura y teoría', 'Interpretación'];
const CAR = [['guitarra', 'Guitarra'], ['piano', 'Piano'], ['bajo', 'Bajo'], ['bateria', 'Batería'], ['canto', 'Canto']];
const NIV = ['Nivel 1 · Fundamentos', 'Nivel 2 · Desarrollo', 'Nivel 3 · Dominio y liderazgo'];
let o = `# Marco de competencias ARPA

Cada carrera tiene cinco competencias por nivel. Cada competencia se liga a un criterio de la rúbrica (${CMA.join(', ')}) y a las clases que la desarrollan. La plataforma lo muestra en **Perfil → Mis competencias**.

> Este documento se genera desde la plataforma publicada con \`node contenido/plataforma/marco_competencias.js contenido/plataforma/publicada/plataforma.html\`. No se edita a mano: si cambia una competencia, se cambia en la plataforma y se vuelve a generar.

## Calendario de evaluaciones (igual en las cinco carreras)

| Nivel | Mes | Clase | Evaluación |
|---|---|---|---|
`;
for (let l = 0; l < 3; l++) for (let k = 1; k <= 3; k++) { const c = 12 * l + 4 * k, m = 3 * l + k;
  o += `| ${l + 1} | ${m} | ${c} | ${k === 3 ? 'Evaluación final del Nivel ' + (l + 1) : 'Evaluación del mes ' + m} |\n`; }
o += `
En cada clase de evaluación, la sección **⭐ Evaluación** (paso «Entregar») dice qué grabar y enviar al docente. El docente califica con la rúbrica de cuatro niveles: En inicio, En proceso, Logrado y Destacado (1 a 4).

**Certificado de nivel.** Para recibirlo, el estudiante debe:

- terminar todas las clases del nivel;
- aprobar la evaluación final del nivel (mes 3, 6 o 9) con un promedio de 3 o más.

El estudiante descarga el certificado en PDF. El certificado lleva un código con la forma \`ARPA-<carrera><nivel>-XXXXXXX\`. La dirección comprueba ese código en «Seguimiento de estudiantes».
`;
for (const [k, nom] of CAR) { o += `\n## ${nom}\n`;
  CMP[k].forEach((lv, l) => { o += `\n### ${NIV[l]}\n\n| Criterio | Competencia | Clases |\n|---|---|---|\n`;
    for (const [cr, txt, cl] of lv) o += `| ${CMA[cr]} | ${txt} | ${cl.map(i => 12 * l + i).join(', ')} |\n`; }); }
fs.writeFileSync(path.join(__dirname, '..', 'MARCO_COMPETENCIAS.md'), o); console.log('ok', o.length);
