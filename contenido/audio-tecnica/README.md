# Audio Técnica · Copia en el repositorio

Copia fiel de la carrera «Audio Técnica · Sonido en Vivo» tal como está en la plataforma (SMI-12, 2026-12-03).

## Qué hay aquí

| Carpeta o archivo | Qué es |
| --- | --- |
| `fuente/AT.js` | El plan de la carrera (`const AT=[…]`), copiado byte a byte de la plataforma |
| `fuente/ATC.js` | Los 36 módulos (`ATC['…']`) con sus demostraciones, copiados byte a byte |
| `nivel-1/`, `nivel-2/`, `nivel-3/` | Un archivo por semana (`semana-01.md` a `semana-36.md`). Las semanas 12, 24 y 36 son las evaluaciones de nivel |
| `MAPA.md` | Inventario: 36 módulos, 207 temas del plan, 211 lecciones, y qué demostración, esquema y práctica tiene cada semana |

Cada `.md` está ordenado por secciones: objetivos, temas, presentación, contenido teórico (lecciones), demostraciones y recursos visuales, ejemplos, ejercicios y actividades, evaluación (preguntas, respuesta correcta y explicación), resumen, glosario y entrega.

## Reglas

- **La plataforma manda.** Esta copia no se edita a mano. Un cambio de contenido se hace en la plataforma con su script `subir_*.js` y su orden autorizada; después se vuelve a generar esta copia.
- **Dirección única:** el procedimiento lee la plataforma y escribe solo en esta carpeta. Nunca escribe en la plataforma ni en otro componente aprobado.
- Si una copia anterior cambia, el archivo viejo se mueve a `contenido/respaldo/<fecha>_audio-tecnica-copia/`.

## Procedimiento

Desde `contenido/plataforma/`:

```
node sincronizar_audio.js publicada/plataforma.html              # verifica: no escribe nada
node sincronizar_audio.js publicada/plataforma.html --escribir   # actualiza esta carpeta
```

La verificación termina en «la copia coincide con la plataforma» (código 0) o lista los archivos distintos (código 2). Controla que haya 36 módulos, 207 temas y 211 lecciones.
