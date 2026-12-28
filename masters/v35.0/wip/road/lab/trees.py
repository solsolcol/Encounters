# trees.py : the trees' shapes (pic/dump/trees.json) and their paint (the .glb's own first picture), as arrays; kept in pic/dump/<key>.npz
import json,base64,struct,io,sys,numpy as np,cv2
D='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/dump/'; A='/tmp/claude-0/s/917798009212/scratchpad/ag/road/tree/assets/'
def glbpic(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[20+n+8:]; m=j['materials'][0]; t=m.get('pbrMetallicRoughness',{}).get('baseColorTexture')
    if not t: return None
    tx=j['textures'][t['index']]; s=tx.get('source'); s=s if s is not None else tx['extensions']['EXT_texture_webp']['source']; im=j['images'][s]; v=j['bufferViews'][im['bufferView']]; o=v.get('byteOffset',0); return cv2.imdecode(np.frombuffer(B[o:o+v['byteLength']],np.uint8),1)[...,::-1]
d=json.load(open(D+'trees.json'))
for k,L in d.items():
    if not L or k=='e4banana': continue
    m=L[0]; f=lambda q,t: None if m[q] is None else np.frombuffer(base64.b64decode(m[q]),t)
    pos=f('pos',np.float32).reshape(-1,3); idx=f('idx',np.uint32); idx=(idx if idx is not None else np.arange(len(pos),dtype=np.uint32)).reshape(-1,3); uv=f('uv',np.float32); nor=f('nor',np.float32); col=f('col',np.float32); pic=glbpic(A+k+'.glb')
    o=dict(pos=pos,idx=idx);
    if uv is not None: o['uv']=uv.reshape(-1,2)
    if nor is not None: o['nor']=nor.reshape(-1,3)
    if col is not None: o['col']=col.reshape(-1,3)
    if pic is not None: o['pic']=pic
    np.savez(D+k+'.npz',**o); print(k,pos.shape,idx.shape,None if pic is None else pic.shape,'box',pos.min(0).round(2),pos.max(0).round(2))
