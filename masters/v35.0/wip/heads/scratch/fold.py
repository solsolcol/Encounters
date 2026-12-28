import sys,numpy as np; sys.path[:0]=['/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch','/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair']; from holes import body,pose,H,F
for f in sys.argv[1:]:
    N=body(f); C,K=N['C'],N['K']; T=N['T']; X=N['X']; L=X-C; c=L[T].mean(1); z=(np.abs(c[:,0])<40)&(c[:,1]>-190)&(c[:,1]<-40)&(c[:,2]>20); Z=T[z]; nrm=lambda Q: np.cross(Q[Z[:,1]]-Q[Z[:,0]],Q[Z[:,2]]-Q[Z[:,0]])
    n0=nrm(X); a0=np.linalg.norm(n0,axis=1)/2; back0=n0[:,2]<0; print(f.split('/')[-1],'triangles at the throat',len(Z),'facing back at rest: %d (%.1f sq mm)'%(back0.sum(),a0[back0].sum()))
    for ps in ((0,-25,0),(0,-20,20),(0,-20,-20),(0,20,0)):
        n1=nrm(pose(N,*ps,C,K)); b=(n1[:,2]<0)&~back0; a1=np.linalg.norm(n1,axis=1)/2; o=np.argsort(-a1*b)[:6]; print('   ',ps,'turned to the back: %d (%.1f sq mm)'%(b.sum(),a1[b].sum()),[(round(float(a1[k]),1),)+tuple(int(v) for v in c[z][k]) for k in o if b[k]])
    bk=np.where(back0&(a0>0.5))[0]; print('   at rest the largest facing back:',[(round(float(a0[k]),1),)+tuple(int(v) for v in c[z][k]) for k in bk[np.argsort(-a0[bk])[:14]]])
