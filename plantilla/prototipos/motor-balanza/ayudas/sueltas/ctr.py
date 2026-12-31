import cv2,numpy as np,sys
L=lambda v:((v/255+.055)/1.055)**2.4
f=lambda g:(L(np.percentile(g,90))+.05)/(L(np.percentile(g,1))+.05)
for p in sys.argv[1].split(','):
    a=cv2.imread(f'/tmp/w/n9/Tligera-aguja-{p}.png'); g=cv2.cvtColor(a[590:870,770:860],cv2.COLOR_BGR2GRAY); h=cv2.cvtColor(a[560:800,60:350],cv2.COLOR_BGR2GRAY); print(p,'tarjeta del cero %.1f'%f(g),'(fondo %d)'%np.percentile(g,90),'· reglas %.1f'%f(h),'(fondo %d)'%np.percentile(h,90))
