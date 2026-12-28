# python3 pruebas/puntos.py motor.png sin-mano.png [par.jpg] · compara diez puntos lisos con la imagen de Diseño (promedio de 7 × 7). Bien: 8 o menos de 255
import cv2,sys,numpy as np
P=[("Platillo",330,770,(255,254,254)),("Plato chico, arriba",300,975,(254,254,254)),("Plato chico, costado",330,1040,(241,244,247)),("Viga",400,866,(131,138,151)),("Poste",470,950,(185,199,215)),("Riel de atras",700,985,(220,228,236)),("Riel de enfrente",700,1040,(226,233,240)),("Perilla del cero",252,866,(55,57,63)),("Vastago",334,930,(125,130,141)),("Mesa",600,1250,(167,187,215))]
ref=cv2.imread(sys.argv[2]); a=cv2.imread(sys.argv[1]); a=cv2.resize(a,(ref.shape[1],ref.shape[0]),interpolation=cv2.INTER_NEAREST) if a.shape!=ref.shape else a; assert a.shape==ref.shape,(a.shape,ref.shape); bien=0
for n,x,y,c in P:
    f=lambda i:i[y-3:y+4,x-3:x+4].reshape(-1,3).mean(0)[::-1]
    r,v=f(ref),f(a); d=np.abs(r-v).max(); bien+=d<=8; print(f'{n:22} Diseño {r.round().astype(int)}  motor {v.round().astype(int)}  {d:5.1f} {"bien" if d<=8 else "MAL"}')
print(bien,'de',len(P)); len(sys.argv)>3 and cv2.imwrite(sys.argv[3],np.hstack([ref,a]),[1,88])
