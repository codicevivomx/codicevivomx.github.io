import json,struct,glob,collections,os,sys
def mats(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); return j
by={}
for f in sorted(glob.glob('/home/claude/amox/plantilla/interactivos/*/**/*.glb',recursive=True)):
    j=mats(f); M=j.get('materials',[]); r=f.split('interactivos/')[1]
    bandas={json.dumps([m.get('extras',{}).get('cv_bandas_pos'),m.get('extras',{}).get('cv_bandas_gris')]) for m in M if m.get('extras',{}).get('cv_bandas_pos')}
    sin=[m for m in M if not m.get('name')]
    by[r]={m.get('name'):(m.get('extras',{}).get('cv_hex'),m.get('extras',{}).get('cv_tipo'),m.get('extras',{}).get('cv_opacidad')) for m in M}
    print(r,os.path.getsize(f)//1024,'KB mats',len(M),'sin nombre',len(sin),'juegos bandas',len(bandas),'tex',len(j.get('images',[])))
a={k:v for k,v in by.items() if k.startswith('separacion/')}
ks=list(a)
for i in ks:
  for k in ks:
    if i<k and ('fuego' in i)!=('fuego' in k) and [x for x in('ligera','alta','deluxe') if x in i]==[x for x in('ligera','alta','deluxe') if x in k]:
      c=set(a[i])&set(a[k]); print(i,'x',k,'comunes',len(c),sorted(c)[:12],'distintos valores:',[n for n in c if a[i][n]!=a[k][n]])
