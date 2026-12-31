unset CHROME
cd /home/claude/mb/plantilla/prototipos/motor-balanza; rm -rf /tmp/w/r10; for a in 433 360 1920; do node visual/revisa.mjs /tmp/w/p10 $a alta /tmp/w/r10/a$a > /tmp/w/r10-$a-alta.txt 2>&1; done
for a in 433 360 1920; do SIN_CAMARA=1 node visual/revisa.mjs /tmp/w/p10 $a ligera /tmp/w/r10/l$a > /tmp/w/r10-$a-ligera.txt 2>&1; done; echo listo > /tmp/w/corre2.fin
