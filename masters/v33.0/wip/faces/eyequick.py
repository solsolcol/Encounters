# the eye's shape alone, in seconds: facerig.py run as far as its section 3b, the mesh saved in the shape fdraw reads. eyequick.py <who> <out.npz>   (env EYESHAPE, EYEOPT)
import sys, os, numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'; who,out=sys.argv[1:3]; R='/home/user/Encounters/masters/v33.0/src/people/face-%s/'%who; sys.path.insert(0,S+'face')
z=who=='zavier'; SCv={'zavier':'0.87','cheryl':'0.81','clerk':'0.86'}[who]; os.environ['LASHTEX']=R+('tex5.png' if z else 'tex2.png'); 
if z: os.environ['EDGETEX']=R+'tex5-edge.png'
sys.argv=['facerig.py',R+('full-tall.npz' if z else 'full.npz'),R+('lm3d-tall.npy' if z else 'lm3d.npy'),out,SCv,R+'tex.png']; src=open(S+'face/facerig.py',encoding='utf-8').read(); i=src.index("P = A['pos']; N = len(P); up_ids = np.array(up_ids)"); g={'__name__':'__main__','__file__':S+'face/facerig.py'}; exec(compile(src[:i],'facerig','exec'),g)
A,ix,SC=g['A'],g['ix'],g['SC']; un=lambda p:p/SC-np.array([0,1,0]); fn=np.cross(A['pos'][ix[:,1]]-A['pos'][ix[:,0]],A['pos'][ix[:,2]]-A['pos'][ix[:,0]]); k=np.round(A['pos']/2e-6).astype(np.int64); _,inv=np.unique(k,axis=0,return_inverse=True); inv=inv.reshape(-1); vn=np.zeros((inv.max()+1,3))
for c in range(3): np.add.at(vn,inv[ix[:,c]],fn)
vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-12); M=g['MORPHS']; E=g['EYES']
np.savez(out,f_pos=un(A['pos']),f_nor=vn[inv],f_uv=A['uv'],f_ix=ix,f_m=np.zeros((len(A['pos']),len(M),3)),m_pos=np.zeros((3,3)),m_ix=np.zeros((1,3),int),m_col=np.zeros((3,3)),m_m=np.zeros((3,len(M),3)),b_pos=un(A['pos'][:3])+[0,-0.5,0],b_nor=vn[inv][:3],b_uv=A['uv'][:3],b_ix=np.zeros((1,3),int),morphs=np.array(M),sc=SC)
print('quick',len(ix),'tris')
