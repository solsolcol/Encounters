"""ba.py <full key> <near key for takes> <rest take> <talk take> <out> : before and after, near: collar, armpits, sleeves"""
import sys; sys.path.insert(0,'.'); import glb,view,numpy as np,cv2,os
S='/tmp/claude-0/s/917798009212/scratchpad'; A=S+'/ag/body/tree/assets/'; N=S+'/ag/body/cloth/'
def pair(k,by,poses,views,out,W=520,H=560,new=None,cols=2):
    M0=glb.load(A+k+'.glb'); M1=glb.load((new or N+k+'.glb')); B=glb.load(A+by+'.glb'); t0,t1=view.img_of(M0),view.img_of(M1); C=[]
    for take,t in poses:
        for az,el,at,off,sp in views:
            r=[view.shot(m,take,t,az,at,sp,off=off,el=el,by=B,W=W,H=H,tex=x) for m,x in ((M0,t0),(M1,t1))]; cv2.putText(r[0],f'{k} {take or "as modelled"} {t} az{az} today | new',(6,16),0,.45,(255,255,255),1,cv2.LINE_AA); C.append(np.concatenate(r+[np.full((H,8,3),255,np.uint8)],1))
    while len(C)%cols: C.append(np.zeros_like(C[0]))
    cv2.imwrite(out,np.concatenate([np.concatenate(C[i:i+cols],1) for i in range(0,len(C),cols)],0),[1,92]); print(out)
if __name__=='__main__':
    k,by,rest,talk,out=sys.argv[1:6]; V=[(0,12,'neck',(0,-.04,0),.30),(55,12,'neck',(0,-.04,0),.30),(40,0,'LeftArm',(-.04,-.11,0),.36),(-40,0,'RightArm',(.04,-.11,0),.36)]
    pair(k,by,[(rest,1.6),(talk,1.6)],V,out)
