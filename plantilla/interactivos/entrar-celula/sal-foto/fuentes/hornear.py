# De prep.npz, contenido.png y celulas.json a los archivos que usa la página
import numpy as np, json, sys, os
from PIL import Image
from scipy import ndimage as nd
sal=sys.argv[2]; os.makedirs(sal,exist_ok=True); z=np.load('prep.npz'); C=json.load(open('celulas.json')); L=np.load('lab.npy').astype(int); H,W=L.shape
K=np.zeros((H,W),int)
for k in C: K[(L==int(k))&z['dom']]=int(k)
dist,(iy,ix)=nd.distance_transform_edt(K==0,return_indices=True); N=K[iy,ix]; N[(L==38)|(L==37)|(L==44)]=0
M=512; c=((np.arange(M)+.5)*W/M-.5); Y,X=np.meshgrid(c,c,indexing='ij'); ni=lambda A:A[np.round(Y).astype(int).clip(0,H-1),np.round(X).astype(int).clip(0,W-1)]
phi=nd.map_coordinates(z['phi'],[Y,X],order=1); q=np.round(np.clip(phi,0,1)*4095).astype(int)
Image.fromarray(np.stack([q>>4,(q&15)<<4,ni(N)*4],2).astype(np.uint8)).save(f'{sal}/mapa.webp',lossless=True,method=6)
g=nd.gaussian_gradient_magnitude(z['phi'],2.); g=np.sqrt(np.clip(nd.map_coordinates(g,[Y,X],order=1)/.06,0,1)); lf=nd.zoom(nd.map_coordinates(np.nan_to_num(z['fondo']).mean(2),[Y,X],order=1),1)
Image.fromarray((np.stack([g,np.clip(lf,0,1),g*0],2)*255).round().astype(np.uint8)).save(f'{sal}/borde.webp',lossless=True,method=6)
R=lambda im,n,q:im.resize((1024,1024),Image.LANCZOS).save(f'{sal}/{n}.webp',quality=q,method=6)
R(Image.fromarray((np.clip(np.nan_to_num(z['vacia']),0,1)*255).round().astype(np.uint8)),'vacia',80); R(Image.open('contenido.png'),'contenido',80); R(Image.open(sys.argv[1]).convert('RGB'),'foto',84)
f=np.nan_to_num(z['fondo']); m=(X-800)**2+(Y-800)**2<700**2; t=nd.map_coordinates(f.mean(2),[Y,X],order=1)[m]; tono=[float(np.median(nd.map_coordinates(f[...,i],[Y,X],order=1)[m]/t)) for i in range(3)]
json.dump(dict(tono=[round(v,4) for v in tono],celulas={k:dict(c=v['c'],eje=v['eje'],t=v['t']) for k,v in C.items()}),open(f'{sal}/celulas.json','w'),separators=(',',':'))
for n in sorted(os.listdir(sal)): print(n,os.path.getsize(f'{sal}/{n}')//1024,'KB')
