# Audio Técnica · Nivel 2 · Semana 16: Compresor y compuerta

> Copia fiel de la plataforma (clave `1-6-b1`). No se edita aquí: ver `contenido/audio-tecnica/README.md`.

**Nivel:** 2 · Control y procesamiento del audio  
**Semana:** 16 de 36

## Objetivos

- Explicar qué es la dinámica de una señal.
- Ajustar umbral, proporción, ataque, relajación y ganancia de compensación de un compresor.
- Leer el medidor de reducción de ganancia.
- Usar la compuerta para limpiar canales de batería.
- Proteger el sistema con un limitador.
- Reconocer cuándo el procesamiento de dinámica hace más daño que bien.

## Temas

1. Qué es la dinámica
2. Los controles del compresor
3. Compresión en la práctica
4. La compuerta (gate)
5. Limitador y de-esser
6. Errores comunes

## Presentación

En la semana de ganancia aprendiste a que la señal entre bien. Ahora vas a aprender a controlar su **dinámica**: la diferencia entre lo más suave y lo más fuerte.

Esta semana conocerás a fondo el **compresor** y sus controles, la **compuerta**, el **limitador** y el **de-esser**, y sabrás cuándo usar cada uno y cuándo es mejor no usarlos.

## Contenido teórico

### Lección 1 · Qué es la dinámica

La **dinámica** es la diferencia de volumen entre las partes suaves y las fuertes. Un cantante que susurra una estrofa y grita el coro tiene mucha dinámica.

En vivo, demasiada dinámica es un problema: lo suave se pierde en la mezcla y lo fuerte molesta o acopla. Los **procesadores de dinámica** ayudan a controlarla de forma automática.

⚠️ La dinámica también es expresión musical. El objetivo es controlarla un poco, no eliminarla.

### Lección 2 · Los controles del compresor

📏
**Umbral (threshold)**
Nivel a partir del cual el compresor empieza a trabajar. Más bajo, comprime más partes.

➗
**Proporción (ratio)**
Cuánto baja lo que pasa el umbral. Con 4:1, por cada 4 dB que pasan, sale 1 dB.

⚡
**Ataque (attack)**
Qué tan rápido reacciona. Un ataque lento deja pasar el golpe inicial.

🌙
**Relajación (release)**
Qué tan rápido deja de comprimir cuando la señal baja.

➕
**Ganancia de compensación (makeup)**
Sube el volumen general después de comprimir, para recuperar el nivel.

📉
**Reducción de ganancia (GR)**
Medidor que muestra cuántos dB está bajando el compresor.

### Lección 3 · Compresión en la práctica

#### Un punto de partida para una voz

1 Activa el compresor con proporción 3:1 o 4:1

2 Baja el umbral hasta que el medidor de reducción marque unos 3 a 6 dB en las partes fuertes

3 Ajusta el ataque: medio para voces; más lento si quieres conservar el golpe

4 Ajusta la relajación para que la reducción vuelva a cero entre frases

5 Compensa con la ganancia de salida y compara activando y desactivando

Valores **aproximados**: cada voz y cada estilo pide algo distinto. Escucha siempre antes de decidir.

⚠️ Más compresión = más ganancia efectiva = más riesgo de acople. En vivo, comprime con moderación.

### Lección 4 · La compuerta (gate)

La **compuerta** hace lo contrario del compresor: **cierra** el canal cuando la señal está por debajo del umbral y lo abre cuando suena el instrumento.

- Se usa en **toms y bombo** para quitar el sonido de los otros tambores entre golpes.
- También en canales con ruido de fondo, como un amplificador que zumba en silencio.
- Ajusta el umbral para que abra con cada golpe y no corte los golpes suaves.

⚠️ No uses compuerta en voces en vivo: puede cortar el inicio o el final de las palabras.

### Lección 5 · Limitador y de-esser

#### Limitador

Es un compresor con proporción muy alta (de 10:1 a ∞:1). No deja pasar los picos por encima del nivel elegido. Se usa en la salida principal para proteger los altavoces, y en grabaciones y transmisiones.

#### De-esser

