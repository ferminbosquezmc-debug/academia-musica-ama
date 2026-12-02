/* ===== G1-ALCANCE (SMI-08.5, 2026-12-02): las prácticas de Guitarra N1 piden solo lo ya enseñado =====
   · Las clases 8, 10 y 11 mostraban «Prácticas interactivas» antiguas con contenido de niveles superiores
     (D.C./Fine/Coda, octava en las cuerdas 5–3, posiciones y «espejos», Dm, C, G, F con cejilla, escala de Sol mayor).
   · G1ALC.retira: lecciones antiguas que dejan de mostrarse en esa clase. G1MAP NO cambia: lo usa la migración del
     avance (S.g1mig) y una lista vacía marcaría la clase como completada.
   · Las lecciones retiradas se conservan y se reubican en la clase del Nivel 2 que enseña su tema (G23MAP, en
     subir_alcance_g1.js): «Tonos, semitonos y el mástil» → 14, «Acordes menores: Em, Am y Dm» → 20,
     «Escala mayor y acordes C, G y F» → 21. «Leer la partitura y tocar con claridad» (D.C., Fine, Coda) no tiene
     clase que lo enseñe: queda conservada y sin asignar, a decisión del director.
   · G1ALC.pra: práctica equivalente al nivel de cada clase, con componentes existentes (fb, chords, tips, strum, handL, Z).
   · CH/FG: se agregan los diagramas de E y A (acordes del Nivel 1 que no estaban). No cambia ningún otro acorde. ===== */
Object.assign(CH, { E: [0, 2, 2, 1, 0, 0], A: [-1, 0, 2, 2, 2, 0] });
Object.assign(FG, { E: [0, 2, 3, 1, 0, 0], A: [0, 0, 1, 2, 3, 0] });
const g1alcCab = (t, d) => '<div class="card" style="border-color:var(--gold)"><h3>🎛️ Práctica interactiva · ' + t + '</h3><p class="mute" style="margin-top:4px;font-size:14px">' + d + '</p></div>';
const G1ALC = {
  retira: { 8: [9], 10: [3, 6], 11: [8] },
  pra: {
    8: () => g1alcCab('Las notas del «Himno de la alegría»', 'Solo lo que ya sabes: las notas de la 1.ª y la 2.ª cuerda y la coordinación de las dos manos.')
      + fb(3, [[1, 0, 'Mi'], [1, 1, 'Fa'], [1, 3, 'Sol'], [2, 1, 'Do'], [2, 3, 'Re']], 'Las notas del himno: MI, FA y SOL en la 1.ª cuerda; DO y RE en la 2.ª. Toca cada punto para escucharla.')
      + tips([['Pulsar la cuerda antes de pisar la nota.', 'Primero piso, luego pulso: la mano izquierda llega antes.'],
        ['Acelerar en las partes que ya salen bien.', 'Toco todo el himno al mismo tempo, con el metrónomo a 60.'],
        ['Parar al final de cada compás.', 'Practico compás por compás y después uno las dos frases sin parar.']]),
    10: () => g1alcCab('Tonos, semitonos y los acordes Am y A', 'Solo lo que ya sabes: medir tonos y semitonos en la 1.ª cuerda y formar Em, Am, E y A.')
      + Z[3]() + handL() + chords(['Em', 'Am', 'E', 'A'])
      + tips([['Contar un tono entre MI y FA.', 'Entre MI y FA, y entre SI y DO, hay solo un semitono: un traste.'],
        ['Tocar la 6.ª cuerda en Am y en A.', 'En Am y en A empiezo en la 5.ª cuerda: la 6.ª no se toca.'],
        ['Cambiar de E a Am moviendo dedo por dedo.', 'Muevo la forma completa de E una cuerda hacia la 1.ª: queda Am.']]),
    11: () => g1alcCab('La escala de Do, el acorde D y el rasgueo', 'Solo lo que ya sabes: la escala de Do mayor en primera posición, D, A y E, y los dos rasgueos del Nivel 1.')
      + fb(5, [[5, 3, 'Do'], [4, 0, 'Re'], [4, 2, 'Mi'], [4, 3, 'Fa'], [3, 0, 'Sol'], [3, 2, 'La'], [2, 0, 'Si'], [2, 1, 'Do']], 'Escala de Do mayor en primera posición, de la 5.ª a la 2.ª cuerda. Toca cada punto en orden para escucharla.')
      + chords(['D', 'A', 'E'])
      + strum('Los dos rasgueos del Nivel 1', [['Negras', 'D·D·D·D·'], ['Corcheas', 'DUDUDUDU']], 'D = hacia abajo (↓) · U = hacia arriba (↑). El movimiento sale de la muñeca.')
      + tips([['Tocar la 6.ª y la 5.ª cuerda en D.', 'En D solo suenan de la 4.ª a la 1.ª.'],
        ['Mover todo el brazo al rasguear.', 'El movimiento sale de la muñeca: ↓ hacia el suelo, ↑ hacia el techo.'],
        ['Saltarse notas al subir la escala.', 'Una nota por pulso con el metrónomo, nombrándola en voz alta.']])
  }
};
/* ===== FIN G1-ALCANCE ===== */
