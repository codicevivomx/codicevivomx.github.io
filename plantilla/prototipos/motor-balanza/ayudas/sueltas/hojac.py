import cv2,numpy as np,sys
P=sys.argv[1].split(','); C={'pie':(560,1130),'base':(240,1330),'aguja':(380,1640),'platillo':(200,1300)}
R=[]
for k in sys.argv[2].split(','): 
    L=[cv2.imread(f'/tmp/w/n9/{sys.argv[4] if len(sys.argv)>4 else "d"}-{k}-{p}.png')[C[k][0]:C[k][1]] for p in P]; R.append(np.hstack([np.hstack([q,np.full((q.shape[0],8,3),255,np.uint8)]) for q in L]))
cv2.imwrite(sys.argv[3],np.vstack(R),[1,90])
