import sys,json,struct,io,numpy as np
from PIL import Image
for f in sys.argv[1:]:
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+n]); B=b[20+n+8:]
    for i,m in enumerate(J.get('images',[])):
        v=J['bufferViews'][m['bufferView']]; d=B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]; im=Image.open(io.BytesIO(d)); a=np.asarray(im.convert('RGB')).astype(int); w=(a.min(axis=2)>200).mean(); k=(a.max(axis=2)<8).mean()
        print(f.split('/')[-1], m.get('name'), im.size, im.format, 'white %.3f black %.3f'%(w,k))
    print([ (t.get('sampler'),t.get('source'),t.get('extensions')) for t in J.get('textures',[])][:8], J.get('samplers'))
