# SMI-15 · Diagnóstico operativo de cuentas, alojamiento y seguridad (AMA-RI-11, 2026-12-14)

Solo lectura:
- versión oficial v188 (`publicada/plataforma.html`);
- declaración de capacidades y 20 reglas de la versión viva;
- contrato del entorno de artifacts 0.2.92.

No se leyó ningún dato real de estudiantes, no se crearon cuentas, no se cambió la plataforma ni sus reglas, y no se expuso ninguna credencial. Se parte de los hallazgos A2, A3 y M8 de la Matriz, sin repetirlos.

## Cómo funciona hoy (hecho comprobado en el código)
- La plataforma es un artifact de claude.ai con las capacidades `db` (20 reglas), `user`, `assets` (subida para nivel `interact`), `downloads` y `sample`. Está compartida como «cualquiera con el enlace».
- **No tiene cuentas propias.** La identidad es la cuenta de claude.ai de quien la abre (`user.id()`). El administrador es quien puede editar el artifact (`user.canEdit()`).
- Niveles del entorno:
  - **view:** cualquiera con sesión iniciada;
  - **interact:** colaborador invitado;
  - **admin:** editor o propietario.
- Sin sesión, la base no está disponible: se ve el contenido, pero no se guarda nada en la nube.
- Datos del perfil (nombre, fecha de nacimiento, cédula, correo, teléfono, tutor, consentimientos): **solo en el teléfono** (`localStorage`, clave `arp`). No suben a la base.
- Lo que sí sube:
  - `prog/<id>`: nombre, avance y minutos de práctica;
  - `port/<id>`: portafolio con audio, video o imagen;
  - `opi/<id>`: opiniones;
  - `n4sol/<id>`: solicitud del Nivel 4 con nombre, correo, teléfono, ubicación e iglesia;
  - `n4resp/<id>`: respuestas del Nivel 4.
- Lo que escribe solo la administración: `eval`, `portc`, `opir`, `n4est`, `n4mat`, `n4plan`.

## Resultado por punto
| # | Punto | Estado | Evidencia y riesgo real |
|---|---|---|---|
| 1 | Registro de estudiantes | ⚠️ Depende de claude.ai | El estudiante necesita una cuenta de claude.ai y que el propietario lo invite como colaborador para guardar (A2). No hay formulario de alta institucional: el perfil es local. Riesgo: no escala a inscripciones masivas |
| 2 | Inicio y cierre de sesión | ✅ Delegado | Lo maneja claude.ai; la plataforma no guarda contraseñas. Sin sesión, funciona en modo lectura. Falta prueba real (M8) |
| 3 | Recuperación de acceso | ✅ Delegada | Recupera claude.ai, no la academia. El progreso en la nube vuelve con la cuenta. **El perfil local se pierde** si se cambia de teléfono o se borran los datos del navegador |
| 4 | Roles y permisos | ✅ Estudiante / administración | Cada estudiante lee y escribe solo lo suyo (`{self}`); la administración lee todo. Notas (`eval`), comentarios (`portc`, `opir`) y estados del Nivel 4 los escribe solo la administración |
| 5 | Protección de datos estudiantiles | ✅ Con observaciones | Los datos sensibles (cédula, nacimiento, tutor) no salen del teléfono. Riesgo 1: en un teléfono compartido, otra persona puede verlos. Riesgo 2: la academia no tiene la ficha de inscripción en la nube. Los archivos del portafolio quedan en el almacén del artifact; su visibilidad exacta para personas de fuera está **por comprobar en prueba real** |
| 6 | Privacidad y menores | ⚠️ Riesgo alto | La plataforma calcula la edad y pide los datos del tutor, pero solo los guarda en el teléfono: el tutor no firma ni se registra en la nube. **claude.ai exige cuentas de adultos según sus términos (verificar la edad mínima vigente)**: con A2, un menor no podría tener cuenta propia. Grabaciones de menores en el portafolio: requieren autorización del tutor |
| 7 | Reglas de la base | ✅ Coherentes | Las 20 reglas cubren las 11 colecciones que usa el código; ninguna colección escribe fuera de ellas. `n4plan` (contenido) es de lectura pública con sesión, que es lo esperado. No se encontró ninguna regla que exponga datos de otro estudiante |
| 8 | Alojamiento A2 | ⚠️ Decisión pendiente | Sigue el hallazgo A2: claude.ai como alojamiento con invitación manual. Para crecer hace falta decidir el alojamiento definitivo. No se contrata nada sin autorización |
| 9 | Acceso móvil | ✅ Probado en diseño | 375 px sin desbordes y 0 errores (RI-06). Falta el teléfono real con cuenta de estudiante (M8) |
| 10 | Separación estudiante / profesor / administración | ⚠️ Falta el rol de profesor | Solo hay dos niveles efectivos. Un profesor tendría que ser **editor**, lo que le permitiría republicar la plataforma, cambiar reglas y leer todos los datos. Riesgo alto si se suman profesores |

## Riesgos reales, por prioridad
1. **Menores** (punto 6): edad mínima de las cuentas de claude.ai, consentimiento del tutor sin registro y grabaciones en el portafolio.
2. **Rol de profesor** (punto 10): hoy solo es posible como editor con poder total.
3. **Registro e invitación manual** (puntos 1 y 8, A2): no escala.
4. **Perfil solo local** (puntos 3 y 5): se pierde al cambiar de teléfono y queda visible en teléfonos compartidos.
5. **Subida de audio en el portafolio:** según el contrato del entorno, un colaborador de fuera de la organización solo puede subir fuente, imagen, CSS, JS o video. **Los audios (m4a, mp3, wav) podrían rechazarse** con «tipo no permitido». Hay que comprobarlo en prueba real.

## Lo que requiere al director desde un teléfono o computador
- **D1. Cuenta de estudiante ficticia** (sin datos reales), en una copia privada de prueba con las mismas capacidades y reglas, no en la plataforma oficial (`CLAUDE.md` §1: sin estudiantes de prueba en la real):
  - el director la invita como colaboradora;
  - entra desde un teléfono y comprueba: registro, inicio y cierre de sesión, guardar avance, enviar una tarea, subir un audio y un video al portafolio, y que esa cuenta no vea los datos de otra.
- **D2. Desde la cuenta de administración:** ver la entrega de la cuenta ficticia, calificarla y comprobar que la cuenta ficticia solo ve su propia nota.
- **D3. Recuperación de acceso:** cerrar sesión en claude.ai y recuperar la cuenta ficticia por correo.
- **D4. Confirmar** la edad mínima vigente de las cuentas de claude.ai y la política de la academia para menores.
- **D5. Decidir** el modelo de profesor (sin profesores con acceso, profesor como editor con un compromiso firmado, o un rol propio en otro alojamiento) y el alojamiento A2.

## Operaciones estrictamente necesarias para cerrar SMI-15
1. **Prueba real D1–D3 en una copia privada de prueba** con datos ficticios. Claude prepara la copia y verifica, por la API y con un nivel de acceso inferior, que las reglas ocultan lo que deben. El director hace las acciones del teléfono.
2. **Decisión sobre menores (D4):**
   - política escrita;
   - si se aplica, que los menores usen la plataforma sin guardar en la nube o con la cuenta del tutor;
   - autorización del tutor para las grabaciones.
3. **Decisión del rol de profesor y del alojamiento A2 (D5).**
4. Solo con lo anterior aprobado: los ajustes mínimos que resulten de la prueba (por ejemplo, el aviso de teléfono compartido o el manejo de audio rechazado), en una candidata con revisión del director, sin cambiar reglas sin autorización.
