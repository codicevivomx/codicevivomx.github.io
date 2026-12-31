import cv2,sys,numpy as np
def d(a,b):
    A=cv2.imread(a+'.png').astype(int);B=cv2.imread(b+'.png').astype(int); D=abs(A-B).max(2); D[:, 1025:]=0
    return f'{a} vs {b}: cambian {100*(D>0).mean():.3f}% · mucho(>24) {100*(D>24).mean():.3f}% · max {D.max()}'
for a,b in [l.split() for l in sys.stdin if l.strip()]: print(d(a,b))
