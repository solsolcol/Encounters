import sys; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch'); from posed import *
for who in FILE:
    V,W,pt,jn,ibm,J=crack.read(H+'final/'+FILE[who]+'.glb'); r=[]
    for t in ('16.5','25','31.3','50.6'):
        if t in BN and who in BN[t]['who']: q=posed(V,W,mats(t,who,jn)); r.append(round(float(np.ptp(q[:,1])),3))
    print(who,r,flush=True)
