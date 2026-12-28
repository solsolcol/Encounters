import sys,numpy as np; sys.path.insert(0,'.'); from view import *; from PIL import Image
D='raw'; M=dict(np.load(D+'/mesh.npz')); R=np.load(D+'/lab.npz'); A=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); B=np.asarray(Image.open('new2.png').convert('RGB')).astype(np.float32); lab=np.full(len(M['T']),-1); 
for k in ('hem','earL','earR'): lab[R[k+'_ids']]=R[k+'_lab']
v=view(M,-90,0,(-0.085,0.8427,-0.0200),36,20.55); a,b=paint(M,v,A),paint(M,v,B); S=v['S']; C=M['P'][M['T']].mean(1)*830
for (x,y) in ((558,300),(558,340),(558,379),(558,420),(550,440),(575,379),(590,379),(610,379)):
    t=v['tri'][y*S+x]; print((x,y),'tri',t,'piece',M['W'][t],'is',lab[t],'at',C[t].round(1),'before',a[y,x].round(),'after',b[y,x].round())
