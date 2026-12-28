import sys,json,numpy as np; sys.path.insert(0,'.'); from view import *; import view; from PIL import Image
D=sys.argv[1]; view.U=float(sys.argv[2]); X=json.load(open(D+'/raw.json')); B=np.memmap(D+'/raw.bin',dtype=np.uint8,mode='r'); A=lambda k:np.frombuffer(B[X['arrays'][k][1]:X['arrays'][k][1]+4*X['arrays'][k][2]].tobytes(),np.uint32 if X['arrays'][k][0]=='u' else np.float32)
P=[];T=[];UV=[];off=0
for nm in ('body','face'):
    if nm+'_pos' not in X['arrays']: continue
    p=A(nm+'_pos').reshape(-1,3); P.append(p); T.append(A(nm+'_ix').astype(np.int64).reshape(-1,3)+off); UV.append(A(nm+'_uv').reshape(-1,2)); off+=len(p)
M=dict(P=np.concatenate(P),T=np.concatenate(T),UV=np.concatenate(UV)); s0=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); s1=np.asarray(Image.open(D+'/sheet-new.png').convert('RGB')).astype(np.float32); rows=[]
for v_ in json.loads(sys.argv[4]):
    ya,p,c,mm,pp=v_; v=view.view(M,ya,p,c,mm,pp); t=M['T'][np.maximum(v['tri'],0)]; n=np.cross(M['P'][t[:,1]]-M['P'][t[:,0]],M['P'][t[:,2]]-M['P'][t[:,0]]); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12; F,_,_=frame(ya,p); sh=(0.5+0.5*np.clip(n@F,0,1)).reshape(v['S'],v['S'],1); rows.append(np.hstack([paint(M,v,s0)*sh,paint(M,v,s1)*sh])[:740,:1480])
g=[np.hstack(rows[i:i+2]) for i in range(0,len(rows),2)]; Image.fromarray(np.clip(np.vstack(g),0,255).astype(np.uint8)).save(sys.argv[3])
