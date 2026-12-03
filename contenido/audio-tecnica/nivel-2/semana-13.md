# Audio Técnica · Nivel 2 · Semana 13: Flujo de señal y estructura de ganancia

> Copia fiel de la plataforma (clave `1-6-0`). No se edita aquí: ver `contenido/audio-tecnica/README.md`.

**Nivel:** 2 · Control y procesamiento del audio  
**Semana:** 13 de 36

## Objetivos

- Explicar qué es una señal de audio y cómo se diferencia del sonido.
- Describir el recorrido de la señal desde la fuente hasta los parlantes.
- Distinguir las etapas de entrada, procesamiento y salida.
- Ajustar la ganancia de entrada para un nivel sano.
- Reconocer los niveles de señal más comunes y por qué no se mezclan.
- Identificar el clipping y la saturación, y cómo evitarlos.
- Aplicar una buena estructura de ganancia de principio a fin.

## Temas

1. Qué es una señal de audio
2. Recorrido de la señal
3. Entrada, procesamiento y salida
4. Ganancia de entrada
5. Niveles de señal
6. Clipping y saturación
7. Estructura de ganancia

## Presentación

¡Bienvenido al Nivel 2! En el Nivel 1 conociste cada pieza del sistema. Ahora vas a entender cómo se conectan: el **camino que recorre la señal** desde tu voz hasta los parlantes, y cómo ajustar su nivel en cada etapa para que suene limpia, sin ruido y sin distorsión.

A esto se le llama **estructura de ganancia**, y es la base de todo lo que verás en este nivel: ecualización, monitores y efectos.

## Contenido teórico

### Lección 1 · Qué es una señal de audio

El **sonido** es vibración en el aire. La **señal de audio** es una representación de ese sonido en otro formato: una corriente eléctrica que sube y baja con la misma forma que la onda sonora (**analógica**), o una lista de números que la describe (**digital**).

El micrófono convierte el sonido en señal; los parlantes convierten la señal otra vez en sonido. Todo lo que pasa en medio (cables, consola, procesadores, amplificadores) trabaja con la señal.

#### Analógica y digital

En una consola **digital**, la señal se convierte en números apenas entra (conversión analógico-digital) y vuelve a ser corriente antes de salir (conversión digital-analógica). Las reglas de nivel que vas a aprender esta semana sirven para las dos.

### Lección 2 · Recorrido de la señal

#### El recorrido de la señal

🎤 **1. Fuente**
Voz o instrumento, y el micrófono o la caja directa.

↓

🔌 **2. Cable y entrada**
XLR o línea hasta el canal de la consola.

↓

🎚️ **3. Preamplificador (ganancia)**
Sube la señal a un nivel de trabajo.

↓

🎛️ **4. Procesamiento**
Filtro, ecualizador, compresor y efectos.

↓

🔁 **5. Envíos**
Auxiliares a monitores y efectos.

↓

🎚️ **6. Fader y mezcla**
El canal se suma a la mezcla principal.

↓

🔊 **7. Salida**
Amplificador y parlantes del público o monitores.

A este recorrido se le llama **flujo de señal**. Conocerlo te permite encontrar fallas: si algo no suena, revisa paso a paso, desde la fuente hacia la salida, dónde se pierde la señal.

**Ejemplo:** si tu micrófono no suena en tu monitor pero sí en la sala, la señal llega bien hasta el fader. El problema está en el envío auxiliar o en el monitor.

### Lección 3 · Entrada, procesamiento y salida

#### Entrada · Procesamiento · Salida

#### ⬅️ Entrada

Lo que llega al sistema: micrófonos, cajas directas, líneas. Aquí se ajusta la ganancia.

#### ⚙️ Procesamiento

Lo que cambia el sonido: filtro, ecualizador, compresión, efectos y mezcla.

#### ➡️ Salida

Lo que sale del sistema: mezcla principal, monitores, grabación y transmisión.

Cualquier sistema de sonido, desde un parlante con micrófono hasta un concierto grande, sigue estas tres etapas. En cada una, la señal debe quedar en un nivel adecuado antes de pasar a la siguiente.

### Lección 4 · Ganancia de entrada

