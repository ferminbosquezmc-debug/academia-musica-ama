/* Sube el rediseño de Guitarra Nivel 1 a la plataforma.  Uso: node subir_diseno_n1.js IN OUT
   - Cambia los textos de las clases 2 y 11 (fotos con números, tipos de guitarra, foto del rasgueo) en GNC1 y en los .md del repo.
   - Agrega los marcadores [[partes-foto]] … al lector de Markdown y la clase .gnew a las láminas nuevas.
   - Inserta diseno_n1.js (diapositivas + fotos) con los textos de cada lámina (IMGTX) tomados de la muestra.
   - Prepara en guitarra_img/ los archivos para publicar como guitarra/img/… (láminas, fotos y fotos envueltas en SVG). */
const fs = require('fs'), path = require('path');
const [IN, OUT] = process.argv.slice(2), R = path.join(__dirname, '..'), MU = path.join(R, 'diseno', 'muestra'), NV = path.join(R, 'guitarra', 'nivel-1');
let t = fs.readFileSync(IN, 'utf8');
const rep = (a, b, n = 1) => { const k = t.split(a).length - 1; if (k !== n) throw new Error('Esperaba ' + n + ' y hay ' + k + ': ' + a.slice(0, 90)); t = t.split(a).join(b); };

/* 1) Textos de las clases */
const md = n => fs.readFileSync(path.join(__dirname, 'orig', 'clase-' + n + '.md'), 'utf8').replace(/\r\n/g, '\n');
const corta = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('No encuentro ' + a); return s.slice(i, j + b.length); };
const c2 = md(2), c11 = md(11);
const CAMBIOS = [
  [corta(c2, '![Partes de la guitarra](guitarra/img/N1_partes_guitarra.svg)', '| Eléctrica | acero + amplificador | necesita corriente |'), '[[partes-foto]]\n\n### 📖 Tres tipos de guitarra\n[[tipos-foto]]'],
  [corta(c2, '![Postura correcta con la guitarra](guitarra/img/G1_postura.svg)', 'y los dedos arqueados.'), '[[postura-foto]]'],
  [corta(c2, '![Numeración de los dedos](guitarra/img/N1_dedos.svg)', 'con **letras**: **p** pulgar · **i** índice · **m** medio · **a** anular. |'), '[[manos-foto]]'],
  ['| Re mayor (D) | Rasgueos |', '![El rasgueo](guitarra/img/G13_rasgueo.svg)\n\n| Re mayor (D) | Rasgueos |'],
  ['![Arpegio con los dedos p, i, m y a](guitarra/img/G2_arpegio.svg)', '![La mano en el arpegio](guitarra/img/G14_arpegio.svg)\n\n![Arpegio con los dedos p, i, m y a](guitarra/img/G2_arpegio.svg)'],
  ['![La cejilla: F y Bm](guitarra/img/G2_cejilla.svg)', '![La cejilla: F y Bm](guitarra/img/G2_cejilla.svg)\n\n![Cinco formas de tocar FA](guitarra/img/G_formas_fa.svg)']];
const esc = s => JSON.stringify(s).slice(1, -1);
for (const [a, b] of CAMBIOS) { if (t.includes(esc(b))) continue; rep(esc(a), esc(b)); }

if (process.argv.includes('--repo')) { let a2 = c2, a11 = c11; for (const [a, b] of CAMBIOS.slice(0, 3)) a2 = a2.replace(a, b); a11 = a11.replace(CAMBIOS[3][0], CAMBIOS[3][1]); /* orig/ = clases tal como estaban antes del rediseño */
  fs.writeFileSync(path.join(NV, 'clase-2.md'), a2); fs.writeFileSync(path.join(NV, 'clase-11.md'), a11);
  const f18 = path.join(R, 'guitarra', 'nivel-2', 'clase-18.md'), m18 = fs.readFileSync(f18, 'utf8'); if (!m18.includes('G14_arpegio')) fs.writeFileSync(f18, m18.replace(CAMBIOS[4][0], CAMBIOS[4][1]));
  const f21 = path.join(R, 'guitarra', 'nivel-2', 'clase-21.md'), m21 = fs.readFileSync(f21, 'utf8'); if (!m21.includes('G_formas_fa')) fs.writeFileSync(f21, m21.replace(CAMBIOS[5][0], CAMBIOS[5][1])); }
