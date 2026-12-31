cal=$1; shift; for s in "$@"; do read W H D <<< "$s"; for p in ${PR:-solido monedas polvo caliente}; do T=1200 bash /tmp/w/jp.sh $cal-$W $cal $W $H $D $p | cut -c1-500; done; done; echo FIN
