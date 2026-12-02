/* ===== G-2 y P-1 (2026-12-02): ajustes de pantalla de las prácticas antiguas de Guitarra N2 y N3.
   · Las tablas de 8 columnas (intervalos) y la de 6 acordes con su grado desbordaban 375 px con A++ (clases 15, 20 y 26):
     sus columnas ahora pueden encoger y el texto se parte. Solo CSS; no cambia el contenido. ===== */
{ const css = document.createElement('style'); css.id = 'ama-g2';
  css.textContent = '#lec-body .card>div[style*="repeat(8,1fr)"]{grid-template-columns:repeat(8,minmax(0,1fr))!important}'
    + '#lec-body .card>div[style*="62px repeat(6,1fr)"]{grid-template-columns:44px repeat(6,minmax(0,1fr))!important}'
    + '#lec-body .card>div[style*="repeat(8,1fr)"]>*,#lec-body .card>div[style*="62px repeat(6,1fr)"]>*{min-width:0;overflow-wrap:anywhere}';
  document.head.append(css); }