/* 1b) Cifrados: secciones nuevas dentro de las clases de guitarra y piano (contenido en cifrados.js). Se insertan en la página y, con --repo, en los .md. */
for (const x of require('./cifrados.js').INS) {
  const [a, b] = x.reemplaza || [x.tras, x.tras + '\n\n' + x.texto];
  if (!t.includes(esc(b))) rep(esc(a), esc(b));
  if (process.argv.includes('--repo')) { const f = path.join(R, x.inst, 'nivel-' + x.nivel, 'clase-' + x.clase + '.md'); let m = fs.readFileSync(f, 'utf8'); const crlf = m.includes('\r\n'); m = m.replace(/\r\n/g, '\n');
    if (!m.includes(b)) { if (!m.includes(a)) throw new Error('No encuentro el ancla en ' + f + ': ' + a.slice(0, 60)); m = m.replace(a, b); fs.writeFileSync(f, crlf ? m.replace(/\n/g, '\r\n') : m); } } }

/* 1b2) Calendario de evaluaciones igual en las cinco carreras (evaluaciones.js): título + sección «⭐ Evaluación…». */
{ const { EVAL, ANTES } = require('./evaluaciones.js'), CAR = { guitarra: 'Guitarra', piano: 'Piano', bateria: 'Batería' };
  for (const x of EVAL) {
    const nuevo = x.nombre + ' · ' + x.cuando, sec = esc(x.seccion);
    /* Página: la clase empieza en su título («t» en guitarra N1, «# … Clase N: …» en las demás) y termina en el siguiente {"n" */
    const g1 = x.inst === 'guitarra' && x.nivel === 1, T = s => g1 ? `"n":${x.clase},"t":"${s}"` : esc(`Clase ${x.clase}: ${s}\n`);
    if (!t.includes(T(nuevo))) rep(T(x.nombre), T(nuevo));
    const i0 = t.indexOf(T(nuevo)), i1 = (j => j < 0 ? t.length : j)(t.indexOf('{"n"', i0 + 5)), cls = t.slice(i0, i1);
    if (!cls.includes(sec)) { const ps = ANTES.map(h => cls.indexOf(esc('\n' + h))).filter(p => p >= 0); if (!ps.length) throw new Error('Sin lugar para la evaluación en ' + x.inst + ' ' + x.clase);
      const p = i0 + Math.min(...ps) + esc('\n').length; t = t.slice(0, p) + sec + t.slice(p); }
    if (process.argv.includes('--repo')) { const f = path.join(R, x.inst, 'nivel-' + x.nivel, 'clase-' + x.clase + '.md'); let m = fs.readFileSync(f, 'utf8'); const crlf = m.includes('\r\n'); m = m.replace(/\r\n/g, '\n');
      const h0 = `# ${CAR[x.inst]} · Nivel ${x.nivel} · Clase ${x.clase}: `; if (!m.startsWith(h0 + nuevo)) { if (!m.startsWith(h0 + x.nombre + '\n')) throw new Error('Título inesperado en ' + f); m = m.replace(h0 + x.nombre + '\n', h0 + nuevo + '\n'); }
      if (!m.includes(x.seccion)) { const ps = ANTES.map(h => m.indexOf('\n' + h)).filter(p => p >= 0); if (!ps.length) throw new Error('Sin lugar en ' + f); const p = Math.min(...ps) + 1; m = m.slice(0, p) + x.seccion + m.slice(p); }
      fs.writeFileSync(f, crlf ? m.replace(/\n/g, '\r\n') : m); } } }

/* 1c) Recorrido como estudiante nuevo (2026-11-28):
   · Si la clase no tiene video, empieza en «Leer» y el botón «Ver» (vacío) no se muestra: «Paso X de 4».
   · La práctica interactiva de las lecciones viejas de guitarra pasa de «Leer» a «Practicar». */
