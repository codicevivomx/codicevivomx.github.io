"""flama.py [img] [fija] — copia en numpy del dibujo del fogón (casa.js), para afinar flama y brasas sin abrir Chrome. Con «fija» hace la imagen de respaldo."""
import numpy as np, json, sys
from PIL import Image
P=(sys.argv[1] if len(sys.argv)>1 else "pieza/img").rstrip("/")+"/"; FIJA="fija" in sys.argv; L=json.load(open(P+"lugares.json")); N=1080 if FIJA else 700; x0,x1,y0,y1=(0,1,0,1) if FIJA else (.541-.2,.541+.2,.38,.78)
X,Y=np.meshgrid(np.linspace(x0,x1,N),np.linspace(y0,y1,N))
def tex(f):
    a=np.asarray(Image.open(P+f).convert("RGB"),"f4")/255; h,w=a.shape[:2]; return a[np.clip((Y*h).astype(int),0,h-1),np.clip((X*w).astype(int),0,w-1)]
lin=lambda c:c*c*(c*.305+.695); fr=lambda x:x-np.floor(x); D,B,F=lin(tex("dia.webp")),lin(tex("brasa.webp")),lin(tex("fuego.webp")); Z=np.asarray(Image.open(P+"hondo.png").convert("RGB").resize((1024,1024)),"f4")[...,0]/255; Z=Z[np.clip((Y*1024).astype(int),0,1023),np.clip((X*1024).astype(int),0,1023)]
h=lambda x,y:fr(np.sin(x*127.1+y*311.7)*43758.5453)
def n(x,y):
    i,j=np.floor(x),np.floor(y); f,g=x-i,y-j; f=f*f*(3-2*f); g=g*g*(3-2*g); return (h(i,j)*(1-f)+h(i+1,j)*f)*(1-g)+(h(i,j+1)*(1-f)+h(i+1,j+1)*f)*g
fb=lambda x,y:n(x,y)*.55+n(x*2.1+7,y*2.1+7)*.3+n(x*4.3+3,y*4.3+3)*.15
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
mix=lambda a,b,t:a*(1-t)+b*t
def cuadro(t,dia,kb,kf,al,hf=L["hf"]):
    a,b=fb(np.array(t*7.),np.array(1.)),fb(np.array(t*5.3),np.array(9.)); c=D*dia
    # brasas: el color sale de qué tan calientes están, no de la foto (que se quema a amarillo)
    g=B[...,0]; viva=.62+.76*fb(X*42,Y*42-t*.55); T=np.clip(g*g*kb*.42*viva,0,1)[...,None]; c=c+(g*kb*viva)[...,None]*.8*mix(np.array([1.,.13,.012]),np.array([1.,.50,.10]),T)
    c=c+F*kf*(.74+.42*a+(X-L["fogon"][0])*(b-.5)*.5)[...,None]
    e=L["fogon"][1]-L["llama"][1]; fx=(X-L["llama"][0])/e; fy=1-(Y-L["llama"][1])/e; s=np.zeros_like(X); al=max(al,1e-3)
    for i in range(6):
        o=(i-2.5)*.235; lado=abs(i-2.5)/2.5; q=(.94+.30*lado)*(.68+.70*fb(np.array(t*1.9+i*9.),np.array(i*3.+.5))); y=(fy+.10)/(al*q); yc=np.clip(y,0,1.2)
        m=fb(fx*1.6+i*5,fy*1.5-t*(2.4+i*.21))-.5; m2=fb(fx*4.2+i*3,fy*3.6-t*4.1)-.5; x=fx-o*(1+.32*yc-.25*yc*yc)+m*(.06+.50*yc)+m2*.16*yc
        an=np.maximum(.235*(1-y),1e-3)**.8*(.42+.75*ss(0,.3,y)); s+=(1-ss(an*.05,an,np.abs(x)))*ss(0,.14,y)*(1-ss(.70,1.02,y))
    el=lambda cx,cy,rx,ry:((X-cx)/rx)**2+((Y-cy)/ry)**2
    olla=1-ss(.90,1.06,np.minimum(el(.543,.571,.0479,.0387),el(.5443,.528,.0366,.0145))); piedra=ss(hf+.009,hf+.019,Z)*(1-olla)
    s=s*(1-piedra)*(1-olla*ss(.34,.78,fy+.5*(fb(fx*3,fy*2-t*2.2)-.5)))
    c=c+(mix(np.array([1.,.17,.012]),np.array([1.35,.66,.15]),ss(.10,1.0,s)[...,None]))*(np.minimum(s,1.5)**.8)[...,None]*min(1,al*1.4)
    M=c.max(-1,keepdims=True); M2=np.where(M>.5,.5+.5*(1-np.exp(-(M-.5)/.5*.75)),M); c=c*M2/np.maximum(M,1e-4); bl=np.clip((M-.85)*.38,0,.55); c=mix(c,M2*np.array([1.,.86,.52]),bl)
    return (np.clip(c,0,1)**(1/2.2)*255).astype("u1")
if FIJA: Image.fromarray(cuadro(4.2,.35,1.4,1,1)).save(P+"fuego-fija.webp",quality=84); print("fuego-fija con flama")
else:
    v=[cuadro(1.3,.4,.55,0,0),cuadro(2.,.38,2.9,0,0),cuadro(3.1,.4,1.6,.5,.6),cuadro(4.2,.4,1.4,1,1),cuadro(4.45,.4,1.4,1,1),cuadro(4.9,.4,1.4,1,1)]
    o=Image.new("RGB",(3*(N+6),2*(N+6)),"white"); [o.paste(Image.fromarray(i),((k%3)*(N+6),(k//3)*(N+6))) for k,i in enumerate(v)]; o.save("flama.png")
