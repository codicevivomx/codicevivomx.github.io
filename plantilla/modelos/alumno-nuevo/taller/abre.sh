# abre.sh <carpeta> <pagina> [ancho] [alto]   (en segundo plano) pide turno y deja Chrome esperando órdenes
cd /d/respaldo-amoxtli-G/alumno; rm -f "$1"/cerrado.txt "$1"/lista-*.txt
CARRIL=G node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "alumno-nuevo" "node plantilla/modelos/alumno-nuevo/fuentes/alumno.mjs $*" 2>&1 | tail -5
