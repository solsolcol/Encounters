import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from posed import *
R={}
for who in FILE:
    V,W,pt,jn,ibm,J=crack.read(H+'final.full/'+FILE[who]+'.glb'); inv=np.linalg.inv(ibm.transpose(0,2,1)); R[who]=(jn,inv)
for t in sorted(BN,key=float):
    r=[]
    for who in FILE:
        if who not in BN[t]['who']: continue
        jn,inv=R[who]; M=mats(t,who,jn); W=M@inv; p=lambda n: W[jn.index(n)][:3,3]; hd=W[jn.index('Head')][:3,:3]; 
        up=p('Head')-p('neck'); up/=np.linalg.norm(up); sp=p('neck')-p('Hips'); sp/=np.linalg.norm(sp); lean=np.degrees(np.arccos(np.clip(up[1],-1,1))); back=np.degrees(np.arccos(np.clip(sp[1],-1,1)))
        # how far the neck goes forward of where the chest faces: along the shoulders' own front
        s=p('LeftArm')-p('RightArm'); f=np.cross(s,[0,1,0]); f/=np.linalg.norm(f); fw=np.degrees(np.arctan2(up@f,up[1])); jut=(p('Head')-p('neck'))@f*100; r.append('%s %d (fwd %d, jut %.1f cm, back %d)'%(who,lean,fw,jut,back))
    print(t,' | '.join(r))
