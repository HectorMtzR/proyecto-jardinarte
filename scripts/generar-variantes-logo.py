"""
Genera las variantes del logo a partir del PNG oficial.

Cuándo correrlo: cada vez que el cliente mande un logo nuevo (o corregido).
Sobrescribe logo-marca.png, favicon.png, apple-touch-icon.png y og-image.png.

Uso:
    pip install pillow
    python scripts/generar-variantes-logo.py

Requiere que public/logo-jardin-arte.png exista y sea un PNG con transparencia.

Si algún día llega el logo en SVG, este script deja de hacer falta: se pone el
SVG inline en src/components/Logo.astro y se escala por CSS.
"""

import os
import sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Falta Pillow. Instálalo con:  pip install pillow")

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(RAIZ, "public")
ORIGINAL = os.path.join(PUB, "logo-jardin-arte.png")

# Fondo del sitio (--color-background en src/styles/global.css)
CREMA = (250, 249, 248, 255)

# Alto al que se recorta el bloque verde para dejar fuera el tagline negro.
# Ajústalo si el logo nuevo tiene otras proporciones: es la última fila que
# todavía es verde. Para el logo de 491x520 original, el tagline empieza en 495.
FIN_BLOQUE_VERDE = 490

# Alto del logo del nav en píxeles CSS (h-16 = 64px), por 3 para pantallas retina
ALTO_MARCA = 168


def guarda(im, nombre):
    ruta = os.path.join(PUB, nombre)
    im.save(ruta, "PNG", optimize=True)
    kb = os.path.getsize(ruta) / 1024
    print(f"  {nombre:<28} {im.size[0]:>4}x{im.size[1]:<4}  {kb:>6.1f} KB")


def main():
    if not os.path.exists(ORIGINAL):
        sys.exit(f"No encuentro {ORIGINAL}")

    src = Image.open(ORIGINAL).convert("RGBA")
    w, h = src.size
    print(f"Original: {w}x{h}\n")

    if FIN_BLOQUE_VERDE >= h:
        sys.exit(
            f"FIN_BLOQUE_VERDE ({FIN_BLOQUE_VERDE}) es mayor que el alto del logo "
            f"({h}). Ajusta la constante en este script."
        )

    print("Generando:")

    # 1. La marca: bloque verde sin el tagline, para el nav y el footer
    marca = src.crop((0, 0, w, FIN_BLOQUE_VERDE))
    recorte = marca.getbbox()  # quita transparencia sobrante en los bordes
    if recorte:
        marca = marca.crop(recorte)
    ratio = ALTO_MARCA / marca.height
    guarda(
        marca.resize((round(marca.width * ratio), ALTO_MARCA), Image.LANCZOS),
        "logo-marca.png",
    )

    # 2. Iconos: la marca recortada a cuadrado
    lado = min(marca.width, marca.height)
    izq = (marca.width - lado) // 2
    arr = (marca.height - lado) // 2
    cuadrado = marca.crop((izq, arr, izq + lado, arr + lado))
    guarda(cuadrado.resize((32, 32), Image.LANCZOS), "favicon.png")
    guarda(cuadrado.resize((180, 180), Image.LANCZOS), "apple-touch-icon.png")

    # 3. og:image: logo completo (con tagline, aquí sí se lee) sobre el crema
    og = Image.new("RGBA", (1200, 630), CREMA)
    alto_logo = 430
    r = alto_logo / h
    logo_og = src.resize((round(w * r), alto_logo), Image.LANCZOS)
    og.paste(logo_og, ((1200 - logo_og.width) // 2, (630 - alto_logo) // 2), logo_og)
    guarda(og, "og-image.png")

    print("\nListo. El original no se modificó.")


if __name__ == "__main__":
    main()
