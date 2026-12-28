"""dbgline.py <full key> <near key> <take> <t> <az> <el> <off> <span> <out>: the valleys (dark), the paint's advice (red skin, blue cloth) and the line's sides (green tint = skin side) drawn on the body"""
import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/body/w'); sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/body/tree/tools'); import glb,view,cloth,numpy as np,cv2
S='/tmp/claude-0/s/917798009212/scratchpad/ag/body/'; k,by,t,tt,az,el,off,sp,out=sys.argv[1:10]
B=cloth.read(S+'tree/assets/'+k+'.glb',S+'w/io/dbg'+k); D=cloth.dense(B); Q=cloth.mesh(B); like,col=cloth.advice(B,D,B['img']); side,roi,edge=cloth.line(B,Q,like(col),print)
M=glb.load(S+'tree/assets/'+k+'.glb'); N=glb.load(S+'arms2/'+by+'.glb'); n=len(M['pos']); r=like(col); iv=Q['iv']; F=Q['F']
fv=np.zeros(len(Q['P'])); np.maximum.at(fv,Q['e'][:,0],Q['fold']); np.maximum.at(fv,Q['e'][:,1],Q['fold']); valley=np.clip(fv/300,0,1)[iv]
sv=cloth.soft_side(Q,side)[iv]; ro=np.zeros(len(Q['P'])); np.maximum.at(ro,F.ravel(),np.repeat(roi.astype(float),3)); ro=ro[iv]
A=np.full((n,3),200.); A*= (1-.85*valley[:,None]); adv=np.where((r>0)[:,None],np.array([90,90,235.]),np.array([235,120,60.]))*np.clip(np.abs(r)/3,.25,1)[:,None]; sd=np.where((sv>.5)[:,None],np.array([110,220,110.]),np.array([200,120,200.]))*(1-.6*valley[:,None]); sd=np.where(ro[:,None]>0,sd,150)
ims=[view.shot(M,t,float(tt),float(az),'neck',float(sp),off=[float(x) for x in off.split(',')],el=float(el),by=N,W=800,H=700,fov=14,tex=view.img_of(M))]+[view.shot(M,t,float(tt),float(az),'neck',float(sp),off=[float(x) for x in off.split(',')],el=float(el),by=N,W=800,H=700,fov=14,mode='tint',tint=x) for x in (A,adv,sd)]
cv2.imwrite(out,np.concatenate(ims,1),[1,92])
