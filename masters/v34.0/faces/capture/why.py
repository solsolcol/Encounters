import numpy as np, solve as S, ictdraw as D
z=np.load('s-1052.npz'); fs=[str(f) for f in z['files']]; a=z['a']; base=S.L0+np.tensordot(a,S.LI,1); E=D.EXPN
G={'browInner':[55,107,65,66,285,336,295,296],'browOuter':[46,70,53,63,276,300,283,293],'lidUp':[159,158,160,386,385,387],'lidLow':[145,144,153,374,380,373],'lips':S.LIPS,'nose':[1,2,4,5,6,168,195,197]}
for i,f in enumerate(fs):
    x,ok=S.prep(np.load(f)); w=z[f'w{i}']; R=z[f'R{i}']; st=z[f'st{i}']; acc={}
    for k in np.where(ok)[0]:
        s=st[k,0]; t=st[k,1:]; U=np.linalg.norm(base[263]-base[33])*s
        def pr(L): return s*(L@R[k].T)[:,:2]+t
        m=pr(base+np.tensordot(w[k],S.LE,1)); n=pr(base); up=R[k][:2,1]/np.linalg.norm(R[k][:2,1])
        for g,I in G.items(): acc.setdefault(g,[]).append((((x[k][I]-n[I])@up).mean()/U, ((m[I]-n[I])@up).mean()/U, np.linalg.norm(m[I]-x[k][I],axis=1).mean()/U))
    print(f[3:-4]); print('   ', {g:tuple(np.round(100*np.mean(v,0),1)) for g,v in acc.items()}, '(percent of eye distance: real lift from neutral, model lift, leftover)')
    print('    weights', {n:round(float(np.nanmean(w[:,E.index(n)])),2) for n in ('browInnerUp_L','browInnerUp_R','browOuterUp_L','browOuterUp_R','browDown_L','browDown_R','eyeWide_L','eyeWide_R','eyeBlink_L','eyeSquint_L','noseSneer_L','cheekSquint_L','mouthSmile_L','jawOpen','mouthStretch_L')})
print('full lift of each shape at 1.0, percent of eye distance, inner brow / outer brow:'); U0=np.linalg.norm(S.L0[263]-S.L0[33])
for n in ('browInnerUp_L','browOuterUp_L','browDown_L','eyeWide_L','eyeBlink_L','cheekSquint_L','noseSneer_L'): e=S.LE[E.index(n)]; print('  ',n, round(100*e[[285,336,295,296],1].mean()/U0,1), round(100*e[[276,300,283,293],1].mean()/U0,1), 'upper lid', round(100*e[[386,385,387],1].mean()/U0,1), 'lower lid', round(100*e[[374,380,373],1].mean()/U0,1))
