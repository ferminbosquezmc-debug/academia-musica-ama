/* ===== SMI-12 · AMA Audio Lab (nombre provisional) · 2026-12-03 =====
   Laboratorio de Audio Técnica: A Fundamentos · B Consola · C Procesadores · D Oído técnico · E Prueba de sonido.
   Todo el sonido se genera en el teléfono (Web Audio); no usa el micrófono ni envía datos.
   Seguridad (Fase 5): solo suena cuando el estudiante toca ▶; volumen moderado con control y silencio; limitador de seguridad
   al final de la cadena; se detiene solo a los 30 s, al cambiar de pantalla o al ocultar la página; el acople es simulado,
   corto y limitado. Los números son niveles digitales de la señal (dBFS), no el nivel real en la sala (dB SPL).
   Avance en S.alab (retos, oído y prueba de sonido). Reutiliza AC(), save(), S, chBox y el estilo de la plataforma. */
const AL={win:{},t:'gen',vol:40,mute:false,run:null,stopT:null,raf:0,hold:{},rms:{},last:0,buf:null,wb:null,ear:null,ps:null,fa:null,mx:null,pr:null,gn:null,fz:null,sat:null};
const alS=()=>{S.alab=S.alab||{};S.alab.r=S.alab.r||{};S.alab.d=S.alab.d||{};return S.alab};
const alRM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const alN=(x,d)=>(d==null?Math.round(x):x.toFixed(d)).toString().replace('.',',').replace('-','−');
const alDb=x=>x<=-60?'−∞':alN(x,1);
const alHz=f=>f>=1000?alN(f/1000,f%1000?1:0)+' kHz':alN(f)+' Hz';
const alG=db=>db<=-40?0:Math.pow(10,db/20);
const ALT=[['gen','A','🔊 Generador y formas de onda'],['fase','A','〰️ Fase y polaridad'],['mix','B','🎛️ Consola de 4 canales'],['sat','B','📈 Nivel, headroom y saturación'],
 ['eq','C','🎚️ Ecualizador'],['comp','C','🗜️ Compresor'],['lim','C','🧱 Limitador'],['gate','C','🚪 Compuerta (gate)'],['rev','C','🏛️ Reverberación'],['del','C','🔁 Delay (eco)'],
 ['oido','D','👂 Entrena el oído técnico'],['ps','E','🎤 Prueba de sonido guiada'],['falla','E','🔎 Encuentra la falla de señal'],['lista','E','📝 Arma la lista de canales']];
const ALGR={A:'A · Fundamentos del sonido',B:'B · Consola',C:'C · Procesadores',D:'D · Oído técnico',E:'E · Prueba de sonido'};
const ALCH=[['bat','Batería','🥁'],['baj','Bajo','🎸'],['tec','Teclado','🎹'],['voz','Voz','🎤']];

/* ---------- Motor y seguridad ---------- */
function alCtx(){const c=AC();if(c.state==='suspended')c.resume();
 if(!AL.bus||AL.bus.context!==c){AL.bus=c.createGain();AL.lis=c.createGain();AL.lis.gain.value=0;const L=AL.lim=c.createDynamicsCompressor();
  L.threshold.value=-10;L.knee.value=0;L.ratio.value=20;L.attack.value=.002;L.release.value=.15;AL.bus.connect(AL.lis).connect(L).connect(c.destination)}
 return c}
const alLis=()=>AL.mute?0:Math.pow(AL.vol/100,2)*.6;
function alVolSet(){if(!AL.lis)return;const c=AC();AL.lis.gain.setTargetAtTime(AL.run?alLis():0,c.currentTime,.03);
 document.querySelectorAll('[data-al-mute]').forEach(b=>{b.setAttribute('aria-pressed',AL.mute);b.textContent=AL.mute?'🔇 Silencio activado':'🔈 Silenciar'})}
function alPlay(id,build,secs,quiet){alStop();const c=alCtx(),r=build(c,AL.bus)||{};r.id=id;r.quiet=quiet;r.t0=performance.now();AL.run=r;AL.hold={};AL.rms={};AL.win={};
 const g=AL.lis.gain;g.cancelScheduledValues(c.currentTime);g.setValueAtTime(0,c.currentTime);g.linearRampToValueAtTime(alLis(),c.currentTime+.08);
 AL.stopT=setTimeout(()=>{const q=AL.run&&AL.run.quiet;alStop();if(!q)alSay('⏸️ Se detuvo solo para cuidar tus oídos. Toca ▶ para seguir.')},(secs||30)*1000);
 alLoop();alBtns()}
function alStop(){if(AL.stopT)clearTimeout(AL.stopT);AL.stopT=null;cancelAnimationFrame(AL.raf);if(!AL.run){alBtns();return}
 const r=AL.run;AL.run=null;try{const c=AC();AL.lis.gain.cancelScheduledValues(c.currentTime);AL.lis.gain.setTargetAtTime(0,c.currentTime,.02)}catch(e){}
 setTimeout(()=>{try{r.stop&&r.stop()}catch(e){}},150);alBtns()}
function alBtns(){document.querySelectorAll('[data-al-go]').forEach(b=>{const on=!!(AL.run&&AL.run.id===b.dataset.alGo);b.setAttribute('aria-pressed',on);
 b.textContent=on?'⏹ Detener':(b.dataset.lbl||'▶ Escuchar')})}
function alLoop(){cancelAnimationFrame(AL.raf);const slow=alRM();const f=t=>{if(!AL.run)return;const root=AL.root;
 if(!root||!root.isConnected||root.closest('[hidden]')){alStop();return}
 if(!slow||t-AL.last>250){AL.last=t;try{AL.run.tick&&AL.run.tick(root)}catch(e){}}AL.raf=requestAnimationFrame(f)};AL.raf=requestAnimationFrame(f)}
function alSay(m){document.querySelectorAll('.al-live').forEach(x=>x.textContent=m)}
function alPk(an){const a=AL.buf&&AL.buf.length===an.fftSize?AL.buf:(AL.buf=new Float32Array(an.fftSize));an.getFloatTimeDomainData(a);let m=0,s=0;
 for(let i=0;i<a.length;i++){const v=Math.abs(a[i]);if(v>m)m=v;s+=a[i]*a[i]}return [m>0?20*Math.log10(m):-120,s>0?10*Math.log10(s/a.length):-120]}
/* Retención de picos: 2 s fija y después baja 20 dB por segundo (como un medidor real) */
function alHold(k,db){const t=performance.now(),h=AL.hold[k];if(!h||db>=h.v){AL.hold[k]={v:db,t,l:t};return db}if(t-h.t>2000)h.v=Math.max(db,h.v-(t-h.l)*.02);h.l=t;return h.v}
/* Pico máximo de los últimos 4 s (para comprobar pasos y retos, sin depender del momento exacto) */
function alWin(k,db){const t=performance.now(),a=AL.win[k]=(AL.win[k]||[]).filter(x=>t-x[0]<4000);a.push([t,db])}
const alMax=k=>AL.win[k]&&AL.win[k].length?Math.max(...AL.win[k].map(x=>x[1])):-120;
const alSec=()=>AL.run&&AL.run.t0?(performance.now()-AL.run.t0)/1000:0;
const alSpan=k=>AL.win[k]&&AL.win[k].length?(performance.now()-AL.win[k][0][0])/1000:0;
function alAvg(k,db){const p=AL.rms[k];AL.rms[k]=p==null?db:p*.92+db*.08;return AL.rms[k]}
function alAn(c){const a=c.createAnalyser();a.fftSize=2048;a.smoothingTimeConstant=.6;return a}
function alMeter(root,k,db,show){const m=root.querySelector('[data-alm="'+k+'"]');if(!m)return;const w=Math.max(0,Math.min(100,(db+48)/48*100));
 const z=db>=-0.1?'cl':db>=-3?'hi':db>=-18?'ok':'lo';const i=m.querySelector('i');i.style.width=w+'%';i.className='al-'+z;
 m.querySelector('span').textContent=(show||alDb(db)+' dBFS')+' · '+({lo:'bajo',ok:'bien',hi:'muy alto',cl:'¡SATURA!'})[z]}
const alMeterH=(k,lbl)=>'<div class="al-mw"><small>'+lbl+'</small><div class="al-m" data-alm="'+k+'" role="img" aria-label="Medidor: '+lbl+'"><i></i><span>−∞ dBFS · bajo</span></div></div>';

/* ---------- Fuentes simuladas (sintéticas) ---------- */
function alWhite(c){if(!AL.wb||AL.wb.sampleRate!==c.sampleRate){const n=c.sampleRate,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;AL.wb=b}return AL.wb}
function alNoise(c,pink,lvl){const n=c.sampleRate*2,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let b0=0,b1=0,b2=0;
 for(let i=0;i<n;i++){const w=Math.random()*2-1;if(pink){b0=.99765*b0+w*.099;b1=.963*b1+w*.2965;b2=.57*b2+w*1.0526;d[i]=(b0+b1+b2+w*.1848)*.11}else d[i]=w*.3}
 const s=c.createBufferSource();s.buffer=b;s.loop=true;const g=c.createGain();g.gain.value=lvl==null?1:lvl;s.connect(g);s.start();return {out:g,stop:()=>{try{s.stop()}catch(e){}}}}
const ALBPM=92,ALMEL=[[392,1],[440,1],[392,1],[330,1],[349,1],[330,1],[294,2],[330,1],[392,1],[440,1],[523,1],[494,1],[440,1],[392,2]];
function alKick(c,d,t,v){const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.9*v,t+.004);g.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(g).connect(d);o.start(t);o.stop(t+.35)}
function alHit(c,d,t,v,hp,dur,f){const s=c.createBufferSource();s.buffer=alWhite(c);const fl=c.createBiquadFilter();fl.type=hp?'highpass':'bandpass';fl.frequency.value=f;fl.Q.value=hp?.7:1;
 const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.002);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(fl).connect(g).connect(d);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
function alTone(c,d,t,f,dur,v,type,flt){const o=c.createOscillator(),g=c.createGain();o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);
 g.gain.linearRampToValueAtTime(v,t+.01);g.gain.setValueAtTime(v,t+dur*.6);g.gain.exponentialRampToValueAtTime(.001,t+dur);let x=o;if(flt){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=flt;o.connect(fl);x=fl}
 x.connect(g).connect(d);o.start(t);o.stop(t+dur+.02)}
function alVoice(c,d,t,f,dur,v){const o=c.createOscillator(),lf=c.createOscillator(),lg=c.createGain(),g=c.createGain(),f1=c.createBiquadFilter(),f2=c.createBiquadFilter(),f3=c.createBiquadFilter(),m=c.createGain();
 o.type='sawtooth';o.frequency.value=f;lf.frequency.value=5.2;lg.gain.value=f*.012;lf.connect(lg).connect(o.frequency);
 f1.type='bandpass';f1.frequency.value=750;f1.Q.value=5;f2.type='bandpass';f2.frequency.value=1250;f2.Q.value=7;f3.type='bandpass';f3.frequency.value=2700;f3.Q.value=9;
 o.connect(f1);o.connect(f2);o.connect(f3);f1.connect(m);f2.connect(m);f3.connect(m);m.gain.value=2.4;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.06);g.gain.setValueAtTime(v,t+dur*.75);g.gain.linearRampToValueAtTime(0,t+dur);
 m.connect(g).connect(d);o.start(t);lf.start(t);o.stop(t+dur+.02);lf.stop(t+dur+.02)}
/* Banda: batería, bajo, teclado y voz, en compases de 4/4 (Do – Sol). o: {bat,baj,tec,voz} destinos; din: la voz alterna frases suaves y fuertes */
const ALLV={bat:.2,baj:.36,tec:.42,voz:.24};
function alBand(c,o0,din){const e=60/ALBPM/2,o={};Object.keys(o0).forEach(k=>{if(!o0[k])return;const g=c.createGain();g.gain.value=ALLV[k];g.connect(o0[k]);o[k]=g});let n=c.currentTime+.08,i=0,mi=0,mt=n;
 const T=setInterval(()=>{while(n<c.currentTime+.25){const s=i%16,bar=Math.floor(i/8)%2;
   if(o.bat){if(s===0||s===8||s===11)alKick(c,o.bat,n,1);if(s===4||s===12){alHit(c,o.bat,n,.55,0,.18,1800);alTone(c,o.bat,n,190,.08,.25,'triangle')}alHit(c,o.bat,n,s%2?.12:.2,1,.05,7000)}
   if(o.baj&&(s%8===0||s%8===3||s%8===6))alTone(c,o.baj,n,bar?49:65.4,e*1.6,.55,'triangle',900);
   if(o.tec&&s%4===2)(bar?[196,247,294]:[262,330,392]).forEach(f=>alTone(c,o.tec,n,f,e*1.7,.16,'triangle',2600));
   i++;n+=e}
  if(o.voz)while(mt<c.currentTime+.25){const[f,d]=ALMEL[mi%ALMEL.length],ph=Math.floor(mi/7)%2;alVoice(c,o.voz,mt,f,d*e*2*.95,din?(ph?.9:.22):.6);mt+=d*e*2;mi++}},40);
 return ()=>clearInterval(T)}
function alSrc(c,k,dest,din){if(k==='ruido')return alNoise(c,true,.9).out.connect(dest),null;const o={};if(k==='voz')o.voz=dest;else if(k==='bat')o.bat=dest;else{o.bat=o.baj=o.tec=o.voz=dest}return alBand(c,o,din)}

