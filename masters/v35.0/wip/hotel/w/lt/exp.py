#!/usr/bin/env python3
# exp.py <out dir> [places]: (card) the places taken out of the running game by export.js, as the tracer reads them
import json,sys,os,time,base64
O=sys.argv[1]; os.makedirs(O,exist_ok=True); R='/root/hotel/enc/'; B=json.load(open(R+'masters/v31.0/light/light.json'))['boxes']; J=open(R+'masters/v33.0/light/export.js').read()
G={'room':['the third floor'],'hall':['the third floor'],'car':['the third floor'],'carl':['the street and the lobby'],'lobby':['the street and the lobby']}
for p in (sys.argv[2].split(',') if len(sys.argv)>2 else B):
    n='1000000-exp-'+p; f='/root/hotel/lab/d/in/'; json.dump({'js':J.replace('__BOX__',json.dumps(B[p])).replace('__NAMES__',json.dumps(G[p]))},open(f+'.'+n,'w')); os.rename(f+'.'+n,f+n+'.json'); o='/root/hotel/lab/d/out/'+n+'.txt'
    if os.path.exists(o): os.remove(o)
    t=time.time()
    while not os.path.exists(o) and time.time()-t<120: time.sleep(.2)
    time.sleep(.2); s=open(o).read(); s=s[s.index(' ')+1:]
    try: q=json.JSONDecoder().raw_decode(s)[0]
    except Exception: print(p,s[:300]); continue
    open(f'{O}/{p}.bin','wb').write(base64.b64decode(q['b64'])); json.dump(q['names'],open(f'{O}/{p}.names','w')); print(p,q['nT'],'triangles',len(q['names']),'paints; left out:',json.dumps(q['skip'])[:200])
