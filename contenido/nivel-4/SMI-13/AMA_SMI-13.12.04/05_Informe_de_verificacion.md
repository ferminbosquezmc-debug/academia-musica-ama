# Verificación SMI-13.12.04

- 150 IDs únicos; 24 clases × 6 contextos, más 6 casos avanzados; 25 por módulo y contexto. 600 alternativas con explicación y una recomendada por caso.
- Chromium de sistema: contenido HTML cargado en documento de laboratorio (la política del navegador bloqueó navegación file://); comprobación DOM de los 150 casos y 600 explicaciones, ancho 375 px sin desbordamiento horizontal, filtros, caso sin resultados, caso de protección, teclado Enter y reintento. Segunda página independiente comienza sin selección. Sin peticiones HTTP(S) ni errores JS durante la prueba exitosa.
- El código no implementa persistencia, envío, cuentas ni notas; no se verificó almacenamiento en un navegador de producción.
- 30 insumos locales conservan SHA-256; no se accedió al repositorio ni se cambió la plataforma.
- Pendiente: abrir archivo local en dispositivo real, accesibilidad exhaustiva, validación de equivalencia y dificultad por revisores, cotejo literal de casos/métodos originales, revisión jurídica y de protección, producción de audio y pruebas de integración. No constituye certificación ni validación psicométrica.
