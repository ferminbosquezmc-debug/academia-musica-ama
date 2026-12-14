/* AMA-EXP-10.4.3-F1 · Comprueba que cada alias da exactamente lo mismo que la definición original de la v190.
   Uso: node pruebas_f1.js candidata.html [v190.html] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const C = fs.readFileSync(process.argv[2], 'utf8'), V = fs.readFileSync(process.argv[3] || path.join(__dirname, 'publicada/plataforma.html'), 'utf8');
const ctx = { window: {}, navigator: {} }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(C.slice(C.indexOf('/* ===== AMA Núcleo musical institucional'), C.indexOf('/* ===== /AMA Núcleo musical ===== */')), ctx);
let ok = 0, mal = 0; const t = (c, m) => { if (c) ok++; else { mal++; console.log('FALLA:', m); } };
const def = (h, re) => { const r = h.match(re); return r && r[0]; };
const ev = (src, k) => vm.runInContext('(()=>{' + src + ';return ' + k + '})()', ctx);
const SNCN = def(V, /const SN=\[[^\]]*\],CN=\[[^\]]*\]/);
const casos = [
  ['lbF', /const lbF=[^;]*;/],
  ['LBN', /const LBN=[^;]*;/],
  ['SCN', /const SCN=[^;]*;/],
  ['viName', /const viName=[^\n]*?\]\};|const viName=m=>\[AMA[^\n]*?\];/],
  ['NCOL', /const NCOL=(\{[^}]*\}|AMA\.mus\.COLOR)/, 'NCOL'],
  ['NTXT', /const NCOL=(\{[^}]*\}|AMA\.mus\.COLOR),NTXT=(\{[^}]*\}|AMA\.mus\.TEXTO)/, 'NTXT']
];
const ms = []; for (let m = -24; m <= 140; m++) ms.push(m);
for (const [k, re, nom] of casos) {
  const a = def(V, re), b = def(C, re); if (!a || !b) { t(false, k + ': definición no encontrada'); continue; }
  const fa = ev(SNCN + ';' + a.replace(/;$/, ''), nom || k), fb = ev(SNCN + ';' + b.replace(/;$/, ''), nom || k);
  const sal = f => typeof f === 'function' ? JSON.stringify(ms.map(m => f(m))) : JSON.stringify(f);
  t(sal(fa) === sal(fb), k + ': salida distinta');
  if (typeof fa === 'function') t(ms.every(m => Object.is(fa(m), fb(m)) || JSON.stringify(fa(m)) === JSON.stringify(fb(m))), k + ': valor por valor');
  console.log(k.padEnd(7), a === b ? 'sin cambiar' : 'alias al núcleo', '·', sal(fa) === sal(fb) ? 'idéntico' : 'DISTINTO');
}
console.log(mal ? 'RESULTADO: ' + mal + ' fallas' : 'RESULTADO: ' + ok + ' comprobaciones correctas, 0 fallas'); process.exit(mal ? 1 : 0);