const RC = [
  ["L=(S.ls[K]=S.ls[K]||{});L.step=L.step||0;", "L=(S.ls[K]=S.ls[K]||{});L.step=L.step||(D.ver?0:1);"],
  [`'<button class="chip" data-st="'+i+'" aria-pressed="'+(i===L.step)+'"'`, `'<button class="chip" data-st="'+i+'"'+(i===0&&!D.ver?' hidden':'')+' aria-pressed="'+(i===L.step)+'"'`],
  [`'<div class="prog3">Paso '+(L.step+1)+' de 5</div>'`, `'<div class="prog3">Paso '+(D.ver?L.step+1:L.step)+' de '+(D.ver?5:4)+'</div>'`],
  /* 5 · «Empezar mi primera clase» abre la clase 1 (antes dejaba al estudiante en Inicio) */
  ["toast('Listo: tu carrera es '+INSN[k]);home();window.scrollTo(0,0)}", "toast('Listo: tu carrera es '+INSN[k]);home();{const fn=document.getElementById('fin');if(fn)fn.click();else window.scrollTo(0,0)}}"],
  /* 6 · «Clase anterior / siguiente» solo en el último paso (Entregar) */
  ["{const pv=lecPrev(K),nv=lecNext(K);if(pv||nv)b+=", "{const pv=lecPrev(K),nv=lecNext(K);if((pv||nv)&&L.step===4)b+="],
  /* 7 · El avance cuenta solo las clases de la carrera (las mismas que abren el nivel siguiente); siempre «clase» */
  ["function cnt(l){let t=0,d=0;LEV[l].s.forEach((_,si)=>{const x=subj(l,si);if(!x||isAT(l,si))return;x[1].forEach((_,i)=>{const k=lk(l,si,i);if(LD[k]){t++;if(S.done[k])d++}})});return{t,d,p:t?Math.round(d/t*100):0}}",
   "function cnt(l){const ks=lvKeys(l),t=ks.length,d=ks.filter(k=>S.done[k]).length;return{t,d,p:t?Math.round(d/t*100):0}}"],
  ["'Tu siguiente lección'", "'Tu siguiente clase'"], ["'▶ Abrir la lección'", "'▶ Abrir la clase'"], ["Continuar la lección'", "Continuar la clase'"], ["' lecciones completadas'", "' clases terminadas'"],
  ["Prueba de la lección", "Prueba de la clase"], ["'Primera lección'", "'Primera clase'"], ["'Tres lecciones'", "'Tres clases'"], ["terminar lección", "terminar la clase"],
  ["Completaste las lecciones disponibles", "Completaste las clases disponibles"], ["toast('Lección completada')", "toast('Clase completada')"],
  [`margin:6px 0 12px">'+x[0]+': '+x[1][i]+'</p>`, `margin:6px 0 12px">'+x[1][i]+'</p>`],
  ["$('#lec-s').textContent=D.s;", "$('#lec-s').textContent=sCorto(D.s);"], ["$('#lec-s').textContent=LD[S.cur].s;", "$('#lec-s').textContent=sCorto(LD[S.cur].s);"],
  /* Detalles menores: Arpi se presenta; textos de cuenta en palabras sencillas */
  ["<b data-nn>Arpi:</b>", "<b data-nn>Arpi, tu guía:</b>"],
  ["Para guardar tu avance en tu cuenta, abre la plataforma con tu cuenta de claude.ai y pide a la academia acceso de Colaborador. Mientras tanto, tu avance sigue guardado en este teléfono o computadora.", "Tu avance está guardado en este teléfono o computadora. Si quieres verlo también en otro dispositivo, pide ayuda a la academia."],
  ["No se pudo guardar la entrega. Revisa tu acceso de Colaborador.", "No se pudo guardar la entrega. Pide ayuda a la academia."],
  ["Para enviar comentarios abre la plataforma con tu cuenta de claude.ai (acceso de Colaborador).", "Para enviar comentarios, pide a la academia que active tu cuenta."],
  ["No se pudo enviar. Revisa tu conexión y tu acceso de Colaborador, e inténtalo otra vez.", "No se pudo enviar. Revisa tu conexión e inténtalo otra vez; si sigue igual, pide ayuda a la academia."],
  ["El portafolio necesita tu cuenta. Abre la plataforma con tu cuenta de claude.ai y pide a la academia acceso de Colaborador.", "Para usar el portafolio, pide a la academia que active tu cuenta."],
  /* 8 · La Biblioteca muestra lo general y lo de mi carrera */
  ["const r=RES.map((x,i)=>[x,i]).filter(([x])=>(x[0]+x[1]).toLowerCase().includes(q));", "const r=RES.map((x,i)=>[x,i]).filter(([x])=>rcVerRecurso(x[1])&&(x[0]+x[1]).toLowerCase().includes(q));"]];
for (const [a, b] of RC) if (!t.includes(b)) rep(a, b);
/* Auditoría 2026-11-28 (A7): el premio «Acorde de Re» de guitarra decía Re–Fa–La (Re menor). Re mayor es Re–Fa♯–La.
   El ♯ conserva el color de su nota natural (regla del director) y suena un semitono más arriba. */
