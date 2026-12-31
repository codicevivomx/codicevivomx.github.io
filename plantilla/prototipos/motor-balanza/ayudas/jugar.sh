#!/bin/bash
# bash ayudas/jugar.sh ligera "433 831 2 moneda,solido,monedas,polvo,caliente" "1366 768 1 moneda"   · juega prácticas completas con el dedo. PAGINA: la carpeta empacada (/tmp/pesar); FOTOS: a dónde van
# Una moneda tarda de 2 a 4 minutos; las cinco, unos 10. No correr dos pruebas a la vez: con 2 núcleos fallan sin razón
cd "$(dirname "$0")/.."; cal=$1; shift; G=${PAGINA:-/tmp/pesar}; F=${FOTOS:-/tmp/pesar-fotos}; mkdir -p "$F"; L='agent-proxy\|accounts\|If a host\|Allowed\|Use the'
for s in "$@"; do read W H D Q <<< "$s"; for p in ${Q//,/ }; do
  if [ $p = moneda ]; then echo "=== $cal ${W}x$H · moneda"; timeout 900 node pruebas/estacion.mjs "$G" "$F/$cal-$W-moneda" "motor=nuevo&calidad=$cal&nivel=$cal&limpia" $W $H $D 2>&1 | grep -v "$L" | grep -v "^  bien" | cut -c1-300
  else timeout 1500 node pruebas/practicas.mjs "$G" "$F/$cal-$W" $cal $W $H $D $p 2>&1 | grep -v "$L" | cut -c1-500; fi; done; done; echo FIN
