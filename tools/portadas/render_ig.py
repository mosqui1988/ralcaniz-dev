#!/usr/bin/env python3
"""Versión vertical 4:5 (1080×1350) para Instagram: tools/portadas/instagram/<slug>.html → static/img/portadas/<slug>-ig.jpg.
Hugo la usa como instagram.jpg si existe; si no, compone la portada normal sobre fondo desenfocado.
Uso: python3 tools/portadas/render_ig.py [slug ...]"""
import pathlib, subprocess, sys, tempfile, shutil
from PIL import Image
aqui = pathlib.Path(__file__).resolve().parent
salida = aqui.parent.parent / 'static' / 'img' / 'portadas'
chrome = shutil.which('google-chrome-stable') or shutil.which('chromium') or shutil.which('brave') or 'google-chrome-stable'
htmls = [aqui / 'instagram' / f'{s}.html' for s in sys.argv[1:]] or sorted((aqui / 'instagram').glob('*.html'))
for h in htmls:
    with tempfile.TemporaryDirectory(dir=aqui) as t:
        png = pathlib.Path(t) / 'p.png'
        for intento in range(2):
            subprocess.run([chrome, '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
                            '--allow-file-access-from-files', '--force-device-scale-factor=1', '--virtual-time-budget=3000',
                            '--window-size=1080,1350', f'--screenshot={png}', h.as_uri()], capture_output=True)
            if png.exists():
                break
        else:
            sys.exit(f'✘ el navegador no generó la captura de {h.stem}')
        Image.open(png).convert('RGB').save(salida / f'{h.stem}-ig.jpg', quality=92)
    print('✔', h.stem)