/* ---------- Controles comunes ---------- */
const alGet=k=>k.split('.').reduce((o,p)=>o&&o[p],AL);
function alSet(k,v){const p=k.split('.'),l=p.pop(),o=p.reduce((o,x)=>o[x],AL);o[l]=v}
const ALF={db:v=>v<=-40?'−∞ dB':(v>0?'+':'')+alN(v,1)+' dB',hz:v=>v<=20?'apagado':alHz(v),pan:v=>v===0?'centro':(v<0?'izq. ':'der. ')+alN(Math.abs(v)),
 ms:v=>alN(v)+' ms',deg:v=>alN(v)+'°',cm:v=>alN(v)+' cm',pc:v=>alN(v)+' %',s:v=>alN(v,1)+' s',rt:v=>alN(v,1)+':1',q:v=>alN(v,1),fq:v=>alHz(v),dbfs:v=>alN(v,1)+' dBFS'};
function alR(k,lbl,min,max,step,f){const v=alGet(k);return '<label class="al-r"><span>'+lbl+' <b data-alv="'+k+'">'+ALF[f](v)+'</b></span><input type="range" data-alk="'+k+'" data-alf="'+f+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" aria-valuetext="'+ALF[f](v)+'"></label>'}
const alGo=(id,lbl)=>'<button class="btn al-go" data-al-go="'+id+'" data-lbl="'+(lbl||'▶ Escuchar')+'" aria-pressed="false">'+(lbl||'▶ Escuchar')+'</button>';
const alAB=k=>'<div class="al-ab" role="group" aria-label="Comparar antes y después"><button class="btn'+(AL.pr.ab==='A'?'':' ghost')+'" data-al-ab="A" aria-pressed="'+(AL.pr.ab==='A')+'">Antes (sin procesar)</button><button class="btn'+(AL.pr.ab==='B'?'':' ghost')+'" data-al-ab="B" aria-pressed="'+(AL.pr.ab==='B')+'">Después (procesado)</button></div>';
const alLive='<p class="al-live mute" aria-live="polite"></p>';
const alNote=t=>'<p class="al-note">'+t+'</p>';
function alReto(id,txt){const ok=alS().r[id];return '<div class="al-reto'+(ok?' ok':'')+'"><b>🎯 Reto'+(ok?' logrado ✓':'')+'</b><p>'+txt+'</p><button class="btn ghost" data-al-reto="'+id+'">Comprobar mi reto</button><p class="al-rmsg" aria-live="polite"></p></div>'}
const ALRETO={};
function alRetoChk(id,b){const f=ALRETO[id],r=f?f():[false,'Este reto no está disponible.'],m=b.parentNode.querySelector('.al-rmsg');m.textContent=(r[0]?'✅ ':'🔁 ')+r[1];
 if(r[0]){alS().r[id]=1;save();b.parentNode.classList.add('ok');b.parentNode.querySelector('b').textContent='🎯 Reto logrado ✓'}}
const alRun=id=>!!(AL.run&&AL.run.id===id);

/* ---------- A1 · Generador ---------- */
AL.gn={w:'sine',f:440,a:-18};
const ALW=[['sine','Senoidal'],['triangle','Triangular'],['square','Cuadrada'],['sawtooth','Diente de sierra']];
const ALWH={sine:'Un solo componente: la frecuencia fundamental. Es el sonido más «puro».',triangle:'La fundamental y armónicos impares (3, 5, 7…) muy suaves: suena dulce.',
 square:'La fundamental y armónicos impares (3, 5, 7…) más fuertes: suena hueca, como un clarinete o un juego de video antiguo.',sawtooth:'La fundamental y todos los armónicos (2, 3, 4…): suena brillante, parecida a cuerdas o metales.'};
function alGenUI(){const g=AL.gn,lam=343/g.f;return '<div class="al-row">'+alGo('gen')+'</div>'+
 '<div class="al-ch-b" role="group" aria-label="Forma de onda">'+ALW.map(w=>'<button class="btn'+(g.w===w[0]?'':' ghost')+'" data-al-w="'+w[0]+'" aria-pressed="'+(g.w===w[0])+'">'+w[1]+'</button>').join('')+'</div>'+
 alR('gn.f','Frecuencia',55,4000,1,'fq')+'<div class="al-ch-b">'+[110,220,440,880,1000].map(f=>'<button class="btn ghost" data-al-f="'+f+'">'+alHz(f)+'</button>').join('')+'</div>'+
 alR('gn.a','Amplitud (nivel digital)',-40,-6,1,'dbfs')+
 '<canvas class="al-cv" data-alc="osc" role="img" aria-label="Osciloscopio: la forma de la onda en el tiempo"></canvas><small class="mute">Osciloscopio: la onda en el tiempo</small>'+
 '<canvas class="al-cv" data-alc="spec" role="img" aria-label="Espectro: la fundamental y sus armónicos"></canvas><small class="mute">Espectro: cada barra es una frecuencia (la fundamental a la izquierda)</small>'+
 '<div class="al-dat" data-al-dat="gen">'+alGenDat()+'</div>'+alNote('<b>Armónicos:</b> <span data-al-wh>'+ALWH[g.w]+'</span>')+
 alNote('La <b>frecuencia</b> decide si el sonido es grave o agudo (Hz); la <b>amplitud</b>, si es suave o fuerte. Aquí la amplitud está en <b>dBFS</b>: es el nivel digital de la señal, no el volumen real de la sala.')+
 alReto('gen1','Crea el LA una octava más grave que el de afinación (440 Hz), con onda senoidal. Escúchalo.')+alReto('gen2','Busca una forma de onda que tenga solo armónicos impares y escúchala.')}
function alGenDat(){const g=AL.gn;return 'Periodo: <b>'+alN(1000/g.f,2)+' ms</b> · Longitud de onda en el aire: <b>'+(343/g.f>=1?alN(343/g.f,2)+' m':alN(34300/g.f)+' cm')+'</b> (343 ÷ '+alN(g.f)+')'}
ALRETO.gen1=()=>[AL.gn.w==='sine'&&Math.abs(AL.gn.f-220)<=2&&alRun('gen'),AL.gn.w==='sine'&&Math.abs(AL.gn.f-220)<=2?(alRun('gen')?'¡Exacto! 440 ÷ 2 = 220 Hz: bajar una octava es dividir la frecuencia entre dos.':'La frecuencia está bien; toca ▶ Escuchar para oírlo.'):'Bajar una octava es dividir la frecuencia entre dos. Usa la onda senoidal.'];
ALRETO.gen2=()=>{const ok=['square','triangle'].includes(AL.gn.w)&&alRun('gen');return [ok,ok?'Así es: la '+(AL.gn.w==='square'?'cuadrada':'triangular')+' tiene solo armónicos impares. Míralo en el espectro.':'Mira el espectro de cada onda mientras suena: busca la que salta de una barra a la otra (3, 5, 7…).']};
function alGenPlay(){alPlay('gen',c=>{const o=c.createOscillator(),g=c.createGain(),an=alAn(c);o.type=AL.gn.w;o.frequency.value=AL.gn.f;g.gain.value=Math.pow(10,AL.gn.a/20)*(AL.gn.w==='square'?.7:AL.gn.w==='sawtooth'?.8:1);
 o.connect(g).connect(an).connect(AL.bus);o.start();const gn=AL.gn.n={o,g};
 return {stop:()=>{o.stop();if(AL.gn.n===gn)AL.gn.n=null},tick:r=>{alScope(r,an,AL.gn.f);alSpec(r,an)}}})}
function alGenSet(){const n=AL.gn.n;if(!n)return;const t=AC().currentTime;n.o.type=AL.gn.w;n.o.frequency.setTargetAtTime(AL.gn.f,t,.02);n.g.gain.setTargetAtTime(Math.pow(10,AL.gn.a/20)*(AL.gn.w==='square'?.7:AL.gn.w==='sawtooth'?.8:1),t,.03)}
function alCv(r,k){const cv=r.querySelector('[data-alc="'+k+'"]');if(!cv)return null;const w=cv.clientWidth||300,h=cv.clientHeight||120,d=Math.min(2,window.devicePixelRatio||1);
 if(cv.width!==Math.round(w*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
 x.strokeStyle='#3a3223';x.lineWidth=1;x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();return [x,w,h]}
function alScope(r,an,f){const q=alCv(r,'osc');if(!q)return;const[x,w,h]=q,a=new Float32Array(an.fftSize);an.getFloatTimeDomainData(a);
 let s=0;for(let i=1;i<a.length/2;i++)if(a[i-1]<0&&a[i]>=0){s=i;break}const span=Math.min(a.length-s,Math.round(AC().sampleRate/f*3));
 x.strokeStyle='#f2a31b';x.lineWidth=2;x.beginPath();for(let i=0;i<span;i++){const X=i/span*w,Y=h/2-a[s+i]*h*1.6;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}
function alSpec(r,an){const q=alCv(r,'spec');if(!q)return;const[x,w,h]=q,a=new Float32Array(an.frequencyBinCount);an.getFloatFrequencyData(a);const sr=AC().sampleRate,fmax=Math.min(8000,AL.gn.f*12);
 x.fillStyle='#ffc857';const n=Math.round(fmax/(sr/an.fftSize));for(let i=1;i<n;i++){const v=Math.max(0,(a[i]+100)/80);x.fillRect(i/n*w,h-v*h,Math.max(1,w/n-.5),v*h)}
 x.fillStyle='#c9bfa6';x.font='11px sans-serif';x.fillText('0',2,h-2);x.fillText(alHz(Math.round(fmax)),w-48,h-2)}

/* ---------- A2 · Fase y polaridad ---------- */
AL.fz={m:'dos',ph:0,pol:false,d:34,a:-3};
function alFzUI(){const z=AL.fz;return '<div class="al-ch-b" role="group" aria-label="Modo">'+[['dos','Dos señales iguales'],['mic','Dos micrófonos']].map(m=>'<button class="btn'+(z.m===m[0]?'':' ghost')+'" data-al-fm="'+m[0]+'" aria-pressed="'+(z.m===m[0])+'">'+m[1]+'</button>').join('')+'</div>'+
 '<div class="al-row">'+alGo('fase')+'</div>'+alMeterH('fz','Nivel de la suma')+(z.m==='dos'?
 alR('fz.ph','Desfase entre las dos señales',0,180,5,'deg')+'<button class="btn ghost" data-al-pol aria-pressed="'+z.pol+'">'+(z.pol?'⇅ Polaridad invertida (Ø)':'⇅ Invertir la polaridad de B (Ø)')+'</button>'+
 '<svg class="al-svg" data-al-fsvg viewBox="0 0 320 150" role="img" aria-label="Onda A, onda B y su suma">'+alFzSvg()+'</svg><div class="al-dat" data-al-dat="fz">'+alFzDat()+'</div>'+
 alNote('Dos ondas iguales <b>en fase</b> se suman: el nivel sube unos 6 dB. Con 180° de desfase, o con la <b>polaridad invertida</b>, una cancela a la otra. Por eso un cable con los pines 2 y 3 cruzados, o dos micrófonos mal ubicados, pueden «adelgazar» el sonido.')
 :alR('fz.d','Diferencia de distancia a la fuente',0,200,1,'cm')+alR('fz.a','Nivel del segundo micrófono',-12,0,1,'db')+
 '<svg class="al-svg" data-al-fsvg viewBox="0 0 320 150" role="img" aria-label="Respuesta en frecuencia de la suma de los dos micrófonos">'+alFzSvg()+'</svg><div class="al-dat" data-al-dat="fz">'+alFzDat()+'</div>'+
 alNote('Dos micrófonos captan la misma fuente con un pequeño retraso. Al sumarse, unas frecuencias se refuerzan y otras se cancelan (filtro de peine). Con el segundo micrófono más lejos y más bajo de nivel, el efecto es menor: por eso se usa la <b>regla 3:1</b>.'))+
 alReto('fz1','Logra la cancelación total con dos señales iguales.')}
function alFzDat(){const z=AL.fz;if(z.m==='dos'){const ph=(z.ph+(z.pol?180:0))*Math.PI/180,s=Math.abs(2*Math.cos(ph/2));return 'Suma: <b>'+(s<.01?'−∞ (cancelación total)':(s>=1?'+':'')+alN(20*Math.log10(s),1)+' dB')+'</b> respecto de una sola señal'}
 const dt=z.d/34300;return z.d?'Retraso: <b>'+alN(dt*1000,2)+' ms</b> · Primera cancelación cerca de <b>'+alHz(Math.round(1/(2*dt)))+'</b>':'Sin diferencia de distancia: las señales llegan juntas.'}
function alFzSvg(){const z=AL.fz;let s='';if(z.m==='dos'){const ph=(z.ph+(z.pol?180:0))*Math.PI/180,P=(fn,y0,col,lab)=>{let d='';for(let i=0;i<=160;i++){const X=40+i*1.75,Y=y0-fn(i/160*4*Math.PI)*14;d+=(i?'L':'M')+X.toFixed(1)+' '+Y.toFixed(1)}return '<text x="4" y="'+(y0+4)+'" fill="#c9bfa6" font-size="11">'+lab+'</text><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2"/>'};
  s=P(Math.sin,22,'#f2a31b','A')+P(t=>Math.sin(t+ph),66,'#6fb1ff','B')+P(t=>(Math.sin(t)+Math.sin(t+ph))/1.4,116,'#5fbf7a','A+B')}
 else{const dt=z.d/34300,a=Math.pow(10,z.a/20);let d='';for(let i=0;i<=300;i++){const f=20*Math.pow(1000,i/300),re=1+a*Math.cos(2*Math.PI*f*dt),im=a*Math.sin(2*Math.PI*f*dt),m=Math.sqrt(re*re+im*im)/(1+a),db=Math.max(-30,20*Math.log10(m+1e-6));d+=(i?'L':'M')+(10+i).toFixed(1)+' '+(20-db*3.8).toFixed(1)}
  s='<path d="M10 20H310" stroke="#3a3223"/><text x="12" y="14" fill="#c9bfa6" font-size="10">0 dB</text><text x="12" y="146" fill="#c9bfa6" font-size="10">20 Hz</text><text x="270" y="146" fill="#c9bfa6" font-size="10">20 kHz</text><path d="'+d+'" fill="none" stroke="#f2a31b" stroke-width="2"/>'}
 return s}
ALRETO.fz1=()=>{const z=AL.fz,ok=z.m==='dos'&&((z.pol&&z.ph===0)||(!z.pol&&z.ph===180));return [ok&&alRun('fase'),ok?(alRun('fase')?'¡Silencio! Las dos ondas se anulan: '+(z.pol?'misma onda con la polaridad invertida.':'180° de desfase.'):'Así se cancela; toca ▶ Escuchar para comprobarlo.'):'Prueba invertir la polaridad de B con el desfase en 0°, o lleva el desfase a 180°.']};
function alFzPlay(){alPlay('fase',c=>{const z=AL.fz,out=c.createGain(),an=alAn(c);out.connect(an).connect(AL.bus);let st;
 if(z.m==='dos'){const f=220,o=c.createOscillator();o.frequency.value=f;const a=c.createGain(),b=c.createGain(),dl=c.createDelay(.1);a.gain.value=.12;b.gain.value=AL.fz.pol?-.12:.12;dl.delayTime.value=AL.fz.ph/360/f;o.connect(a).connect(out);o.connect(dl).connect(b).connect(out);o.start();
  const set=()=>{dl.delayTime.setTargetAtTime(AL.fz.ph/360/f,c.currentTime,.01);b.gain.setTargetAtTime(AL.fz.pol?-.12:.12,c.currentTime,.01)};set();AL.fz.set=set;st=()=>o.stop()}
 else{const n=alNoise(c,true,.5),dl=c.createDelay(.1),b=c.createGain();dl.delayTime.value=AL.fz.d/34300;b.gain.value=Math.pow(10,AL.fz.a/20);n.out.connect(out);n.out.connect(dl).connect(b).connect(out);out.gain.value=.6;
  const set=()=>{dl.delayTime.setTargetAtTime(AL.fz.d/34300,c.currentTime,.01);b.gain.setTargetAtTime(Math.pow(10,AL.fz.a/20),c.currentTime,.01)};set();AL.fz.set=set;st=n.stop}
 const fs=AL.fz.set;return {stop:()=>{st();if(AL.fz.set===fs)AL.fz.set=null},tick:r=>{const[p]=alPk(an);alMeter(r,'fz',alHold('fz',p))}}})}

/* ---------- B · Consola (mezcla, monitor, prueba de sonido) ---------- */
function alMxReset(o){o=o||{};AL.mx={ch:ALCH.map((c,i)=>({k:c[0],n:c[1],em:c[2],trim:0,hp:20,mute:false,solo:false,pan:[-20,0,25,0][i],fad:-6,aux:-12})),mf:0,lis:o.lis||'main',rum:false,ring:0,ids:!!o.ids}}
function alMxUI(o){o=o||{};const M=AL.mx;
 return '<div class="al-row">'+alGo(o.id||'mix')+'<div class="al-ch-b" role="group" aria-label="Qué escuchas"><button class="btn'+(M.lis==='main'?'':' ghost')+'" data-al-lis="main" aria-pressed="'+(M.lis==='main')+'">🔊 Principal (sala)</button><button class="btn'+(M.lis==='mon'?'':' ghost')+'" data-al-lis="mon" aria-pressed="'+(M.lis==='mon')+'">🎧 Monitor</button></div></div>'+
 '<div class="al-mx">'+M.ch.map((c,i)=>'<div class="al-ch card sub"><div class="al-chh"><b>'+(M.ids?'Canal '+(i+1)+' · ❓':c.em+' '+c.n)+'</b><small class="mute">'+(M.ids?'':'Canal '+(i+1))+'</small></div>'+
  alMeterH('in'+i,'Entrada (antes del fader)')+alR('mx.ch.'+i+'.trim','Ganancia',-24,24,1,'db')+(o.hp?alR('mx.ch.'+i+'.hp','Filtro pasa altos',20,300,5,'hz'):'')+
  (o.pan===false?'':alR('mx.ch.'+i+'.pan','Paneo',-100,100,5,'pan'))+alR('mx.ch.'+i+'.fad','Fader',-40,10,1,'db')+alR('mx.ch.'+i+'.aux','Envío al monitor',-40,10,1,'db')+
  '<div class="al-ch-b"><button class="btn'+(c.mute?'':' ghost')+'" data-al-mu="'+i+'" aria-pressed="'+c.mute+'">'+(c.mute?'🔇 Mute activo':'Mute')+'</button><button class="btn'+(c.solo?'':' ghost')+'" data-al-so="'+i+'" aria-pressed="'+c.solo+'">'+(c.solo?'🎧 Solo activo':'Solo')+'</button></div></div>').join('')+
 '<div class="al-ch card sub al-master"><div class="al-chh"><b>🎚️ Salida principal</b></div>'+alMeterH('main','Principal (máster)')+alR('mx.mf','Fader máster',-20,10,1,'db')+
  '<p class="al-dat" data-al-dat="hr">Margen (headroom): —</p>'+alMeterH('mon','Mezcla de monitor')+'</div></div>'}
function alMxBuild(c){const M=AL.mx,N={ch:[]};N.main=c.createGain();N.mon=c.createGain();N.mf=c.createGain();N.pre=alAn(c);N.clip=c.createWaveShaper();N.clip.curve=new Float32Array([-1,1]);
 N.ma=alAn(c);N.mona=alAn(c);N.lm=c.createGain();N.lo=c.createGain();N.monclip=c.createWaveShaper();N.monclip.curve=new Float32Array([-1,1]);
 N.main.connect(N.mf).connect(N.pre).connect(N.clip).connect(N.ma).connect(N.lm).connect(AL.bus);N.mon.connect(N.monclip).connect(N.mona).connect(N.lo).connect(AL.bus);
 const outs={};M.ch.forEach((ch,i)=>{const n={in:c.createGain(),hp:c.createBiquadFilter(),ia:alAn(c),mu:c.createGain(),pan:c.createStereoPanner?c.createStereoPanner():c.createGain(),fad:c.createGain(),pa:alAn(c),aux:c.createGain()};
  n.hp.type='highpass';n.in.connect(n.hp);n.hp.connect(n.ia);n.hp.connect(n.mu);n.mu.connect(n.pan).connect(n.fad);n.fad.connect(n.pa);n.fad.connect(N.main);n.mu.connect(n.aux).connect(N.mon);N.ch.push(n);outs[ch.k]=n.in});
 const st=[alBand(c,outs)];
 const vz=M.ch.findIndex(x=>x.k==='voz');if(M.rum&&vz>=0){const o=c.createOscillator(),g=c.createGain(),nz=alNoise(c,false,.0),lp=c.createBiquadFilter();o.frequency.value=50;g.gain.value=.16;lp.type='lowpass';lp.frequency.value=90;
  nz.out.gain.value=.5;nz.out.connect(lp).connect(g);o.connect(g).connect(N.ch[vz].in);o.start();st.push(()=>{o.stop();nz.stop()})}
 N.ring=c.createOscillator();N.ring.frequency.value=2500;N.rg=c.createGain();N.rg.gain.value=0;N.ring.connect(N.rg);N.rg.connect(N.main);N.rg.connect(N.mon);N.ring.start();st.push(()=>N.ring.stop());
 AL.mx.N=N;alMxSet();return {stop:()=>{st.forEach(f=>f());if(AL.mx&&AL.mx.N===N)AL.mx.N=null},tick:alMxTick}}
function alMxSet(){const M=AL.mx,N=M.N;if(!N)return;if(AL.win)delete AL.win.main;const t=AC().currentTime,so=M.ch.some(x=>x.solo);
 M.ch.forEach((ch,i)=>{const n=N.ch[i],T=(p,v)=>p.setTargetAtTime(v,t,.03);T(n.in.gain,Math.pow(10,ch.trim/20));n.hp.frequency.setTargetAtTime(Math.max(10,ch.hp<=20?10:ch.hp),t,.03);
  T(n.mu.gain,ch.mute||(so&&!ch.solo)?0:1);if(n.pan.pan)T(n.pan.pan,ch.pan/100);T(n.fad.gain,alG(ch.fad));T(n.aux.gain,alG(ch.aux))});
 N.mf.gain.setTargetAtTime(Math.pow(10,M.mf/20),t,.03);N.lm.gain.setTargetAtTime(M.lis==='main'?1:0,t,.03);N.lo.gain.setTargetAtTime(M.lis==='mon'?1:0,t,.03)}
function alMxTick(r){const M=AL.mx,N=M.N;if(!N)return;N.ch.forEach((n,i)=>{const[p]=alPk(n.ia);alWin('in'+i,p);alMeter(r,'in'+i,alHold('in'+i,p));const[pp,rm]=alPk(n.pa);alHold('po'+i,pp);alAvg('po'+i,rm)});
 const[mp,mr]=alPk(N.pre),h=alHold('main',mp);alWin('main',mp);alAvg('main',mr);alMeter(r,'main',h,(h>0?'+':'')+alDb(h)+' dBFS');const[op]=alPk(N.mona);alMeter(r,'mon',alHold('mon',op));
 const d=r.querySelector('[data-al-dat="hr"]');if(d)d.innerHTML=h>=-0.1?'⚠️ <b>Saturación:</b> la señal pasa 0 dBFS y se recorta. Baja el fader máster o las ganancias.':'Margen (headroom) hasta 0 dBFS: <b>'+(h<=-60?'—':alN(-h,1)+' dB')+'</b>';
 if(AL.ps&&AL.ps.tick)AL.ps.tick(r)}
function alMixUIfull(){return alMxUI({hp:true})+alNote('Cada canal se lee de arriba hacia abajo: <b>ganancia</b> (con el medidor de entrada en amarillo, nunca en rojo), filtro, <b>paneo</b>, <b>fader</b> y <b>envío al monitor</b>. El envío al monitor sale antes del fader (pre-fader): si bajas un fader, la mezcla del músico no cambia. Las fuentes son simuladas.')+
 alReto('mix1','Haz una mezcla con la voz por encima de los instrumentos y la salida principal sin saturar (picos entre −12 y −3 dBFS).')}
ALRETO.mix1=()=>{if(!alRun('mix'))return [false,'Toca ▶ Escuchar y ajusta mientras suena.'];const r=alMixOk();return r};
function alMixOk(){const M=AL.mx,v=M.ch.findIndex(x=>x.k==='voz'),rv=AL.rms['po'+v],h=alMax('main');if(alSpan('main')<3)return [false,'Escucha unos segundos más antes de comprobar (después de cada cambio).'];
 const otros=M.ch.map((x,i)=>i===v?-120:AL.rms['po'+i]==null?-120:AL.rms['po'+i]);if(rv==null)return [false,'Espera un momento a que suene la voz.'];
 if(h>-3)return [false,'La salida principal está muy alta: deja los picos por debajo de −3 dBFS.'];if(h<-12)return [false,'La mezcla está muy baja: los picos deben llegar a −12 dBFS o más.'];
 if(rv<Math.max(...otros)+1)return [false,'La voz todavía no está por encima de los instrumentos. Sube su fader o baja los demás.'];return [true,'La voz está al frente y la mezcla tiene margen sin saturar.']}

/* ---------- B2 · Nivel, headroom y saturación (grabación) ---------- */
AL.sat={g:6};
function alSatUI(){return '<div class="al-row">'+alGo('sat')+'</div>'+alR('sat.g','Nivel de grabación',-24,24,1,'db')+alMeterH('sat','Nivel de la grabación (pico)')+'<p class="al-dat" data-al-dat="sat">—</p>'+
 alNote('En digital, el máximo es <b>0 dBFS</b>: lo que pasa de ahí se recorta y suena distorsionado, y no se puede arreglar después. Para grabar, deja los picos cerca de <b>−6 dBFS</b>: es el margen (headroom) para los momentos fuertes. Este medidor muestra niveles digitales, no el volumen de la sala.')+
 alReto('sat1','Ajusta el nivel para que los picos queden entre −9 y −3 dBFS durante 5 segundos, sin saturar.')}
function alSatPlay(){AL.sat.ok=0;AL.sat.t0=performance.now();AL.sat.clip=0;alPlay('sat',c=>{const g=c.createGain(),pre=alAn(c),cl=c.createWaveShaper(),post=c.createGain();cl.curve=new Float32Array([-1,1]);post.gain.value=.5;
 const st=alBand(c,{bat:g,baj:g,tec:g,voz:g});g.connect(pre).connect(cl).connect(post).connect(AL.bus);AL.sat.n=g;alSatSet();
 return {stop:()=>{st();if(AL.sat.n===g)AL.sat.n=null},tick:r=>{const[p]=alPk(pre),h=alHold('sat',p);alMeter(r,'sat',h,(h>0?'+':'')+alDb(h)+' dBFS');if(p>=0)AL.sat.clip=performance.now();
  const ok=h>=-9&&h<=-3&&performance.now()-AL.sat.clip>5000;if(!ok)AL.sat.t0=performance.now();const d=r.querySelector('[data-al-dat="sat"]');
  if(d)d.innerHTML=h>=0?'⚠️ <b>Saturación:</b> se recortan los picos (+'+alN(h,1)+' dB sobre el máximo).':'Margen hasta 0 dBFS: <b>'+alN(-h,1)+' dB</b>'+(ok?' · ✅ dentro del objetivo ('+alN((performance.now()-AL.sat.t0)/1000,0)+' s)':'')}}},40)}
function alSatSet(){if(AL.sat.n)AL.sat.n.gain.setTargetAtTime(Math.pow(10,(AL.sat.g-6)/20)*.9,AC().currentTime,.03)}
ALRETO.sat1=()=>{if(!alRun('sat'))return [false,'Toca ▶ Escuchar y ajusta mientras suena.'];const s=(performance.now()-AL.sat.t0)/1000;return s>=5?[true,'Picos cerca de −6 dBFS: margen suficiente y grabación limpia.']:[false,'Todavía no: mantén los picos entre −9 y −3 dBFS, sin saturar, durante 5 segundos.']};

/* ---------- C · Procesadores ---------- */
AL.pr={src:'voz',ab:'B',hp:20,f:1000,g:0,q:1.4,thr:-24,rat:4,att:10,rel:200,mk:0,lth:-12,gth:-60,grel:150,rt:1.6,rmix:35,dt:320,dfb:30,dmix:30};
const ALPRT={eq:['voz','Ecualizador: pasa altos y una banda paramétrica'],comp:['voz','Compresor: empareja las partes suaves y fuertes'],lim:['banda','Limitador: un techo para los picos'],gate:['bat','Compuerta: se cierra cuando no hay señal'],rev:['voz','Reverberación: el sonido en una sala'],del:['voz','Delay: repeticiones o eco']};
function alPrUI(t){const P=AL.pr,src=[['voz','🎤 Voz'],['bat','🥁 Batería'],['banda','🎶 Banda']];
 let h='<div class="al-ch-b" role="group" aria-label="Fuente">'+src.map(s=>'<button class="btn'+(P.src===s[0]?'':' ghost')+'" data-al-src="'+s[0]+'" aria-pressed="'+(P.src===s[0])+'">'+s[1]+'</button>').join('')+'</div><div class="al-row">'+alGo(t)+'</div>'+alAB()+alMeterH('pin','Entrada')+alMeterH('pout','Salida');
 if(t==='eq')h+=alR('pr.hp','Pasa altos',20,300,5,'hz')+alR('pr.f','Frecuencia de la banda',60,12000,10,'fq')+alR('pr.g','Realce o recorte',-12,12,1,'db')+alR('pr.q','Ancho (Q): menor = más ancho',.3,8,.1,'q')+'<svg class="al-svg" data-al-psvg viewBox="0 0 320 150" role="img" aria-label="Curva del ecualizador">'+alEqSvg()+'</svg>'+
  alNote('El <b>pasa altos</b> limpia graves que no sirven (en voces, unos 80 a 120 Hz). Una banda <b>paramétrica</b> sube o baja una zona: frecuencia, ganancia y ancho (Q). Empieza con cambios pequeños, de 2 a 4 dB; con mucho realce en una banda estrecha aparecen acoples.')+alReto('eq1','La voz tiene graves que no sirven: activa el pasa altos entre 80 y 120 Hz y compara antes y después.');
 if(t==='comp')h+=alR('pr.thr','Umbral',-50,0,1,'db')+alR('pr.rat','Proporción',1,20,.5,'rt')+alR('pr.att','Ataque',1,100,1,'ms')+alR('pr.rel','Relajación',50,1000,10,'ms')+alR('pr.mk','Compensación (makeup)',0,18,1,'db')+alMeterH('gr','Reducción de ganancia')+'<svg class="al-svg" data-al-psvg viewBox="0 0 320 150" role="img" aria-label="Curva del compresor: entrada contra salida">'+alCmpSvg()+'</svg>'+
  alNote('Cuando la señal pasa el <b>umbral</b>, el compresor la baja según la <b>proporción</b>: con 4:1, por cada 4 dB que pasan, sale 1 dB. En voces en vivo, unos 3 a 6 dB de reducción en las partes fuertes suelen bastar; más de 12 dB aplasta la voz. Aquí la voz alterna frases suaves y fuertes.')+alReto('comp1','Ajusta el compresor para que la voz tenga entre 3 y 6 dB de reducción en las partes fuertes.');
 if(t==='lim')h+=alR('pr.lth','Umbral del limitador',-30,0,1,'db')+alMeterH('gr','Reducción de ganancia')+'<svg class="al-svg" data-al-psvg viewBox="0 0 320 150" role="img" aria-label="Curva del limitador">'+alCmpSvg(1)+'</svg>'+
  alNote('Un <b>limitador</b> es un compresor con una proporción muy alta: casi nada pasa del umbral. Protege la salida (por ejemplo, la transmisión o la grabación) de los picos inesperados. Úsalo como red de seguridad, no para subir el volumen: si trabaja todo el tiempo, el sonido se aplasta. Este limitador es una simulación aproximada.')+alReto('lim1','Haz que los picos de salida no pasen de −6 dBFS con el limitador trabajando solo en los golpes más fuertes (reducción menor de 8 dB).');
 if(t==='gate')h+=alR('pr.gth','Umbral de la compuerta',-70,-10,1,'db')+alR('pr.grel','Cierre (relajación)',20,600,10,'ms')+'<p class="al-dat"><span class="al-led" data-al-gled>Compuerta: —</span></p>'+
  alNote('La <b>compuerta</b> deja pasar la señal solo cuando supera el umbral. Entre golpes se cierra y quita el ruido del escenario o el sonido de otros instrumentos. Si el umbral está muy alto, corta los golpes suaves; si está muy bajo, no se cierra. Aquí la batería tiene un ruido de fondo simulado.')+alReto('gate1','Ajusta el umbral para que la compuerta se cierre entre los golpes (sin ruido) y se abra en cada golpe.');
 if(t==='rev')h+=alR('pr.rt','Tiempo de reverberación',.3,4,.1,'s')+alR('pr.rmix','Cantidad de efecto',0,100,5,'pc')+'<svg class="al-svg" data-al-psvg viewBox="0 0 320 150" role="img" aria-label="Cómo se apaga el sonido en la sala">'+alRevSvg()+'</svg>'+
  alNote('Después del sonido directo llegan las <b>reflexiones</b> de paredes, techo y piso. El <b>tiempo de reverberación</b> es lo que tarda el sonido en apagarse (60 dB). Una sala con mucha reverberación suena grande, pero las palabras se mezclan y se entienden menos. La curva es una simulación.')+alReto('rev1','Compara una sala de 3 segundos con una de 0,8 segundos (cantidad de efecto en 60 % o más) y responde: ¿en cuál se entienden mejor las palabras?');
 if(t==='del')h+=alR('pr.dt','Tiempo de retardo',20,800,10,'ms')+alR('pr.dfb','Repeticiones (realimentación)',0,60,5,'pc')+alR('pr.dmix','Cantidad de efecto',0,100,5,'pc')+'<svg class="al-svg" data-al-psvg viewBox="0 0 320 150" role="img" aria-label="Repeticiones del delay en el tiempo">'+alDelSvg()+'</svg>'+
  alNote('El <b>delay</b> repite el sonido después de un tiempo. Un delay corto (menos de unos 100 ms) engorda el sonido; uno largo, ajustado al tempo, se oye como eco. Las repeticiones se controlan con la realimentación; aquí está limitada para que no crezca sin control.')+alReto('del1','Ajusta un delay corto (menos de 100 ms), con algo de efecto (20 % o más), que engorde la voz sin oírse como eco.');
 return h}
function alBq(ty,f0,g,Q,f){const sr=48000,w0=2*Math.PI*f0/sr,al=Math.sin(w0)/(2*Q),cw=Math.cos(w0);let b0,b1,b2,a0,a1,a2;
 if(ty==='hp'){b0=(1+cw)/2;b1=-(1+cw);b2=b0;a0=1+al;a1=-2*cw;a2=1-al}else{const A=Math.pow(10,g/40);b0=1+al*A;b1=-2*cw;b2=1-al*A;a0=1+al/A;a1=-2*cw;a2=1-al/A}
 const w=2*Math.PI*f/sr,c1=Math.cos(w),s1=Math.sin(w),c2=Math.cos(2*w),s2=Math.sin(2*w),nr=b0+b1*c1+b2*c2,ni=-(b1*s1+b2*s2),dr=a0+a1*c1+a2*c2,di=-(a1*s1+a2*s2);return Math.sqrt((nr*nr+ni*ni)/(dr*dr+di*di))}
function alEqSvg(){const P=AL.pr,N=300;let d='';for(let i=0;i<N;i++){const f=20*Math.pow(1000,i/(N-1)),m=(P.hp<=20?1:alBq('hp',P.hp,0,.7071,f))*alBq('pk',P.f,P.g,P.q,f),db=Math.max(-24,Math.min(15,20*Math.log10(m+1e-9)));d+=(i?'L':'M')+(10+i).toFixed(1)+' '+(60-db*3.6).toFixed(1)}
 return '<path d="M10 60H310" stroke="#3a3223"/>'+[[100,'100'],[1000,'1 k'],[10000,'10 k']].map(f=>{const x=10+Math.log10(f[0]/20)/3*299;return '<path d="M'+x+' 10V140" stroke="#2a2619"/><text x="'+(x+2)+'" y="146" fill="#c9bfa6" font-size="10">'+f[1]+'</text>'}).join('')+'<text x="12" y="56" fill="#c9bfa6" font-size="10">0 dB</text><path d="'+d+'" fill="none" stroke="#f2a31b" stroke-width="2.5"/>'}
function alCmpSvg(lim){const P=AL.pr,thr=lim?P.lth:P.thr,r=lim?20:P.rat,mk=lim?0:P.mk,X=v=>20+(v+60)/60*280,Y=v=>140-(v+60)/60*130;let d='';
 for(let v=-60;v<=0;v+=1){const o=(v<thr?v:thr+(v-thr)/r)+mk;d+=(v>-60?'L':'M')+X(v).toFixed(1)+' '+Y(Math.min(6,o)).toFixed(1)}
 return '<path d="M'+X(-60)+' '+Y(-60)+'L'+X(0)+' '+Y(0)+'" stroke="#3a3223" stroke-dasharray="4 4"/><path d="M'+X(thr)+' 10V140" stroke="#6fb1ff" stroke-dasharray="3 3"/><text x="'+(X(thr)+3)+'" y="20" fill="#6fb1ff" font-size="10">umbral</text><text x="22" y="20" fill="#c9bfa6" font-size="10">salida</text><text x="250" y="146" fill="#c9bfa6" font-size="10">entrada</text><path d="'+d+'" fill="none" stroke="#f2a31b" stroke-width="2.5"/>'}
function alRevSvg(){const P=AL.pr;let d='',r='';for(let i=0;i<=280;i++){const t=i/280*4,db=Math.max(-60,-60*t/P.rt);d+=(i?'L':'M')+(30+i)+' '+(20-db*2).toFixed(1)}
 for(let k=1;k<26;k++){const t=.01+k*k*.004;if(t>4)break;const db=-60*t/P.rt;if(db>-60)r+='<path d="M'+(30+t/4*280).toFixed(1)+' 140V'+(20-db*2).toFixed(1)+'" stroke="#6fb1ff" stroke-width="1"/>'}
 return '<path d="M30 20V140" stroke="#f2a31b" stroke-width="3"/>'+r+'<path d="'+d+'" fill="none" stroke="#f2a31b" stroke-width="2"/><text x="34" y="16" fill="#c9bfa6" font-size="10">sonido directo y reflexiones</text><text x="250" y="146" fill="#c9bfa6" font-size="10">4 s</text><text x="34" y="146" fill="#c9bfa6" font-size="10">0</text>'}
function alDelSvg(){const P=AL.pr;let s='<path d="M20 140H310" stroke="#3a3223"/><path d="M24 140V20" stroke="#f2a31b" stroke-width="4"/>';let a=P.dmix/100,t=0;
 for(let k=1;k<12;k++){t+=P.dt;if(t>2000)break;const x=24+t/2000*280;s+='<path d="M'+x.toFixed(1)+' 140V'+(140-120*a).toFixed(1)+'" stroke="#6fb1ff" stroke-width="3"/>';a*=P.dfb/100;if(a<.02)break}
 return s+'<text x="26" y="16" fill="#c9bfa6" font-size="10">original</text><text x="268" y="146" fill="#c9bfa6" font-size="10">2 s</text>'}
function alIR(c,T){const n=Math.round(c.sampleRate*Math.min(4.5,T*1.1)),b=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-6.91*i/c.sampleRate/T)}return b}
function alPrPlay(t){alPlay(t,c=>{const P=AL.pr,src=c.createGain(),dry=c.createGain(),wet=c.createGain(),out=c.createGain(),ia=alAn(c),oa=alAn(c),st=[],n={};
 src.connect(ia);src.connect(dry).connect(out);wet.connect(out);out.connect(oa).connect(AL.bus);
 const s=alSrc(c,t==='gate'?'bat':P.src,src,t==='comp'||t==='lim');if(s)st.push(s);
 if(t==='gate'){const nz=alNoise(c,false,.025);nz.out.connect(src);st.push(nz.stop)}
 if(t==='eq'){n.hp=c.createBiquadFilter();n.hp.type='highpass';n.pk=c.createBiquadFilter();n.pk.type='peaking';src.connect(n.hp).connect(n.pk).connect(wet);
  if(P.src==='voz'){const o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.frequency.value=55;lp.type='lowpass';lp.frequency.value=100;g.gain.value=.12;o.connect(lp).connect(g).connect(src);o.start();st.push(()=>o.stop())}}
 if(t==='comp'||t==='lim'){n.c=c.createDynamicsCompressor();n.mk=c.createGain();src.connect(n.c).connect(n.mk).connect(wet)}
 if(t==='gate'){n.g=c.createGain();src.connect(n.g).connect(wet);n.open=0;n.last=0;n.hist=[]}
 if(t==='rev'){n.cv=c.createConvolver();n.cv.buffer=alIR(c,P.rt);n.cv.T=P.rt;n.rm=c.createGain();n.dr=c.createGain();src.connect(n.dr).connect(wet);src.connect(n.cv).connect(n.rm).connect(wet)}
 if(t==='del'){n.d=c.createDelay(1);n.fb=c.createGain();n.dm=c.createGain();n.dr=c.createGain();src.connect(n.dr).connect(wet);src.connect(n.d);n.d.connect(n.fb).connect(n.d);n.d.connect(n.dm).connect(wet)}
 AL.pr.n=n;AL.pr.w={dry,wet};AL.pr.t=t;AL.pr.grh=[];alPrSet();
 return {stop:()=>{st.forEach(f=>f());if(AL.pr.n===n)AL.pr.n=null},tick:r=>{const[ip]=alPk(ia),[op]=alPk(oa);alMeter(r,'pin',alHold('pin',ip));alMeter(r,'pout',alHold('pout',op));
  if(n.c){const g=-n.c.reduction;AL.pr.grh.push([performance.now(),g]);AL.pr.grh=AL.pr.grh.filter(x=>performance.now()-x[0]<3000);alMeter(r,'gr',-48+g*4,alN(g,1)+' dB de reducción')}
  if(n.g){const[,rm]=alPk(ia),now=performance.now(),on=rm>AL.pr.gth;if(on)n.last=now;const op2=now-n.last<AL.pr.grel;if(op2!==n.open){n.open=op2;n.g.gain.setTargetAtTime(op2?1:.01,AC().currentTime,op2?.002:AL.pr.grel/3000)}
   n.hist.push([now,op2]);n.hist=n.hist.filter(x=>now-x[0]<3000);const l=r.querySelector('[data-al-gled]');if(l){l.textContent=(op2?'🟢 Compuerta abierta':'⚫ Compuerta cerrada')+' · entrada '+alDb(rm)+' dB (promedio) · umbral '+alN(AL.pr.gth)+' dB';l.className='al-led '+(op2?'on':'')}}}}})}
function alPrSet(){const P=AL.pr,n=P.n;if(!n)return;const c=AC(),t=c.currentTime,T=(p,v)=>p.setTargetAtTime(v,t,.03);T(P.w.dry.gain,P.ab==='A'?1:0);T(P.w.wet.gain,P.ab==='B'?1:0);
 if(n.hp){T(n.hp.frequency,P.hp<=20?10:P.hp);T(n.pk.frequency,P.f);T(n.pk.gain,P.g);T(n.pk.Q,P.q)}
 if(n.c){const lim=P.t==='lim';T(n.c.threshold,lim?P.lth:P.thr);n.c.knee.value=lim?0:6;T(n.c.ratio,lim?20:P.rat);T(n.c.attack,lim?.001:P.att/1000);T(n.c.release,lim?.05:P.rel/1000);T(n.mk.gain,lim?1:Math.pow(10,P.mk/20))}
 if(n.cv){T(n.rm.gain,P.rmix/100*.6);T(n.dr.gain,1-P.rmix/200)}
 if(n.d){T(n.d.delayTime,P.dt/1000);T(n.fb.gain,Math.min(.6,P.dfb/100));T(n.dm.gain,P.dmix/100);T(n.dr.gain,1)}}
function alRevIR(){const n=AL.pr.n;if(n&&n.cv&&n.cv.T!==AL.pr.rt){n.cv.buffer=alIR(AC(),AL.pr.rt);n.cv.T=AL.pr.rt}}
ALRETO.eq1=()=>{const P=AL.pr,ok=P.hp>=80&&P.hp<=120;return [ok&&alRun('eq'),ok?(alRun('eq')?'Bien: el pasa altos quita el retumbe sin quitarle cuerpo a la voz. Compara con «Antes».':'El ajuste está bien; toca ▶ Escuchar para compararlo.'):(P.hp<80?'Sube el pasa altos: todavía deja pasar el retumbe.':'Está muy alto: la voz pierde cuerpo. Bájalo a 80–120 Hz.')]};
ALRETO.comp1=()=>{if(!alRun('comp')||AL.pr.ab!=='B'||AL.pr.src!=='voz')return [false,'Escucha la voz con «Después (procesado)» y ajusta mientras suena.'];const m=Math.max(0,...AL.pr.grh.map(x=>x[1]));
 return m>=3&&m<=6?[true,'Bien: unos '+alN(m,1)+' dB de reducción en las partes fuertes. La voz queda pareja sin aplastarse.']:m<3?[false,'Casi no hay reducción ('+alN(m,1)+' dB). Baja el umbral o sube la proporción.']:[false,'Hay demasiada reducción ('+alN(m,1)+' dB): la voz se aplasta. Sube el umbral o baja la proporción.']};
ALRETO.lim1=()=>{if(!alRun('lim')||AL.pr.ab!=='B')return [false,'Escucha con «Después (procesado)» y ajusta mientras suena.'];const h=AL.hold.pout?AL.hold.pout.v:-120,m=Math.max(0,...AL.pr.grh.map(x=>x[1]));
 return h<=-5.5&&m>0&&m<8?[true,'Los picos quedan por debajo de −6 dBFS y el limitador solo actúa en los golpes fuertes.']:h>-5.5?[false,'Los picos de salida pasan de −6 dBFS: baja el umbral.']:[false,m>=8?'El limitador trabaja demasiado ('+alN(m,1)+' dB): súbelo un poco.':'El limitador no está actuando: acércalo a los picos.']};
ALRETO.gate1=()=>{const n=AL.pr.n;if(!alRun('gate')||!n||!n.hist)return [false,'Toca ▶ Escuchar y ajusta mientras suena.'];const f=n.hist.filter(x=>x[1]).length/Math.max(1,n.hist.length);
 return f>=.15&&f<=.75?[true,'La compuerta se abre en los golpes y se cierra entre ellos: el ruido de fondo desaparece.']:f>.75?[false,'Casi siempre está abierta: sube el umbral por encima del ruido.']:[false,'Casi siempre está cerrada: baja el umbral para que se abra en los golpes.']};
ALRETO.del1=()=>{const P=AL.pr,ok=P.dt<100&&P.dmix>=20;return [ok&&alRun('del'),ok?(alRun('del')?'Así se usa un delay corto: la voz se oye más gruesa, sin eco.':'El ajuste está bien; toca ▶ Escuchar.'):'Pon el tiempo por debajo de 100 ms y la cantidad de efecto en 20 % o más.']};
function alRevQ(){return '<div class="al-ch-b" role="group" aria-label="Respuesta del reto">'+[['3','En la sala de 3 s'],['0.8','En la sala de 0,8 s']].map(x=>'<button class="btn ghost" data-al-rq="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>'}
ALRETO.rev1=()=>[false,'Elige tu respuesta con los botones de abajo, después de escuchar las dos salas.'];

/* ---------- D · Oído técnico ---------- */
const ALEAR={band:['🎚️ ¿Qué banda se realzó?','Escucha el ruido «plano» y luego con una banda realzada. ¿Cuál fue?'],sat:['📈 ¿Cuál está saturada?','Una de las dos versiones está recortada (saturada). ¿Cuál?'],comp:['🗜️ ¿Cuál tiene compresión?','La voz alterna frases suaves y fuertes. En una versión están comprimidas: la diferencia es menor.'],
 fx:['🏛️ ¿Qué efecto tiene?','Escucha la voz. ¿Tiene reverberación, delay (eco) o ningún efecto?'],fase:['〰️ ¿Cuál tiene un problema de fase?','Una versión suma dos copias con la polaridad invertida y un pequeño retraso: suena delgada y hueca.']};
const ALBND=[[125,'Graves (unos 125 Hz)'],[350,'Medios graves (unos 350 Hz)'],[1000,'Medios (unos 1 kHz)'],[3000,'Medios agudos (unos 3 kHz)'],[6000,'Agudos (unos 6 kHz)']];
function alEarNew(k){const q={k,n:(AL.ear&&AL.ear.k===k?AL.ear.n:0),ok:(AL.ear&&AL.ear.k===k?AL.ear.ok:0)};if(k==='band'){q.a=Math.floor(Math.random()*5);q.op=ALBND.map(b=>b[1])}
 else if(k==='fx'){q.a=Math.floor(Math.random()*3);q.op=['Reverberación','Delay (eco)','Sin efecto']}else{q.a=Math.floor(Math.random()*2);q.op=['La versión A','La versión B']}AL.ear=q}
function alEarUI(){const q=AL.ear;let h='<div class="al-ch-b" role="group" aria-label="Ejercicio de oído">'+Object.keys(ALEAR).map(k=>'<button class="btn'+(q&&q.k===k?'':' ghost')+'" data-al-ek="'+k+'" aria-pressed="'+!!(q&&q.k===k)+'">'+ALEAR[k][0]+'</button>').join('')+'</div>';
 if(!q)return h+alNote('Elige un ejercicio. Cada ronda tiene 5 preguntas; escucha las veces que necesites. Cada sonido dura unos segundos y se detiene solo.')+alEarStats();
 const ab=q.k!=='fx';h+='<h4>'+ALEAR[q.k][0]+'</h4><p>'+ALEAR[q.k][1]+'</p><div class="al-row">'+(q.k==='band'?alGo('eA','▶ Plano')+alGo('eB','▶ Con realce'):ab?alGo('eA','▶ Versión A')+alGo('eB','▶ Versión B'):alGo('eA','▶ Escuchar'))+'</div>'+
  '<div class="al-ch-b" role="group" aria-label="Tu respuesta">'+q.op.map((o,i)=>'<button class="btn ghost" data-al-ea="'+i+'">'+o+'</button>').join('')+'</div><p class="al-emsg" aria-live="polite">Pregunta '+(q.n+1)+' de 5 · Aciertos: '+q.ok+'</p>';
 return h+alEarStats()}
function alEarStats(){const d=alS().d,ks=Object.keys(ALEAR).filter(k=>d[k]);return ks.length?'<p class="mute al-dat">Tus mejores rondas: '+ks.map(k=>ALEAR[k][0].replace(/^\S+ /,'')+' '+d[k].best+' de 5').join(' · ')+'</p>':''}
function alEarPlay(w){const q=AL.ear;alPlay('e'+w,c=>{const o=c.createGain(),st=[];o.gain.value=1;o.connect(AL.bus);let x=o;
 if(q.k==='band'){const n=alNoise(c,true,.6);if(w==='B'){const p=c.createBiquadFilter();p.type='peaking';p.frequency.value=ALBND[q.a][0];p.Q.value=1.4;p.gain.value=10;n.out.connect(p).connect(o);o.gain.value=.6}else n.out.connect(o);st.push(n.stop)}
 if(q.k==='sat'){const bad=(w==='A')===(q.a===0),g=c.createGain(),cl=c.createWaveShaper();cl.curve=new Float32Array([-1,1]);g.gain.value=bad?8:1;const p=c.createGain();p.gain.value=bad?.16:1;g.connect(cl).connect(p).connect(o);st.push(alBand(c,{bat:g,baj:g,tec:g,voz:g}))}
 if(q.k==='comp'){const bad=(w==='A')===(q.a===0),g=c.createGain();if(bad){const k=c.createDynamicsCompressor();k.threshold.value=-34;k.ratio.value=12;k.attack.value=.003;k.release.value=.15;const m=c.createGain();m.gain.value=3.2;g.connect(k).connect(m).connect(o)}else g.connect(o);st.push(alBand(c,{voz:g},true))}
 if(q.k==='fx'){const g=c.createGain();g.connect(o);if(q.a===0){const cv=c.createConvolver();cv.buffer=alIR(c,2.6);const m=c.createGain();m.gain.value=.5;g.connect(cv).connect(m).connect(o)}
  if(q.a===1){const d=c.createDelay(1),fb=c.createGain(),m=c.createGain();d.delayTime.value=.38;fb.gain.value=.38;m.gain.value=.5;g.connect(d);d.connect(fb).connect(d);d.connect(m).connect(o)}st.push(alBand(c,{voz:g}))}
 if(q.k==='fase'){const bad=(w==='A')===(q.a===0),n=alNoise(c,true,.5);n.out.connect(o);if(bad){const d=c.createDelay(.01),iv=c.createGain();d.delayTime.value=.0006;iv.gain.value=-1;n.out.connect(d).connect(iv).connect(o);o.gain.value=.75}st.push(n.stop)}
 return {stop:()=>st.forEach(f=>f())}},3.2,true)}
function alEarAns(i,b){const q=AL.ear,r=b.closest('[data-alp]'),ok=i===q.a;q.n++;if(ok)q.ok++;const m=r.querySelector('.al-emsg');
 const why={band:'Era: '+ALBND[q.a][1]+'.',sat:'La saturada era la versión '+'AB'[q.a]+': los picos se recortan y suena áspera.',comp:'La comprimida era la versión '+'AB'[q.a]+': las frases suaves y fuertes quedan más parejas.',fx:'Era: '+q.op[q.a]+'.',fase:'El problema de fase estaba en la versión '+'AB'[q.a]+': suena delgada y hueca.'}[q.k];
 alStop();if(q.n>=5){const d=alS().d,p=d[q.k]||{best:0,n:0};p.n++;p.best=Math.max(p.best,q.ok);d[q.k]=p;save();const res=q.ok;AL.ear=null;alEarNew(q.k);AL.ear.n=0;AL.ear.ok=0;
  alRender(r);r.querySelector('.al-emsg').textContent=(ok?'✅ ':'❌ ')+why+' Ronda terminada: '+res+' de 5. ¡Otra ronda!';return}
 const k=q.k,n=q.n,o2=q.ok;alEarNew(k);AL.ear.n=n;AL.ear.ok=o2;alRender(r);r.querySelector('.al-emsg').textContent=(ok?'✅ ¡Bien! ':'❌ ')+why+' · Pregunta '+(n+1)+' de 5 · Aciertos: '+o2}

/* ---------- E1 · Prueba de sonido guiada ---------- */
const ALPS=[['Identifica las fuentes','Cada canal tiene una fuente distinta, pero no sabes cuál. Usa <b>Solo</b> en cada canal mientras suena y elige qué es.'],
 ['Ordena la lista de canales','Toca las fuentes en el orden que se usa en la lista de canales.'],
 ['Ajusta las ganancias','Con la banda sonando, ajusta la <b>ganancia</b> de cada canal hasta que su medidor de entrada tenga los picos entre −18 y −6 dBFS (en amarillo, nunca en rojo).'],
 ['Arma el monitor','El cantante pide «más voz en mi monitor». Escucha el <b>Monitor</b> y sube el envío de la voz hasta que quede por lo menos 6 dB por encima de los demás envíos. No toques el fader principal de la voz.'],
 ['Limpia la voz con el ecualizador','La voz tiene un retumbe grave (golpes en la base, aire acondicionado). Activa el <b>pasa altos</b> de la voz entre 80 y 150 Hz.'],
 ['Haz la mezcla','En la salida principal, deja la voz por encima de los instrumentos y los picos del máster entre −12 y −3 dBFS.'],
 ['Detecta el problema','¡Aparece un pitido que crece! Escucha y elige qué haces.'],['Tu evaluación','']];
function alPsNew(){const p=[0,1,2,3].sort(()=>Math.random()-.5);alMxReset({ids:true});AL.mx.ch=p.map((j,i)=>{const c=ALCH[j];return {k:c[0],n:c[1],em:c[2],trim:0,hp:20,mute:false,solo:false,pan:0,fad:-6,aux:-12}});
 AL.ps={s:0,ord:[],sel:{},tries:{},done:{},fad0:null}}
function alPsUI(){if(!AL.ps)alPsNew();const P=AL.ps,M=AL.mx,st=ALPS[P.s];let h='<p class="al-step">Paso '+(P.s+1)+' de '+ALPS.length+' · <b>'+st[0]+'</b></p><div class="al-prog" aria-hidden="true">'+ALPS.map((_,i)=>'<i class="'+(P.done[i]?'d':i===P.s?'n':'')+'"></i>').join('')+'</div><p>'+st[1]+'</p>';
 if(P.s===7)return h+alPsEval();
 if(P.s===0)h+='<div class="al-ids">'+M.ch.map((c,i)=>'<label class="al-r"><span>Canal '+(i+1)+' es…</span><select data-al-id="'+i+'"><option value="">Elige</option>'+ALCH.map(x=>'<option value="'+x[0]+'"'+(P.sel[i]===x[0]?' selected':'')+'>'+x[1]+'</option>').join('')+'</select></label>').join('')+'</div>';
 if(P.s===1)h+='<div class="al-ch-b">'+ALCH.map(x=>{const n=P.ord.indexOf(x[0]);return '<button class="btn'+(n>=0?'':' ghost')+'" data-al-or="'+x[0]+'"'+(n>=0?' disabled':'')+'>'+(n>=0?(n+1)+'. ':'')+x[2]+' '+x[1]+'</button>'}).join('')+'</div><button class="btn ghost" data-al-or0>↺ Empezar de nuevo</button>';
 if(P.s===6)h+='<div class="al-row">'+alGo('ps')+'</div><div class="al-ch-b al-col" role="group" aria-label="Qué haces">'+[['aux','Bajo el envío de la voz al monitor (y reviso la posición del monitor)'],['fad','Subo el fader principal de la voz'],['tierra','Le quito la tierra al amplificador del monitor'],['gan','Subo la ganancia de la voz']].map(x=>'<button class="btn ghost" data-al-pr="'+x[0]+'">'+x[1]+'</button>').join('')+'</div><p class="al-pmsg" aria-live="polite"></p>';
 else if(P.s!==1)h+=alMxUI({id:'ps',hp:P.s>=4,pan:P.s>=5});
 if(P.s!==6)h+='<div class="al-row"><button class="btn" data-al-pc>✔ Comprobar este paso</button></div><p class="al-pmsg" aria-live="polite"></p>';
 return h}
function alPsChk(r){const P=AL.ps,M=AL.mx,s=P.s;let res;P.tries[s]=(P.tries[s]||0)+1;
 if(s===0){const ok=M.ch.every((c,i)=>P.sel[i]===c.k);res=ok?[1,'¡Bien! Reconociste las cuatro fuentes.']:[0,'Revisa: escucha cada canal con Solo. '+M.ch.filter((c,i)=>P.sel[i]&&P.sel[i]!==c.k).length+' respuesta(s) no coinciden'+(M.ch.some((c,i)=>!P.sel[i])?' y falta elegir alguna.':'.')]}
 if(s===1){const ok=P.ord.join()==='bat,baj,tec,voz';res=ok?[1,'Así es: batería, bajo, guitarras, teclados, voces, pastor y reproducciones. Un orden fijo hace el trabajo más rápido.']:[0,P.ord.length<4?'Toca las cuatro fuentes.':'Ese no es el orden de la lista de canales. Recuerda: de la batería a las voces.']}
 if(s===2){if(!alRun('ps'))res=[0,'Toca ▶ Escuchar: los medidores solo se mueven con la banda sonando.'];else if(M.ch.some((c,i)=>alSpan('in'+i)<3.5))res=[0,'Escucha unos 4 segundos después de cada cambio (un ciclo de la banda) antes de comprobar.'];else{const bad=M.ch.map((c,i)=>[c,alMax('in'+i)]).filter(x=>x[1]<-18||x[1]>-6);
  res=bad.length?[0,'Todavía no: '+bad.map(x=>x[0].n+' ('+alDb(x[1])+' dBFS, '+(x[1]>-6?'muy alto':'bajo')+')').join(', ')+'.']:[1,'Ganancias bien ajustadas: buena señal y margen para los momentos fuertes.']}}
 if(s===3){const v=M.ch.find(c=>c.k==='voz'),o=Math.max(...M.ch.filter(c=>c.k!=='voz').map(c=>c.aux));res=v.fad!==P.fad0?[0,'Moviste el fader principal de la voz: eso cambia la sala, no el monitor. Déjalo en '+ALF.db(P.fad0)+'.']:M.lis!=='mon'?[0,'Cambia la escucha a «🎧 Monitor» para oír lo que oye el músico.']:v.aux>=o+6?[1,'El monitor tiene más voz y la sala no cambió: el envío es independiente del fader.']:[0,'Sube un poco más el envío de la voz (o baja los otros envíos).']}
 if(s===4){const v=M.ch.find(c=>c.k==='voz');res=v.hp>=80&&v.hp<=150?[1,'El pasa altos quitó el retumbe sin quitarle cuerpo a la voz.']:v.hp<80?[0,'Activa el pasa altos de la voz y súbelo a 80 Hz o más.']:[0,'Está demasiado alto: la voz pierde cuerpo. Déjalo entre 80 y 150 Hz.']}
 if(s===5){if(!alRun('ps')||M.lis!=='main')res=[0,'Escucha la salida «🔊 Principal» con la banda sonando.'];else{const x=alMixOk();res=[x[0]?1:0,x[1]]}}
 const m=r.querySelector('.al-pmsg');m.textContent=(res[0]?'✅ ':'🔁 ')+res[1];if(res[0]){P.done[s]=1;m.insertAdjacentHTML('afterend','<button class="btn" data-al-pn>Siguiente paso →</button>')}}
function alPsNext(r){const P=AL.ps;P.s++;const M=AL.mx;if(P.s===1){alStop()}if(P.s===2){M.ids=false;const o=['bat','baj','tec','voz'];M.ch.sort((a,b)=>o.indexOf(a.k)-o.indexOf(b.k));M.ch.forEach((c,i)=>c.trim=[14,-16,0,-14][i]);alStop()}
 if(P.s===3){M.lis='mon';P.fad0=M.ch.find(c=>c.k==='voz').fad}if(P.s===4){M.rum=true;M.lis='main';if(alRun('ps'))alPsPlay()}if(P.s===5)M.ch.forEach((c,i)=>c.pan=[0,0,-30,0][i]);
 if(P.s===6){alStop()}alRender(r)}
function alPsPlay(){alPlay('ps',c=>{const r=alMxBuild(c);const P=AL.ps;if(P&&P.s===6){P.ringT=performance.now();const N=AL.mx.N;N.rg.gain.setValueAtTime(0,c.currentTime);N.rg.gain.linearRampToValueAtTime(.06,c.currentTime+.4);N.rg.gain.linearRampToValueAtTime(.2,c.currentTime+2.5)}return r},P6()?20:30)}
const P6=()=>AL.ps&&AL.ps.s===6;
function alPsRing(i,b){const P=AL.ps,r=b.closest('[data-alp]'),m=r.querySelector('.al-pmsg');P.tries[6]=(P.tries[6]||0)+1;
 const ex={aux:'Correcto. El pitido es un acople: el micrófono de la voz capta su propio monitor. Bajar ese envío (o mover el monitor a la zona donde el micrófono capta menos) lo corta.',fad:'No: subir el fader principal agrega más nivel y el acople puede crecer.',tierra:'⛔ Nunca: quitar la tierra es peligroso y no tiene relación con un acople.',gan:'No: más ganancia hace que el acople crezca más rápido.'}[i];
 if(i==='aux'){const N=AL.mx.N;if(N){N.rg.gain.cancelScheduledValues(AC().currentTime);N.rg.gain.setTargetAtTime(0,AC().currentTime,.05)}const v=AL.mx.ch.find(c=>c.k==='voz');v.aux-=6;P.done[6]=1;m.textContent='✅ '+ex+' (Bajamos 6 dB el envío de la voz.)';m.insertAdjacentHTML('afterend','<button class="btn" data-al-pn>Ver mi evaluación →</button>');setTimeout(alStop,1500)}
 else m.textContent='❌ '+ex}
function alPsEval(){const P=AL.ps,n=7,pr=[0,1,2,3,4,5,6].filter(i=>P.done[i]&&P.tries[i]===1).length;const S2=alS();S2.ps={f:new Date().toISOString().slice(0,10),ok:7,primera:pr};save();
 return '<ul class="al-ev">'+ALPS.slice(0,7).map((s,i)=>'<li>'+(P.tries[i]===1?'⭐':'✅')+' '+s[0]+' <small class="mute">('+(P.tries[i]===1?'al primer intento':P.tries[i]+' intentos')+')</small></li>').join('')+'</ul>'+
 '<p><b>Resultado:</b> completaste los 7 pasos de la prueba de sonido; '+pr+' al primer intento.</p>'+alNote('Demostraste que puedes: reconocer las fuentes, ordenar la lista de canales, ajustar ganancias con margen, armar un monitor sin cambiar la sala, limpiar una voz con el pasa altos, mezclar sin saturar y reaccionar a un acople de forma segura.')+
 '<button class="btn" data-al-ps0>↺ Hacer otra prueba de sonido</button>'}

/* ---------- E2 · Encuentra la falla (camino de la señal, Semana 10) ---------- */
const ALFA=[['¿El micrófono o el instrumento funciona? (encendido, pilas, volumen)','El micrófono inalámbrico tenía las pilas agotadas. Pones pilas nuevas.'],['¿El cable funciona? Pruébalo con otro','El cable tenía un conector dañado. Lo cambias por otro y marcas el dañado con cinta.'],
 ['¿Está en el canal correcto de la caja de escenario?','El cable estaba en el canal 8 de la caja, y la consola esperaba el canal 7. Lo pasas al canal correcto.'],['¿Llega al canal correcto de la consola? Mira el medidor','La señal llegaba a otro canal de la consola: el medidor que se movía era otro. Corriges la asignación.'],
 ['¿La ganancia y el +48 V están bien?','Era un micrófono de condensador y el +48 V estaba apagado. Lo activas (con el fader abajo).'],['¿El canal está en mute o con el fader abajo?','El canal estaba en mute. Lo activas.'],['¿El envío al monitor o al principal está abierto?','El canal no estaba asignado a la salida principal. Lo asignas.']];
function alFaNew(){AL.fa={x:Math.floor(Math.random()*7),seen:[],fix:false}}
function alFaUI(){if(!AL.fa)alFaNew();const F=AL.fa;return '<p>Un canal de voz no suena. No cambies todo a la vez: sigue el camino de la señal, un punto a la vez.</p>'+
 '<svg class="al-svg" viewBox="0 0 320 70" role="img" aria-label="Camino de la señal: micrófono, cable, caja de escenario, canal de la consola, salida y altavoz"><g font-size="10" fill="#fbf7ef">'+['🎤 Mic','Cable','Caja','Consola','Salida','🔊'].map((t,i)=>'<rect x="'+(4+i*53)+'" y="18" width="46" height="30" rx="6" fill="#3a3223"/><text x="'+(27+i*53)+'" y="37" text-anchor="middle">'+t+'</text>'+(i<5?'<path d="M'+(50+i*53)+' 33h7" stroke="#f2a31b" stroke-width="2"/>':'')).join('')+'</g></svg>'+
 '<ol class="al-fa">'+ALFA.map((p,i)=>{const s=F.seen.includes(i);return '<li><span>'+p[0]+'</span>'+(s?'<p class="'+(i===F.x?'al-bad':'al-good')+'">'+(i===F.x?'🔎 ¡Aquí está la falla! '+p[1]:'✓ Revisado: está bien.')+'</p>':'<button class="btn ghost" data-al-fa="'+i+'"'+(F.fix?' disabled':'')+'>Revisar</button>')+'</li>'}).join('')+'</ol>'+
 (F.seen.includes(F.x)?(F.fix?'<div class="al-row">'+alGo('fa','▶ Probar el canal')+'</div>'+alMeterH('fa','Canal de voz')+'<p class="al-dat">'+alFaRes()+'</p><button class="btn ghost" data-al-fa0>↺ Otra falla</button>':'<button class="btn" data-al-fx>🔧 Reparar</button>'):'')+alLive}
function alFaRes(){const F=AL.fa,n=F.seen.length,ord=F.seen.every((v,i)=>v===i);return 'Revisaste <b>'+n+'</b> punto(s).'+(ord?' ✅ Seguiste el camino de la señal en orden.':' Consejo: revisa en orden, de la fuente hacia la consola; así no se te escapa nada.')+' Anota la falla para que el equipo la repare.'}
function alFaPlay(){alPlay('fa',c=>{const g=c.createGain(),an=alAn(c);g.connect(an).connect(AL.bus);const st=alBand(c,{voz:g});return {stop:st,tick:r=>{const[p]=alPk(an);alMeter(r,'fa',alHold('fa',p))}}},8)}

/* ---------- Ejercicios de relacionar (Semanas 30, 32, 33 y 34) ---------- */
const ALMA={
 sint:{t:'🧰 Diagnóstico: síntoma y causa probable',p:'Para cada síntoma, elige la causa más probable (tabla de la Semana 32).',o:['Cable o conector dañado','Falta +48 V o el cable está dañado','Lazo de tierra o cable de instrumento dañado','Pilas bajas, antenas o interferencia','Ganancia muy alta o altavoz dañado','Cable, salida o paneo'],
  i:[['Cortes o crujidos al mover el cable',0],['Condensador sin señal',1],['Zumbido constante',2],['Inalámbrico con cortes',3],['Sonido distorsionado',4],['Un lado del sistema no suena',5]]},
 roles:{t:'👥 ¿Quién lo hace?',p:'Relaciona cada tarea con el rol del equipo de sonido (ejemplo de esta semana). En un equipo pequeño, una persona puede tener varios roles.',o:['Técnico de sala','Técnico de monitores','Técnico de transmisión','Asistente de escenario','Aprendiz'],
  i:[['Mezcla para el público y coordina al equipo durante el culto',0],['Atiende las mezclas de los músicos (en equipos grandes)',1],['Cuida la mezcla y el audio de la transmisión o la grabación',2],['Monta, conecta, cambia micrófonos y resuelve fallas en el escenario',3],['Observa, ayuda y practica con supervisión',4]]},
 evento:{t:'📋 Arma la lista de revisión',p:'Clasifica cada punto en su parte de la lista de revisión para un evento especial.',o:['Visita previa','Documentos','Energía','Equipo y repuestos','Equipo humano','Seguridad'],
  i:[['Conocer el tamaño del lugar, el acceso y el clima',0],['Rider de invitados y horario de montaje',1],['Circuitos disponibles o generador',2],['Kit de emergencia',3],['Turnos, transporte y comida',4],['Protección contra lluvia y plan para emergencias',5],['Lista de canales y plano',1],['Inventario de lo que se lleva',3]]},
 p48:{t:'⚡ ¿Necesita +48 V?',p:'Con la lista de canales de ejemplo, indica qué fuentes necesitan alimentación fantasma.',o:['Sí','No','Según la caja directa'],
  i:[['Bombo · dinámico de bombo',1],['Bajo · caja directa',2],['Voz principal · dinámico de mano',1],['Coro 1 · condensador',0],['Pastor · diadema inalámbrica',1],['Teclado L · caja directa',2]]}};
function alMaUI(k){const X=ALMA[k],sv=(AL.ma&&AL.ma[k])||{};return '<h4>'+X.t+'</h4><p>'+X.p+'</p><div class="al-ids">'+X.i.map((it,j)=>'<label class="al-r"><span>'+it[0]+'</span><select data-al-ma="'+k+'" data-j="'+j+'"><option value="">Elige</option>'+X.o.map((o,m)=>'<option value="'+m+'"'+(sv[j]===String(m)?' selected':'')+'>'+o+'</option>').join('')+'</select><small class="al-mr" data-al-mr="'+k+j+'"></small></label>').join('')+'</div>'+
 '<button class="btn" data-al-mc="'+k+'">✔ Comprobar</button><p class="al-mmsg" aria-live="polite"></p>'}
function alMaChk(k,b){const X=ALMA[k],r=b.closest('[data-alp]')||document,sv=(AL.ma&&AL.ma[k])||{};let ok=0;X.i.forEach((it,j)=>{const v=sv[j],e=r.querySelector('[data-al-mr="'+k+j+'"]'),g=v===String(it[1]);if(g)ok++;if(e)e.textContent=v==null||v===''?'':g?'✓ Correcto':'✗ Revisa: es «'+X.o[it[1]]+'»'});
 b.nextElementSibling.textContent=ok+' de '+X.i.length+' correctas.'+(ok===X.i.length?' ✅ ¡Excelente!':'');if(ok===X.i.length){alS().r['ma-'+k]=1;save()}}
/* Lista de canales: ordenar (Semana 30) */
const ALLI=['Bombo','Caja','Bajo','Guitarra eléctrica','Teclado L','Teclado R','Voz principal','Coro 1','Pastor'];
function alLiUI(){AL.li=AL.li||{ord:[],sh:ALLI.slice().sort(()=>Math.random()-.5)};const L=AL.li;return '<h4>📝 Ordena la lista de canales</h4><p>Toca las fuentes en el orden de la lista: batería, bajo, guitarras, teclados, voces, pastor y reproducciones.</p><div class="al-ch-b">'+L.sh.map(x=>{const n=L.ord.indexOf(x);return '<button class="btn'+(n>=0?'':' ghost')+'" data-al-li="'+x+'"'+(n>=0?' disabled':'')+'>'+(n>=0?(n+1)+'. ':'')+x+'</button>'}).join('')+'</div>'+
 '<p class="al-lmsg" aria-live="polite">'+(L.ord.length===ALLI.length?alLiRes():'')+'</p><button class="btn ghost" data-al-li0>↺ Empezar de nuevo</button>'}
function alLiRes(){const L=AL.li,ok=L.ord.join()===ALLI.join();if(ok){alS().r['ma-lista']=1;save()}return ok?'✅ ¡Lista ordenada! Canales 1 a 9 como en el ejemplo: así todo el equipo trabaja más rápido.':'🔁 Casi: el orden de la lista es '+ALLI.join(', ')+'. Toca «Empezar de nuevo».'}

/* ---------- Vista, pestañas y eventos ---------- */
function alTool(t){const T=ALT.find(x=>x[0]===t);if(t==='gen')return alGenUI();if(t==='fase')return alFzUI();if(t==='mix'){if(!AL.mx||AL.mx.ids||AL.mx.mode!=='mix'){alMxReset();AL.mx.mode='mix'}return alMixUIfull()}
 if(t==='mon'){if(!AL.mx||AL.mx.mode!=='mon'){alMxReset({lis:'mon'});AL.mx.mode='mon'}return alMxUI({id:'mon',pan:false})+alNote('Escuchas el <b>monitor</b>, como el músico en el escenario (in-ear o cuña). Cada envío arma su mezcla sin cambiar la sala. Esta es una mezcla <b>en mono</b>: en un in-ear estéreo, el paneo de cada envío también se ajusta. Empieza con un volumen bajo y súbelo de a poco: el in-ear queda muy cerca del oído (regla de los 3 dB).')+alReto('mon1','El músico pide «más voz y menos batería» en su in-ear: deja el envío de la voz por lo menos 6 dB por encima del de la batería, sin tocar los faders principales.')}
 if(t==='sat')return alSatUI();if(ALPRT[t])return '<p class="mute">'+ALPRT[t][1]+'</p>'+alPrUI(t)+(t==='rev'?alRevQ():'');if(t==='oido')return alEarUI();if(t==='ps'){if(!AL.ps||AL.mx.mode!=='ps'){alPsNew();AL.mx.mode='ps'}return alPsUI()}
 if(t==='falla')return alFaUI();if(t==='sint'||t==='roles'||t==='evento'||t==='p48')return alMaUI(t);if(t==='lista')return alLiUI()+'<hr class="al-hr">'+alMaUI('p48');return ''}
ALRETO.mon1=()=>{if(!alRun('mon'))return [false,'Toca ▶ Escuchar y ajusta mientras suena.'];const M=AL.mx,v=M.ch.find(c=>c.k==='voz'),b=M.ch.find(c=>c.k==='bat'),f=M.ch.every(c=>c.fad===-6);
 return !f?[false,'Moviste un fader principal: el pedido es solo para el monitor.']:v.aux>=b.aux+6?[true,'Así se arma un monitor: más voz y menos batería, y la sala sigue igual.']:[false,'Sube el envío de la voz o baja el de la batería.']};
function alRender(r){const t=r.dataset.alp;r.querySelector('.al-tb').innerHTML=alTool(t);alBtns();alStatic(r)}
function alStatic(r){const t=r.dataset.alp;if(t==='gen'&&!alRun('gen')){const q=alCv(r,'osc');if(q){const[x,w,h]=q;x.strokeStyle='#f2a31b';x.lineWidth=2;x.beginPath();for(let i=0;i<=w;i++){const p=i/w*3*2*Math.PI,v=AL.gn.w==='sine'?Math.sin(p):AL.gn.w==='square'?Math.sign(Math.sin(p)):AL.gn.w==='sawtooth'?((p/Math.PI)%2)-1:2/Math.PI*Math.asin(Math.sin(p));const Y=h/2-v*h*.35;i?x.lineTo(i,Y):x.moveTo(i,Y)}x.stroke()}alCv(r,'spec')}}
const alBar=()=>'<div class="al-bar card"><div class="al-row"><label class="al-r al-vol"><span>🔉 Volumen de escucha <b data-alv="vol">'+AL.vol+' %</b></span><input type="range" data-alk="vol" data-alf="pc" min="0" max="100" step="5" value="'+AL.vol+'" aria-valuetext="'+AL.vol+' %"></label><button class="btn ghost" data-al-mute aria-pressed="'+AL.mute+'">'+(AL.mute?'🔇 Silencio activado':'🔈 Silenciar')+'</button><button class="btn ghost" data-al-stop>⏹ Detener todo</button></div>'+
 '<p class="mute al-small">Empieza con el volumen bajo. Todo sonido empieza solo cuando tocas ▶ y se detiene solo. Los niveles en <b>dBFS</b> son digitales, de la señal simulada; no miden el volumen real de la sala (<b>dB SPL</b>). Para medir una sala se usa un sonómetro: las aplicaciones del teléfono solo dan una guía aproximada.</p></div>';
function alView(){const v=document.getElementById('v-alab');if(!v)return;const S2=alS(),nr=Object.keys(S2.r).filter(k=>!k.startsWith('ma-')).length,tot=Object.keys(ALRETO).length;
 v.innerHTML='<button class="link" data-go="asig" style="font-size:16px;min-height:44px">⬅ Volver a la carrera</button><h2>🔬 AMA Audio Lab</h2><p class="mute">Laboratorio de Audio Técnica: escucha, mueve los controles, compara antes y después, y resuelve retos. Retos logrados: <b>'+nr+' de '+tot+'</b>'+(S2.ps?' · Prueba de sonido completada ('+S2.ps.f+')':'')+'.</p>'+alBar()+
 Object.keys(ALGR).map(g=>'<h3 class="al-g">'+ALGR[g]+'</h3><div class="al-tabs">'+ALT.filter(x=>x[1]===g).map(x=>'<button class="btn'+(AL.t===x[0]?'':' ghost')+'" data-al-t="'+x[0]+'" aria-pressed="'+(AL.t===x[0])+'">'+x[2]+'</button>').join('')+'</div>').join('')+
 '<div class="card al-panel" data-alp="'+AL.t+'"><h3>'+ALT.find(x=>x[0]===AL.t)[2]+'</h3>'+alLive+'<div class="al-tb">'+alTool(AL.t)+'</div></div>';alBtns();alStatic(v.querySelector('[data-alp]'))}
/* Demostración dentro de una semana: el mismo panel, sin salir de la clase */
function alEmbed(t,tit,intro){setTimeout(()=>{const r=document.querySelector('[data-alin]');if(r)alStatic(r)},0);return '<div class="card al-panel" data-alp="'+t+'" data-alin="1"><h3>🎛️ Demostración: '+tit+'</h3>'+(intro?'<p>'+intro+'</p>':'')+alBar().replace('al-bar card','al-bar al-in')+alLive+'<div class="al-tb">'+alTool(t)+'</div><p class="mute al-small">Más herramientas en el <button class="link" data-go="alab" data-alt="'+t+'">🔬 AMA Audio Lab</button>.</p></div>'}
function alPlayT(t){if(t==='gen')alGenPlay();else if(t==='fase')alFzPlay();else if(t==='mix'||t==='mon')alPlay(t,c=>alMxBuild(c));else if(t==='ps')alPsPlay();else if(t==='sat')alSatPlay();else if(ALPRT[t])alPrPlay(t);else if(t==='fa')alFaPlay()}
function alInput(el){const k=el.dataset.alk,f=el.dataset.alf;let v=+el.value;alSet(k,v);const s=ALF[f](v);el.setAttribute('aria-valuetext',k==='vol'?v+' %':s);
 document.querySelectorAll('[data-alv="'+k+'"]').forEach(b=>b.textContent=k==='vol'?v+' %':s);const r=el.closest('[data-alp]')||document.querySelector('[data-alp]');
 if(k==='vol')return alVolSet();if(k.startsWith('gn.')){alGenSet();const d=r&&r.querySelector('[data-al-dat="gen"]');if(d)d.innerHTML=alGenDat();if(r&&!alRun('gen'))alStatic(r)}
 if(k.startsWith('fz.')){if(AL.fz.set)AL.fz.set();const sv=r&&r.querySelector('[data-al-fsvg]');if(sv)sv.innerHTML=alFzSvg();const d=r&&r.querySelector('[data-al-dat="fz"]');if(d)d.innerHTML=alFzDat()}
 if(k.startsWith('mx.')){alMxSet();const m=k.match(/^mx\.ch\.(\d)\.trim$/);if(m)delete AL.win['in'+m[1]];delete AL.win.main}if(k.startsWith('sat.'))alSatSet();
 if(k.startsWith('pr.')){alPrSet();const sv=r&&r.querySelector('[data-al-psvg]'),t=r&&r.dataset.alp;if(sv)sv.innerHTML=t==='eq'?alEqSvg():t==='comp'?alCmpSvg():t==='lim'?alCmpSvg(1):t==='rev'?alRevSvg():alDelSvg()}}
document.addEventListener('input',e=>{const el=e.target;if(el.matches&&el.matches('[data-alk]'))alInput(el)});
document.addEventListener('change',e=>{const el=e.target;if(!el.matches)return;if(el.matches('[data-alk="pr.rt"]'))alRevIR();
 if(el.matches('[data-al-id]')){AL.ps.sel[+el.dataset.alId]=el.value}if(el.matches('[data-al-ma]')){AL.ma=AL.ma||{};const k=el.dataset.alMa;AL.ma[k]=AL.ma[k]||{};AL.ma[k][+el.dataset.j]=el.value}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-al-go],[data-al-mute],[data-al-stop],[data-al-t],[data-al-w],[data-al-f],[data-al-fm],[data-al-pol],[data-al-lis],[data-al-mu],[data-al-so],[data-al-ab],[data-al-src],[data-al-reto],[data-al-rq],[data-al-ek],[data-al-ea],[data-al-or],[data-al-or0],[data-al-pc],[data-al-pn],[data-al-pr],[data-al-ps0],[data-al-fa],[data-al-fx],[data-al-fa0],[data-al-mc],[data-al-li],[data-al-li0],[data-go="alab"][data-alt]');if(!b)return;
 const d=b.dataset,r=b.closest('[data-alp]');if(r)AL.root=r;
 if(d.alt&&d.go==='alab'){AL.t=d.alt;return}
 if(d.alGo!=null){const id=d.alGo;if(alRun(id)){alStop();return}if(id==='eA'||id==='eB')return alEarPlay(id[1]);return alPlayT(id==='fa'?'fa':r.dataset.alp)}
 if(d.alMute!=null){AL.mute=!AL.mute;return alVolSet()}if(d.alStop!=null)return alStop();
 if(d.alT){alStop();AL.t=d.alT;return alView()}
 if(d.alW){AL.gn.w=d.alW;alGenSet();return alRender(r)}if(d.alF){AL.gn.f=+d.alF;alGenSet();if(!alRun('gen'))alGenPlay();return alRender(r)}
 if(d.alFm){alStop();AL.fz.m=d.alFm;return alRender(r)}if(d.alPol!=null){AL.fz.pol=!AL.fz.pol;if(AL.fz.set)AL.fz.set();return alRender(r)}
 if(d.alLis){AL.mx.lis=d.alLis;alMxSet();return alRender(r)}if(d.alMu!=null){const c=AL.mx.ch[+d.alMu];c.mute=!c.mute;alMxSet();return alRender(r)}if(d.alSo!=null){const c=AL.mx.ch[+d.alSo];c.solo=!c.solo;alMxSet();return alRender(r)}
 if(d.alAb){AL.pr.ab=d.alAb;alPrSet();return alRender(r)}if(d.alSrc){AL.pr.src=d.alSrc;const on=alRun(r.dataset.alp);alRender(r);if(on)alPrPlay(r.dataset.alp);return}
 if(d.alReto)return alRetoChk(d.alReto,b);
 if(d.alRq){const m=r.querySelector('.al-rmsg');if(d.alRq==='0.8'){alS().r.rev1=1;save();m.textContent='✅ Así es: con menos reverberación las palabras no se mezclan y se entienden mejor. Por eso una sala con mucha reverberación se trata con materiales que absorben.'}else m.textContent='🔁 Escucha otra vez: con 3 segundos las sílabas se montan unas sobre otras.';return}
 if(d.alEk){alStop();alEarNew(d.alEk);return alRender(r)}if(d.alEa!=null)return alEarAns(+d.alEa,b);
 if(d.alOr){AL.ps.ord.push(d.alOr);return alRender(r)}if(d.alOr0!=null){AL.ps.ord=[];return alRender(r)}if(d.alPc!=null)return alPsChk(r);if(d.alPn!=null)return alPsNext(r);if(d.alPr)return alPsRing(d.alPr,b);if(d.alPs0!=null){alStop();alPsNew();AL.mx.mode='ps';return alRender(r)}
 if(d.alFa!=null){AL.fa.seen.push(+d.alFa);return alRender(r)}if(d.alFx!=null){AL.fa.fix=true;alS().r['ma-falla']=1;save();return alRender(r)}if(d.alFa0!=null){alStop();alFaNew();return alRender(r)}
 if(d.alMc)return alMaChk(d.alMc,b);if(d.alLi){AL.li.ord.push(d.alLi);return alRender(r)}if(d.alLi0!=null){AL.li=null;return alRender(r)}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)alStop()});
/* Estilos */
{const css=document.createElement('style');css.textContent='.al-bar{position:sticky;top:0;z-index:5;margin:10px 0}.al-bar.al-in{position:static;margin:6px 0}.al-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}.al-row .al-vol{flex:1 1 200px}'
 +'.al-ch-b{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.al-ch-b.al-col{flex-direction:column;align-items:stretch}.al-ch-b .btn,.al-tabs .btn,.al-ab .btn{min-height:44px}.al-tabs{display:flex;flex-wrap:wrap;gap:6px}.al-g{margin-top:14px;font-size:15px}'
 +'.al-r{display:block;margin:8px 0}.al-r span{display:block;font-size:14px}.al-r input[type=range]{width:100%;min-height:44px;accent-color:#f2a31b}.al-r select{width:100%;min-height:44px;font-size:16px;border-radius:10px;padding:6px}'
 +'.al-mw{margin:6px 0}.al-m{position:relative;height:22px;border-radius:8px;background:#1c1810;border:1px solid #3a3223;overflow:hidden}.al-m i{position:absolute;left:0;top:0;bottom:0;width:0}.al-m span{position:relative;font-size:12px;padding-left:6px;line-height:22px}'
 +'.al-lo{background:#4b6b3a}.al-ok{background:#c9a227}.al-hi{background:#e0702a}.al-cl{background:#d64545}.al-cv{display:block;width:100%;height:110px;background:#0d0b07;border-radius:10px;margin-top:8px}.al-svg{width:100%;max-width:520px;display:block;margin:8px 0;background:#0d0b07;border-radius:10px}'
 +'.al-mx{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:8px}.al-chh{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}.al-master{border-color:#f2a31b}'
 +'.al-note{font-size:14px;border-left:3px solid #f2a31b;padding-left:10px;margin:10px 0}.al-dat{font-size:14px}.al-small{font-size:13px}.al-reto{border:1px dashed #f2a31b;border-radius:12px;padding:10px;margin:12px 0}.al-reto.ok{border-style:solid;border-color:#5fbf7a}'
 +'.al-led{display:inline-block;padding:4px 10px;border-radius:99px;border:1px solid #3a3223}.al-led.on{border-color:#5fbf7a}.al-ab{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.al-prog{display:flex;gap:4px;margin:6px 0}.al-prog i{flex:1;height:6px;border-radius:3px;background:#3a3223}.al-prog i.d{background:#5fbf7a}.al-prog i.n{background:#f2a31b}'
 +'.al-fa{padding-left:20px}.al-fa li{margin:8px 0}.al-fa span{display:block}.al-bad{color:#ffb4a8}.al-good{color:#a8e0b5}.al-ids{display:grid;gap:4px}.al-mr{display:block;font-size:13px}.al-hr{border:0;border-top:1px solid #3a3223;margin:14px 0}.al-ev{padding-left:4px;list-style:none}'
 +'.al-panel{overflow:hidden}.al-panel h4{margin-top:10px}@media (prefers-reduced-motion:reduce){.al-m i{transition:none}}';document.head.append(css)}

/* ---------- Semanas sin demostración (13) y retos de las evaluaciones ---------- */
{const W={'0-5-b5':['falla','encuentra la falla de señal','Practica la Lección 5: un canal no suena y lo revisas punto por punto, de la fuente hacia la consola.'],
 '0-5-b6':['gen','repasa el sonido','Repaso del Nivel 1: frecuencia, amplitud, longitud de onda y armónicos, con sonido real.'],
 '1-6-b2':['mon','arma una mezcla de monitor','Escucha lo que oye el músico y arma su mezcla con los envíos, sin cambiar la sala.'],
 '1-6-b3':['fase','dos micrófonos y la fase','Varios micrófonos captan la misma fuente: escucha cómo la distancia y la polaridad cambian el sonido.'],
 '1-6-b4':['mix','mezcla en vivo','Una consola de 4 canales con batería, bajo, teclado y voz simulados.'],
 '1-6-b5':['sat','el nivel de grabación','Deja los picos cerca de −6 dBFS y escucha qué pasa cuando la señal pasa 0 dBFS.'],
 '1-6-b6':['oido','entrena el oído técnico','Repaso del Nivel 2 con el oído: bandas del ecualizador, saturación, compresión, efectos y fase.'],
 '2-6-b2':['rev','la reverberación de la sala','Cambia el tiempo de reverberación y escucha cómo cambia la claridad de las palabras.'],
 '2-6-b3':['lista','arma la lista de canales','Ordena las fuentes como en la lista de canales de ejemplo y decide cuáles necesitan +48 V.'],
 '2-6-b4':['lim','el limitador de la transmisión','Protege la mezcla de la transmisión de los picos, sin aplastarla.'],
 '2-6-b5':['sint','síntoma y causa','Practica el diagnóstico con la tabla de fallas comunes de esta semana.'],
 '2-6-b6':['roles','los roles del equipo','Relaciona cada tarea con su rol, según el ejemplo de esta semana.'],
 '2-6-b7':['evento','la lista de revisión','Clasifica cada punto en su parte de la lista de revisión para un evento especial.']};
 Object.keys(W).forEach(k=>{if(ATC[k]&&!ATC[k].demo){const[t,tit,intro]=W[k];ATC[k].demo=()=>alEmbed(t,tit,intro)}});
 const E={'0-5-ev':[['falla','🔎 Encuentra la falla de señal'],['gen','🔊 Generador y formas de onda']],'1-6-ev':[['ps','🎤 Prueba de sonido guiada'],['oido','👂 Entrena el oído técnico']],'2-6-ev':[['ps','🎤 Prueba de sonido guiada'],['falla','🔎 Encuentra la falla de señal'],['oido','👂 Entrena el oído técnico']]};
 Object.keys(E).forEach(k=>{if(ATC[k]&&!ATC[k].prac)ATC[k].prac=()=>'<div class="card"><h3>🧪 Reto práctico del nivel (opcional)</h3><p>Demuestra lo aprendido con las manos, además de las preguntas. No cambia tu nota de la evaluación.</p><div class="al-ch-b">'+E[k].map(x=>'<button class="btn ghost" data-go="alab" data-alt="'+x[0]+'">'+x[1]+'</button>').join('')+'</div></div>'})}
/* ===== /SMI-12 · AMA Audio Lab ===== */
