#!/bin/bash
# uso: of.sh <salida> <calidad> grupos…   (contra /tmp/w/of, donde balanza/ es la mía)
S=$1; C=$2; shift 2; cd /tmp/w/of
for g in "$@"; do echo "== $g ($C)"; ARMADO=omitir TURNO=omitir CHROME=/home/claude/obra/chrome.sh MIN_LIBRE_GB=1 CALIDAD=$C SOLO=$g PUERTO=8023 ANCHO=${W:-390} timeout 1500 node plantilla/modelos/balanza/fuentes/captura-balanza.mjs /tmp/w/t/cap-$g 2>&1 | grep -i "mal\|bien\|falla\|agotado\|error" | cut -c1-260 | tail -30; done > $S 2>&1
echo TERMINO >> $S
