cd /tmp/w; export CHROME=/tmp/w/chrome.sh MIN_LIBRE_GB=1
for a in ${1:-433 360 1920}; do for p in datos,carga uso ayuda; do pkill -9 -f "remote-debugging-port"; sleep 1; timeout 600 node diez.mjs /tmp/w/p10 $a $p d$a-$p.json ligera > d$a-$p.txt 2>&1; done; done; pkill -9 -f "remote-debugging-port"; echo listo > corre.fin
