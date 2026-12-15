/* ===== AMA Diccionario musical institucional · AMA-EXP-10.5.2 (2026-12-15) =====
   Denominación (AMA-EXP-10.5.3): AMA Music Glossary — Glosario Musical AMA.
   Fuente única del glosario. La usan GLOSS (Vocabulario de la lección), la Biblioteca y Music Start.
   · Los 40 términos y sus definiciones son los publicados hasta la v191, sin cambios y en el mismo orden.
   · Campos de cada término: id (permanente, no se reutiliza), termino, sinonimos, categoria, carreras, nivel,
     definicion, clases, visual, sonoro, interactivo, relacionados, estado, pendiente.
   · Campo vacío = sin información comprobada. No se llena con suposiciones.
   · categoria: clasificación organizativa provisional (pendiente: revisión editorial del director).
   · carreras: solo cuando la propia definición nombra el instrumento o la materia; vacío = término general.
     Claves: las seis carreras (guitarra, piano, bajo, bateria, canto, audio-tecnica), la asignatura ia
     y nivel-4 (Formación Integral y Cultura de Servicio AMA). Un filtro solo aparece si tiene términos.
   · visual: láminas ya publicadas (IMGTX). sonoro: demostraciones generadas con AMA.son, sin archivos nuevos.
     interactivo: vistas que ya existen en la plataforma. Nada suena sin un toque; un solo sonido a la vez.
   · Ampliación (banco de 200 términos o la que autorice el director): agregar objetos a T con un id nuevo
     y estado 'propuesta'; solo se muestran los de estado 'publicada'. */
