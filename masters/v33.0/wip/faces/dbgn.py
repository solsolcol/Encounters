import numpy as np; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/faces/'
a=dict(np.load(S+'rig/her-b5/rig.npz',allow_pickle=True)); b=dict(np.load(S+'rig/her-b6/rig.npz',allow_pickle=True)); print(a['f_nor'].shape,b['f_nor'].shape)
if a['f_nor'].shape==b['f_nor'].shape: d=np.degrees(np.arccos(np.clip((a['f_nor']*b['f_nor']).sum(1),-1,1))); print('turned over 1 deg:',(d>1).sum(),'most',d.max()); 
lm=np.load('/home/user/Encounters/masters/v33.0/src/people/face-cheryl/lm3d.npy'); N=b['f_pos']*b['sc']+np.array([0,.81,0]); c=lm[473]
for y in (-.007,-.0095,-.012):
    k=(np.abs(N[:,1]-c[1]-y)<.0008)&(np.abs(N[:,0]-c[0])<.014)&(N[:,2]>c[2]-.006); o=np.argsort(N[k,0]); X=N[k][o]; n=b['f_nor'][k][o]; print('y',y*1000,' '.join('%.0f:(%.2f,%.2f)'%((x[0]-c[0])*1000,m[0],m[2]) for x,m in list(zip(X,n))[::3]))
