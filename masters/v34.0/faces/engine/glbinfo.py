# glbinfo.py: what a face file holds: meshes, primitives, vertices, triangles, morph targets, each accessor's type and bytes, sparse or not, the textures
import json, struct, sys, os
CT={5120:('i8',1),5121:('u8',1),5122:('i16',2),5123:('u16',2),5125:('u32',4),5126:('f32',4)}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
for p in sys.argv[1:]:
    b=open(p,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); print('=====',os.path.basename(p),len(b),'bytes; ext',J.get('extensionsUsed'))
    A=J['accessors']; BV=J['bufferViews']
    def acc(i):
        a=A[i]; t,s=CT[a['componentType']]; q=(' norm' if a.get('normalized') else ''); sp=a.get('sparse'); bv=BV[a['bufferView']] if 'bufferView' in a else None
        ext=''; 
        if bv and 'extensions' in bv:
            e=bv['extensions'].get('EXT_meshopt_compression') or bv['extensions'].get('KHR_meshopt_compression'); ext=f" mo {e['byteLength']}b {e['mode'][:4]} {e.get('filter','')}" if e else ''
        return f"#{i} {t}x{NC[a['type']]}{q} n={a['count']}"+(f" SPARSE {sp['count']}" if sp else '')+ext
    for mi,m in enumerate(J['meshes']):
        for pi,pr in enumerate(m['primitives']):
            pos=A[pr['attributes']['POSITION']]; idx=A[pr['indices']]['count']//3 if 'indices' in pr else pos['count']//3
            print(f" mesh {mi} '{m.get('name')}' prim {pi}: verts {pos['count']} tris {idx} mat {pr.get('material')} targets {len(pr.get('targets',[]))} names {(m.get('extras') or {}).get('targetNames')}")
            for k,v in pr['attributes'].items(): print('    ',k,acc(v))
            if 'indices' in pr: print('     indices',acc(pr['indices']))
            for ti,t in enumerate(pr.get('targets',[])): print('     T',ti,{k:acc(v) for k,v in t.items()})
    for i,im in enumerate(J.get('images',[])): print('  image',i,im.get('mimeType'),BV[im['bufferView']]['byteLength'] if 'bufferView' in im else im.get('uri'),im.get('name'))
    print('  skins',[len(s['joints']) for s in J.get('skins',[])],'anims',len(J.get('animations',[])),[a.get('name') for a in J.get('animations',[])][:20])
