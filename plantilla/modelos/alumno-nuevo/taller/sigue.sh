# sigue.sh <carpeta> <raiz de plantilla> <pagina> [ancho] [alto]   pide turno y deja Chrome esperando órdenes, para una copia que no es la mía
C=$1; R=$2; P=$3; W=${4:-433}; H=${5:-940}
mkdir -p "$C"; touch "$C/mandos.jsonl"; rm -f "$C"/cerrado.txt "$C"/lista-*.txt
# una ficha por chat: espera a que se libere la mía antes de formarse
for k in $(seq 1 600); do NODE_OPTIONS= node /d/respaldo-amoxtli-G/alumno/plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado </dev/null 2>&1 | grep -q '^ *G ·' || break; sleep 2; done
cd /d/respaldo-amoxtli-G/alumno
CARRIL=G node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "alumno-nuevo" "RAIZ=$R TOPE_S=${TOPE_S:-200} node plantilla/modelos/alumno-nuevo/fuentes/alumno.mjs $C $P $W $H" 2>&1 | tail -5