for (const [a, b, n] of [
  ["['Re','Fa','La']],[21,'Ritmo de balada'", "['Re','Fa♯','La']],[21,'Ritmo de balada'", 2],
  [`fill="'+NCOL[x]+'"/>').join('')`, `fill="'+NCOL[x.replace('♯','')]+'"/>').join('')`, 2],
  ["fs=r[3].map(x=>(JG_N.find(n=>n.name===x)||{}).f)", "fs=r[3].map(x=>{const g=(JG_N.find(n=>n.name===x.replace('♯',''))||{}).f;return g&&x.includes('♯')?g*1.0595:g})", 1]])
  if (!t.includes(b)) rep(a, b, n);
for (const [g, cred] of [['gOld', 'gCred'], ['gOldK', 'g23Cred']]) {
  const a = `leer:()=>gCards(pick('leer'))+att.map(${g}).join('')+${cred}(c),`, i = t.indexOf(a); if (i < 0) continue;
  const p = "p:()=>gCards(pick('p'))+", j = t.indexOf(p, i); if (j < 0 || j - i > 200) throw new Error('No encuentro la práctica de ' + g);
  t = t.slice(0, i) + `leer:()=>gCards(pick('leer'))+${cred}(c),` + t.slice(i + a.length, j) + p + `att.map(${g}).join('')+` + t.slice(j + p.length); }

/* 2) Lector de Markdown y clase de las láminas nuevas */
if (!t.includes('DZNEW.has(src)')) rep(`'<img class="gimg" src="'+src+'"`,`'<img class="gimg'+(typeof DZNEW!=='undefined'&&DZNEW.has(src)?' gnew':'')+'" src="'+src+'"`, 2);
if (!t.includes('dzFoto(m[1])')) rep("  if(s==='[[que-suena]]'){h+=qsCard();i++;continue}","  if(s==='[[que-suena]]'){h+=qsCard();i++;continue}\n  if(m=s.match(/^\\[\\[(partes|postura|manos|tipos)-foto\\]\\]$/)){h+=typeof dzFoto==='function'?dzFoto(m[1]):'';i++;continue}");
/* 2026-11-29: el bajo usa la misma ficha interactiva que la guitarra ([[bajo-foto]] en la clase 2 de bajo) */
if (!t.includes('|bajo)-foto')) rep('(partes|postura|manos|tipos)-foto', '(partes|postura|manos|tipos|bajo)-foto');

/* 3) Textos debajo de cada lámina, tomados de la muestra */
const TX = {}, th = fs.readFileSync(path.join(MU, 'tecnicas.html'), 'utf8');
for (const f of th.split('<figure>').slice(1)) { const imgs = [...f.matchAll(/img_(tec|piano|bateria|bajo|canto)\/(\w+)\.svg/g)].map(m => (m[1] === 'tec' ? 'guitarra' : m[1]) + '/img/' + m[2]), b = (f.match(/<b>([^<]+)<\/b>/) || [])[1], d = (f.match(/<\/b><span>(.*?)<\/span><\/figcaption>/) || [])[1];
  imgs.forEach((n, i) => TX[n + '.svg'] = i ? [] : [b, d.replace(/<[^>]+>/g, '').replace(/ «Qué es un acorde».*$/, '')]); }
Object.assign(TX, { 'guitarra/img/N1_que_es_acorde.svg': ['Qué es un acorde', 'Un acorde = varias notas que suenan al mismo tiempo. En Em: dedo 2 en la 5.ª cuerda y dedo 3 en la 4.ª, los dos en el traste 2.'],
  'guitarra/img/N1_cualidades_sonido.svg': ['Las cuatro cualidades del sonido', 'Altura (agudo o grave), duración (largo o corto), intensidad (fuerte o suave) y timbre (quién suena).'],
  'guitarra/img/N1_cuerdas.svg': ['Las seis cuerdas', 'De la 6.ª, la más gruesa y grave, a la 1.ª, la más delgada y aguda: MI – LA – RE – SOL – SI – MI.'],
  'guitarra/img/G14_arpegio.svg': ['El arpegio', 'El pulgar en la cuerda grave y los dedos i, m y a en las agudas, uno por cuerda.'],
  'guitarra/img/G_formas_fa.svg': ['Cinco formas de tocar FA', 'Las cinco suenan FA – LA – DO en distintos lugares del mástil. Empieza por la 3 (pequeño) y la 2; la 1 es la cejilla completa. El número dorado de la izquierda es el traste donde empieza.'],
  'guitarra/img/G13_rasgueo.svg': ['El rasgueo', 'La mano rasguea sobre la boca moviendo la muñeca: ↓ hacia el suelo, ↑ hacia el techo.'] });
