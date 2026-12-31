import json,subprocess
def dos(a,b,x,y):
    f=lambda s,n:f'<div style="position:relative;width:243px;height:430px;overflow:hidden"><img src="/tmp/w/{s}" style="width:466px;left:-8px;top:-318px"><span style="position:absolute;left:10px;top:10px;background:#0f1520d0;color:#fff;border-radius:9px;padding:3px 10px;font-size:20px">{n}</span></div>'
    return f'<div style="display:flex;gap:4px;background:#fff">{f(a,x)}{f(b,y)}</div>'
k=490/433*1.0
def rec(src,cx,cy,z,m=()):   # cx,cy en px de pantalla 433; z: aumento
    w=433*z; x=245-cx*z; y=215-cy*z; return dict(src=src,w=w,x=x,y=y,m=[[x+a*z,y+b*z,c*z,d*z,v] for a,b,c,d,v in m])
W='/tmp/w/'
E=[
 dict(t='1 · Blanco quemado',d='Una mancha blanca sin forma no puede pasar de 0.5 % de la pantalla.',si={**rec(W+'h/ej-fuerte.png',255,300,1.55),'dice':'«Fuerte», ajustar el cero: 0.0 %. Lo blanco tiene forma.'},no={**rec(W+'h/ej-ahora.png',255,300,1.55,[(118,248,315,85,0)]),'dice':'«Ahora», la misma vista: 6.1 %. El platillo y la base se ven planos.'}),
 dict(t='2 · Lo que se toca manda',d='Nada que no toque puede llamar más de 1.3 veces la atención.',si={**rec(W+'v/p9-433-pesas.png',216,456,1.14,[(160,322,60,64,1)]),'dice':'Toca la pesa de 100 g y la mano la señala: nada le gana.'},no={**rec(W+'v/p8-433-pesas.png',216,456,1.14,[(160,322,60,64,1),(66,525,80,72,0)]),'dice':'Antes: la pesa roja, que no tocaba, llamaba 2.3 veces más.'}),
 dict(t='3 · Los números se leen',d='Como letra de 12 px en celular, 14 en PC y 24 en proyector.',si={**rec(W+'h/cif433-leer.png',128,585,1.75,[(97,620,22,30,1)]),'dice':'La pesa roja en su círculo: 29.6 px.'},no={**rec(W+'h/cif433-leer.png',190,378,2.3,[(200,358,14,12,0)]),'dice':'El 10 de la regla de 100, en la misma pantalla: 3.4 px. Aquí está aumentado.'}),
 dict(t='4 · Sin brincos',d='Nada grande cambia de un cuadro al siguiente, y la cámara no pasa de 2.5 pantallas por segundo.',si={'svg':dos('h/chn-175.png','h/chn-181.png','ahora','0.1 s después'),'dice':'Ahora los círculos se despiden poco a poco.'},no={'svg':dos('h/cha-172.png','h/cha-173.png','un cuadro','el siguiente'),'dice':'Antes desaparecían de golpe y la pantalla brincaba.'}),
]
h=open('/tmp/w/lamina.html').read().replace('DATOS',json.dumps(E,ensure_ascii=False)); open('/tmp/w/lamina-x.html','w').write(h)

# antes y después
E2=[
 dict(t='Pesar, pintura «Ahora», ajustar el cero',d='La misma vista. La luz bajó sola en 1.5 segundos.',si={**rec(W+'h/ej-ahora.png',216,420,1.13),'dice':'6.1 % quemado: 255, sin forma.','n':'Antes'},no={**rec(W+'h/ej-cede.png',216,420,1.13),'dice':'0.0 %: queda en 244. Lo demás no cambió.','n':'Después'}),
 dict(t='De cerca',d='Deja de encandilar y se nota dónde dobla la orilla. Arriba sigue parejo: esa pintura no le pone volumen.',si={**rec(W+'h/luz-alta-antes.png',285,560,2.0),'dice':'Arriba y orilla se juntan en blanco puro.','n':'Antes'},no={**rec(W+'h/luz-alta-despues.png',285,560,2.0),'dice':'La orilla se separa de la parte de arriba.','n':'Después'}),
 dict(t='El microscopio, solo en mi copia',d='No lo toqué: es de A. Le paso los renglones exactos.',si={**rec(W+'h/mic-a-empieza.png',190,590,1.6),'dice':'3.4 % quemado, toda la base.','n':'Hoy'},no={**rec(W+'h/mic-b-empieza.png',190,590,1.6),'dice':'0.0 %. Los colores no cambian de tono.','n':'Con el ajuste'}),
]
h=open('/tmp/w/lamina.html').read().replace('DATOS',json.dumps(E2,ensure_ascii=False)).replace('Cuándo una imagen cansa','La luz que se ajusta sola').replace('Límites que propongo, con una imagen que pasa y una que no.','No cambia formas, piezas, medidas ni materiales. Viene apagada.').replace('[["si", "Pasa", s.si], ["no", "No pasa", s.no]]','[["si", s.si.n, s.si], ["no", s.no.n, s.no]]').replace('.si b{color:#0c6b45}.no b{color:#b3141c}','.t b{color:#0f1520}'); open('/tmp/w/lamina-y.html','w').write(h)
