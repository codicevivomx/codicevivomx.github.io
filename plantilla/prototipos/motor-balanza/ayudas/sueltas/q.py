import cv2,numpy as np,sys
def quem(p,u=250):
    a=cv2.imread(p); 
    if a is None: return None
    m=(a.min(2)>=u); g=a.astype(np.float32).mean(2); gx=cv2.blur(g,(9,9)); s=np.sqrt(np.maximum(cv2.blur(g*g,(9,9))-gx*gx,0)); pl=m&(s<1.2)
    n,l,st,_=cv2.connectedComponentsWithStats(pl.astype(np.uint8),connectivity=8); big=st[1:,4].max()/m.size*100 if n>1 else 0
    return m.mean()*100,pl.mean()*100,big,(a.min(2)>=245).mean()*100
for p in sys.argv[1:]: r=quem(p); print(p.split('/')[-1], 'falta' if r is None else '≥250 %.2f  plano %.2f  mancha mayor %.2f  ≥245 %.2f'%r)
