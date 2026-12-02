#!/usr/bin/env python3
"""Hoja de contactos de portadas: hoja.py salida.png slug1 slug2 ..."""
import sys, pathlib
from PIL import Image, ImageDraw
raiz = pathlib.Path(__file__).resolve().parents[2] / 'static/img/portadas'
out, slugs = sys.argv[1], sys.argv[2:]
w, h = 720, 378
c = Image.new('RGB', (w * 2 + 10, (h + 10) * ((len(slugs) + 1) // 2)), 'white')
for i, s in enumerate(slugs):
    im = Image.open(raiz / f'{s}.webp').convert('RGB').resize((w, h))
    c.paste(im, ((i % 2) * (w + 10), (i // 2) * (h + 10)))
c.save(out)
