# saca una vista de un 360: eq.py img salida W H x,y,z(ojo) x,y,z(mira) fov
import sys, cv2, numpy as np
im=cv2.imread(sys.argv[1]); W,H=int(sys.argv[3]),int(sys.argv[4]); e=np.array([float(x) for x in sys.argv[5].split(',')]); a=np.array([float(x) for x in sys.argv[6].split(',')]); f=float(sys.argv[7])
z=e-a; z/=np.linalg.norm(z); x=np.cross([0,1,0],z); x/=np.linalg.norm(x); y=np.cross(z,x); t=np.tan(np.radians(f)/2); u,v=np.meshgrid((np.arange(W)+.5)/W*2-1,1-(np.arange(H)+.5)/H*2); d=x*(u*t*W/H)[...,None]+y*(v*t)[...,None]-z; d/=np.linalg.norm(d,axis=2,keepdims=True)
lon=np.arctan2(d[...,0],-d[...,2]); lat=np.arcsin(d[...,1]); mx=((lon/(2*np.pi)+.5)*im.shape[1]-.5).astype(np.float32); my=((.5-lat/np.pi)*im.shape[0]-.5).astype(np.float32); cv2.imwrite(sys.argv[2],cv2.remap(im,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP))
