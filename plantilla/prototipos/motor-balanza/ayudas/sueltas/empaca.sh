#!/bin/bash
# arma p2, empaca en pubn-e1 y dice qué cambió contra lo último que se subió (pubv)
bash /tmp/w/arma2.sh; cd /home/claude/mb/plantilla/prototipos/motor-balanza
rm -rf /home/claude/pubn-e1; cp -a /tmp/w/p2 /home/claude/pubn-e1; node pruebas/empacar.mjs /home/claude/pubn-e1 | tail -3
diff -rq /home/claude/pubv /home/claude/pubn-e1; find /home/claude/pubn-e1 -name "*.glb" -o -name "*.mp3" | wc -l