const NUEVAS = Object.keys(TX);
let mod = (fs.readFileSync(path.join(__dirname, 'diseno_n1.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'cifrado.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'recorrido.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'oido.js'), 'utf8')).replace('/*DZNEW*/', JSON.stringify(NUEVAS)).replace('/*DZTX*/', JSON.stringify(TX));
/* Si la página ya trae el rediseño (versión publicada), se reemplaza el bloque viejo por el nuevo; si no, se inserta antes de perfil(). */
const MARCA = mod.slice(0, 40), ya = t.indexOf(MARCA);
if (ya >= 0) { const fin = t.indexOf('\nfunction perfil(){', ya); if (fin < 0) throw new Error('No encuentro el final del bloque'); t = t.slice(0, ya) + mod + t.slice(fin); }
else rep('function perfil(){', mod + '\nfunction perfil(){');
fs.writeFileSync(OUT, t);

/* 4) Archivos para publicar en guitarra/img/ */
const PUB = path.join(R, 'plataforma', 'guitarra_img'); fs.mkdirSync(PUB, { recursive: true });
for (const f of fs.readdirSync(path.join(MU, 'img_tec'))) fs.copyFileSync(path.join(MU, 'img_tec', f), path.join(PUB, f));
const PBA = path.join(R, 'plataforma', 'bateria_img'); fs.mkdirSync(PBA, { recursive: true }); for (const f of fs.readdirSync(path.join(MU, 'img_bateria'))) fs.copyFileSync(path.join(MU, 'img_bateria', f), path.join(PBA, f));
const PBJ = path.join(R, 'plataforma', 'bajo_img'); fs.mkdirSync(PBJ, { recursive: true }); for (const f of fs.readdirSync(path.join(MU, 'img_bajo'))) fs.copyFileSync(path.join(MU, 'img_bajo', f), path.join(PBJ, f));
const PCA = path.join(R, 'plataforma', 'canto_img'); fs.mkdirSync(PCA, { recursive: true }); if (fs.existsSync(path.join(MU, 'img_canto'))) for (const f of fs.readdirSync(path.join(MU, 'img_canto'))) fs.copyFileSync(path.join(MU, 'img_canto', f), path.join(PCA, f));
const PPI =path.join(R, 'plataforma', 'piano_img'); fs.mkdirSync(PPI, { recursive: true }); for (const f of fs.readdirSync(path.join(MU, 'img_piano'))) fs.copyFileSync(path.join(MU, 'img_piano', f), path.join(PPI, f));
fs.copyFileSync(path.join(MU, 'img_ia', 'G12_acorde_lamina.svg'), path.join(PUB, 'N1_que_es_acorde.svg'));
fs.copyFileSync(path.join(MU, 'img_ia', 'G08_cuerdas_lamina.svg'), path.join(PUB, 'N1_cuerdas.svg'));   /* G-08 girada: diapasón vertical como las demás láminas */
const envolver = (jpg, out, w, h, label) => { const b = fs.readFileSync(path.join(MU, 'img_ia', 'web', jpg)).toString('base64');
  fs.writeFileSync(path.join(PUB, out), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><title>${label}</title><image width="${w}" height="${h}" href="data:image/jpeg;base64,${b}"/></svg>`); };
const tam = f => { const b = fs.readFileSync(path.join(MU, 'img_ia', 'web', f)); let i = 2; while (i < b.length) { const m = b[i + 1], L = b.readUInt16BE(i + 2); if (m >= 0xC0 && m <= 0xC2) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + L; } };
[['G07_cualidades.jpg', 'N1_cualidades_sonido.svg', 'Cualidades del sonido'], ['G13_rasgueo.jpg', 'G13_rasgueo.svg', 'Mano rasgueando las cuerdas'], ['G14_arpegio.jpg', 'G14_arpegio.svg', 'Mano derecha tocando un arpegio']].forEach(([j, o, l]) => { const [w, h] = tam(j); envolver(j, o, w, h, l); });
for (const j of ['G02_partes_guitarra', 'G03_postura', 'G04_mano_izquierda', 'G05_mano_derecha', 'G09_clasica', 'G10_acustica', 'G11_electrica']) fs.copyFileSync(path.join(MU, 'img_ia', j + '.jpg'), path.join(PUB, j + '.jpg'));
console.log('ok', OUT, (t.length / 1024).toFixed(0) + ' KB ·', fs.readdirSync(PUB).length, 'archivos en guitarra_img ·', NUEVAS.length, 'láminas con texto');
