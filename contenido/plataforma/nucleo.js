/* ===== AMA Núcleo musical institucional · AMA-EXP-10.4.3-F0/F2 (2026-12-14) =====
   Espacio de nombres único: AMA.mus (teoría) y AMA.son (sonido).
   F0: ninguna herramienta lo usa todavía. Cargarlo no crea audio, no suena,
   no escribe datos y no toca la pantalla. Valores copiados tal cual de la v190
   (SN/CN, LBN, SCN, NCOL/NTXT, viOpen, PZ) y de AMA_VISUAL_STANDARD.md. */
(function (g) {
  'use strict';
  var A = g.AMA = g.AMA || {};
  if (A.mus) return;                                   // idempotente
  var fz = Object.freeze;

  /* ---------- Notas ---------- */
  var LAT = fz(['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si']);      // = SCN
  var INT = fz(['C', 'D', 'E', 'F', 'G', 'A', 'B']);
  var NAT = fz([0, 2, 4, 5, 7, 9, 11]);                           // clase de altura de cada natural
  var GRAFIAS = fz({
    sostenidos: fz(['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si']), // = SN
    bemoles: fz(['Do', 'Re♭', 'Re', 'Mi♭', 'Mi', 'Fa', 'Sol♭', 'Sol', 'La♭', 'La', 'Si♭', 'Si']),
    laboratorio: fz(['Do', 'Do♯', 'Re', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'Si♭', 'Si']), // = LBN
    cifrado: fz(['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']), // = CN
    cifradoBemoles: fz(['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'])
  });
  var ALT = { '': 0, '♯': 1, '#': 1, '♭': -1, 'b': -1, '𝄪': 2, 'x': 2, '##': 2, '♯♯': 2, '𝄫': -2, 'bb': -2, '♭♭': -2 };
  var SIG = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };

  function entero(m) { if (typeof m !== 'number' || !isFinite(m) || Math.floor(m) !== m) throw new TypeError('MIDI entero esperado: ' + m); return m; }
  function clase(m) { return ((entero(m) % 12) + 12) % 12; }
  function octava(m) { return Math.floor(entero(m) / 12) - 1; }          // DO4 = 60 (octava científica)
  function nombre(m, o) {
    o = o || {}; var t = GRAFIAS[o.grafia || 'sostenidos'];
    if (!t) throw new Error('Grafía desconocida: ' + o.grafia);
    return t[clase(m)] + (o.octava ? octava(m) : '');
  }
  // Lee «Do♯4», «Re♭», «C#4», «Bb3», «Si♯3»… y devuelve {letra, alteracion, octava, midi}
  var RX = /^\s*(Do|Re|Mi|Fa|Sol|La|Si|[A-G])(𝄪|𝄫|♯♯|♭♭|##|bb|♯|#|♭|b|x)?(-?\d+)?\s*$/;
  function leer(s) {
    var r = RX.exec(String(s)); if (!r) return null;
    var i = LAT.indexOf(r[1]); if (i < 0) i = INT.indexOf(r[1]);
    var a = ALT[r[2] || ''], oc = r[3] === undefined ? null : +r[3];
    var pc = ((NAT[i] + a) % 12 + 12) % 12;
    return fz({ letra: i, alteracion: a, octava: oc, clase: pc, midi: oc === null ? null : (oc + 1) * 12 + NAT[i] + a });
  }
  function escribir(letra, alt, oc, latino) {
    return (latino === false ? INT : LAT)[letra] + SIG[alt] + (oc === null || oc === undefined ? '' : oc);
  }
  // Todas las grafías de un MIDI con hasta doble alteración (Do = Si♯ = Re𝄫)
  function enarmonicos(m, o) {
    o = o || {}; var out = [], mm = entero(m);
    for (var i = 0; i < 7; i++) for (var a = -2; a <= 2; a++) {
      var d = mm - NAT[i] - a; if (d % 12) continue;
      out.push(escribir(i, a, o.octava ? d / 12 - 1 : null, o.latino));
    }
    return out;
  }
  function equivalentes(x, y) {
    var a = leer(x), b = leer(y); if (!a || !b) return false;
    return (a.octava === null || b.octava === null) ? a.clase === b.clase : a.midi === b.midi;
  }

  /* ---------- Frecuencia (temperamento igual, La4 = 440 Hz, sin redondeos) ---------- */
  var LA = 440;
  function frec(m, la) { return (la || LA) * Math.pow(2, (m - 69) / 12); }   // misma expresión que lbF
  function midiExacto(f, la) { if (!(f > 0)) return NaN; return 69 + 12 * Math.log2(f / (la || LA)); }
  function aNota(f, la) {
    var x = midiExacto(f, la); if (isNaN(x)) return null;
    var m = Math.round(x);
    return fz({ midi: m, exacto: x, cents: (x - m) * 100, nombre: nombre(m), octava: octava(m) });
  }

  /* ---------- Colores oficiales por nota (AMA_VISUAL_STANDARD.md) ---------- */
  var COLOR = fz({ Do: '#E5312B', Re: '#F07C1B', Mi: '#F2C41B', Fa: '#3FAE4A', Sol: '#3FB6E8', La: '#4B4FC4', Si: '#9B4FD1' }); // = NCOL
  var TEXTO = fz({ '#E5312B': '#000', '#F07C1B': '#000', '#F2C41B': '#000', '#3FAE4A': '#000', '#3FB6E8': '#000', '#4B4FC4': '#fff', '#9B4FD1': '#fff' }); // = NTXT
  // Altera­dos: en acordes conservan el color de su natural con el signo al lado; en escalas van en negro.
  function color(n, o) {
    o = o || {};
    var p = typeof n === 'number' ? leer(nombre(n, { grafia: o.grafia })) : leer(n);
    if (!p) return null;
    var nat = LAT[p.letra], signo = SIG[p.alteracion], txt = nat + signo;
    if (p.alteracion && o.contexto === 'escala') return fz({ fondo: '#000', texto: '#fff', nombre: txt, natural: nat, signo: signo });
    var c = COLOR[nat];
    return fz({ fondo: c, texto: TEXTO[c], nombre: txt, natural: nat, signo: signo });
  }
  // Batería: colores por extremidad, nunca por nota (= tabla PZ de la v190)
  var BATERIA = fz({
    D: fz({ color: '#E5312B', nombre: 'Mano derecha' }),
    I: fz({ color: '#2370D6', nombre: 'Mano izquierda' }),
    PD: fz({ color: '#2E9E4F', nombre: 'Pie derecho (bombo)' }),
    PI: fz({ color: '#8E3BB8', nombre: 'Pie izquierdo (hi-hat)' })
  });

  /* ---------- Instrumentos y carreras (extensible) ----------
     cuerdas: altura SONORA al aire, de la 1.ª (aguda) a la última (grave).
     transposicion: semitonos de lo escrito a lo que suena. El núcleo nunca la aplica
     por su cuenta: se pide con sonoraDe() o escritaDe(). */
  var INS = {};
  function registrar(id, c) {
    if (!id || INS[id]) throw new Error('Instrumento vacío o ya registrado: ' + id);
    c = c || {};
    var cu = c.cuerdas ? fz(c.cuerdas.map(entero)) : null;
    INS[id] = fz({ id: id, nombre: c.nombre || id, cuerdas: cu, transposicion: entero(c.transposicion || 0),
      clave: c.clave || null, rango: c.rango ? fz(c.rango.map(entero)) : null, trastes: c.trastes || null });
    return INS[id];
  }
  function instrumento(id) { return INS[id] || null; }
  function lista() { return Object.keys(INS); }
  function sonoraDe(id, escrita) { return entero(escrita) + instrumento(id).transposicion; }
  function escritaDe(id, sonora) { return entero(sonora) - instrumento(id).transposicion; }
  function traste(id, cuerda, t) { var i = instrumento(id); return i.cuerdas[cuerda - 1] + entero(t); } // altura sonora
  registrar('guitarra', { nombre: 'Guitarra', cuerdas: [64, 59, 55, 50, 45, 40], transposicion: -12, clave: 'sol' });   // = viOpen
  registrar('bajo5', { nombre: 'Bajo de 5 cuerdas', cuerdas: [43, 38, 33, 28, 23], transposicion: -12, clave: 'fa' });
  registrar('bajo4', { nombre: 'Bajo de 4 cuerdas', cuerdas: [43, 38, 33, 28], transposicion: -12, clave: 'fa' });
  registrar('piano', { nombre: 'Piano', rango: [21, 108], transposicion: 0, clave: 'sol y fa' });

  A.mus = fz({
    version: 'F2', LA4: LA, LATINO: LAT, INTERNACIONAL: INT, GRAFIAS: GRAFIAS,
    clase: clase, octava: octava, nombre: nombre, leer: leer, enarmonicos: enarmonicos, equivalentes: equivalentes,
    frec: frec, midiExacto: midiExacto, aNota: aNota,
    COLOR: COLOR, TEXTO: TEXTO, color: color, BATERIA: BATERIA,
    registrar: registrar, instrumento: instrumento, instrumentos: lista, sonoraDe: sonoraDe, escritaDe: escritaDe, traste: traste
  });

  /* ---------- Sonido común: nada se crea ni suena hasta que una herramienta lo pida ---------- */
  var ctx = null;
  function gesto() { var u = g.navigator && g.navigator.userActivation; return !u || u.hasBeenActive; }
  // o.compatible (F2): lo usa el AC() existente, que siempre creó su contexto al pedirlo; crear un contexto no produce sonido.
  function contexto(o) {
    if (ctx) return ctx;
    if (!(o && o.compatible) && !gesto()) return null;   // sin reproducción automática
    var C = g.AudioContext || g.webkitAudioContext; if (!C) return null;
    ctx = new C(); return ctx;
  }
  function reanudar() { var c = contexto(); if (c && c.state === 'suspended') c.resume(); return c; }
  function tono(m, o) {
    if (!gesto()) return null;                          // nunca suena sin un toque del estudiante
    o = o || {}; var c = reanudar(); if (!c) return null;
    var t = o.cuando || c.currentTime, d = o.dur || 0.6, v = o.vol || 0.25;
    var os = c.createOscillator(), ga = c.createGain();
    os.type = o.tipo || 'sine'; os.frequency.value = frec(m, o.la);
    ga.gain.setValueAtTime(0.0001, t); ga.gain.exponentialRampToValueAtTime(v, t + 0.01);
    ga.gain.exponentialRampToValueAtTime(0.0001, t + d);
    os.connect(ga).connect(o.destino || c.destination); os.start(t); os.stop(t + d + 0.05);
    return os;
  }
  A.son = fz({ contexto: contexto, reanudar: reanudar, tono: tono, creado: function () { return !!ctx; } });
})(typeof window !== 'undefined' ? window : globalThis);
/* ===== /AMA Núcleo musical ===== */
