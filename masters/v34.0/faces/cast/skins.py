# skins.py: which model files are rigged at all (read from each file's own JSON), with bones, meshes, takes, shapes
import json, struct, os
F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/'; R='/home/user/Encounters/'
K=json.load(open(F+'keys.json')); out={}; 
byfile={}
for k,v in K.items():
    if v['file'].endswith('.glb'): byfile.setdefault(v['file'],[]).append(k)
for f,ks in sorted(byfile.items()):
    p=R+f
    if not os.path.exists(p): print('MISSING',f); continue
    b=open(p,'rb').read(20); L=struct.unpack('<I',b[12:16])[0]
    with open(p,'rb') as h: h.seek(20); j=json.loads(h.read(L))
    sk=j.get('skins') or []; an=j.get('animations') or []
    morph=[ (m.get('extras') or {}).get('targetNames') or ['?']*len(m['primitives'][0]['targets']) for m in j.get('meshes',[]) if m['primitives'][0].get('targets') ]
    if not sk and not an: continue
    out[f]={'keys':ks,'bytes':os.path.getsize(p),'skins':len(sk),'joints':max([len(s['joints']) for s in sk] or [0]),'meshes':len(j.get('meshes',[])),'mats':[m.get('name','') for m in j.get('materials',[])],'takes':[a.get('name','') for a in an],'morph':morph,'ext':j.get('extensionsUsed',[])}
json.dump(out,open(F+'skins.json','w'),indent=1)
print('rigged or animated files',len(out),'with skins',sum(1 for v in out.values() if v['skins']),'with shapes',[f for f,v in out.items() if v['morph']])
for f,v in out.items():
    print(f"{f[7:]:26} {v['bytes']/1048576:6.2f}MB j{v['joints']:<4} m{v['meshes']} t{len(v['takes']):<3} {','.join(v['keys'])[:40]:40} | {K[v['keys'][0]]['note'][:150]}")