La **ganancia de entrada** es la primera y la más importante decisión del canal. Define con cuánta señal trabajan el ecualizador, los auxiliares, los efectos y el fader.

- Ajústala con la fuente tocando o cantando con su **volumen real**, también el más fuerte.
- Busca que los picos lleguen a la zona **amarilla** del medidor, sin tocar el rojo.
- Después, el fader debería quedar **cerca de 0 dB**. Si tienes que dejarlo muy abajo o muy arriba, revisa la ganancia.

Recuerda: la ganancia no es el volumen. Es la cantidad de señal que entra. El volumen de la mezcla se decide con el fader.

### Lección 5 · Niveles de señal

#### Niveles de señal típicos (valores aproximados)

🎤
**Micrófono**
Entre −60 y −40 dBu

Muy débil: necesita el preamplificador.

🎸
**Instrumento pasivo**
Alrededor de −20 dBu

Débil y de alta impedancia: caja directa o entrada Hi-Z.

🎹
**Línea profesional**
+4 dBu (nominal)

Consolas, procesadores y equipos de audio profesional.

💻
**Línea de consumo**
−10 dBV (nominal)

Reproductores, computadoras y equipos de uso doméstico.

🔊
**Parlante**
Decenas de voltios

Sale de un amplificador; nunca va a una entrada de consola.

dBu y dBV son formas de medir el nivel eléctrico de la señal. No tienes que calcularlas: basta con saber qué tipo de señal sale de cada equipo.

Cada equipo espera un tipo de señal. Si conectas una señal débil a una entrada que espera una fuerte, sonará baja y con ruido. Si conectas una fuerte a una entrada que espera una débil, se saturará.

Por eso existen la **caja directa**, el **pad** y las entradas de **línea**: para adaptar cada señal a la entrada correcta.

### Lección 6 · Clipping y saturación

Todo equipo tiene un **nivel máximo**. Si la señal lo supera, la parte de arriba de la onda se corta: es el **clipping** o recorte. Suena como una distorsión áspera y desagradable.

> 🖼️ Esquema: Onda normal y onda recortada por saturación

- En los equipos **analógicos**, al acercarse al máximo la distorsión aparece poco a poco; a veces se usa a propósito como «calidez».
- En los equipos **digitales**, pasar el máximo (0 dBFS) produce un recorte duro e inmediato. Por eso en digital se deja más **margen**.

⚠️ El clipping no solo suena mal: los picos recortados pueden dañar los parlantes de agudos. Si ves rojo, baja la ganancia.

### Lección 7 · Estructura de ganancia

#### Entre el ruido y la saturación

> 🖼️ Esquema: Escala vertical: arriba la saturación, en el medio el nivel de trabajo, abajo el piso de ruido

La buena estructura de ganancia deja la señal lejos del ruido (buena relación señal/ruido, S/R) y lejos de la saturación (margen suficiente para los picos).

La **estructura de ganancia** es ajustar el nivel en **cada etapa** del recorrido para que la señal quede siempre lejos del ruido y lejos de la saturación.

- **Fuente:** que el músico toque con un volumen razonable y constante.
- **Ganancia:** picos en amarillo, nunca en rojo.
- **Procesamiento:** si el ecualizador o un efecto suben mucho el nivel, compensa.
- **Faders:** cerca de 0 dB; la mezcla se hace con ellos.
- **Fader maestro y salida:** sin rojo en el medidor principal.
- **Amplificadores y parlantes:** el técnico los ajusta para que el sistema no sature antes que la consola.

Si una etapa está muy baja y la siguiente muy alta para compensar, el ruido crece. Si una etapa está muy alta, todo lo que viene después se distorsiona.

## Demostraciones y recursos visuales

### Demostración interactiva (paso «Ver»)

#### 🎛️ Demostración: ajusta la ganancia y el fader

Una voz entra al canal. Mueve la ganancia y el fader, y mira los medidores y la distancia entre la señal y el ruido.

> 🖼️ Esquema: Medidores del canal: entrada con ganancia y salida tras el fader

Ganancia: 30 dB** Fader: 0 dB**
La ganancia deja la señal en un nivel sano, con espacio libre antes de saturar. Ahora el **fader** ajusta el volumen en la mezcla.

