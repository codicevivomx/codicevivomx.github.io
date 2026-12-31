import cv2,sys,numpy as np
r=cv2.imread('/home/claude/ref/receta/llegada.png')[...,::-1].astype(int); n=cv2.resize(cv2.imread(sys.argv[1]),(866,1744),interpolation=cv2.INTER_LINEAR)[...,::-1].astype(int)
R={'amarilla':(283,449,60),'roja':(778,529,41),'morada':(399,676,33),'verde':(569,721,42)}; N={'amarilla':(277,428,60),'roja':(777,533,40),'morada':(399,666,33),'verde':(570,705,42)}
f=lambda i,x,y,k=2:i[y-k:y+k+1,x-k:x+k+1].reshape(-1,3).mean(0).round().astype(int); tot=[]
for k in R:
    for q,(dx,dy) in dict(arriba=(0,-.75),medioarr=(-.35,-.35),izq=(-.7,0),centro=(0,0),der=(.7,0),medioab=(0,.45),abajo=(0,.82)).items():
        a=f(r,int(R[k][0]+dx*R[k][2]),int(R[k][1]+dy*R[k][2])); b=f(n,int(N[k][0]+dx*N[k][2]),int(N[k][1]+dy*N[k][2])); d=np.abs(a-b).max(); tot.append(d); print(f'{k:9}{q:9}',a,b,d)
print('media',np.mean(tot),'bien',sum(x<=8 for x in tot),'de',len(tot))
def corte(i,c): x,y,q=c; q=int(q*1.25); return cv2.resize(i[y-q:y+q,x-q:x+q].astype(np.uint8),(300,300),interpolation=cv2.INTER_CUBIC)
cv2.imwrite('/tmp/w/esf.jpg',np.vstack([np.hstack([corte(r,R[k]) for k in R]),np.hstack([corte(n,N[k]) for k in N])])[...,::-1],[1,92])
