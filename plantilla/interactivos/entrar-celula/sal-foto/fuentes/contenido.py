# «Lo de adentro» de cada célula sin su pared: cerca de la orilla se rellena con el color y el grano de la misma célula, para que al encogerse no arrastre rayas de la pared
import numpy as np, json, sys
from PIL import Image
from scipy import ndimage as nd
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float64)/255; L=np.load('lab.npy').astype(int); z=np.load('prep.npz'); C=json.load(open('celulas.json')); H,W=L.shape; yy,xx=np.mgrid[:H,:W]
fuera=(xx-800)**2+(yy-801)**2>776**2; K=np.zeros((H,W),int); 
for k in C: K[(L==int(k))&z['dom']]=int(k)
iy,ix=nd.distance_transform_edt(K==0,return_distances=False,return_indices=True); N=K[iy,ix]      # cada punto, de la célula más cercana
o=a.copy(); hp=a-nd.gaussian_filter(a,(5,5,0)); rng=np.random.default_rng(3)
for k in C:
    k=int(k); b=nd.find_objects((N==k).astype(int))[0]; b=tuple(slice(max(0,i.start-40),i.stop+40) for i in b); d=(K[b]==k)&~fuera[b]; h=nd.distance_transform_edt(d); A=a[b]
    w=np.clip((h-9)/8,0,1); w[h<9]=0
    if w.sum()<400: w=np.clip((h-4)/4,0,1)
    num=0;den=0
    for s,p in ((8,1),(22,.02),(60,.0004)): num=num+p*nd.gaussian_filter(A*w[...,None],(s,s,0)); den=den+p*nd.gaussian_filter(w,s)
    liso=num/(den[...,None]+1e-9)
    ys,xs=np.nonzero(h>16)
    if len(ys)<400: ys,xs=np.nonzero(h>6)
    g=np.zeros(d.shape); sd=np.median(np.abs(hp[b][ys,xs]).mean(1))*1.3; g=nd.gaussian_filter(rng.standard_normal(d.shape),1.6); g*=sd/g.std(); g+=nd.gaussian_filter(rng.standard_normal(d.shape),6)*6*sd*.8
    t=np.clip((h-11)/14,0,1); t=(t*t*(3-2*t))[...,None]; m=N[b]==k; o[b][m]=(liso*(1-t)+A*t+g[...,None]*(1-t))[m]
Image.fromarray((np.clip(o,0,1)*255).round().astype(np.uint8)).save('contenido.png')