Prueba: deja la ganancia baja y sube el fader al máximo; luego sube la ganancia hasta saturar e intenta arreglarlo con el fader.

## Ejemplos en la música

- **Soplido de fondo en una voz suave:** la ganancia estaba baja y el técnico subió mucho el fader; sube la ganancia y deja el fader cerca de 0 dB.
- **El coro distorsiona solo en el final:** en la prueba cantaron suave; la ganancia quedó alta para su volumen real.
- **El teclado satura aunque la ganancia está al mínimo:** el teclado está a todo volumen; bájalo o usa el pad.
- **La mezcla completa suena áspera:** la salida principal está en rojo porque se sumaron muchos canales; se baja el maestro o los faders.
- **No sale sonido en un monitor:** siguiendo el flujo de señal, se descubre que el auxiliar estaba en cero.

## Ejercicios y actividades

1. **Dibuja tu flujo de señal.** Haz un diagrama del camino de tu voz o instrumento hasta los parlantes del público y hasta tu monitor.
2. **Explora la demostración.** En el paso «Ver», deja la ganancia baja y sube el fader al máximo; luego sube la ganancia hasta saturar e intenta arreglarlo con el fader. Escribe qué aprendiste.
3. **Observa los medidores.** En tu próxima prueba de sonido, mira el medidor de tu canal mientras cantas o tocas lo más fuerte de la canción.
4. **Pregunta por los faders.** Pregúntale al técnico dónde quedan los faders después de ajustar la ganancia. ¿Están cerca de 0 dB?
5. **Busca una falla.** Si algún canal no suena en un ensayo, sigue el flujo de señal paso a paso con el técnico hasta encontrar dónde se pierde.
6. **Decide la acción.** Resuelve el ejercicio de abajo.

### Práctica interactiva (paso «Practicar»)

#### 🎯 Ejercicio: ¿qué ajustarías?

Elige la mejor acción para cada situación. Recibes la respuesta al instante; este ejercicio no se califica.

**1.** El canal del bombo marca rojo en cada golpe, aunque el fader está bajo.

**2.** La voz suave del predicador se oye con un soplido de fondo cuando el técnico sube el fader al máximo.

**3.** Todos los medidores están sanos, pero la voz está un poco baja en la mezcla del público.

**4.** El medidor de la salida principal llega al rojo, pero ningún canal satura.

**5.** El teclado conectado por línea entra demasiado fuerte aunque la ganancia está al mínimo.

## Evaluación · 10 preguntas

(Orden original; la plataforma cambia el lugar de la respuesta correcta.)

1. ¿Qué es una señal de audio?
   - ✔ Una representación eléctrica o digital del sonido
   - El sonido que sale de los parlantes
   - El ruido de fondo de la sala
   - *Explicación:* El micrófono convierte el sonido en señal; los equipos la procesan; los parlantes la vuelven a convertir en sonido.

2. ¿Cuál es el orden correcto del recorrido de la señal?
   - ✔ Fuente, preamplificador, procesamiento, envíos, fader, salida
   - Fader, fuente, salida, preamplificador
   - Salida, procesamiento, fuente
   - *Explicación:* La señal entra por la fuente, se ajusta en el preamplificador, se procesa, se envía y se mezcla antes de salir.

3. Tu micrófono suena en la sala pero no en tu monitor. ¿Dónde está probablemente el problema?
   - ✔ En el envío auxiliar o en el monitor
   - En el micrófono
   - En la ganancia
   - *Explicación:* Si suena en la sala, la señal llega bien hasta el fader. Lo que falla está en el camino hacia el monitor.

4. La ganancia de entrada está bien ajustada cuando…
   - ✔ Los picos llegan al amarillo sin tocar el rojo
   - El medidor está siempre en rojo
   - El medidor casi no se mueve
   - *Explicación:* Así hay buena señal sobre el ruido y margen antes de saturar.

5. Después de ajustar bien la ganancia, el fader debería quedar…
   - ✔ Cerca de 0 dB
   - Siempre al máximo
   - Siempre al mínimo
   - *Explicación:* Si el fader queda muy lejos de 0 dB, es señal de que la ganancia no está bien ajustada.

