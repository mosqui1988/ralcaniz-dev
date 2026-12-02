#!/usr/bin/env python3
"""Añade `cover` a cada post que no tenga portada y cuya imagen exista en static/img/portadas/<slug>.webp.
Respeta la cabecera YAML (---) y TOML (+++). La portada sale en las listas y al compartir; dentro del post no (hiddenInSingle)."""
import pathlib, re
raiz = pathlib.Path(__file__).resolve().parents[2]
for img in sorted((raiz / 'static/img/portadas').glob('*.webp')):
    slug = img.stem
    md = raiz / 'content/posts' / f'{slug}.md'
    if not md.exists():
        md = raiz / 'content/posts' / slug / 'index.md'
    if not md.exists():
        print('✘ sin post', slug); continue
    s = md.read_text(encoding='utf8')
    if re.search(r'^cover\s*[:=]|^\[cover\]', s, re.M):
        print('· ya tiene', slug); continue
    titulo = re.search(r'^title\s*[:=]\s*["\'](.*)["\']\s*$', s, re.M).group(1).replace('"', "'")
    url = f'/img/portadas/{slug}.webp'
    if s.startswith('+++'):
        fin = s.index('+++', 3)
        s = s[:fin] + f'\n[cover]\n  image = "{url}"\n  alt = "Portada: {titulo}"\n  hiddenInSingle = true\n' + s[fin:]
    else:
        fin = s.index('\n---', 3)
        s = s[:fin] + f'\ncover:\n  image: "{url}"\n  alt: "Portada: {titulo}"\n  hiddenInSingle: true' + s[fin:]
    md.write_text(s, encoding='utf8'); print('✔', slug)
