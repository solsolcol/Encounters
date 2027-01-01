# thin.py pack <folder> <out> | open <in> <folder> : his films' small pictures, two bits fewer a colour, each less the one before it, packed
import sys,os,json,glob,lzma,numpy as np
from concurrent.futures import ProcessPoolExecutor
def size(j):
    J=json.load(open(j)); 
    return J['small']
def pack(a):
    f,o=a; b=np.fromfile(f,np.uint8); w,h=size(f[:-4]+'.json'); S=w*h*3; n=len(b)//S; b=b[:n*S].reshape(n,S)>>2; d=b.copy(); d[1:]=b[1:]-b[:-1]; os.makedirs(os.path.dirname(o),exist_ok=True); open(o,'wb').write(lzma.compress(d.reshape(n,h*w,3).transpose(2,0,1).tobytes(),preset=2)); return os.path.getsize(o),n
def openit(a):
    f,o=a; w,h=size(o[:-4]+'.json'); d=np.frombuffer(lzma.decompress(open(f,'rb').read()),np.uint8); n=len(d)//(w*h*3); d=d.reshape(3,n,w*h).transpose(1,2,0).reshape(n,-1); b=np.cumsum(d,0,dtype=np.uint8); ((b&63)*4+np.uint8(1)).astype(np.uint8).tofile(o); return n
if __name__=='__main__':
    if sys.argv[1]=='pack':
        D,O=sys.argv[2:4]; F=sorted(glob.glob(D+'/*/*.rgb')); J=[(f,O+'/'+os.path.relpath(f,D)[:-4]+'.xz') for f in F]
        with ProcessPoolExecutor(40) as X: R=list(X.map(pack,J))
        print(len(F),'films',sum(r[1] for r in R),'pictures',sum(r[0] for r in R)>>20,'MB')
        os.system(f"cd {D} && find . -name '*.json' -o -name 'done' | tar cf - -T - | xz -T8 -2 > {O}/words.txz")
    else:
        D,O=sys.argv[2:4]; os.system(f"mkdir -p {O} && cd {O} && xz -dc {D}/words.txz | tar xf -"); F=sorted(glob.glob(D+'/*/*.xz')); J=[(f,O+'/'+os.path.relpath(f,D)[:-3]+'.rgb') for f in F]
        with ProcessPoolExecutor(24) as X: print(sum(X.map(openit,J)),'pictures')
