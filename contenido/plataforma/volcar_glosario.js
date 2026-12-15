// AMA-EXP-10.5.3: vuelca AMA.dic y el índice de láminas (IMGTX) de la v191 para empaquetar_glosario.py. Solo lectura.
const vm=require('vm'),fs=require('fs');const W=require('path').join(__dirname,'..','..');
const ctx={};ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(W+'/contenido/plataforma/diccionario.js','utf8'),ctx);
const D=ctx.AMA.dic;const h=fs.readFileSync(W+'/contenido/plataforma/publicada/plataforma.html','utf8');
const l=h.split('\n').find(x=>x.startsWith('const IMGTX='));const I=JSON.parse(l.slice(l.indexOf('{'),l.lastIndexOf('}')+1));
console.log(JSON.stringify({nombre:D.NOMBRE,cat:D.CATEGORIAS,car:D.CARRERAS,t:D.terminos(),son:D.sonidos(),pra:D.practicas(),imgtx:I}));
