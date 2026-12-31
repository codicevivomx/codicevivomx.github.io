# imprime.sh <copia de D> <carpeta con datos>   repite la impresión tal cual: contrato → pieza → mis datos → pruebas sin Chrome → armar
cd "$1" || exit 1; T=$2; Q=plantilla/interactivos/quien-jala-mas; F=plantilla/modelos/kit-instrumentos/fuentes
export NODE_OPTIONS="--import file:///D:/respaldo-amoxtli-G/taller/lugar/gancho.mjs --no-warnings"
node $F/pieza-nueva.mjs quien-jala-mas --comodidad $T/datos/comodidad.json --nombre "¿Quién jala más?" --tipo instrumento --impresion detalle 2>&1 | head -2
cp $Q/quien-jala-mas.json $T/nacio-asi.json; cp $T/datos/{quien-jala-mas,tacto,niveles}.json $Q/; cp $T/datos/lectura.json contenido/lectura/quien-jala-mas.json
for n in ligera alta deluxe; do cp plantilla/interactivos/dinamometro-molde/mesa-$n.glb $Q/quien-jala-mas-$n.glb; done
node $F/revisar-manifiesto.mjs quien-jala-mas 2>&1 | tail -1; node $F/revisar-piezas.mjs 2>&1 | grep -A8 'quien-jala' | grep -v aviso | cut -c1-220
node $F/armar.mjs quien-jala-mas 2>&1 | tail -1 | cut -c1-120
