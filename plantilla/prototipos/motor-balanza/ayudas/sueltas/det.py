import json,sys
for r in json.load(open(sys.argv[1])):
    if r['que']=='camara' and 'detalle' in r: d=r['detalle']; print(r['ancho'],r['paso'],d['cuadros'],'saltos',[(round(s['t']),round(s['cambio'],1),round(s['junto'],1)) for s in d['saltos']],'viajes',[(round(v['de']),round(v['a']),round(v['rapidez'],2),round(v['jalon'],2),round(v['recorre'],2),v['corte'],v['porque'],v['sinCausa']) for v in d['viajes']],'dest',d['destellos'])
