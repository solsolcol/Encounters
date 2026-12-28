# the rule for a shard's rim, tried on the trees' own shapes: at one place, corners whose normals face apart (a pad's two sides meet there); how much of the straight-cut rim it finds, and how much of the inside it takes by mistake
import numpy as np, sys
D='/tmp/claude-0/s/917798009212/scratchpad/ag/road/pic/dump/'
for k in ['w54anghd','w54ang','w54rainhd','w54rain']:
    d=np.load(D+k+'.npz'); P=d['pos']; I=d['idx'].astype(int); N=d['nor']; N=N/np.maximum(np.linalg.norm(N,axis=1),1e-9)[:,None]; L=np.load(D+k+'-leaf.npy').astype(bool); n=len(P)
    span=(P.max(0)-P.min(0)).max(); q=np.round((P-P.min(0))/span*32767).astype(np.int64); key=q[:,0]*(1<<34)+q[:,1]*(1<<17)+q[:,2]; u,w=np.unique(key,return_inverse=True); m=len(u)
    S=np.zeros((m,3)); np.add.at(S,w,N); C=np.bincount(w,minlength=m); l=np.linalg.norm(S,axis=1)/C
    for T in (0.45,0.6,0.75):
        rim=(l[w]<T)&L
        W=w[I]; ok=(W[:,0]!=W[:,1])&(W[:,1]!=W[:,2])&(W[:,0]!=W[:,2]); A,B,Cc=P[I[:,0]],P[I[:,1]],P[I[:,2]]; fn=np.cross(B-A,Cc-A); ar=np.linalg.norm(fn,axis=1); fn/=np.maximum(ar,1e-12)[:,None]; leafT=L[I].all(1)&ok; lean=1-np.abs(np.einsum('tcx,tx->tc',N[I],fn)); soft=np.clip((lean-0.03)/0.35,0,1); soft=soft*soft*(3-2*soft)
        E=np.concatenate([np.sort(W[:,[a,b]],1) for a,b in ((0,1),(1,2),(2,0))]); Ti=np.tile(np.arange(len(I)),3); ed=np.concatenate([np.stack([np.full(len(I),a),np.full(len(I),b)],1) for a,b in ((0,1),(1,2),(2,0))]); ek=E[:,0]*m+E[:,1]; use=ok[Ti]; o=np.argsort(np.where(use,ek,-1),kind='stable'); s=np.where(use,ek,-1)[o]; cre=np.zeros(len(ek),bool); mm=(s[1:]==s[:-1])&(s[1:]>=0); i1=o[:-1][mm]; i2=o[1:][mm]; dd=np.einsum('ij,ij->i',fn[Ti[i1]],fn[Ti[i2]]); c=dd<0.3; cre[i1[c]]=1; cre[i2[c]]=1; ue,inv,cnt=np.unique(np.where(use,ek,-1),return_inverse=True,return_counts=True); cre|=use&(cnt[inv]==1); cre&=leafT[Ti]
        ln=np.linalg.norm(P[I[Ti,ed[:,0]]]-P[I[Ti,ed[:,1]]],axis=1); R=np.maximum(soft,rim[I]); a=R[Ti,ed[:,0]]; b=R[Ti,ed[:,1]]; now=np.minimum(soft[Ti,ed[:,0]],soft[Ti,ed[:,1]]); aft=np.minimum(a,b)
        # how the inside fares: the mean of the rim's value over leaf area, now and then
        mean=lambda V: (V[leafT].mean(1)*ar[leafT]).sum()/ar[leafT].sum()
        print(k,'T',T,'corners flagged %.0f%%'%(100*rim[L].mean()),'| rim edges still straight (value under 0.3): now %.0f%% of their length, then %.0f%%'%(100*ln[cre&(now<0.3)].sum()/ln[cre].sum(),100*ln[cre&(aft<0.3)].sum()/ln[cre].sum()),'| mean openness over the leaves: now %.2f, then %.2f'%(mean(soft),mean(R)),'| shards wholly flagged %.0f%% of area'%(100*ar[leafT&(R.min(1)>0.9)].sum()/ar[leafT].sum()))
