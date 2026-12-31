import cv2,numpy as np,sys
# hoja3.py prefijo vista y0 y1 salida [x0 x1]
p,v,y0,y1,s=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]; x0,x1=(int(sys.argv[6]),int(sys.argv[7])) if len(sys.argv)>7 else (0,9999)
L=[cv2.imread(f'{p}-{v}-{q}.png')[y0:y1,x0:x1] for q in ('antes','mezcla','ahora')]; g=np.full((L[0].shape[0],10,3),255,np.uint8); cv2.imwrite(s,np.hstack([L[0],g,L[1],g,L[2]]),[1,92])
