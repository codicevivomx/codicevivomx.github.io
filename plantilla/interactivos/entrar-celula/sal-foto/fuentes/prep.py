# Prepara la foto para la prueba de la sal: por cada célula, por dónde se encoge lo de adentro (phi), y la foto «vacía» (pared y fondo, sin contenido)
import numpy as np, sys, json
from PIL import Image
from scipy import ndimage as nd
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float64)/255; L=np.load('lab.npy').astype(int); H,W=L.shape
yyT,xxT=np.mgrid[:H,:W]; campoT=(xxT-800)**2+(yyT-801)**2<780**2
pigT=nd.gaussian_filter((a[...,0]+a[...,2])/2-a[...,1],2.5)
MUERTAS={38,37,44}                                    # el estoma y dos pedacitos: no se tocan
rng=np.random.default_rng(7); ondas=nd.gaussian_filter(rng.standard_normal((H,W)),34); ondas/=ondas.std()
phi=np.zeros((H,W)); dom=np.zeros((H,W),bool); C={}; q=3
for k in range(1,45):
    if k in MUERTAS: continue
    ry,rx=nd.find_objects((L==k).astype(int))[0]; y0=max(0,ry.start-24)//q*q; x0=max(0,rx.start-24)//q*q; Z=(slice(y0,min(H,ry.stop+24)),slice(x0,min(W,rx.stop+24)))
    campo,pig,xx,yy=campoT[Z],pigT[Z],xxT[Z],yyT[Z]; onda=ondas[Z]
    c=nd.binary_opening(nd.gaussian_filter((L[Z]==k).astype(float),5)>.5,iterations=2)
    borde=nd.binary_dilation(~campo,iterations=3)
    den=nd.distance_transform_edt(c|borde)>6; den&=c
    p=np.median(pig[den]); morada=p>.055
    d=den
    if morada:                                        # si la foto ya la agarró encogida, lo de adentro es solo lo morado
        m=nd.gaussian_filter((pig>max(.035,p*.45)).astype(float),4)>.5; m&=den; l,n=nd.label(m)
        if n: m=l==1+np.argmax(nd.sum(m,l,range(1,n+1))); m=nd.binary_fill_holes(m)
        if m.sum()<den.sum()*.93: d=nd.gaussian_filter(m.astype(float),5)>.5
    ds=d[1::q,1::q]; idx=-np.ones(ds.shape,int); ys,xs=np.nonzero(ds); idx[ys,xs]=np.arange(len(ys)); cs=campo[1::q,1::q]
    u0=(xs*q+1.+x0); v0=(ys*q+1.+y0); cx,cy=u0.mean(),v0.mean(); M=np.cov(np.vstack([u0,v0])); w,V=np.linalg.eigh(M); ax=V[:,1]*np.sign(V[0,1])
    u=(u0-cx)*ax[0]+(v0-cy)*ax[1]; largo=np.ptp(u)
    I=[];J=[];D=[]; dia=np.zeros(len(ys))
    for dy,dx in ((0,1),(0,-1),(1,0),(-1,0)):
        Y=np.clip(ys+dy,0,ds.shape[0]-1);X=np.clip(xs+dx,0,ds.shape[1]-1); f=cs[Y,X]; dia+=f; j=idx[Y,X]; b=f&(j>=0); I+=list(np.nonzero(b)[0]);J+=list(j[b]);D+=[-1]*int(b.sum())
    n=len(ys); A=coo_matrix((D+list(dia+1e-9),(I+list(range(n)),J+list(range(n)))),shape=(n,n)).tocsc()
    s=spsolve(A,np.ones(n)); s/=s.max(); s=s**.8
    # las puntas se despegan más que los lados y quedan redondas, como en la célula que la foto ya trae encogida
    vv=-(u0-cx)*ax[1]+(v0-cy)*ax[0]; ua,ub=u.min(),u.max(); hv=np.percentile(np.abs(vv),97)
    toca=lambda m:np.hypot(u0[m]-800,v0[m]-801).max()>768
    if toca(u<ua+12): ua-=1.3*largo
    if toca(u>ub-12): ub+=1.3*largo
    med=(ua+ub)/2+rng.uniform(-.13,.13)*largo; h=np.where(u<med,med-ua,ub-med); e=np.abs(u-med)/h+.13*np.clip(np.abs(vv)/hv,0,1.2)**2
    s=s**.42*(1-.86*np.clip(e,0,1.05)**3.2)*(1+.022*onda[ys*q+1,xs*q+1]); s=np.clip(s/s.max(),0,1)
    g=np.zeros(ds.shape); g[ys,xs]=s; G=nd.zoom(g,q,order=1,grid_mode=True,mode='nearest')[:d.shape[0],:d.shape[1]]; G=np.pad(G,((0,d.shape[0]-G.shape[0]),(0,d.shape[1]-G.shape[1])),mode='edge'); G=nd.gaussian_filter(G,1.5)*d
    phi[Z]=np.where(d,G,phi[Z]); dom[Z]|=d
    U=(xx[d]-cx)*ax[0]+(yy[d]-cy)*ax[1]; Q=-(xx[d]-cx)*ax[1]+(yy[d]-cy)*ax[0]; F=G[d]; T=[]
    for lv in np.linspace(0,.8,17):
        o=F>=lv; pc=lambda z:[float(np.percentile(z[o],.4)),float(np.percentile(z[o],99.6))]
        T.append([round(float(o.mean()),4)]+[round(z,1) for z in pc(U)+pc(Q)])
    C[k]=dict(c=[round(cx,1),round(cy,1)],eje=[round(float(ax[0]),4),round(float(ax[1]),4)],morada=bool(morada),t=T)
# el fondo claro: lo que deja pasar el vidrio donde no hay color
campo,pig=campoT,pigT
claro=campo&~dom&(pig<.02)
for k,c in C.items():
    if not c['morada']: claro|=(L==k)&campo&(pig<.03)
lum=a.mean(2); w=claro.astype(float)*(np.abs(lum-nd.gaussian_filter(lum,6))<.05)
fondo=np.stack([nd.gaussian_filter(a[...,i]*w,90)/(nd.gaussian_filter(w,90)+1e-6) for i in range(3)],2)*1.05
hp=(lum-nd.gaussian_filter(lum,7))[...,None]
lf=fondo.mean(2,keepdims=True); tono=np.median(fondo[campo]/lf[campo],axis=0); fondo=lf*(.88*tono+.12*fondo/lf)      # un solo tono: si no, al concentrar el morado salen tintes azules
dist=nd.distance_transform_edt(dom); t=np.clip(dist/9,0,1); t=(t*t*(3-2*t))[...,None]
base=np.clip(fondo*(1+.32*hp/.5),0,1); vacia=np.where(dom[...,None],a*(1-t)+base*t,a)
np.savez_compressed('prep.npz',phi=phi.astype(np.float32),dom=dom,fondo=fondo.astype(np.float32),vacia=vacia.astype(np.float32)); json.dump(C,open('celulas.json','w'))
print(len(C),sum(c['morada'] for c in C.values()),{k:c['t'][6][0] for k,c in C.items()})
