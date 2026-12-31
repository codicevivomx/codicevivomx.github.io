export CHROME=/tmp/w/chrome.sh MIN_LIBRE_GB=1 DATOS=/tmp/w/comodidad10.json
for w in 433 360 1920; do pkill -9 -f remote-debugging-port; sleep 1; timeout 900 node /tmp/w/diez2.mjs /tmp/w/p10 $w datos,carga,uso,ayuda /tmp/w/antes-$w.json ligera > /tmp/w/antes-$w.txt 2>&1; done; echo fin > /tmp/w/antes.fin
