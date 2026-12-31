bash /tmp/w/lab.sh; cd /home/claude/mb; node /tmp/w/arma-lab.mjs /home/claude/mb/plantilla/interactivos/microscopio-demo/vendor || exit 1
cd /tmp/w; PC="fija=9.12,11.21,16.01,24.5,38.8,35.4,0.598,0.461"; CEL="fija=16.7,26.82,29.84,23.7,39.4,37.3,0.568,0.344"
node lab.mjs l1.png 1366 768 1 "$PC" l2.png 433 872 1 "$CEL" l3.png 433 872 1 "f=60" l4.png 1366 768 1 "de=8.96,1.42,7.36&a=8.66,1.30,5.90&f=60" l5.png 433 872 1 "de=5.95,1.42,6.95&a=8.85,.92,6.53&f=56" l6.png 433 872 1 "de=6.75,1.42,5.75&a=8.80,.95,6.20&f=52"
