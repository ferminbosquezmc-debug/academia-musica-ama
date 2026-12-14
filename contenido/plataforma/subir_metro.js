/* AMA-EXP-10.4.4 · Consolidación de metrónomos. Uso: node subir_metro.js IN OUT [--fuentes]
   Idempotente; requiere el núcleo (subir_nucleo.js); se niega a escribir en publicada/.
   1) Inserta metronomo.js (AMA.metro) justo después del núcleo.
   2) Práctica y metrónomo de la clase usan AMA.metro.pulsos (mismo reloj y mismos clics).
   3) Un solo metrónomo a la vez y todo se detiene al salir de una pantalla (AMA.metro.empieza / detenerTodo),
      usando el «Detener» propio de cada herramienta. El Laboratorio corta sus clics con AMA.metro.salida(); al salir a mitad de una ronda, la cancela sin registrar nada (10.4.4.1).
   La batería, el mástil, el rasgueo y el ritmo conservan sus motores, sonidos y ejercicios.
   --fuentes: aplica también los pasos a laboratorio.js, mastil.js, rasgueo.js y ritmo.js. */
const fs = require('fs'), path = require('path');
const [IN, OUT, FU] = process.argv.slice(2);
if (!IN || !OUT) { console.error('Uso: node subir_metro.js IN OUT [--fuentes]'); process.exit(1); }
if (/publicada/.test(path.resolve(OUT))) { console.error('ALTO: la salida no se escribe en publicada/.'); process.exit(1); }
let t = fs.readFileSync(IN, 'utf8');
const NF = '/* ===== /AMA Núcleo musical ===== */', INI = '/* ===== AMA Metrónomo institucional', FIN = '/* ===== /AMA Metrónomo ===== */';
if (t.split(NF).length !== 2) throw new Error('Falta el núcleo: ejecutar antes subir_nucleo.js');
const mod = fs.readFileSync(path.join(__dirname, 'metronomo.js'), 'utf8').replace(/\r\n/g, '\n').replace(/<\/script/gi, '<\\/script').trimEnd();
const a = t.indexOf(INI);
if (a >= 0) { const b = t.indexOf(FIN, a); t = t.slice(0, a) + mod + t.slice(b + FIN.length); }
else t = t.replace(NF, NF + '\n' + mod);
const PASOS = [
  // [nombre, archivo fuente o '', original v190, nuevo]
  ['go: detener al salir', '', "applyMode();if(typeof mmStop==='function')mmStop();", "applyMode();if(window.AMA&&AMA.metro)AMA.metro.detenerTodo();if(typeof mmStop==='function')mmStop();"],
  ['Práctica: rango', '', "function setBpm(v){bpm=Math.max(40,Math.min(200,v));", "function setBpm(v){bpm=AMA.metro.limitar(v);"],
  ['Práctica: tempo', '', "if(mt){clearInterval(mt);mt=setInterval(tick,60000/bpm)}}", "if(mt)mt.cambiar(bpm)}"],
  ['Práctica: iniciar y detener', '', "$('#mgo').onclick=()=>{if(mt){clearInterval(mt);mt=null;", "$('#mgo').onclick=()=>{if(mt){mt.parar();mt=null;"],
  ['Práctica: pulsos', '', "else{beat=0;tick();mt=setInterval(tick,60000/bpm);", "else{AMA.metro.empieza('practica',()=>{if(mt)$('#mgo').click()});beat=0;mt=AMA.metro.pulsos(tick,bpm);"],
  ['Clase: detener', '', "function mmStop(){if(MM.t){clearInterval(MM.t);MM.t=null}", "function mmStop(){if(MM.t){MM.t.parar();MM.t=null}"],
  ['Clase: iniciar', '', "function mmStart(){if(typeof mt!=='undefined'&&mt)$('#mgo').click();MM.k=S.cur;MM.beat=0;mmTick();MM.t=setInterval(mmTick,60000/MM.bpm);", "function mmStart(){AMA.metro.empieza('clase',mmStop);MM.k=S.cur;MM.beat=0;MM.t=AMA.metro.pulsos(mmTick,MM.bpm);"],
  ['Clase: tempo', '', "function mmSet(v){MM.bpm=Math.max(40,Math.min(200,v));const e=$('#mm-v');if(e)e.textContent=MM.bpm;if(MM.t){clearInterval(MM.t);MM.t=setInterval(mmTick,60000/MM.bpm)}}", "function mmSet(v){MM.bpm=AMA.metro.limitar(v);const e=$('#mm-v');if(e)e.textContent=MM.bpm;if(MM.t)MM.t.cambiar(MM.bpm)}"],
  ['Batería: uno a la vez', '', "function play(el){if(st.on&&st.el===el)return stop();stop();ctx();", "function play(el){if(st.on&&st.el===el)return stop();stop();AMA.metro.empieza('bateria',stop);ctx();"],
  ['Laboratorio: iniciar', 'laboratorio.js', "function lbPStart(){const c=AC();", "function lbPStart(){AMA.metro.empieza('laboratorio',lbPCancel);const c=AC();"],
  ['Laboratorio: cancelar ronda (10.4.4.1)', 'laboratorio.js', " LBp={run:true,cnt:true,B:B,T:[],spb:spb,res:''};lbView();\n setTimeout(()=>{if(LBp&&LBp.run){LBp.cnt=false;const b=document.getElementById('lb-tap');if(b)b.textContent='¡Toca en cada pulso!'}},Math.max(0,(t0+4*spb-c.currentTime-.1)*1000));\n setTimeout(lbPEnd,(t0+20*spb-c.currentTime+spb*.6)*1000)}", " LBp={run:true,cnt:true,B:B,T:[],spb:spb,res:'',tm:[]};lbView();\n LBp.tm.push(setTimeout(()=>{if(LBp&&LBp.run){LBp.cnt=false;const b=document.getElementById('lb-tap');if(b)b.textContent='¡Toca en cada pulso!'}},Math.max(0,(t0+4*spb-c.currentTime-.1)*1000)));\n LBp.tm.push(setTimeout(lbPEnd,(t0+20*spb-c.currentTime+spb*.6)*1000))}\n/* AMA-EXP-10.4.4.1: abandonar una ronda activa la cancela sin registrar nada; las rondas terminadas se conservan */\nfunction lbPCancel(){if(!LBp||!LBp.run)return;LBp.tm.forEach(clearTimeout);AMA.metro.silenciar();LBp=null}"],
  ['Laboratorio: salida', 'laboratorio.js', "o.connect(g).connect(c.destination);o.start(t);o.stop(t+.07)}", "o.connect(g).connect(AMA.metro.salida());o.start(t);o.stop(t+.07)}"],
  ['Mástil', 'mastil.js', "function mlIntGo(root) { mlPara();", "function mlIntGo(root) { AMA.metro.empieza('mastil', () => { mlPara(); if (root.isConnected) mlMarca(root, -1, 'now'); }); mlPara();"],
  ['Rasgueo: escuchar', 'rasgueo.js', "function rgObs(root) { rgPara();", "function rgObs(root) { AMA.metro.empieza('rasgueo', () => { rgPara(); if (root.isConnected) rgVer(root, -1, -1, 'D'); }); rgPara();"],
  ['Rasgueo: tocar', 'rasgueo.js', "function rgInt(root) { rgPara();", "function rgInt(root) { AMA.metro.empieza('rasgueo', () => { rgPara(); if (root.isConnected) rgVer(root, -1, -1, 'D'); }); rgPara();"],
  ['Ritmo: escuchar', 'ritmo.js', "function rtObs(root) { rtPara();", "function rtObs(root) { AMA.metro.empieza('ritmo', () => { rtPara(); if (root.isConnected) rtVer(root, -1); }); rtPara();"],
  ['Ritmo: figura', 'ritmo.js', "function rtFig(root, j) { rtPara();", "function rtFig(root, j) { AMA.metro.empieza('ritmo', () => { rtPara(); if (root.isConnected) rtVer(root, -1); }); rtPara();"],
  ['Ritmo: tocar', 'ritmo.js', "function rtInt(root) { rtPara();", "function rtInt(root) { AMA.metro.empieza('ritmo', () => { rtPara(); if (root.isConnected) rtVer(root, -1); }); rtPara();"]
];
for (const [n, f, viejo, nuevo] of PASOS) {
  if (!t.includes(nuevo)) { if (t.split(viejo).length !== 2) throw new Error('Paso «' + n + '»: esperaba una sola definición original'); t = t.replace(viejo, nuevo); }
  if (FU === '--fuentes' && f) { const p = path.join(__dirname, f); let s = fs.readFileSync(p, 'utf8'); if (!s.includes(nuevo)) { if (s.split(viejo).length !== 2) throw new Error(f + ': no encuentro «' + n + '»'); fs.writeFileSync(p, s.replace(viejo, nuevo)); } }
}
fs.writeFileSync(OUT, t);
console.log('ok', OUT, PASOS.length + ' pasos');
