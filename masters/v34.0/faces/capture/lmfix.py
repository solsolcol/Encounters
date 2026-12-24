# lmfix.py: the 478 points on the ICT face, put right where the lips touch and at the irises. Writes lm478.npz (tri, w, use)
import numpy as np
B='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/'; z=np.load(B+'f-rig/ict/ict.npz'); N=z['neutral']; E=[str(n) for n in z['expN']]; J=z['exp'][E.index('jawOpen')][:,1]
m=np.load(B+'f-rig/ict/mp478.npz'); T=m['tri'].copy(); W=m['w'].copy(); use=(T[:,0]>=0).astype(float); P=lambda i:(N[T[i]]*W[i][:,None]).sum(0); Ji=lambda i:(J[T[i]]*W[i]).sum()
face=np.arange(9409); f=face[(N[:9409,2]>9)&(abs(N[:9409,0])<3.2)&(N[:9409,1]<-2.4)&(N[:9409,1]>-4.6)]
col=[(191,95,185,146),(80,88,40,91),(81,178,39,181),(82,87,37,84),(13,14,0,17),(312,317,267,314),(311,402,269,405),(310,318,270,321),(415,324,409,375)]   # inner upper, inner lower, outer upper, outer lower of one column
k=0.93
for iu,il,ou,ol in col:
    x=P(ou)[0]*k; t=(Ji(ou)+Ji(ol))/2; near=f[abs(N[f,0]-x)<0.22]; up=near[J[near]>t]; lo=near[J[near]<=t]
    # the rim: the lowest front point of the upper lip, the highest front point of the lower
    zu=N[up,2].max(); zl=N[lo,2].max(); up=up[N[up,2]>zu-0.75]; lo=lo[N[lo,2]>zl-0.75]; a=up[np.argmin(N[up,1]+0.35*abs(N[up,0]-x))]; b=lo[np.argmax(N[lo,1]-0.35*abs(N[lo,0]-x))]
    for i,v in ((iu,a),(il,b)): T[i]=[v,v,v]; W[i]=[1,0,0]; use[i]=1
    print(iu,np.round(N[a],2),'jaw',round(float(J[a]),2),'|',il,np.round(N[b],2),'jaw',round(float(J[b]),2))
for i in range(468,478):
    if i not in (468,473): use[i]=0
bad=[i for i in range(478) if T[i][0]<0]; T[bad]=0; W[bad]=0; use[bad]=0; print('left out',bad)
np.savez(B+'f-capture/proof/lm478.npz',tri=T,w=W,use=use)
