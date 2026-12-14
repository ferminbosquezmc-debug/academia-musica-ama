# SMI-15 · Propuestas: menores, roles institucionales y alojamiento A2 (AMA-RI-12, 2026-12-14)

Solo propuestas: nada se contrata ni se implementa. Precios y límites **por verificar en la fecha de contratación**.

## B. Política de menores
- **Decisión del director:** claude.ai exige 18 años. **No se habilitan cuentas de menores en claude.ai.** Mientras siga A2, los menores usan la plataforma sin cuenta: ven el contenido sin guardar en la nube, y los entrega su tutor por los canales de la academia. Su avance local queda en su teléfono.
- **Requisitos para el alojamiento definitivo:**
  1. **Cuentas propias de la academia** por estudiante. El menor tiene cuenta vinculada a la de su padre, madre o tutor.
  2. **Consentimiento verificable del tutor:** el tutor confirma por su propio correo o teléfono, y se guardan la fecha, la versión del texto aceptado y los permisos concretos (datos, grabación, imagen o voz). El consentimiento se puede retirar.
  3. **Protección de datos personales:**
     - mínimo necesario;
     - cédula y fecha de nacimiento cifradas y visibles solo para la administración;
     - cumplimiento de la Ley 81 de 2019 de Panamá sobre protección de datos personales (revisión legal pendiente).
  4. **Grabaciones de audio y video:**
     - almacén privado, con enlaces temporales;
     - visibles solo para el estudiante, su tutor, su profesor asignado y la administración;
     - nunca públicas;
     - borrado al pedirlo.
  5. **Acceso restringido** a la información académica según el rol (sección C).

## C. Roles institucionales (privilegio mínimo)
| Permiso | Director | Administrador | Profesor | Estudiante | Padre/tutor |
|---|:-:|:-:|:-:|:-:|:-:|
| Publicar versiones, cambiar reglas, alojamiento y roles | ✅ | ❌ | ❌ | ❌ | ❌ |
| Matrículas, cuentas, invitaciones, Nivel 4 (`n4mat`, `n4est`) | ✅ | ✅ | ❌ | ❌ | ❌ |
| Editar contenido de clases (`n4plan`) | ✅ | ✅ (con revisión) | ❌ | ❌ | ❌ |
| Ver ficha personal completa (cédula, nacimiento, tutor) | ✅ | ✅ | ❌ | Solo la suya | Solo la del menor a cargo |
| Ver avance, entregas y portafolio | Todos | Todos | **Solo sus estudiantes asignados** | Solo lo suyo | Solo el menor a cargo |
| Calificar y comentar (`eval`, `portc`, `opir`) | ✅ | ✅ | Solo sus estudiantes | ❌ | ❌ |
| Escribir su avance, entregas y portafolio | — | — | — | ✅ lo suyo | ❌ (solo ve) |
| Dar o retirar consentimientos | — | — | — | Adulto: el suyo | ✅ el del menor |
| Exportar datos de varios estudiantes | ✅ | ✅ (registrado) | ❌ | ❌ | ❌ |

**Reglas comunes:**
- Cada acceso de administración o profesor a datos de un estudiante queda registrado (quién, qué, cuándo).
- Sin acceso indiscriminado: el profesor solo ve los estudiantes asignados.
- Doble factor para director y administrador.
- **En el alojamiento actual (claude.ai) no se puede aplicar:** solo existen colaborador y editor. Mientras siga A2, no se suman profesores con acceso a la plataforma.

## D. Alojamiento independiente de claude.ai (A2)
**Qué se reutiliza:**
- la v188 completa: HTML, módulos y láminas;
- los contenidos de `contenido/`;
- los videos (Releases y Drive) y el lector, sin cambios pedagógicos.

**Lo único que se reemplaza:** las 5 capacidades del entorno.
- `user` pasa a cuentas propias.
- `db` pasa a una base con reglas.
- `assets` pasa a un almacén privado.
- `downloads` y `sample` pasan a una descarga normal. El asistente de IA (`sample`) queda apagado o pasa a otro servicio con autorización aparte.

El código ya usa `collection/doc/onSnapshot`, así que basta un adaptador pequeño.

| Opción | Qué ofrece | Ventaja | Límite o riesgo | Costo orientativo |
|---|---|---|---|---|
| **1. Firebase** (Authentication + Firestore + Storage) con la página en GitHub Pages o Firebase Hosting | Cuentas, base documental con reglas, almacenamiento de archivos | La API de la base es casi igual a la actual (migración mínima); reglas por rol; enlaces firmados | Proveedor único (Google); las reglas por rol requieren *custom claims* | Plan sin costo para empezar; Storage puede exigir el plan de pago por uso con cuota gratuita (verificar). Escala de centavos a pocos USD al mes con pocos cientos de estudiantes |
| **2. Supabase** (Auth + Postgres con RLS + Storage) | Igual, con base relacional | Roles y tutores modelados con claridad (RLS); exportación SQL | Adaptador más grande; el plan gratuito pausa proyectos inactivos | Gratis para empezar; plan Pro alrededor de 25 USD al mes (verificar) |
| 3. Servidor propio (VPS + base + almacenamiento) | Control total | Sin dependencia de plataforma | Mantenimiento, seguridad y respaldos a cargo de la academia | 5–20 USD al mes más horas técnicas |

**Recomendación técnica: opción 1 (Firebase)**, por menor cambio de código y reglas por rol. La opción 2 queda como alternativa si se prioriza el modelo relacional de tutores.

**Requisitos antes de contratar:**
- dominio o subdominio institucional;
- cuenta institucional (no personal) como titular;
- revisión legal de la política de privacidad y del consentimiento;
- presupuesto aprobado.

**Migración, por puertas y con autorización del director en cada una:**
1. Proyecto de prueba sin datos reales; adaptador `db`, `user` y `assets`; las mismas reglas traducidas, más los roles de la sección C.
2. Copia de la v188 sobre el nuevo alojamiento; regresión completa (mismas pruebas de RI-06) y D1–D3 repetidas allí.
3. Consentimiento del tutor y cuentas vinculadas; prueba con adultos.
4. Exportar de claude.ai el contenido `n4plan` y, con autorización, los registros académicos; importar y verificar con huellas.
5. Periodo en paralelo; anuncio a los estudiantes; claude.ai queda en solo lectura como respaldo.
6. Cierre: la oficial pasa al nuevo alojamiento. La v188 de claude.ai se conserva como respaldo recuperable.
