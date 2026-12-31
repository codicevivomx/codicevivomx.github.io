import cv2,numpy as np
r=cv2.imread('/home/claude/ref/receta/llegada.png')[...,::-1].astype(np.float32); n=cv2.imread('/tmp/w/rec/n-llegada.png')[...,::-1].astype(np.float32)
c=cv2.imread('/home/claude/ref/receta/sin-mano.png')[...,::-1].astype(np.float32); m=cv2.imread('/tmp/w/rec/n-cero.png')[...,::-1].astype(np.float32)
def est(i,x,y,w,h):
    p=i[y:y+h,x:x+w]; f=np.median(p,(0,1)); d=p-f; l=d.mean(2); am=(d[...,0]-d[...,2]); a=am>28; return f.round().astype(int),'amar %.1f%%'%(a.mean()*100),'claro %.1f%%'%(((l>12)&~a).mean()*100),'oscuro %.1f%%'%(((l<-12)&~a).mean()*100),'std %.1f'%l.std(),'p2/p98 %d %d'%(np.percentile(l,2),np.percentile(l,98))
for t,x,y,w,h in (('lejos izq',0,1330,300,120),('centro',330,1480,500,120),('cerca',0,1600,400,60),('der',500,1520,350,110)): print(t,*est(r,x,y,w,h)); print(' '*len(t),*est(n,x,y,w,h))
for t,x,y,w,h in (('cero izq',0,800,170,250),('cero centro',250,1090,600,130)):print(t,*est(c,x,y,w,h)); print(' '*len(t),*est(m,x,y,w,h))
z=lambda i,x,y,w,h,k:cv2.resize(i[y:y+h,x:x+w][...,::-1].astype(np.uint8),None,fx=k,fy=k,interpolation=cv2.INTER_NEAREST)
cv2.imwrite('/tmp/w/par5.jpg',np.vstack([np.hstack([z(r,300,1450,290,170,3),z(n,300,1450,290,170,3)]),np.hstack([z(c,170,710,290,140,3),z(m,170,710,290,140,3)])]),[1,92])