(function (g) {
  'use strict';
  var A = g.AMA = g.AMA || {};
  if (A.dic) return;
  var CAT = ['Ritmo y tiempo', 'Alturas y melodía', 'Armonía', 'Lectura y escritura', 'Expresión e interpretación',
    'Técnica del instrumento', 'Voz', 'Sonido en vivo', 'Música e IA'];
  var CAR = { guitarra: 'Guitarra', piano: 'Piano', bajo: 'Bajo', bateria: 'Batería', canto: 'Canto', 'audio-tecnica': 'Audio Técnica',
    ia: 'Música e IA', 'nivel-4': 'Nivel 4 · Formación Integral y Cultura de Servicio AMA' };
  var NOMBRE = 'AMA Music Glossary — Glosario Musical AMA', TITULO = 'Glosario Musical AMA';
  function t(id, termino, definicion, categoria, o) {
    o = o || {};
    return { id: id, termino: termino, sinonimos: [], categoria: categoria, carreras: o.car || [], nivel: '', definicion: definicion,
      clases: [], visual: o.ver || [], sonoro: o.son || [], interactivo: o.pra || [], relacionados: [], estado: 'publicada', pendiente: ['categoria'] };
  }
  var I = 'piano/img/', G = 'guitarra/img/';
  var T = [
    t('pulso', 'pulso', 'El «latido» de la música: golpes constantes, como los de tu corazón.', CAT[0], { son: ['pulso'], pra: ['metronomo'] }),
    t('compas', 'compás', 'Un grupo de pulsos. Por ejemplo, contar 1-2-3-4 y volver a empezar.', CAT[0]),
    t('ritmo', 'ritmo', 'La organización del sonido, el movimiento o los elementos en el tiempo.', CAT[0], { ver: [G + 'AMA_elementos.svg'] }),
    t('melodia', 'melodía', 'La parte que puedes cantar o silbar: una línea de notas una tras otra.', CAT[1], { ver: [G + 'AMA_elementos.svg'], son: ['melodia'] }),
    t('armonia', 'armonía', 'Notas que suenan al mismo tiempo y se acompañan.', CAT[2], { ver: [G + 'AMA_elementos.svg'], son: ['acorde'] }),
    t('acorde', 'acorde', 'Tres o más notas que suenan juntas.', CAT[2], { ver: [I + 'P1_acorde_C.svg'], son: ['acorde'] }),
    t('escala', 'escala', 'Una escalera de notas ordenadas de grave a agudo.', CAT[1], { ver: [I + 'P1_grados.svg'], son: ['escala'] }),
    t('nota', 'nota', 'Un sonido con un nombre: Do, Re, Mi, Fa, Sol, La, Si.', CAT[1], { ver: [I + 'P1_teclas_blancas.svg'], son: ['notas'], pra: ['instrumento'] }),
    t('pentagrama', 'pentagrama', 'Las cinco líneas donde se escriben las notas.', CAT[3], { ver: [G + 'N1_pentagrama_basico.svg'] }),
    t('clave-de-sol', 'clave de sol', 'El símbolo al inicio del pentagrama que indica dónde está la nota Sol.', CAT[3], { ver: [G + 'N1_pentagrama_basico.svg'] }),
    t('intervalo', 'intervalo', 'La distancia entre dos notas.', CAT[1], { ver: [I + 'P2_intervalos.svg'] }),
    t('tonalidad', 'tonalidad', 'La «familia» de notas que usa una canción; su casa sonora.', CAT[2]),
    t('afinacion', 'afinación', 'Que una nota suene en su altura justa, ni alta ni baja.', CAT[1], { pra: ['afinador'] }),
    t('tempo', 'tempo', 'Qué tan rápida o lenta va la música.', CAT[0], { pra: ['metronomo'] }),
    t('metronomo', 'metrónomo', 'Un aparato que marca el pulso con clics para que no te apresures.', CAT[0], { pra: ['metronomo'] }),
    t('octava', 'octava', 'La misma nota, pero más grave o más aguda (ocho notas después).', CAT[1], { ver: [I + 'P1_octavas.svg'], son: ['octava'], pra: ['instrumento'] }),
    t('semitono', 'semitono', 'La distancia más pequeña entre dos notas del piano.', CAT[1], { ver: [I + 'P1_tono_semitono.svg'], son: ['semitono'], pra: ['instrumento'] }),
    t('figura', 'figura', 'El símbolo que dice cuánto dura una nota.', CAT[3], { ver: [G + 'N1_figuras.svg'] }),
    t('silencio', 'silencio', 'Una pausa escrita: también cuenta en la música.', CAT[3], { ver: [G + 'N1_figuras.svg'] }),
    t('dinamica', 'dinámica', 'Qué tan fuerte o suave se toca o canta.', CAT[4], { ver: [I + 'P2_dinamicas_forma.svg'], son: ['dinamica'] }),
    t('arpegio', 'arpegio', 'Las notas de un acorde tocadas una por una.', CAT[2], { ver: [I + 'P2_arpegio_dos_manos.svg'], son: ['arpegio'] }),
    t('cejilla', 'cejilla', 'Cuando un dedo presiona varias cuerdas a la vez en la guitarra.', CAT[5], { car: ['guitarra'], ver: [G + 'G2_cejilla.svg'] }),
    t('rasgueo', 'rasgueo', 'Pasar la mano sobre las cuerdas de la guitarra para que suenen juntas.', CAT[5], { car: ['guitarra'], ver: [G + 'G2_rasgueos.svg'] }),
    t('diafragma', 'diafragma', 'El músculo debajo de los pulmones que te ayuda a respirar y a sostener el aire al cantar.', CAT[6], { car: ['canto'] }),
    t('registro', 'registro', 'La zona de tu voz: grave, media o aguda.', CAT[6], { car: ['canto'] }),
    t('resonancia', 'resonancia', 'La vibración del sonido en tu cuerpo, que hace tu voz más llena.', CAT[6], { car: ['canto'] }),
    t('dictado', 'dictado', 'Escuchar una música y escribirla.', CAT[3]),
    t('cifrado', 'cifrado', 'Escribir los acordes con letras, como C, G o Am.', CAT[3], { ver: [I + 'P1_leer_cifrado.svg'] }),
    t('ensamble', 'ensamble', 'Tocar o cantar en grupo, escuchándose unos a otros.', CAT[4]),
    t('improvisacion', 'improvisación', 'Inventar música en el momento.', CAT[4]),
    t('consola', 'consola', 'La mesa donde el ingeniero de sonido junta y controla todos los micrófonos e instrumentos.', CAT[7], { car: ['audio-tecnica'] }),
    t('ganancia', 'ganancia', 'Qué tan fuerte entra la señal de tu micrófono o instrumento a la consola.', CAT[7], { car: ['audio-tecnica'] }),
    t('retorno', 'retorno', 'El parlante o audífono que te deja escucharte a ti y a la banda en el escenario.', CAT[7], { car: ['audio-tecnica'] }),
    t('acople', 'acople', 'El pitido fuerte que aparece cuando un micrófono capta su propio sonido del parlante.', CAT[7], { car: ['audio-tecnica'] }),
    t('ecualizacion', 'ecualización', 'Subir o bajar graves, medios y agudos para que cada sonido se escuche claro.', CAT[7], { car: ['audio-tecnica'] }),
    t('prompt', 'prompt', 'La instrucción escrita que le das a una inteligencia artificial para que haga algo.', CAT[8], { car: ['ia'] }),
    t('triada', 'tríada', 'Acorde de tres notas: raíz, tercera y quinta.', CAT[2], { ver: [I + 'P1_construir_triada.svg'], son: ['acorde'] }),
    t('septima', 'séptima', 'Cuarta nota que se agrega a una tríada; da un sonido más rico.', CAT[2], { ver: [G + 'G2_septimas.svg'] }),
    t('caja', 'caja', 'Forma de dedos de la escala que se puede mover por el mástil.', CAT[5], { ver: [G + 'G3_pentatonica.svg'] }),
    t('celula-ritmica', 'célula rítmica', 'Grupo corto de figuras dentro de un pulso, que se repite como patrón.', CAT[0])
  ];
  /* Demostraciones: [nota MIDI, inicio en s, duración en s, volumen]. Solo lo que define el término. */
  var SON = {
    pulso: { e: 'Escuchar 4 pulsos (60 por minuto)', n: [[84, 0, .06, .3], [84, 1, .06, .3], [84, 2, .06, .3], [84, 3, .06, .3]], tipo: 'square' },
    notas: { e: 'Escuchar DO RE MI FA SOL LA SI', n: [60, 62, 64, 65, 67, 69, 71].map(function (m, i) { return [m, i * .5, .45, .25]; }) },
    escala: { e: 'Escuchar la escala de DO, de grave a agudo', n: [60, 62, 64, 65, 67, 69, 71, 72].map(function (m, i) { return [m, i * .45, .4, .25]; }) },
    melodia: { e: 'Escuchar notas una tras otra: DO RE MI FA SOL', n: [60, 62, 64, 65, 67].map(function (m, i) { return [m, i * .5, .45, .25]; }) },
    acorde: { e: 'Escuchar DO + MI + SOL al mismo tiempo', n: [[60, 0, 1.6, .16], [64, 0, 1.6, .16], [67, 0, 1.6, .16]] },
    arpegio: { e: 'Escuchar DO, MI y SOL uno por uno', n: [[60, 0, 1.8, .2], [64, .5, 1.3, .2], [67, 1, .8, .2]] },
    octava: { e: 'Escuchar DO4 y luego DO5', n: [[60, 0, .8, .25], [72, 1, .8, .25]] },
    semitono: { e: 'Escuchar MI y FA: teclas vecinas', n: [[64, 0, .8, .25], [65, 1, .8, .25]] },
    dinamica: { e: 'Escuchar DO suave y luego fuerte', n: [[60, 0, .9, .06], [60, 1.2, .9, .3]] }
  };
  var PRA = { metronomo: { e: 'Practicar con el metrónomo', v: 'practica' }, afinador: { e: 'Practicar con el afinador', v: 'lab' }, instrumento: { e: 'Practicar en el instrumento virtual', v: 'vinst' } };
  var nrm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var ex = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function publicados() { return T.filter(function (x) { return x.estado === 'publicada'; }); }
  function gloss() { return publicados().map(function (x) { return [x.termino, x.definicion]; }); }
  function buscar(q, cat, car) {
    var n = nrm(q || '').trim();
    return publicados().filter(function (x) {
      if (cat && x.categoria !== cat) return false;
      if (car === 'general' ? x.carreras.length : car && x.carreras.indexOf(car) < 0) return false;
      return !n || nrm([x.termino, x.definicion].concat(x.sinonimos).join(' ')).indexOf(n) >= 0;
    });
  }
  function categorias() { var u = {}; publicados().forEach(function (x) { if (x.categoria) u[x.categoria] = 1; }); return CAT.filter(function (c) { return u[c]; }); }
  function carreras() { var u = {}; publicados().forEach(function (x) { x.carreras.forEach(function (c) { u[c] = 1; }); }); return Object.keys(CAR).filter(function (c) { return u[c]; }); }
  /* ---- Interfaz compartida (Biblioteca y Music Start) ---- */
  var F = {}, vivo = null;
  function filtros(p) {
    var f = F[p] || (F[p] = { cat: '', car: '' });
    var op = function (v, e, s) { return '<option value="' + ex(v) + '"' + (v === s ? ' selected' : '') + '>' + ex(e) + '</option>'; };
    return '<div class="dic-f"><label><span>Categoría</span><select data-dic-f="cat" data-dic-p="' + p + '">' + op('', 'Todas', f.cat)
      + categorias().map(function (c) { return op(c, c, f.cat); }).join('') + '</select></label>'
      + '<label><span>Carrera</span><select data-dic-f="car" data-dic-p="' + p + '">' + op('', 'Todas', f.car) + op('general', 'Términos generales', f.car)
      + carreras().map(function (c) { return op(c, CAR[c], f.car); }).join('') + '</select></label></div>';
  }
  function ficha(x) {
    var b = '';
    if (x.visual.length) b += '<button class="btn ghost dic-b" data-dic-ver="' + x.id + '" aria-expanded="false">👀 Ver</button>';
    if (x.sonoro.length && SON[x.sonoro[0]]) b += '<button class="btn ghost dic-b" data-dic-son="' + x.id + '" aria-label="' + ex(SON[x.sonoro[0]].e) + '">🔊 Escuchar</button>';
    if (x.interactivo.length && PRA[x.interactivo[0]]) b += '<button class="btn ghost dic-b" data-dic-go="' + PRA[x.interactivo[0]].v + '" aria-label="' + ex(PRA[x.interactivo[0]].e) + '">✋ Practicar</button>';
    return '<div class="gl" data-dic="' + x.id + '"><b>' + ex(x.termino) + '</b>: ' + ex(x.definicion)
      + (b ? '<div class="dic-r">' + b + '</div><div class="dic-v" hidden></div>' : '') + '</div>';
  }
  /* p: 'b' Biblioteca, 'm' Music Start. Devuelve la cantidad mostrada. */
  function pintar(p, q, lista, cuenta) {
    if (!lista) return 0;
    var f = F[p] || (F[p] = { cat: '', car: '' }), r = buscar(q, f.cat, f.car), fz = lista.previousElementSibling;
    if (!fz || !fz.classList.contains('dic-f')) { lista.insertAdjacentHTML('beforebegin', filtros(p)); }
    if (cuenta) cuenta.textContent = r.length + ' palabras';
    lista.innerHTML = r.map(ficha).join('') || '<p class="mute">Sin resultados.</p>';
    return r.length;
  }
  function parar() { if (vivo) { vivo = null; if (A.metro) A.metro.silenciar(); } }
  function escuchar(id) {
    var x = T.filter(function (y) { return y.id === id; })[0], s = x && SON[x.sonoro[0]];
    if (!s || !A.son) return false;
    var ya = vivo === id; parar(); if (A.metro) A.metro.empieza('diccionario', parar);
    if (ya) return false;                                   // segundo toque: detiene
    var c = A.son.reanudar(); if (!c) return false;
    var t0 = c.currentTime + .05, dest = A.metro ? A.metro.salida() : c.destination, fin = 0;
    s.n.forEach(function (n) { A.son.tono(n[0], { cuando: t0 + n[1], dur: n[2], vol: n[3], tipo: s.tipo || 'triangle', destino: dest }); fin = Math.max(fin, n[1] + n[2]); });
    vivo = id; setTimeout(function () { if (vivo === id) vivo = null; }, (fin + .3) * 1000);
    return true;
  }
  function ver(btn) {
    var x = T.filter(function (y) { return y.id === btn.getAttribute('data-dic-ver'); })[0], v = btn.parentNode.nextElementSibling;
    if (!x || !v) return;
    var abre = v.hidden;
    if (abre && !v.innerHTML) v.innerHTML = x.visual.map(function (src) { var tx = typeof IMGTX !== 'undefined' && IMGTX[src]; return typeof gImg === 'function' ? gImg(tx ? tx[0] : x.termino, src) : ''; }).join('');
    v.hidden = !abre; btn.setAttribute('aria-expanded', abre ? 'true' : 'false');
  }
  if (g.document) {
    g.document.addEventListener('click', function (e) {
      var b = e.target && e.target.closest && e.target.closest('[data-dic-ver],[data-dic-son],[data-dic-go]');
      if (!b) return;
      if (b.hasAttribute('data-dic-ver')) ver(b);
      else if (b.hasAttribute('data-dic-son')) escuchar(b.getAttribute('data-dic-son'));
      else if (typeof go === 'function') { parar(); go(b.getAttribute('data-dic-go')); g.scrollTo && g.scrollTo(0, 0); }
    });
    g.document.addEventListener('change', function (e) {
      var s = e.target; if (!s || !s.hasAttribute || !s.hasAttribute('data-dic-f')) return;
      var p = s.getAttribute('data-dic-p'), f = F[p] || (F[p] = { cat: '', car: '' }); f[s.getAttribute('data-dic-f')] = s.value;
      if (p === 'b' && typeof biblio === 'function') biblio(); else if (p === 'm' && typeof msGl === 'function') msGl();
    });
  }
  A.dic = Object.freeze({ version: '10.5.3', NOMBRE: NOMBRE, TITULO: TITULO, CATEGORIAS: CAT, CARRERAS: CAR, terminos: function () { return T.slice(); },
    gloss: gloss, buscar: buscar, categorias: categorias, carreras: carreras, pintar: pintar, escuchar: escuchar, parar: parar,
    sonidos: function () { return Object.keys(SON); }, practicas: function () { return Object.keys(PRA); } });
})(typeof window !== 'undefined' ? window : globalThis);
/* ===== /AMA Diccionario ===== */
