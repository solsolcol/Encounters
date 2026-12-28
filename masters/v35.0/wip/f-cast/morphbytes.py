# morphbytes.py: in the three files that have a face: how many bytes its shapes, its new pieces and its lid sheets take, as shipped (packed)
import json,struct
for n in ('p55zavh','p55cherylh','p55clerk'):
    b=open(f'/home/user/Encounters/assets/{n}.glb','rb').read(); L=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+L]); BV=J['bufferViews']; A=J['accessors']
    def size(ai):
        a=A[ai]; v=a.get('bufferView'); s=0
        for x in ([v] if v is not None else [])+([a['sparse']['indices']['bufferView'],a['sparse']['values']['bufferView']] if 'sparse' in a else []):
            m=BV[x].get('extensions',{}).get('EXT_meshopt_compression') or BV[x].get('extensions',{}).get('KHR_meshopt_compression'); s+=(m or BV[x])['byteLength']/max(1,share[x])
        return s
    share={}
    for a in A:
        for x in ([a.get('bufferView')] if a.get('bufferView') is not None else [])+([a['sparse']['indices']['bufferView'],a['sparse']['values']['bufferView']] if 'sparse' in a else []): share[x]=share.get(x,0)+1
    print('==',n,round(len(b)/1048576,2),'MB')
    for m in J['meshes']:
        for p in m['primitives']:
            base=sum(size(i) for i in p['attributes'].values())+(size(p['indices']) if 'indices' in p else 0); T=p.get('targets') or []; names=(m.get('extras') or {}).get('targetNames') or []
            tb=[sum(size(i) for i in t.values()) for t in T]; print('  ',m.get('name'),'verts',A[p['attributes']['POSITION']]['count'],'body',round(base/1024),'KB | shapes',round(sum(tb)/1024),'KB', {k:round(v/1024) for k,v in zip(names,tb)}, 'sparse' if T and 'sparse' in A[list(T[0].values())[0]] else '')
    print('   images',[ (i.get('name'),round(BV[i['bufferView']]['byteLength']/1024)) for i in J['images'] ])
