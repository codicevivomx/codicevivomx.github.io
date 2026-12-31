cd /tmp/w && MANO=1 timeout 280 node receta.mjs /tmp/w/p4 ${1:-alta} rec/n 2>&1 | grep -v "agent\|accounts\|If a host\|Allowed dom\|Use the Read" | cut -c1-2800; python3 -c "
import cv2,numpy as np
r=cv2.imread('/home/claude/ref/receta/con-mano.png'); n=cv2.imread('/tmp/w/rec/n-mano.png'); cv2.imwrite('/tmp/w/par6.jpg',np.hstack([r[700:1400,:600],n[700:1400,:600]]),[1,92])"
