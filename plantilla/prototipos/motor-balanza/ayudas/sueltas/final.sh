cd /home/claude/mb/plantilla/prototipos/motor-balanza; rm -f /tmp/w/final.fin
bash /tmp/w/fin.sh ligera "433 831 2 moneda,solido,monedas,polvo,caliente" "360 740 2 moneda" "1366 768 1 moneda" "1920 1080 1 moneda" > /tmp/w/t11-l.txt 2>&1
RAIZ=/tmp/w/pg timeout 600 node pruebas/laboratorio.mjs /tmp/w/p9/lab433 433 831 2 ligera > /tmp/w/t11-lab.txt 2>&1
node pruebas/dedo.mjs /tmp/w/p11 360,433,1920 ligera /tmp/w/i/d11 > /tmp/w/dedo-ahora.txt 2>&1
export CHROME=/tmp/w/chrome.sh MIN_LIBRE_GB=1
for w in 433 360 1920; do timeout 1200 node /tmp/w/diez2.mjs /tmp/w/p11 $w datos,carga,uso,ayuda /tmp/w/desp-$w.json ligera > /tmp/w/desp-$w.txt 2>&1; pkill -9 -f remote-debugging-port; sleep 1; done
unset CHROME
node visual/revisa.mjs /tmp/w/p11 360,433,1920 ligera /tmp/w/i/r8l > /tmp/w/r8-l.txt 2>&1
SIN_CAMARA=1 node visual/revisa.mjs /tmp/w/p11 360,433,1920 alta /tmp/w/i/r8a > /tmp/w/r8-a.txt 2>&1
bash /tmp/w/fin.sh alta "433 831 2 moneda" "360 740 2 moneda" > /tmp/w/t11-a.txt 2>&1
echo fin > /tmp/w/final.fin
