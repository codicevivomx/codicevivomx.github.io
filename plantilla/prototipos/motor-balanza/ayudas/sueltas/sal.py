import cv2,numpy as np,sys
def sal(f,W=216):
    a=cv2.imread(f); s=W/a.shape[1]; a=cv2.resize(a,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); L=cv2.cvtColor(a.astype(np.float32)/255,cv2.COLOR_BGR2LAB)
    S=0
    for c,k in ((1.5,8),(3,16),(6,30)):
        d=cv2.GaussianBlur(L,(0,0),c)-cv2.GaussianBlur(L,(0,0),k); S=S+np.sqrt((d**2).sum(2))
    return a,S/3
def nota(S,r,esc):      # r en px css
    x0,y0,x1,y1=[int(round(v*esc)) for v in r]; m=np.zeros(S.shape,bool); m[max(y0-1,0):y1+2,max(x0-1,0):x1+2]=1
    f=np.percentile(S[m],90); return f,(S[~m]>f).mean()*100
if __name__=='__main__':
    for f in ('v/p8-433-pesas.png','v/p9-433-pesas.png'):
        a,S=sal(f); esc=216/433
        print(f,'pesa 100g fuerza %.1f, más llamativo %.1f %%'%nota(S,(182,342,202,371),esc),'| con la mano: %.1f %.1f %%'%nota(S,(150,275,230,371),esc),'| p99 %.1f'%np.percentile(S,99))
        v=(np.clip(S/np.percentile(S,99.5),0,1)*255).astype(np.uint8); cv2.imwrite(f.replace('.png','-s.png'),np.hstack([a,cv2.applyColorMap(v,cv2.COLORMAP_INFERNO)]))