Comprime solo una banda de agudos donde están las «s» y «ch» (más o menos entre 5 y 9 kHz, valores aproximados). Suaviza las sibilancias sin opacar la voz.

### Lección 6 · Errores comunes

#### Errores comunes y cómo corregirlos

✗ Error**
Comprimir todo «por si acaso».

✓ Corrección**
Usar dinámica solo donde hace falta: voces principales, bajo y, a veces, bombo.

✗ Error**
Ver 12 dB o más de reducción en una voz en vivo.

✓ Corrección**
Subir el umbral o bajar la proporción hasta unos 3 a 6 dB.

✗ Error**
Usar el compresor para «subir» una voz débil que está mal microfoneada.

✓ Corrección**
Corregir primero la técnica del micrófono y la ganancia.

✗ Error**
Poner compuerta a una voz.

✓ Corrección**
Dejar la voz sin compuerta y controlar el ruido con la técnica y el filtro pasa altos.

## Demostraciones y recursos visuales

### Demostración interactiva (paso «Ver»)

#### 🎛️ Demostración: el compresor en una frase

Cada sílaba de esta frase llega con un nivel distinto. Mueve el **umbral** y elige la **proporción** para ver cuánto baja el compresor las partes fuertes (niveles de ejemplo).

Umbral

«Se-»

«ñor»

«tú»

«e-»

«res»

«fiel»

■ entrada · ■ salida · - - umbral

**-10 dB** umbral

**4:1** proporción

**4,5 dB** reducción máxima

Compresión moderada: la voz queda más pareja y natural.

## Ejemplos en la música

- **El pastor que se emociona:** un compresor suave hace que la predicación se entienda igual cuando habla bajito y cuando levanta la voz.
- **Los toms limpios:** con compuerta en cada tom, la batería suena más definida y con menos sangrado.
- **El limitador que salvó los altavoces:** un micrófono se cayó al piso y el golpe no pasó del límite.
- **La voz aplastada:** el técnico tenía 15 dB de reducción. Al bajar a 5 dB la voz recuperó vida y dejó de acoplar.
- **Las «s» del coro:** un de-esser suave en el grupo de voces hizo la mezcla más cómoda de escuchar.

## Ejercicios y actividades

1. **Busca los procesadores.** Revisa si tu consola tiene compresor y compuerta en cada canal y anota sus controles.
2. **Experimenta con la demostración.** En el paso «Ver», busca un ajuste que deje unos 4 dB de reducción máxima.
3. **Escucha una voz.** Con permiso del técnico, activa y desactiva el compresor de una voz en el ensayo y describe la diferencia.
4. **Mira el medidor.** Durante un culto, anota cuántos dB de reducción marca la voz principal.
5. **Prueba una compuerta.** Si hay micrófonos en los toms, observa cómo se abre y se cierra la compuerta con cada golpe.
6. **Revisa la salida.** Pregunta si la salida principal tiene limitador y en qué nivel.

### Práctica interactiva (paso «Practicar»)

#### 🎯 Ejercicio: ¿qué procesador de dinámica?

Toca una opción en cada caso. Recibes la respuesta al instante; este ejercicio no se califica.

**1.** La voz del pastor a veces se pierde y a veces sale muy fuerte cuando se emociona.

**2.** Entre golpe y golpe, el micrófono del tom capta los platillos y el bombo.

**3.** Las «s» de la cantante suenan muy filosas y molestan.

**4.** El compresor de la voz marca 15 dB de reducción y la voz suena aplastada.

**5.** Quieres proteger los altavoces de un pico repentino, como un micrófono que se cae.

## Evaluación · 10 preguntas

(Orden original; la plataforma cambia el lugar de la respuesta correcta.)

1. ¿Qué es la dinámica de una señal?
   - ✔ La diferencia entre sus partes más suaves y más fuertes
   - Su frecuencia más grave
   - La distancia al micrófono
   - *Explicación:* Un cantante que susurra y luego grita tiene mucha dinámica.

2. Con una proporción 4:1, si la señal pasa 8 dB el umbral, ¿cuánto sale por encima del umbral?
   - ✔ 2 dB
   - 8 dB
   - 4 dB
   - *Explicación:* Con 4:1, cada 4 dB de entrada sobre el umbral dan 1 dB de salida: 8 ÷ 4 = 2 dB.

