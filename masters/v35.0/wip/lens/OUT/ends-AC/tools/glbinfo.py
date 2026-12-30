import json,struct,sys,os
for f in sys.argv[1:]:
    p='/home/user/Encounters/assets/'+f+'.glb'
    if not os.path.exists(p): print(f,'-'); continue
    b=open(p,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); tri=0; bb=None
    for m in J.get('meshes',[]):
        for q in m['primitives']:
            tri+=(J['accessors'][q['indices']]['count'] if 'indices' in q else J['accessors'][q['attributes']['POSITION']]['count'])//3
    ims=[(i.get('name') or '?', J['bufferViews'][i['bufferView']]['byteLength']//1024 if 'bufferView' in i else i.get('uri')) for i in J.get('images',[])]
    print(f"{f:14s} {len(b)//1024:5d} KB  {tri:6d} tri  {len(J.get('meshes',[]))} meshes {len(J.get('materials',[]))} mats  images {ims[:4]} {'skins' if J.get('skins') else ''} ext {J.get('extensionsUsed')}")
