cd /tmp/w; for p in antes mezcla fuerte; do timeout 300 node lab1.mjs p9/gm-$p 433 831 2.81 $1 "__lab.rapido()@@3500" "__motor.pon({pintura:'$p'})@@1500" "__pesar.yaVista('llegada')@@6000" "#320,430,190,430@@400@@1" "1@@7000@@2" 2>&1 | grep -v "agent-proxy\|accounts\|If a host\|Allowed\|Use the"; done; cd p9; python3 -c "
import cv2,numpy as np
im=cv2.imread('gm-antes-1.png'); s=im.shape[1]/433
def c(p,n): a=cv2.imread(f'gm-{p}-{n}.png'); a=a[int(590*s):int(712*s),int(10*s):int(290*s)]; return a
cv2.imwrite('h2.png',np.hstack([np.vstack([c(p,n) for p in ('antes','mezcla','fuerte')]) for n in (1,2)]))"
