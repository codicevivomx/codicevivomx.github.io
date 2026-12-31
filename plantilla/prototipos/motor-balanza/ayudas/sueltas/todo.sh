# todo.sh calidad: la moneda y las cuatro prácticas en los cuatro tamaños
cal=$1; cd /home/claude/mb/plantilla/prototipos/motor-balanza; L='agent-proxy\|accounts\|If a host\|Allowed\|Use the'
for s in "433 831 2" "360 740 2" "1366 768 1" "1920 1080 1"; do read W H D <<< "$s"; echo "=== $cal ${W}x$H · moneda"; timeout 900 node pruebas/estacion.mjs /tmp/w/pr1 /tmp/w/p9/$cal-$W-moneda "motor=nuevo&calidad=$cal&nivel=$cal&limpia" $W $H $D 2>&1 | grep -v "$L" | grep -v "^  bien" | cut -c1-300
for p in solido monedas polvo caliente; do timeout 1500 node pruebas/practicas.mjs /tmp/w/pr1 /tmp/w/p9/$cal-$W $cal $W $H $D $p 2>&1 | grep -v "$L" | cut -c1-500; done; done; echo FIN
