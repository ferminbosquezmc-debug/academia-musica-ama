# AMA · SMI-13.12.03 — Verificación de demostrador v1.0

## Resultados comprobados
- Se verificaron las 26 huellas SHA-256 del inventario .02.A: 24 fichas vigentes, documento maestro v1.1 y paquete original. Coinciden todas. C21 v1.0 adicional no se modificó.
- Chromium/Playwright, viewport 375 × 812: se cargó el contenido HTML local mediante set_content porque la política del navegador del entorno bloqueó la navegación file://. Las ocho rutas se visualizaron sin desbordamiento horizontal en ese tamaño. No se observó ningún error JavaScript ni solicitud HTTP(S).
- H01: ingreso de ejemplo ficticio, exportación de campo seleccionado, exclusión de campo espiritual no elegido, limpieza confirmada y nueva sesión sin texto previo: aprobado en prueba de demostración.
- H02: ocho valores válidos generan gráfico; N/A elimina polígono, sin imputación: aprobado en prueba de demostración.
- H03: riesgo ficticio activa orientación de protección sin emitir nota: aprobado.
- H05: respuesta razonada y reintento: aprobado.
- H06: selección de recurso y advertencia de que es plantilla no vigente: aprobado.
- H04/H07/H08: navegación y ancho comprobados; pruebas completas de cada flujo y casos límite pendientes.

## Límites y pendientes
El HTML es una maqueta funcional, no integración a producción. No se verificó directamente apertura file:// en este entorno, dispositivo físico, lector de pantalla, ampliación extrema ni cumplimiento formal de accesibilidad. Los datos están en memoria de la página; no hay persistencia, backend ni cuenta. Pruebas de control de acceso, agregación y privacidad real pendientes SMI-15. H02 muestra el núcleo comparable; los segundos ítems están especificados pero no implementados en demo. H03 no agrega respuestas. H04 usa una plantilla común con selección de tema y checklist, no todas las preguntas originales. H05 solo tres casos ilustrativos con etiqueta de ámbito (variantes completas en .04); H06 ofrece extractos, no manuales finales; H07/H08 usan formularios y exportación, no calendarios, gestión multiusuario ni entrega TFI. No se probaron todos los controles de exportación y limpieza de cada vista. Los contenidos audiovisuales y métodos originales requieren cotejo antes de implementar; .05–.06 completarán evaluación, referencias y revisión especializada. No se ha modificado la plataforma ni contactado una institución aliada.

## Uso
Descargar el HTML y abrirlo en un navegador que permita archivos locales y JavaScript. Si el visor móvil no lo ejecuta, abrir desde una computadora. No introducir datos reales. Para Claude, entregar las especificaciones y esta verificación, junto al paquete curricular y anexo, y solicitar primero diagnóstico de solo lectura. No tomar la demostración como autorización de integración, push o publicación.
