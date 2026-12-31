import hashlib,glob,shutil
H={"72743b25":"el-cuarto.glb","6733e9f9":"el-cuarto-muebles.json","c5ec83b6":"llegada-nx.webp","3fcce730":"llegada-ny.webp","f61eace4":"llegada-nz.webp","cc676701":"llegada-px.webp","44f1da45":"llegada-py.webp","e2991a1a":"llegada-pz.webp","f4a410f7":"llegada-completo.webp","20f62fab":"llegada-fondo-4096.webp","a7cae93f":"llegada-fondo-8192.webp","d92fd6b6":"trabajo-fondo.webp","e643a074":"trabajo-completo.webp","04d7a720":"esquina-completo.webp"}
for f in glob.glob('mcp-claude-artifacts-blob-17984266*'):
    h=hashlib.sha256(open(f,'rb').read()).hexdigest()[:8]
    if h in H: shutil.copy(f,'/home/claude/ref/cuarto/'+H.pop(h))
print('faltan',H)
