import sys,numpy as np,cv2; sys.path.insert(0,sys.path[0]); from view import *; from PIL import Image
D='raw'; M=dict(np.load(D+'/mesh.npz')); R=np.load(D+'/lab.npz'); sheet=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); lab=np.full(len(M['T']),-1); 
for k in ('hem','earL','earR'): lab[R[k+'_ids']]=R[k+'_lab']
COL=np.array([[60,90,255],[255,60,60],[40,220,60],[0,0,0]])
V={'L90':(90,0,(0.085,0.8247,-0.0227),74,12),'R90':(-90,0,(-0.085,0.8247,-0.0227),74,12),'L60':(60,25,(0.085,0.8247,-0.0227),74,12),'N180':(180,0,(0,0.655,-0.06),200,4.44),'N120':(120,0,(0.0,0.655,-0.03),200,4.44),'F30':(30,5,(0.03,0.655,0.0),200,4.44)}
out=[]
for k,(y,p,c,mm,pp) in V.items():
    v=view(M,y,p,c,mm,pp); a=paint(M,v,sheet); S=v['S']; l=np.where(v['tri']>=0,lab[np.maximum(v['tri'],0)],-1).reshape(S,S); tint=COL[l]; b=np.where((l>=0)[...,None],a*0.55+tint*0.45,a); ed=np.zeros((S,S),bool); ed[1:]|=(l[1:]!=l[:-1])&(l[1:]>=0)&(l[:-1]>=0); ed[:,1:]|=(l[:,1:]!=l[:,:-1])&(l[:,1:]>=0)&(l[:,:-1]>=0); a2=a.copy(); a2[ed]=[0,255,255]; out.append(np.hstack([a2,b])[:888,:1776])
out=[np.pad(o,((0,888-o.shape[0]),(0,1776-o.shape[1]),(0,0))) for o in out]
Image.fromarray(np.vstack([np.hstack(out[i:i+2]) for i in (0,2,4)]).astype(np.uint8)).resize((1776,1332),Image.LANCZOS).save('labels.png')
