import numpy as np, sys
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from skimage.segmentation import watershed, find_boundaries
im=Image.open(sys.argv[1]).convert('RGB'); a=np.asarray(im).astype(float)/255; H,W=a.shape[:2]
SEM={1:(400,600,960,880),2:(240,740,700,1060),3:(680,870,860,980),4:(1060,950,1420,1160),5:(950,980,1190,1190),6:(790,1080,1000,1230),7:(550,1080,860,1310),8:(80,830,470,1060),9:(640,210,1060,450),10:(320,420,590,600),11:(370,300,740,570),12:(680,400,860,490),13:(960,500,1270,640),14:(820,590,1100,740),15:(1190,740,1370,860),16:(680,650,1420,1030),17:(1100,360,1480,610),18:(850,220,1080,310),19:(990,130,1400,410),20:(1370,700,1530,780),21:(1440,880,1540,950),22:(1525,640,1560,700),23:(1460,430,1510,510),24:(640,1290,1080,1500),25:(930,1310,1200,1440),26:(1090,1230,1330,1340),27:(1260,1170,1420,1260),28:(260,1210,670,1450),29:(200,1020,590,1270),30:(340,1390,680,1560),31:(730,1460,950,1560),32:(60,920,160,1030),33:(50,630,170,730),34:(100,520,530,800),35:(160,400,330,570),36:(370,190,640,360),37:(240,300,305,345),38:(575,850,605,840),39:(450,110,580,190),40:(660,80,760,140),41:(820,50,930,110),42:(80,1080,230,1190),43:(1480,1040,1530,1090),44:(240,1290,295,1370)}
g=a.mean(2); gs=nd.gaussian_filter(g,1.6)
grad=nd.gaussian_gradient_magnitude(g,1.8); var=np.sqrt(np.maximum(0,nd.gaussian_filter(g*g,3)-nd.gaussian_filter(g,3)**2))
dark=np.clip(nd.gaussian_filter(g,14)-nd.gaussian_filter(g,1.8),0,None)
E=nd.gaussian_filter(var+1.6*dark,2.2)
m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
for k,(x0,y0,x1,y1) in SEM.items(): d.line((x0,y0,x1,y1),fill=k,width=22)
yy,xx=np.mgrid[:H,:W]; cen=(800,801); R=782
mk=np.asarray(m).astype(int); fuera=(xx-cen[0])**2+(yy-cen[1])**2>(R-2)**2; mk=np.where(fuera,99,mk)
L=watershed(E,mk,compactness=0); np.save('lab.npy',L.astype(np.uint8))
b=nd.binary_dilation(find_boundaries(L),iterations=1); o=(a*255).astype(np.uint8).copy(); o[b]=(0,255,60); im2=Image.fromarray(o); d=ImageDraw.Draw(im2)
for k,(x0,y0,x1,y1) in SEM.items(): d.text(((x0+x1)/2,(y0+y1)/2),str(k),fill=(255,255,0),font_size=34)
im2.save('seg.png')
