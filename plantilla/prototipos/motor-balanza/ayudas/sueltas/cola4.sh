#!/bin/bash
cd /home/claude/mb/plantilla/prototipos/motor-balanza; S=/tmp/w/final
timeout 700 node pruebas/moneda.mjs /tmp/w/p2 $S/m360 "motor=nuevo&calidad=ligera" 360 740 2 > $S/moneda360.txt 2>&1
timeout 900 node pruebas/completa.mjs /tmp/w/p1 $S/comp "motor=nuevo&calidad=alta" > $S/completa.txt 2>&1
timeout 900 node pruebas/parpadeo.mjs /tmp/w/p1 alta,deluxe > $S/parpadeo.txt 2>&1
timeout 400 node pruebas/sonidos.mjs /tmp/w/p2 > $S/sonidos.txt 2>&1
timeout 400 node pruebas/yollotl.mjs /tmp/w/p2 > $S/yollotl.txt 2>&1
/tmp/w/of2.sh $S/oficial.txt ligera arranque toques errores lectura conocer prueba brazos sal fisica extras guia visibles niveles
/tmp/w/of2l.sh $S/tecnica.txt ligera tecnica
echo FIN > $S/fin.txt
