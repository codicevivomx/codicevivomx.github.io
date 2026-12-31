# cuatro.sh pinturas calidad prefijo
cd /tmp/w; CAMS=${CAMS:-'[["pie",[0,0.50,0.76],[0.012,0.075,0.03],42],["base",[-0.12,0.30,0.36],[-0.10,0.075,0],42],["aguja",[0.20,0.16,0.30],[0.17,0.095,0.02],38]]'} timeout 500 node tresc.mjs /tmp/w/p4 ${2:-alta} n9/${3:-d} 2 $1 2>&1 | grep -v "agent-proxy\|accounts\|If a host\|Allowed\|Use the Read"
