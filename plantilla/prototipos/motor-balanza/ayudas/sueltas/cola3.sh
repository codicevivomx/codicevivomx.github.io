#!/bin/bash
/tmp/w/of2.sh /tmp/w/t/f-a.txt ligera guia fisica niveles sal
/tmp/w/of2.sh /tmp/w/t/f-b.txt ligera visibles tecnica
cd /home/claude/mb/plantilla/prototipos/motor-balanza; timeout 1200 node pruebas/parpadeo.mjs /tmp/w/p1 alta,deluxe > /tmp/w/t/parpadeo.txt 2>&1; echo TERMINO >> /tmp/w/t/parpadeo.txt
