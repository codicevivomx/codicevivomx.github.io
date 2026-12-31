bash /tmp/w/arma4.sh; cd /tmp/w; timeout 400 node tres.mjs /tmp/w/p4 ${1:-alta} n8/t 2 mezcla 433 831 ${2:-completa} 2>&1 | grep -v "agent-proxy\|accounts\|If a host\|Allowed\|Use the Read"; cd n8; python3 - <<'P'
import cv2,numpy as np
z=lambda p,x,y,w,h:cv2.resize(cv2.imread(f't-completa-{p}.png')[y:y+h,x:x+w],None,fx=2.6,fy=2.6,interpolation=cv2.INTER_CUBIC)
cv2.imwrite('c.jpg',np.vstack([np.hstack([z('antes',130,740,330,210),z('mezcla',130,740,330,210)]),np.hstack([z('antes',536,680,330,250),z('mezcla',536,680,330,250)])]),[1,92])
for n,(x,y) in dict(base_arriba=(170,850),base_curva=(190,880),base_lado=(230,925),poste=(320,830),riel=(560,850),frente=(640,925),torre=(770,850),regla=(500,738)).items(): print(n,*[f"{p} {cv2.imread(f't-completa-{p}.png')[y-2:y+3,x-2:x+3].reshape(-1,3).mean(0)[::-1].astype(int)}" for p in ('antes','mezcla','ahora')])
P
python3 /tmp/w/hoja3.py t completa 560 1250 a.jpg
