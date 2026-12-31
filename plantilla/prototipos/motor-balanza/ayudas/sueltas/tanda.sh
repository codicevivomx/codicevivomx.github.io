# tanda.sh nombre W H D cal
RAIZ=${RAIZ:-/tmp/w/p4} node lab1.mjs i/$1 $2 $3 $4 $5 "(async()=>{await __comodidad.irA('poner')})()@@600@@poner" "(async()=>{await __comodidad.irA('grande')})()@@900@@grande" "(async()=>{const k=__comodidad.controles().pesa_500; const l=document.querySelector('#lienzo canvas')||__pz.lienzo; const e=(n,x)=>l.dispatchEvent(new PointerEvent(n,{bubbles:true,cancelable:true,pointerId:5,pointerType:'touch',isPrimary:true,button:0,buttons:1,clientX:x,clientY:k.y})); window.__e=e; window.__k=k; e('pointerdown',k.x); return [__pz.E.agarrado]})()@@700@@toca500" "(()=>{window.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:5})); __e('pointerup',__k.x); return [__pz.E.agarrado, __pz.E.jinete_500]})()@@300" "(async()=>{await __comodidad.irA('chica')})()@@900@@chica" "(async()=>{await __comodidad.irA('leer')})()@@900@@leer" 2>&1 | grep -v "agent-proxy\|accounts.google\|If a host\|Allowed dom\|Use the Read\|^$"
python3 - $1 <<'P'
import sys; from PIL import Image
n=sys.argv[1]; L=[Image.open(f"i/{n}-{k}.png").convert("RGB") for k in("poner","grande","toca500","chica","leer")]; w,h=L[0].size
if w>h: L=[x.resize((960,540)) for x in L]; o=Image.new("RGB",(1920,1620)); [o.paste(x,(i%2*960,i//2*540)) for i,x in enumerate(L)]
else: s=800/h; L=[x.resize((int(w*s),800),Image.LANCZOS) for x in L]; o=Image.new("RGB",(L[0].width*5,800)); [o.paste(x,(i*L[0].width,0)) for i,x in enumerate(L)]
o.save(f"i/{n}-hoja.png")
P
