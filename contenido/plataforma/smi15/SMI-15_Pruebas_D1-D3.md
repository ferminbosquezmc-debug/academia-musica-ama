# SMI-15 · Entorno de pruebas e instrucciones D1–D3 (AMA-RI-12, 2026-12-14)

## Entorno
- **Copia privada de prueba:** https://claude.ai/artifact/1ptqUyb2S6pjZ8YT9Ur9Px
  - es la v188 con una franja roja «COPIA DE PRUEBA SMI-15»;
  - tiene las mismas capacidades y las mismas 20 reglas que la oficial;
  - **su base de datos es propia y está vacía de datos reales**: no toca producción.
- **La oficial no cambia:** https://claude.ai/artifact/WJNwYKDShseYxAFLTbHmxS (v188).
- **Contenido no disponible en la copia:** el plan del Nivel 4 (`n4plan`) vive en la base oficial, así que las clases del Nivel 4 aparecen vacías. Es lo esperado y no se prueba aquí.
- **Datos ficticios sembrados por Claude:** «Estudiante Ficticio B» (`prog`, `eval` y `port`, documento `ficticio_otro`), para comprobar el aislamiento.
- **Verificación por la API, hecha por Claude con datos ficticios:**
  - con nivel de estudiante (`interact`), `prog` se ve vacío y la nota de B no se puede leer;
  - escribir una nota en `eval` se rechaza;
  - con nivel de administración, el avance de B se ve.
  - Las reglas se comportan como se diseñaron.

## Cuentas (adultos, datos ficticios)
- **Administración:** la cuenta del director, propietaria de la copia.
- **Estudiante de prueba A:** una segunda cuenta de claude.ai de un adulto (por ejemplo, otro correo del director), con el nombre ficticio «Estudiante Prueba A». No se usan nombres, cédulas ni teléfonos reales.
- Claude no crea cuentas ni maneja contraseñas.

## D1 · Registro, acceso, progreso, entregas y portafolio (teléfono)
1. En la copia de prueba, con la cuenta del director: menú **Compartir** → invitar el correo de la cuenta A **con permiso para usarla** (colaborador), no para editarla.
2. En el teléfono, abrir el enlace con la cuenta A. Comprobar que se ve la franja roja.
3. Completar el perfil con datos ficticios (nombre «Estudiante Prueba A», fecha de nacimiento de un adulto).
4. Abrir Guitarra · Nivel 1 · clase 1 y marcar un paso como hecho.
5. Enviar una tarea o un ejercicio en el paso «Entregar».
6. En el portafolio, subir **un audio corto** (m4a o mp3) y **un video corto**. Anotar si alguno da error y copiar el mensaje exacto.
7. Cerrar la página y volver a abrirla: el avance debe seguir allí.
8. Comprobar que la cuenta A no ve en ningún lugar a «Estudiante Ficticio B».

## D2 · Calificación y aislamiento (computador o teléfono, cuenta del director)
1. Abrir la copia con la cuenta del director → Administración / Seguimiento.
2. Debe aparecer «Estudiante Prueba A» con su avance y su entrega. Escribir una calificación y un comentario ficticios.
3. Con la cuenta A: ver la propia nota y el comentario. No debe ver la nota de B.
4. Con la cuenta A, intentar abrir la Administración: no debe tener acceso.

## D3 · Cierre de sesión y recuperación
1. En el teléfono, cerrar la sesión de claude.ai de la cuenta A.
2. Abrir el enlace sin sesión: el contenido debe verse, pero sin guardar en la nube.
3. Iniciar sesión otra vez con «Olvidé mi acceso» (enlace por correo de claude.ai).
4. El avance de la nube debe volver. El perfil local vuelve solo si es el mismo teléfono y el mismo navegador.

## Qué devolver a Claude
Por cada paso: ✅ o ❌, con el mensaje exacto si hay error (sin capturas que muestren correos reales). Con eso, Claude comprueba la base de prueba por la API y deja el registro.
