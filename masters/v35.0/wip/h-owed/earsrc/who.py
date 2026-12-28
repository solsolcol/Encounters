# who.py <folder> <out>: both ears and the nape of any of them, as the file paints them
import sys,json,numpy as np; sys.path.insert(0,'.'); from view import *; from PIL import Image; import view
D,OUT=sys.argv[1:3]; X=json.load(open(D+'/raw.json')); B=np.memmap(D+'/raw.bin',dtype=np.uint8,mode='r'); A=lambda k:np.frombuffer(B[X['arrays'][k][1]:X['arrays'][k][1]+4*X['arrays'][k][2]].tobytes(),np.uint32 if X['arrays'][k][0]=='u' else np.float32)
P=[];T=[];UV=[];off=0
for nm in ('body','face'):
    if nm+'_pos' not in X['arrays']: continue
    p=A(nm+'_pos').reshape(-1,3); P.append(p); T.append(A(nm+'_ix').astype(np.int64).reshape(-1,3)+off); UV.append(A(nm+'_uv').reshape(-1,2)); off+=len(p)
M=dict(P=np.concatenate(P),T=np.concatenate(T),UV=np.concatenate(UV)); s=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); lo,hi=M['P'].min(0),M['P'].max(0); Hh=(hi[1]-lo[1]); view.U=1660/Hh; top=hi[1]; print(D,'high',Hh.round(3),'sheet',s.shape,'triangles',len(M['T']))
y=top-0.075*Hh; h=M['P'][(M['P'][:,1]>y-0.02*Hh)&(M['P'][:,1]<y+0.01*Hh)]; xl,xr,z=h[:,0].max(),h[:,0].min(),(h[:,2].min()+h[:,2].max())/2; ny=top-0.15*Hh; rows=[]
for (ya,p,c,mm,pp) in ((90,0,(xl,y,z),130,5.7),(-90,0,(xr,y,z),130,5.7),(180,0,(0,ny,z),190,3.9),(140,5,(0,ny,z),190,3.9)):
    v=view.view(M,ya,p,c,mm,pp); t=M['T'][np.maximum(v['tri'],0)]; n=np.cross(M['P'][t[:,1]]-M['P'][t[:,0]],M['P'][t[:,2]]-M['P'][t[:,0]]); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12; F,_,_=frame(ya,p); sh=(0.5+0.5*np.clip(n@F,0,1)).reshape(v['S'],v['S'],1); rows.append((paint(M,v,s)*sh)[:741,:741])
Image.fromarray(np.clip(np.vstack([np.hstack(rows[:2]),np.hstack(rows[2:])]),0,255).astype(np.uint8)).save(OUT)
