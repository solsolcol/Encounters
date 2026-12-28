import sys,json,struct,hashlib
for p in sys.argv[1:]:
    b=open(p,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); o=20+n+8; out=[]
    for i,im in enumerate(j.get('images',[])):
        v=j['bufferViews'][im['bufferView']]; d=b[o+v.get('byteOffset',0):o+v.get('byteOffset',0)+v['byteLength']]; out.append('%s:%s(%d)'%(im.get('name',i),hashlib.sha1(d).hexdigest()[:8],len(d)))
    print(p.split('/')[-1],len(b),hashlib.sha1(b).hexdigest()[:12],' '.join(out),'anims',len(j.get('animations',[])),'meshes',len(j['meshes']))
