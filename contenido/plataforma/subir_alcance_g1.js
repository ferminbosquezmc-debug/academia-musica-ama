/* G1-ALCANCE (SMI-08.5, 2026-12-02): sube alcance_g1.js y ajusta qué «Práctica interactiva» muestra cada clase.
   Uso: node subir_alcance_g1.js IN OUT
   1) Inserta (o reemplaza) el módulo alcance_g1.js justo antes del bloque «Guitarra Nivel 1 · Método Integral AMA».
   2) Clases 8, 10 y 11 de Guitarra N1: dejan de mostrar las lecciones antiguas de G1ALC.retira y muestran G1ALC.pra.
      G1MAP no cambia (lo usa la migración del avance).
   3) G23MAP: las lecciones retiradas se muestran en la clase del Nivel 2 que enseña su tema (14, 20 y 21).
   No toca el texto de las clases, las láminas, los videos ni otras carreras. No escribe en el repositorio.
   Se puede correr varias veces: el resultado es el mismo. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_alcance_g1.js IN OUT'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const mod = fs.readFileSync(path.join(__dirname, 'alcance_g1.js'), 'utf8');
const una = (s, a, b, ya) => { if (ya && s.includes(ya)) return s; const k = s.split(a).length - 1; if (k !== 1) throw new Error('Se esperaba 1 coincidencia y hay ' + k + ': ' + a.slice(0, 70)); return s.replace(a, b); };

/* 1) Módulo */
const INI = '/* ===== G1-ALCANCE (SMI-08.5', FIN = '/* ===== FIN G1-ALCANCE ===== */\n', ANCLA = '/* ===== Guitarra Nivel 1 · Método Integral AMA (clases 1–12) =====';
const a = t.indexOf(INI);
if (a >= 0) { const b = t.indexOf(FIN, a); if (b < 0) throw new Error('Bloque G1-ALCANCE sin final'); t = t.slice(0, a) + mod + t.slice(b + FIN.length); }
else t = una(t, ANCLA, mod + ANCLA);

/* 2) Clases 8, 10 y 11: qué se muestra */
t = una(t, 'att=G1MAP[c.n]||[];', 'att=(G1MAP[c.n]||[]).filter(i=>!(G1ALC.retira[c.n]||[]).includes(i));', 'att=(G1MAP[c.n]||[]).filter(i=>!(G1ALC.retira[c.n]||[]).includes(i));');
t = una(t, "att.map(gOld).join('')+'<div class=\"card\">'+mmBox(['60 bpm'])", "att.map(gOld).join('')+(G1ALC.pra[c.n]?G1ALC.pra[c.n]():'')+'<div class=\"card\">'+mmBox(['60 bpm'])", "(G1ALC.pra[c.n]?G1ALC.pra[c.n]():'')");

/* 3) Nivel 2: las lecciones retiradas, como práctica de la clase que enseña su tema */
const L = t.split('\n'), i = L.findIndex(l => l.startsWith('const G23MAP={'));
if (i < 0) throw new Error('No encuentro G23MAP');
let g = L[i];
g = una(g, '14:[]', "14:['0-0guitarra-3']", "14:['0-0guitarra-3']");
g = una(g, "20:['1-0guitarra-8']", "20:['1-0guitarra-8','0-0guitarra-6']", "20:['1-0guitarra-8','0-0guitarra-6']");
g = una(g, "21:['1-0guitarra-0']", "21:['1-0guitarra-0','0-0guitarra-8']", "21:['1-0guitarra-0','0-0guitarra-8']");
L[i] = g; t = L.join('\n');

fs.writeFileSync(OUT, t);
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB');
