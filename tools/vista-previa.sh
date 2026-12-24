#!/bin/bash
# Vista previa del blog con borradores: compila en la torre (Hugo + Chrome), deja la web en $S/web-out y capturas en $S/cap.
# Uso: tools/vista-previa.sh [nombre=/ruta/ ...]   Servir: python3 -m http.server 8766 --bind 0.0.0.0 -d $S/web-out
# Ojo: si cambias data/cv.yaml, regenera antes el PDF (tools/make_cv_pdf.py en la torre).
set -e
S="${VISTA_DIR:-$HOME/.cache/vista-blog}"; mkdir -p "$S/web-out" "$S/cap"
cd ~/Proyectos/web && tar czf $S/web.tgz --exclude=.git --exclude=public --exclude=resources ralcaniz-dev && scp -q $S/web.tgz torre:/tmp/web.tgz && scp -q "$(dirname "$0")/capturas.mjs" torre:/tmp/web.mjs
PAGS="${*:-portada=/}"
timeout 300 ssh torre bash -s -- $PAGS <<'REMOTO'
set -e
rm -rf /tmp/web/ralcaniz-dev /tmp/web/out; mkdir -p /tmp/web && cd /tmp/web && tar xzf /tmp/web.tgz
cd ralcaniz-dev && grep -rl "site.Data\|\.Site.Data" layouts | xargs -r sed -i 's/\.Site\.Data/hugo.Data/g; s/site\.Data/hugo.Data/g'
hugo --quiet -D -d /tmp/web/out --baseURL http://192.168.1.2:8766/ 2>&1 | tail -5
J=""; for a in "$@"; do J="$J '${a%%=*}': '${a#*=}',"; done
sed -e "s#https://ralcaniz.dev' + ruta#http://192.168.1.2:8766' + ruta#" -e "s#/tmp/cap/web-#/tmp/cap/nuevo-#" -e "s#const paginas = {.*};#const paginas = {$J};#" /tmp/web.mjs > /tmp/nuevo.mjs
REMOTO
timeout 120 ssh torre 'cd /tmp/web/out && tar cz .' | tar xz -C $S/web-out
timeout 200 ssh torre 'rm -f /tmp/cap/nuevo-*; node /tmp/nuevo.mjs'
scp -q 'torre:/tmp/cap/nuevo-*' $S/cap/ && ls $S/cap/ | grep nuevo | tr '\n' ' '
