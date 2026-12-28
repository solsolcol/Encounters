import sys; sys.path.insert(0,'.'); import glb,view,inv,numpy as np,cv2
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; N=glb.load(S+'fin2/p54lily.glb'); t='Talk_with_Right_Hand_Open'; D=glb.dur(N,t); print('take',D); rows=[]
Ms=[(d,glb.load(S+d+'/p53lilyh.glb')) for d in ('tree/assets','fin2','k25','k30')]; A=Ms[0][1]; inv.prep(A); J=A['joints']; X=A['X0']; pit=[np.linalg.norm(X-(A['G0'][J.index(s+'Arm')][:3,3]+[0,-.07,0]),axis=1)<.13 for s in ('Left','Right')]; pit=[p[A['idx']].all(1) for p in pit]
for d,M in Ms:
    o=[]
    for i in range(8):
        M4,_=glb.pose(N,t,D*(i+.5)/8); _,s,_2=inv.turned(A,M4,M['w'],M['j']); o.append([(((s<-.05)&p)*A['a0']).sum()*1e4 for p in pit])
    o=np.array(o); print(d,'armpits turned over, cm2, left',np.round(o[:,0],1),'right',np.round(o[:,1],1))
for tt in (0.3,0.9,1.6,3.0): rows.append(np.concatenate([view.shot(M,t,tt,-40,'RightArm',.34,off=(.02,-.1,0),el=6,by=N,W=460,H=460,fov=14,tex=view.img_of(M)) for d,M in Ms],1))
cv2.imwrite('pit.jpg',np.concatenate(rows,0),[1,91])
