from PIL import Image,ImageDraw,ImageFont
O="C:/Users/Gato/Documents/amoxtli-reunion/comodidad/";F=lambda s:ImageFont.truetype("C:/Windows/Fonts/seguisb.ttf",s);BG=(14,20,32)
def circ(n,d):
    i=Image.open(n).convert("RGB").resize((d,d),Image.LANCZOS);m=Image.new("L",(d*2,d*2));ImageDraw.Draw(m).ellipse((4,4,d*2-4,d*2-4),fill=255);return i,m.resize((d,d),Image.LANCZOS)
d=900;W=Image.new("RGB",(3*d+120,2*(d+110)+20),BG);g=ImageDraw.Draw(W)
for r,(k,t) in enumerate((("d","Dibujo"),("r","Realista"))):
    for c,a in enumerate((4,10,40)):
        i,m=circ(f"c{k}{a}.png",d);x=30+c*(d+30);y=20+r*(d+110);W.paste(i,(x,y),m);g.text((x+d/2,y+d+48),f"{t} · {a}×",font=F(44),fill="white",anchor="mm")
W.save(O+"B-morada-dibujo-y-realista.webp",quality=92)
a=Image.open("abierta.png").convert("RGB");h=1300;a=a.resize((round(a.width*h/a.height),h),Image.LANCZOS);d=1100
W=Image.new("RGB",(d+a.width+120,h+110),BG);g=ImageDraw.Draw(W);i,m=circ("cd40.png",d);W.paste(i,(40,100),m);W.paste(a,(d+80,20))
g.text((40+d/2,h+60),"Dibujo · 40×",font=F(44),fill="white",anchor="mm");g.text((d+80+a.width/2,h+60),"La misma célula, abierta (muestra)",font=F(40),fill="white",anchor="mm");W.save(O+"B-morada-dibujo-y-abierta.webp",quality=92)
p=[Image.open(f"p433-{n}.png").convert("RGB") for n in ("d","r")]
p[0].save(O+"B-morada-microscopio-433.webp",quality=92)
import colorsys
def med(im,box):
    q=sorted((colorsys.rgb_to_hsv(*[v/255 for v in c])+(c,)) for c in im.crop(box).getdata() if max(c)-min(c)>40);return q[len(q)//2] if q else None
i=Image.open("cd40.png").convert("RGB");x=med(i,(0,0)+i.size);y=med(a,(0,0,a.width,int(h*.8)))
print("tono medio dibujo %.0f° %s | abierta %.0f° %s"%(x[0]*360,x[3],y[0]*360,y[3]))
