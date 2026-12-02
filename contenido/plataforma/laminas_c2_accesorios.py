"""SMI-08.3 · Láminas del director para la clase 2 de guitarra (púa, capotraste y correa).
Uso: python3 contenido/plataforma/laminas_c2_accesorios.py
Lee los originales de contenido/diseno/director/2026-12-02_c2_accesorios/ y escribe en
contenido/plataforma/guitarra_img/ un SVG por lámina (JPEG de 1100 px, calidad 66, con su texto
alternativo), por debajo de 150 KB. Repetible: el resultado es siempre el mismo.
No toca ninguna otra lámina (las de G1_accesorios, G1_pua, G1_capo y G1_correa son del video C02)."""
import base64, io, os
from PIL import Image

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(R, 'diseno', 'director', '2026-12-02_c2_accesorios')
OUT = os.path.join(R, 'plataforma', 'guitarra_img')
LAM = [
    ('pua_sujecion.png', 'G1_pua_sujecion.svg', 'Sujeción correcta de la púa',
     'Foto: el pulgar sujeta la púa por encima y el índice, doblado, por debajo; la punta de la púa queda ligeramente visible hacia las cuerdas.'),
    ('capotraste.png', 'G1_capo_posicion.svg', 'El capotraste y dónde se coloca',
     'Izquierda: el capotraste solo, una pinza con resorte. Derecha: colocado en el mástil, justo detrás del traste metálico, apretando las seis cuerdas; no va encima del traste ni sobre la cejuela.'),
    ('correa.png', 'G1_correa_instalada.svg', 'La correa y cómo se instala',
     'Izquierda: la correa sola, con su hebilla para ajustar el largo y un ojal en cada extremo. Derecha: un guitarrista de pie con la correa puesta; en los círculos, sus dos puntos de sujeción: el botón junto al mástil y el botón de abajo de la caja.'),
]
W, Q = 1100, 66
for src, out, titulo, desc in LAM:
    im = Image.open(os.path.join(SRC, src)).convert('RGB')
    h = round(W * im.height / im.width)
    b = io.BytesIO()
    im.resize((W, h), Image.LANCZOS).save(b, 'JPEG', quality=Q, optimize=True, progressive=True)
    d = base64.b64encode(b.getvalue()).decode()
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{W}" height="{h}" '
           f'viewBox="0 0 {W} {h}" role="img" aria-label="{titulo}"><title>{titulo}</title><desc>{desc}</desc>'
           f'<image width="{W}" height="{h}" href="data:image/jpeg;base64,{d}"/></svg>')
    with open(os.path.join(OUT, out), 'w', encoding='utf-8') as f:
        f.write(svg)
    print(out, len(svg.encode()), 'bytes')
