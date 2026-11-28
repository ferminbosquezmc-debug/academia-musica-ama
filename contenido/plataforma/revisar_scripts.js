/* Revisa que cada <script> en línea de la página se pueda compilar (un error de sintaxis o un nombre global repetido rompe toda la página).
   Uso: node revisar_scripts.js pagina.html   → «mal 0» si todo está bien */
const fs = require('fs'), t = fs.readFileSync(process.argv[2], 'utf8');
const scripts = [...t.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
let mal = 0; scripts.forEach((s, i) => { try { new Function(s); } catch (e) { mal++; console.log('script', i, e.message); } });
const tops = new Map(); scripts.forEach((s, i) => { for (const m of s.matchAll(/^(?:const|let|class)\s+([A-Za-z_$][\w$]*)/gm)) { if (tops.has(m[1]) && tops.get(m[1]) !== i) { mal++; console.log('nombre repetido', m[1]); } tops.set(m[1], i); } });
console.log('scripts', scripts.length, 'mal', mal);
