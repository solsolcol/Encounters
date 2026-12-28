# her full body's arrays from the plain GLB: positions, uv, normals, skin; the head's part by its bones' weights
import json, struct, sys, numpy as np
src = sys.argv[1]; b = open(src,'rb').read(); jl = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20+jl]); off = 20+jl+8; B = b[off:]
CT = {5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(i):
    a=J['accessors'][i]; bv=J['bufferViews'][a['bufferView']]; o=bv.get('byteOffset',0)+a.get('byteOffset',0); n=NC[a['type']]; dt=np.dtype(CT[a['componentType']]); st=bv.get('byteStride',0)
    if st and st!=n*dt.itemsize:
        r=np.frombuffer(B,np.uint8,count=st*(a['count']-1)+n*dt.itemsize,offset=o); r=np.lib.stride_tricks.as_strided(r,(a['count'],st))[:, :n*dt.itemsize]; r=np.ascontiguousarray(r).view(dt).reshape(a['count'],n)
    else: r=np.frombuffer(B,dt,count=a['count']*n,offset=o).reshape(a['count'],n)
    r=r.astype(np.float64) if dt==np.float32 else r.copy()
    if a.get('normalized'): r=r.astype(np.float64)/np.iinfo(dt).max
    return r
p=J['meshes'][0]['primitives'][0]; at=p['attributes']; pos=acc(at['POSITION']); nor=acc(at['NORMAL']); uv=acc(at['TEXCOORD_0']); jo=acc(at['JOINTS_0']); we=acc(at['WEIGHTS_0']); ix=acc(p['indices']).reshape(-1,3).astype(np.int64)
sk=J['skins'][0]; names=[J['nodes'][j].get('name') for j in sk['joints']]; ibm=acc(sk['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
print('verts',pos.shape,'tris',ix.shape,'pos min',pos.min(0).round(3),'max',pos.max(0).round(3)); print(names)
mesh_node=[n for n in J['nodes'] if n.get('mesh')==0][0]; print('mesh node', {k:v for k,v in mesh_node.items() if k!='children'})
np.savez(sys.argv[2],pos=pos,nor=nor,uv=uv,jo=jo,we=we,ix=ix,ibm=ibm,names=np.array(names))
