# la revisión en pantalla y la prueba con que nace la pieza, una tras otra y con un solo turno
for k in $(seq 1 600); do NODE_OPTIONS= node /d/respaldo-amoxtli-G/alumno/plantilla/modelos/kit-instrumentos/fuentes/turno.mjs --estado </dev/null 2>&1 | grep -q '^ *G ·' || break; sleep 2; done
cd /d/respaldo-amoxtli-G/fabrica-5; export NODE_PATH="C:/Users/Gato/Documents/biblioteca-infografias/node_modules" NODE_OPTIONS="--import file:///D:/respaldo-amoxtli-G/taller/lugar/gancho.mjs --no-warnings"
T=/d/respaldo-amoxtli-G/taller/alumno; F=plantilla/modelos/kit-instrumentos/fuentes; CARRIL=G node $F/turno.mjs "revisar-comodidad|probar-quien" "node $F/$1" > $T/$2 2>&1; tail -40 $T/$2
