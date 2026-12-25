import sys,numpy as np,cv2; sys.path.insert(0,'.'); from view import *; from PIL import Image
D='raw'; M=dict(np.load(D+'/mesh.npz')); R=np.load(D+'/lab.npz'); sheet=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); lab=np.full(len(M['T']),-1); lab[R['hem_ids']]=R['hem_lab']
COL=np.array([[60,90,255],[255,60,60],[40,220,60],[0,0,0]]); out=[]
for (y,p,c,mm,pp) in ((180,0,(0.03,0.668,-0.09),70,14),(180,-55,(0.03,0.668,-0.07),70,14)):
    v=view(M,y,p,c,mm,pp); a=paint(M,v,sheet); S=v['S']; l=np.where(v['tri']>=0,lab[np.maximum(v['tri'],0)],-1).reshape(S,S); tint=COL[l]; b=np.where((l>=0)[...,None],a*0.5+tint*0.5,a)
    t=M['T'][np.maximum(v['tri'],0)]; n=np.cross(M['P'][t[:,1]]-M['P'][t[:,0]],M['P'][t[:,2]]-M['P'][t[:,0]]); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12; F,_,_=frame(y,p); g=np.clip(n@F,0,1).reshape(S,S)*230+20; g[v['tri'].reshape(S,S)<0]=0; out.append(np.hstack([a,np.repeat(g[...,None],3,2),b]))
Image.fromarray(np.vstack(out).astype(np.uint8)).resize((2205,1470),Image.LANCZOS).save(sys.argv[1])
