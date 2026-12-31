cd /tmp/w; export CHROME=/tmp/w/chrome.sh MIN_LIBRE_GB=1
for a in 433 360 1920; do pkill -9 -f "remote-debugging-port"; sleep 1; timeout 900 node diez.mjs /tmp/w/p10 $a datos,carga,uso,ayuda e$a.json ligera > e$a.txt 2>&1; done; pkill -9 -f "remote-debugging-port"; echo listo > corre3.fin
