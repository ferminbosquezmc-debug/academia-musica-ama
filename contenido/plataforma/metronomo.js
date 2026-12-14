/* ===== AMA Metrónomo institucional · AMA-EXP-10.4.4 (2026-12-14) =====
   AMA.metro: lo común de los metrónomos. Cargarlo no crea audio ni suena.
   · limitar(bpm, min, max): rango 40–200 por defecto; PASO = 5.
   · pulso(bpm) en segundos y periodoMs(bpm) en milisegundos.
   · pulsos(fn, bpm): llama fn de inmediato y luego cada 60000/bpm ms, el mismo reloj de la v190;
     devuelve { cambiar(bpm), parar(), activo() }.
   · empieza(nombre, detener): un solo metrónomo suena a la vez; al empezar uno se detiene el anterior
     con su propio «Detener». detenerTodo(): al salir de una pantalla.
   · salida() / silenciar(): salida de sonido que se corta al instante, para clics ya programados.
   Cada herramienta conserva sus sonidos, compases, acentos, subdivisiones y ejercicios. */
(function (g) {
  'use strict';
  var A = g.AMA = g.AMA || {};
  if (A.metro) return;
  var MIN = 40, MAX = 200, PASO = 5, act = null, bus = null;
  function limitar(b, min, max) { return Math.max(min == null ? MIN : min, Math.min(max == null ? MAX : max, b)); }
  function pulso(b) { return 60 / b; }
  function periodoMs(b) { return 60000 / b; }
  function pulsos(fn, b) {
    var t = null;
    var c = {
      cambiar: function (n) { if (t === null) return; clearInterval(t); t = setInterval(fn, 60000 / n); },
      parar: function () { if (t !== null) { clearInterval(t); t = null; } },
      activo: function () { return t !== null; }
    };
    fn(); t = setInterval(fn, 60000 / b);
    return c;
  }
  function soltar() { if (act) { var p = act; act = null; try { p.d(); } catch (e) {} } }
  function empieza(nombre, detener) { if (act && act.d !== detener) soltar(); act = { n: nombre, d: detener }; }
  function silenciar() { if (bus) { try { bus.disconnect(); } catch (e) {} bus = null; } }
  function detenerTodo() { soltar(); silenciar(); }
  function salida() {
    var c = A.son.contexto({ compatible: true });
    if (!bus || bus.context !== c) { bus = c.createGain(); bus.connect(c.destination); }
    return bus;
  }
  A.metro = Object.freeze({
    MIN: MIN, MAX: MAX, PASO: PASO, limitar: limitar, pulso: pulso, periodoMs: periodoMs, pulsos: pulsos,
    empieza: empieza, detenerTodo: detenerTodo, salida: salida, silenciar: silenciar,
    activo: function () { return act ? act.n : null; }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* ===== /AMA Metrónomo ===== */
