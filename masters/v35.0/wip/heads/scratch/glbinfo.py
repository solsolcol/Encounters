import json,struct,sys
for f in sys.argv[1:]:
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n])
    print('==',f.split('/')[-1],len(b),'ext',J.get('extensionsUsed'))
    for m in J.get('materials',[]): print('  mat',m.get('name'),json.dumps(m.get('pbrMetallicRoughness')),{k:v for k,v in m.items() if k not in('name','pbrMetallicRoughness')})
    for i,M in enumerate(J['meshes']):
        for p in M['primitives']:
            A=J['accessors']; print('  mesh',M.get('name'),'mat',p.get('material'),'verts',A[p['attributes']['POSITION']]['count'],'tris',A[p['indices']]['count']//3,'attrs',list(p['attributes']),'morphs',len(p.get('targets',[])))
    for i,im in enumerate(J.get('images',[])): print('  img',i,im.get('mimeType'),im.get('name'),J['bufferViews'][im['bufferView']]['byteLength'] if 'bufferView' in im else '')
