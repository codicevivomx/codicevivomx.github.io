# jp.sh prefijo calidad W H D practicas
cd /home/claude/mb/plantilla/prototipos/motor-balanza; timeout ${T:-590} node pruebas/practicas.mjs ${RAIZ:-/tmp/w/p4} /tmp/w/p9/$1 $2 $3 $4 $5 $6 2>&1 | grep -v "agent-proxy\|accounts\|If a host\|Allowed\|Use the Read"
