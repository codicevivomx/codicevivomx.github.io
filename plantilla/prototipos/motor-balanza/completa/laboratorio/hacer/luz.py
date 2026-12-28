# la luz horneada: quita el grano y la guarda.  python3 luz.py carpeta
import sys, os, numpy as np, cv2
A = sys.argv[1]; TOPE = 3.4; LADO = 1024; U = [[0,0,640,542],[0,548,640,217],[646,0,217,542],[0,771,542,217],[646,548,376,470]]      # el mismo orden que ATLAS en mundo.js
O = np.zeros((LADO, LADO, 3), np.float32) + .45
for i, (x, y, w, h) in enumerate(U):
    d = open(f'{A}/luz.plano{i}', 'rb').read(); W, H = np.frombuffer(d[:8], np.int32); I = np.frombuffer(d[8:], np.float32).reshape(H, W, 3).copy(); assert (W, H) == (w, h)
    I = np.sqrt(np.clip(I, 0, TOPE)/TOPE); m = cv2.medianBlur(I, 5); I = np.where(np.abs(I-m) > .045, m, I); q = cv2.bilateralFilter(I, 7, .05, 2.4); q = cv2.bilateralFilter(q, 7, .03, 2.0); p = 3; q = cv2.copyMakeBorder(q, p, p, p, p, cv2.BORDER_REPLICATE); y0, x0 = max(0, y-p), max(0, x-p); y1, x1 = min(LADO, y+h+p), min(LADO, x+w+p); O[y0:y1, x0:x1] = q[y0-y+p:y1-y+p, x0-x+p:x1-x+p]
cv2.imwrite(f'{A}/luz.webp', (O[:, :, ::-1]*255+.5).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86]); print('luz.webp', os.path.getsize(f'{A}/luz.webp')//1024, 'KB')
