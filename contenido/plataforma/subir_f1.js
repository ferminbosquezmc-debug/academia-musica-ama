/* AMA-EXP-10.4.3-F1 · Las tablas de notas, frecuencias y colores pasan a tomarse del núcleo AMA.mus.
   Uso: node subir_f1.js IN OUT   (idempotente; requiere el núcleo de subir_nucleo.js; se niega a escribir en publicada/)
   Cada paso cambia una sola definición y da exactamente la misma salida (pruebas_f1.js). No toca motores de sonido ni metrónomos. */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_f1.js IN OUT'); process.exit(1); }
if (/publicada/.test(path.resolve(OUT))) { console.error('ALTO: la salida no se escribe en publicada/.'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
if (!t.includes('/* ===== /AMA Núcleo musical ===== */')) throw new Error('Falta el núcleo: ejecutar antes subir_nucleo.js');
const PASOS = [
  // [nombre, definición original de la v190, alias al núcleo]
  ["NCOL", "const NCOL={Do:'#E5312B',Re:'#F07C1B',Mi:'#F2C41B',Fa:'#3FAE4A',Sol:'#3FB6E8',La:'#4B4FC4',Si:'#9B4FD1'},NTXT={'#E5312B':'#000','#F07C1B':'#000','#F2C41B':'#000','#3FAE4A':'#000','#3FB6E8':'#000','#4B4FC4':'#fff','#9B4FD1':'#fff'}", "const NCOL=AMA.mus.COLOR,NTXT=AMA.mus.TEXTO"],
  ["viName", "const viName=m=>{const i=((m%12)+12)%12;return [SN[i],CN[i]]};", "const viName=m=>[AMA.mus.nombre(m),AMA.mus.nombre(m,{grafia:'cifrado'})];"],
  ["SCN", "const SCN=['Do','Re','Mi','Fa','Sol','La','Si'];", "const SCN=AMA.mus.LATINO;"],
  ["LBN", "const LBN=['Do','Do♯','Re','Mi♭','Mi','Fa','Fa♯','Sol','Sol♯','La','Si♭','Si'];", "const LBN=AMA.mus.GRAFIAS.laboratorio;"],
  ["lbF", "const lbF=m=>440*Math.pow(2,(m-69)/12);", "const lbF=m=>AMA.mus.frec(m);"],
];
for (const [n, viejo, nuevo] of PASOS) {
  if (t.includes(nuevo)) continue;
  if (t.split(viejo).length !== 2) throw new Error('Paso ' + n + ': esperaba una sola definición original');
  t = t.replace(viejo, nuevo); console.log('paso', n);
}
fs.writeFileSync(OUT, t);
console.log('ok', OUT, PASOS.length + ' pasos');
