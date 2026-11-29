# Copia de la plataforma publicada

Esta carpeta guarda la plataforma tal como está publicada en claude.ai
(https://claude.ai/artifact/WJNwYKDShseYxAFLTbHmxS). Si el artifact se perdiera, desde aquí se puede volver a publicar.

- `plataforma.html`: la página completa, sin el envoltorio de claude.ai. Es la base para la próxima versión:
  `node contenido/plataforma/subir_diseno_n1.js contenido/plataforma/publicada/plataforma.html <salida> --repo`
- `<carrera>/img/` y `guitarra/atlas/`: las imágenes publicadas que no salen de las carpetas `*_img`
  (dibujos anteriores al rediseño). Las demás imágenes están en `contenido/plataforma/<carrera>_img/`.

Al publicar: el archivo `<carrera>_img/X` se publica como `<carrera>/img/X`, y lo de esta carpeta con la misma ruta.

Regla: cada vez que se publica una versión nueva, se reemplaza `plataforma.html` por esa versión en el mismo commit
(auditoría 2026-11-28, hallazgo A1).
