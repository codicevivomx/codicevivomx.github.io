export CHROME=/tmp/w/chrome.sh MIN_LIBRE_GB=1
for w in 433 360 1920; do pkill -9 -f remote-debugging-port; sleep 1; timeout 1500 node /tmp/w/diez2.mjs /tmp/w/p11 $w datos,carga,uso,ayuda /tmp/w/desp-$w.json ligera > /tmp/w/desp-$w.txt 2>&1; done; echo fin > /tmp/w/desp.fin