3. ¿Qué control decide desde qué nivel empieza a comprimir?
   - ✔ El umbral
   - La relajación
   - La ganancia de compensación
   - *Explicación:* Por debajo del umbral, el compresor no actúa.

4. ¿Cuánta reducción de ganancia es un buen punto de partida para una voz en vivo?
   - ✔ Unos 3 a 6 dB en las partes fuertes
   - 15 dB todo el tiempo
   - Ninguna nunca
   - *Explicación:* Moderada: controla sin aplastar y sin aumentar el riesgo de acople.

5. ¿Para qué sirve la ganancia de compensación?
   - ✔ Para recuperar el volumen después de comprimir
   - Para bajar los picos
   - Para cerrar el canal
   - *Explicación:* Después de bajar los picos, se sube el nivel general.

6. ¿Dónde se usa típicamente la compuerta?
   - ✔ En toms y bombo
   - En la voz principal
   - En el micrófono del pastor
   - *Explicación:* Quita el sangrado entre golpes. En voces puede cortar palabras.

7. ¿Qué hace un limitador en la salida principal?
   - ✔ Evita que los picos pasen de un nivel y protege los altavoces
   - Agrega reverb
   - Sube los graves
   - *Explicación:* Es un compresor con proporción muy alta.

8. Las «s» de una voz suenan filosas. ¿Qué procesador usas?
   - ✔ Un de-esser
   - Una compuerta
   - Un delay
   - *Explicación:* El de-esser comprime solo la banda de las sibilancias.

9. ¿Por qué demasiada compresión aumenta el riesgo de acople?
   - ✔ Porque sube el nivel efectivo de lo suave, incluido lo que entra de los monitores
   - Porque cambia el patrón del micrófono
   - Porque baja la ganancia
   - *Explicación:* Al emparejar, lo débil sube, también el sonido que vuelve de los altavoces.

10. ¿Cómo se conecta normalmente un compresor en un canal?
   - ✔ Por inserción
   - Por envío post-fader
   - En la salida de audífonos
   - *Explicación:* Toda la señal del canal debe pasar por él.

## Resumen de lo aprendido

- La **dinámica** es la diferencia entre lo suave y lo fuerte; se controla, no se elimina.
- **Compresor:** umbral, proporción, ataque, relajación y compensación. Mira el medidor de reducción: 3 a 6 dB en voces suele bastar.
- **Compuerta:** cierra el canal entre golpes; útil en toms y bombo, no en voces.
- **Limitador:** protege la salida. **De-esser:** suaviza las «s».
- Más compresión = más riesgo de acople. Corrige primero el micrófono y la ganancia.

## Glosario

- **Dinámica:** Diferencia entre las partes más suaves y las más fuertes de una señal.
- **Compresor:** Procesador que baja automáticamente las partes fuertes.
- **Umbral (threshold):** Nivel a partir del cual actúa el compresor o la compuerta.
- **Proporción (ratio):** Cuánto baja el compresor lo que pasa el umbral.
- **Ataque (attack):** Rapidez con que el procesador reacciona.
- **Relajación (release):** Rapidez con que el procesador deja de actuar.
- **Ganancia de compensación (makeup):** Ganancia que se suma después de comprimir.
- **Reducción de ganancia (GR):** Medidor de cuántos dB baja el compresor.
- **Compuerta (gate):** Procesador que cierra el canal cuando la señal está por debajo del umbral.
- **Limitador:** Compresor con proporción muy alta que no deja pasar los picos.
- **De-esser:** Procesador que suaviza las «s» y otras sibilancias.
- **Sibilancia:** Sonido agudo y filoso de las «s» y «ch».
- **Inserción:** Conexión en la que toda la señal del canal pasa por el procesador.
- **Sangrado:** Sonido de otros instrumentos que entra en un micrófono.
- **Pico:** Momento de nivel más alto de una señal.

## Entrega

Comparte con tu docente qué procesadores de dinámica tiene tu consola, el ajuste de compresor que usarías para la voz principal (umbral, proporción y reducción esperada) y qué cambió en el sonido cuando lo probaste.
