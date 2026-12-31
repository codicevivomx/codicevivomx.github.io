cd /tmp/w; [ -z "$YA" ] && timeout 280 node receta.mjs ${2:-/tmp/w/p4} ${1:-alta} rec/n 2>&1 | grep -v "agent\|accounts\|If a host\|Allowed dom\|Use the Read" | cut -c1-1800; python3 puntos.py rec/n-cero.png | grep "MAL\|de 10"; python3 esferas.py rec/n-llegada.png | tail -1; python3 - <<'P'
import cv2,numpy as np
c=cv2.imread('/home/claude/ref/receta/sin-mano.png'); m=cv2.imread('/tmp/w/rec/n-cero.png'); r=cv2.imread('/home/claude/ref/receta/llegada.png'); n=cv2.imread('/tmp/w/rec/n-llegada.png')
m,n=[cv2.resize(q,(866,1744),interpolation=cv2.INTER_LINEAR) for q in (m,n)]
z=lambda i,x,y,w,h,k:cv2.resize(i[y:y+h,x:x+w],None,fx=k,fy=k,interpolation=cv2.INTER_NEAREST)
cv2.imwrite('/tmp/w/par3.jpg',np.vstack([np.hstack([z(c,240,900,270,190,3),z(m,240,900,270,190,3)]),np.hstack([z(c,480,790,270,120,3),z(m,480,790,270,120,3)])]),[1,92])
cv2.imwrite('/tmp/w/par4.jpg',np.vstack([np.hstack([z(r,0,1240,866,504,1),z(n,0,1240,866,504,1)]),np.hstack([z(c,0,700,866,700,1),z(m,0,700,866,700,1)])]),[1,92])
for i in (c,m): print('tinta',i[930:1060,248:256].reshape(-1,3)[i[930:1060,248:256].sum(2).argmin()][::-1])
P
