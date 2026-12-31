import numpy as np
def fin(c):
    c=np.where(c>.72,1-.28*np.exp(-(c-.72)/.28),c); g=(c*[.25,.62,.13]).sum(); c=np.maximum(g+(c-g)*1.12,0); return np.where(c>.0031308,1.055*np.maximum(c,1e-5)**(1/2.4)-.055,c*12.92)
lin=lambda h:np.array([((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in (1,3,5)])
T=lin('#4fb0ff'); S=T*[.42,.60,.86]; L=T+(1-T)*.2
F={'mesa':np.array([.40,.50,.68]),'viga':np.array([.23,.255,.30]),'oscuro':np.array([.04,.042,.05]),'blanco':np.array([2.9,2.9,2.8]),'costado':np.array([.8,.84,.88])}
for nom,B1 in (('.9',np.array([.9,.95,1.])),('.75',np.array([.75,.8,.86])),('viga',F['viga'])):
    print('== B1',nom)
    for a in (.78,.36):
        for kn,K in (('sombra',S),('medio',(S+L)/2),('luz',L)):
            B2=F['mesa']; b1,b2=fin(B1),fin(B2); r1,r2=[fin(B+(K-B)*a) for B in (B1,B2)]
            A=np.clip(1-(r1-r2).sum()/(b1-b2).sum(),.02,1); C=np.clip(((r1+r2)-(b1+b2)*(1-A))*.5/A,0,1)
            print(a,kn,'A %.2f'%A,(C*255).round().astype(int),*[f'{f}:{np.abs((fin(B+(K-B)*a)-(C*A+fin(B)*(1-A)))*255).max():.0f}' for f,B in F.items()])
