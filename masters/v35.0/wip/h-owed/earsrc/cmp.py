import sys,numpy as np; sys.path.insert(0,'.'); from view import *; from PIL import Image
D='raw'; M=dict(np.load(D+'/mesh.npz')); A=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); B=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32)
V={'l1':(90,0,(0.085,0.8427,-0.0300),36,20.55),'l2':(70,30,(0.085,0.8427,-0.0300),36,20.55),'l3':(100,-15,(0.085,0.8087,-0.0227),36,20.55),'r1':(-90,0,(-0.085,0.8427,-0.0200),36,20.55),'r2':(-60,30,(-0.085,0.8427,-0.0200),36,20.55),'r3':(-60,0,(-0.085,0.8187,-0.0227),36,20.55),'L90':(90,0,(0.085,0.8247,-0.0227),74,10),'L60':(60,25,(0.085,0.8247,-0.0227),74,10),'R90':(-90,0,(-0.085,0.8247,-0.0227),74,10),'R50':(-50,25,(-0.085,0.8247,-0.0227),74,10),'N180':(180,0,(0,0.655,-0.06),160,4.625),'N150':(180,-40,(0.0,0.66,-0.06),160,4.625),'F30':(30,5,(0.03,0.655,0.0),200,3.7),'F-30':(-30,5,(-0.03,0.655,0.0),200,3.7)}
pick=sys.argv[3].split(',') if len(sys.argv)>3 else list(V); rows=[]
for k in pick:
    y,p,c,mm,pp=V[k]; v=view(M,y,p,c,mm,pp); t=M['T'][np.maximum(v['tri'],0)]; n=np.cross(M['P'][t[:,1]]-M['P'][t[:,0]],M['P'][t[:,2]]-M['P'][t[:,0]]); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-12; F,_,_=frame(y,p); sh=(0.45+0.55*np.clip(n@F,0,1)).reshape(v['S'],v['S'],1)
    rows.append(np.hstack([paint(M,v,A)*sh,paint(M,v,B)*sh]))
n=2; g=[np.hstack(rows[i:i+n]) for i in range(0,len(rows),n)]; w=max(x.shape[1] for x in g); g=[np.pad(x,((0,0),(0,w-x.shape[1]),(0,0))) for x in g]; im=Image.fromarray(np.clip(np.vstack(g),0,255).astype(np.uint8)); print(im.size); im.save(sys.argv[2])
