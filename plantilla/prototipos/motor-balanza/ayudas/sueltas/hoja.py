import cv2,numpy as np,glob,sys
# hoja.py patron ancho por salida
f=sorted(glob.glob('/tmp/w/p9/'+sys.argv[1])); w=int(sys.argv[2]); n=int(sys.argv[3]); A=[]
for x in f:
    a=cv2.imread(x); a=cv2.resize(a,(w,round(a.shape[0]*w/a.shape[1])),interpolation=cv2.INTER_AREA); A.append(a)
rows=int(sys.argv[5]) if len(sys.argv)>5 else 1; k=0
for i in range(0,len(A),n*rows):
    t=A[i:i+n*rows]; t+=[np.zeros_like(A[0])]*(n*rows-len(t)); cv2.imwrite(f'/tmp/w/p9/{sys.argv[4]}{k}.jpg',np.vstack([np.hstack(t[r*n:r*n+n]) for r in range(rows)]),[1,88]); k+=1
print(len(f),k,[x.split('-',3)[-1][:-4] for x in f])
