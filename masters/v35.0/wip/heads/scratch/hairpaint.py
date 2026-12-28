# hairpaint.py <head.glb> : how light his hair is painted, by height (mm from the eyes), front of the head
import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from posed import *; from slit0 import tris
import json,struct,cv2,subprocess,os
f=sys.argv[1]; b=open(f,'rb').read(); n=int.from_bytes(b[12:16],'little'); J=json.loads(b[20:20+n]); B=b[28+n:]
print([ (i.get('name'),i.get('mimeType')) for i in J['images']])
m=[p['material'] for q in J['meshes'] if q['name']=='face' for p in q['primitives']][0]; mt=J['materials'][m]; t=mt['pbrMetallicRoughness']['baseColorTexture']['index']; tx=J['textures'][t]; i=tx.get('source',tx.get('extensions',{}).get('EXT_texture_webp',{}).get('source')); bv=J['bufferViews'][J['images'][i]['bufferView']]; raw=B[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']]; im=cv2.imdecode(np.frombuffer(raw,np.uint8),1); print(im.shape,len(raw)); cv2.imwrite('/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch/ryansheet.png',im)
