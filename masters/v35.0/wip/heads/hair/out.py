import sys,json,subprocess,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from fringe import *
H='/tmp/claude-0/s/917798009212/scratchpad/ag/heads/'; SC=865.0001480382409
def webp(img,old,out):      # as near to what was painted as the file's own picture was
    for q in (88,90,92,94,96): cv2.imwrite(out,img,[cv2.IMWRITE_WEBP_QUALITY,q]); a=cv2.imread(out).astype(float); e=np.sqrt(((a-img.astype(float))**2).mean()); print('   webp',q,len(open(out,'rb').read()),'off by %.2f'%e); 
    q=92; cv2.imwrite(out,img,[cv2.IMWRITE_WEBP_QUALITY,q])
h=Head('ryan'); Z=np.load('hair/make.npz'); w=Z['w']; C=np.load('hair/calm.npz'); no=int(C['no']); N1=C['N']; f=h.P['face']; b=h.P['body']; fP=Z['P'][w]; J={}
dp=np.linalg.norm(fP-f['pos'],axis=1); dn=np.linalg.norm(N1[no:]-f['nor']/np.maximum(np.linalg.norm(f['nor'],axis=1,keepdims=True),1e-9),axis=1); at=np.where((dp>0.004)|(dn>0.02))[0]; J['face']=dict(at=at.tolist(),pos=np.round(fP[at]/SC,7).ravel().tolist(),nor=np.round(N1[no:][at],5).ravel().tolist())
kb=np.where(C['kk'][:no]>0.02)[0]; J['Mesh_0']=dict(at=kb.tolist(),nor=np.round(N1[:no][kb],5).ravel().tolist()); print('face',len(at),'moved',(dp>0.004).sum(),'body',len(kb)); json.dump(J,open('hair/mend.json','w'))
webp(cv2.imread('hair/sheet2.png'),h.sheet,'hair/sheet.webp')
subprocess.run(['node','tree/tools/face/skinmend.mjs',sys.argv[1],sys.argv[2],'--face=hair/mend.json','--sheet=hair/sheet.webp'],check=True)
# ---- the lighter body: the same fringe, by the same forehead
D='hair/low/'; P=np.fromfile(D+'pos.f32',np.float32).reshape(-1,3)*SC; N=np.fromfile(D+'nor.f32',np.float32).reshape(-1,3); U=np.fromfile(D+'uv.f32',np.float32).reshape(-1,2); T=np.fromfile(D+'ix.u32',np.uint32).reshape(-1,3).astype(int); S=cv2.imdecode(np.frombuffer(open(D+'sheet.img','rb').read(),np.uint8),1); B=Brow.__new__(Brow); B.cx,B.cz,B.c=-3.65,5.0,np.load('hair/brow_c.npy')
new,cov,_=fringe(P,N,U,T,S,B=B,say='lighter body'); al=texels(U%1,T,*S.shape[:2]); used=np.zeros(S.shape[:2],np.uint8); used[al[:,0].astype(int)%S.shape[0],al[:,1].astype(int)%S.shape[1]]=1; new=gutter(new,S,cov,used); N2,kk=calm(P,N,None,None,B); k=np.where(kk>0.02)[0]; json.dump({'Mesh_0':dict(at=k.tolist(),nor=np.round(N2[k],5).ravel().tolist())},open('hair/mend-low.json','w')); webp(new,S,'hair/sheet-low.webp')
subprocess.run(['node','tree/tools/face/skinmend.mjs',sys.argv[3],sys.argv[4],'--face=hair/mend-low.json','--sheet=hair/sheet-low.webp'],check=True)
Tn=T[(P[T][:,:,1].max(1)>690)&(P[T][:,:,2].max(1)>0)]; r=[]
for s,n in ((S,N),(new,N2)): I=raster(P,Tn,9,-85,80,700,800); r.append(shade(n,Tn,I[1],I[2],S=s,U=U,L=(-0.3,0.55,0.8)))
cv2.imwrite('pic/low.png',np.hstack(r))