6. ¿Qué nivel nominal usan los equipos de línea profesionales?
   - ✔ +4 dBu
   - −60 dBu
   - Decenas de voltios
   - *Explicación:* +4 dBu es el nivel de línea profesional; −60 dBu es un micrófono y los voltios altos son de parlante.

7. El canal satura en la entrada. ¿Qué pasa si solo bajas el fader?
   - ✔ Baja el volumen, pero la distorsión sigue
   - Se corrige la distorsión
   - El canal se apaga
   - *Explicación:* La saturación ocurre en el preamplificador, antes del fader. Hay que bajar la ganancia.

8. ¿Qué es el clipping?
   - ✔ El recorte de la onda cuando la señal supera el máximo del equipo
   - Un tipo de micrófono
   - Un efecto de eco
   - *Explicación:* La parte superior de la onda se corta y aparece una distorsión áspera.

9. ¿Por qué se deja más margen en los equipos digitales?
   - ✔ Porque al superar 0 dBFS el recorte es duro e inmediato
   - Porque tienen más ruido
   - Porque no tienen medidores
   - *Explicación:* En digital no hay saturación gradual: pasar el máximo produce un recorte duro.

10. La voz tiene un soplido de fondo porque la ganancia está baja y el fader al máximo. ¿Qué haces?
   - ✔ Subir la ganancia y bajar el fader hacia 0 dB
   - Subir más el fader
   - Bajar la ganancia
   - *Explicación:* Con más ganancia la señal queda más lejos del ruido; el fader vuelve a su zona normal.

## Resumen de lo aprendido

- La **señal de audio** es el sonido convertido en electricidad o en números.
- El **flujo de señal**: fuente → preamplificador → procesamiento → envíos → fader → salida. Sirve para encontrar fallas paso a paso.
- Todo sistema tiene **entrada**, **procesamiento** y **salida**.
- Ajusta la **ganancia** con el volumen real: picos en amarillo, nunca rojo; el fader, cerca de 0 dB.
- Niveles típicos: micrófono (−60 a −40 dBu), instrumento, línea (+4 dBu o −10 dBV) y parlante. No los mezcles.
- El **clipping** recorta la onda y distorsiona; en digital es inmediato. Si ves rojo, baja la ganancia.
- La **estructura de ganancia** mantiene la señal lejos del ruido y lejos de la saturación en cada etapa.

## Glosario

- **Señal de audio:** Representación eléctrica o digital del sonido.
- **Señal analógica:** Corriente que sube y baja con la misma forma que la onda de sonido.
- **Señal digital:** Señal convertida en números para procesarla en equipos digitales.
- **Flujo de señal:** Camino que recorre la señal desde la fuente hasta la salida.
- **Preamplificador:** Etapa que eleva la señal débil del micrófono a un nivel de trabajo.
- **Ganancia de entrada:** Cantidad de señal que entra al canal desde el preamplificador.
- **Nivel nominal:** Nivel de trabajo normal de un equipo, por ejemplo +4 dBu o −10 dBV.
- **dBu:** Unidad para medir el nivel de una señal eléctrica en equipos profesionales.
- **dBFS:** Escala digital donde 0 es el máximo posible; no se debe superar.
- **Piso de ruido:** Ruido de fondo que siempre tiene un equipo, aunque no haya señal.
- **Relación señal/ruido (S/R):** Diferencia entre el nivel de la señal y el ruido de fondo. Cuanto mayor, más limpio.
- **Margen (headroom):** Espacio entre el nivel de trabajo y la saturación, para los picos.
- **Clipping (recorte):** Distorsión que aparece cuando la señal supera el máximo del equipo.
- **Saturación:** Distorsión por exceso de nivel; en analógico puede ser gradual.
- **Estructura de ganancia:** Ajuste del nivel en cada etapa para alejarse del ruido y de la saturación.
- **Fader maestro:** Fader que controla el nivel de la mezcla principal.
- **Pico:** Momento de máximo nivel de una señal.

## Entrega

Comparte con tu docente el diagrama del flujo de señal de tu voz o instrumento, lo que observaste en el medidor durante la prueba de sonido y lo que aprendiste en la demostración al subir el fader con poca ganancia.
