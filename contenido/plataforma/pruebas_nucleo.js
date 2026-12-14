/* AMA-EXP-10.4.3-F0 · Pruebas unitarias del núcleo musical. Uso: node pruebas_nucleo.js [plataforma.html]
   Compara el núcleo con las tablas que la plataforma ya usa (sin modificarla). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const HTML = fs.readFileSync(process.argv[2] || path.join(__dirname, 'publicada/plataforma.html'), 'utf8');
let ok = 0, mal = 0; const t = (c, m) => { if (c) ok++; else { mal++; console.log('FALLA:', m); } };
// Sandbox vigilado: si el núcleo creara audio, escribiera datos o tocara la pantalla, quedaría registrado
const efectos = [];
const win = { navigator: {}, AudioContext: function () { efectos.push('AudioContext'); },
  localStorage: { setItem: () => efectos.push('localStorage') }, document: new Proxy({}, { get: (o, k) => { efectos.push('document.' + String(k)); } }),
  fetch: () => efectos.push('fetch'), setTimeout: () => efectos.push('setTimeout'), setInterval: () => efectos.push('setInterval') };
win.window = win; const antes = Object.keys(win);
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'nucleo.js'), 'utf8'), win);
t(efectos.length === 0, 'efectos al cargar: ' + efectos);
t(JSON.stringify(Object.keys(win).filter(k => !antes.includes(k))) === '["AMA"]', 'globales nuevos');
t(win.AMA.son.creado() === false, 'no se creó contexto de sonido');
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'nucleo.js'), 'utf8'), win); t(efectos.length === 0, 'segunda carga');
const M = win.AMA.mus, ev = s => vm.runInNewContext('(' + s + ')');
const tabla = re => { const r = HTML.match(re); if (!r) throw new Error('No encuentro ' + re); return ev(r[1]); };
// 1. Tablas existentes de la v190
const SN = tabla(/const SN=(\[[^\]]*\])/), CN = tabla(/,CN=(\['C'[^\]]*\])/), LBN = tabla(/const LBN=(\[[^\]]*\])/), SCN = tabla(/const SCN=(\[[^\]]*\])/);
const NCOL = tabla(/const NCOL=(\{[^}]*\})/), NTXT = tabla(/NTXT=(\{[^}]*\})/), lbF = ev(HTML.match(/const lbF=(m=>[^;]*);/)[1]);
const viOpen = ev('function' + fs.readFileSync(path.join(__dirname, 'instrumento.js'), 'utf8').match(/function viOpen(\(car\)\{[^\n]*\})/)[1].replace('VIb5', 'this.b5'));
const PZ = tabla(/const PZ=(\{[^;]*\});/);
t(JSON.stringify(M.GRAFIAS.sostenidos) === JSON.stringify(SN), 'SN'); t(JSON.stringify(M.GRAFIAS.cifrado) === JSON.stringify(CN), 'CN');
t(JSON.stringify(M.GRAFIAS.laboratorio) === JSON.stringify(LBN), 'LBN'); t(JSON.stringify(M.LATINO) === JSON.stringify(SCN), 'SCN');
t(JSON.stringify(M.COLOR) === JSON.stringify(NCOL), 'NCOL'); t(JSON.stringify(M.TEXTO) === JSON.stringify(NTXT), 'NTXT');
const est = fs.readFileSync(path.join(__dirname, '../../docs/AMA_VISUAL_STANDARD.md'), 'utf8');
Object.values(M.COLOR).forEach(c => t(est.includes(c), 'color en el estándar ' + c));
for (const k in PZ) t(M.BATERIA[PZ[k][1]].color === PZ[k][2], 'batería ' + k);
// 2. Las 88 notas del piano (La0 = 21 … Do8 = 108)
let n88 = 0;
for (let m = 21; m <= 108; m++) {
  n88++;
  t(M.frec(m) === lbF(m) && M.frec(m) === 440 * Math.pow(2, (m - 69) / 12), 'frecuencia idéntica ' + m);
  const x = M.aNota(M.frec(m)); t(x.midi === m && Math.abs(x.cents) < 1e-9, 'inversa ' + m);
  t(M.nombre(m) === SN[m % 12] && M.nombre(m, { grafia: 'cifrado' }) === CN[m % 12] && M.nombre(m, { grafia: 'laboratorio' }) === LBN[m % 12], 'nombres ' + m);
  t(M.leer(M.nombre(m, { octava: true })).midi === m && M.leer(M.nombre(m, { grafia: 'cifradoBemoles', octava: true })).midi === m, 'lectura ' + m);
  const c = M.color(m), nat = SN[m % 12].replace('♯', ''); t(c.fondo === NCOL[nat] && c.nombre === SN[m % 12], 'color ' + m);
}
t(n88 === 88 && M.nombre(21, { octava: true }) === 'La0' && M.nombre(108, { octava: true }) === 'Do8', 'extremos La0 y Do8');
t(M.frec(69) === 440 && M.frec(60).toFixed(2) === '261.63' && M.frec(60) !== 261.63, 'La4 = 440 y Do4 = 261,63 sin redondear');
t(Math.abs(M.frec(0) - 8.175798915643707) < 1e-12 && M.nombre(-3, { octava: true }) === 'La-2' && M.frec(127) > 12543 && M.nombre(130) === 'La♯', 'fuera del piano');
t(M.aNota(445).cents > 19.5 && M.aNota(445).cents < 19.6 && M.aNota(0) === null && M.aNota(-5) === null, 'cents y frecuencias inválidas');
t(M.frec(69, 442) === 442, 'otra referencia opcional');
// 3. Afinaciones existentes y altura escrita / sonora
t(JSON.stringify(M.instrumento('guitarra').cuerdas) === JSON.stringify(viOpen.call({}, 'guitarra')), 'guitarra = viOpen');
t(JSON.stringify(M.instrumento('bajo5').cuerdas) === JSON.stringify(viOpen.call({ b5: 1 }, 'bajo')), 'bajo 5 = viOpen');
t(JSON.stringify(M.instrumento('bajo4').cuerdas) === JSON.stringify(viOpen.call({ b5: 0 }, 'bajo')), 'bajo 4 = viOpen');
t(M.instrumento('guitarra').cuerdas.map(m => M.nombre(m)).join('-') === 'Mi-Si-Sol-Re-La-Mi', 'guitarra MI–LA–RE–SOL–SI–MI');
t(M.instrumento('bajo5').cuerdas.map(m => M.nombre(m)).reverse().join('-') === 'Si-Mi-La-Re-Sol', 'bajo SI–MI–LA–RE–SOL');
t(M.frec(M.traste('bajo5', 5, 0)).toFixed(2) === '30.87' && M.frec(M.traste('guitarra', 6, 0)).toFixed(2) === '82.41', 'SI0 y MI2');
t(M.escritaDe('guitarra', 40) === 52 && M.sonoraDe('guitarra', 52) === 40 && M.sonoraDe('guitarra', M.escritaDe('guitarra', 64)) === 64, 'guitarra escrita/sonora');
t(M.traste('guitarra', 1, 5) === 69 && M.escritaDe('bajo5', M.traste('bajo5', 5, 0)) === 35, 'traste da altura sonora; escrita solo si se pide');
const partitura = HTML.match(/m=\(P\.gtr\|\|P\.bj\)\?n\.midi-12:n\.midi/); t(!!partitura && M.sonoraDe('bajo5', 60) === 60 - 12, 'igual que la partitura de la v190');
// 4. Enarmonía y colores pedagógicos
t(M.equivalentes('Do♯', 'Re♭') && M.equivalentes('Si♯3', 'Do4') && !M.equivalentes('Si♯4', 'Do4') && M.equivalentes('Mib', 'D#') && M.equivalentes('Fa𝄪', 'Sol'), 'equivalencias');
t(M.enarmonicos(60).join() === 'Do,Re𝄫,Si♯' && M.enarmonicos(61, { latino: false }).join() === 'C♯,D♭,B𝄪', 'enarmónicos');
t(M.leer('Xx') === null && M.leer('Sol') && M.leer('Sol').octava === null, 'lectura sin octava o inválida');
t(M.color('Mi♭').fondo === NCOL.Mi && M.color('Mi♭').nombre === 'Mi♭' && M.color('Fa♯').fondo === NCOL.Fa, 'alterado = color de su natural + signo');
t(M.color('Fa♯', { contexto: 'escala' }).fondo === '#000', 'en escalas los alterados van en negro');
t(M.color(61, { grafia: 'bemoles' }).nombre === 'Re♭' && M.color(61, { grafia: 'bemoles' }).fondo === NCOL.Re, 'grafía pedida por la herramienta');
t(Object.values(M.BATERIA).every(b => b.nombre && b.color) && !('Do' in M.BATERIA), 'batería separada y con nombre');
// 5. Instrumento ficticio, sin tocar el núcleo
const f = M.registrar('ficticio-prueba', { nombre: 'Instrumento de prueba', cuerdas: [62, 57, 50], transposicion: 0 });
t(f.cuerdas.length === 3 && M.nombre(M.traste('ficticio-prueba', 2, 2)) === 'Si' && M.color(M.traste('ficticio-prueba', 3, 0)).fondo === NCOL.Re && M.escritaDe('ficticio-prueba', 50) === 50, 'ficticio');
let dup = false; try { M.registrar('guitarra', {}); } catch (e) { dup = true; } t(dup, 'no se puede reemplazar un instrumento existente');
let fr = true; try { M.COLOR.Do = '#000'; M.GRAFIAS.sostenidos[0] = 'X'; } catch (e) {} t(M.COLOR.Do === '#E5312B' && M.GRAFIAS.sostenidos[0] === 'Do' && Object.isFrozen(M), 'tablas protegidas');
win.navigator.userActivation = { hasBeenActive: false };
t(win.AMA.son.tono(60) === null && win.AMA.son.contexto() === null && win.AMA.son.creado() === false, 'sin gesto no suena ni crea audio');
t(efectos.length === 0, 'efectos totales: ' + efectos);
// Con gesto: un solo contexto, creado al pedirlo, y el tono usa la frecuencia del núcleo
const nodo = () => ({ connect(x) { return x; }, start() {}, stop() {}, frequency: {}, gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} } });
let creados = 0; win.AudioContext = function () { creados++; this.state = 'running'; this.currentTime = 0; this.destination = {}; this.createOscillator = nodo; this.createGain = nodo; };
win.navigator.userActivation.hasBeenActive = true;
const o = win.AMA.son.tono(69); win.AMA.son.tono(60);
t(creados === 1 && o.frequency.value === 440 && win.AMA.son.creado(), 'con gesto: un contexto y La4 = 440');
// F2: el modo compatible devuelve siempre el mismo contexto, sin crear otro
t(win.AMA.son.contexto({ compatible: true }) === win.AMA.son.contexto() && creados === 1, 'F2: un solo contexto compartido');
win.navigator.userActivation.hasBeenActive = false;
t(win.AMA.son.tono(60) === null && win.AMA.son.contexto({ compatible: true }) === win.AMA.son.contexto() && creados === 1, 'F2: con el contexto ya creado, sin gesto tampoco suena');
// Modo compatible sin gesto en una carga nueva: crea uno solo y siempre el mismo
{ let n = 0; const w = { navigator: { userActivation: { hasBeenActive: false } }, AudioContext: function () { n++; } }; w.window = w;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'nucleo.js'), 'utf8'), w); const S2 = w.AMA.son;
  t(S2.contexto() === null && n === 0, 'sin gesto y sin modo compatible: nada');
  const a = S2.contexto({ compatible: true }); t(a && a === S2.contexto({ compatible: true }) && a === S2.contexto() && n === 1 && S2.tono(60) === null, 'compatible: uno solo, y sin gesto no suena'); }
console.log(mal ? 'RESULTADO: ' + mal + ' fallas, ' + ok + ' correctas' : 'RESULTADO: ' + ok + ' comprobaciones correctas, 0 fallas');
process.exit(mal ? 1 : 0);
