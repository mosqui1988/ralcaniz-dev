#!/usr/bin/env python3
"""Convierte cada tools/portadas/<slug>.html en static/img/portadas/<slug>.webp (1800×945).
Uso: python3 tools/portadas/render.py [slug ...]   (sin argumentos: todas)"""
import pathlib, shutil, subprocess, sys, tempfile
from PIL import Image
aqui = pathlib.Path(__file__).resolve().parent
chrome = shutil.which('google-chrome-stable') or shutil.which('chromium') or shutil.which('brave') or 'google-chrome-stable'
salida = aqui.parent.parent / 'static' / 'img' / 'portadas'
salida.mkdir(parents=True, exist_ok=True)
htmls = [aqui / f'{s}.html' for s in sys.argv[1:]] or sorted(aqui.glob('*.html'))
for h in htmls:
    # Carpeta temporal junto al script: Chrome a veces no puede escribir en /tmp.
    with tempfile.TemporaryDirectory(dir=aqui) as t:
        png = pathlib.Path(t) / 'p.png'
        for intento in range(2):  # Chrome falla a veces sin motivo: un reintento
            subprocess.run([chrome, '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
                            '--allow-file-access-from-files', '--force-device-scale-factor=1', '--virtual-time-budget=3000',
                            '--window-size=1800,945', f'--screenshot={png}', h.as_uri()], capture_output=True)
            if png.exists():
                break
        else:
            sys.exit(f'✘ Chrome no generó la captura de {h.stem}')
        Image.open(png).convert('RGB').save(salida / f'{h.stem}.webp', quality=86, method=6)
    print('✔', h.stem)
