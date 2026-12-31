# dos.sh <pagina> <carpeta> …   juega de corrido varias partidas en un solo turno
cd /d/respaldo-amoxtli-G/alumno; P=$1; shift; c=""; for k in "$@"; do c+="DE_CORRIDO=1 TOPE_S=110 node plantilla/modelos/alumno-nuevo/fuentes/alumno.mjs $k $P; "; done
CARRIL=G node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "alumno-nuevo" "$c" 2>&1 | tail -8
