T=/d/respaldo-amoxtli-G/taller/alumno
for k in $(seq 1 600); do NODE_OPTIONS= node /d/respaldo-amoxtli-G/alumno/plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado </dev/null 2>&1 | grep -q '^ *G ·' || break; sleep 2; done
cd /d/respaldo-amoxtli-G/la-sal; export NODE_OPTIONS="--import file:///D:/respaldo-amoxtli-G/taller/lugar/gancho.mjs --no-warnings"
CARRIL=G node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "jugar-la-sal" "node plantilla/modelos/la-sal/fuentes/jugar-la-sal.mjs D:/respaldo-amoxtli-G/taller/alumno/sal-360 360" > $T/sal-360.txt 2>&1; tail -30 $T/sal-360.txt
