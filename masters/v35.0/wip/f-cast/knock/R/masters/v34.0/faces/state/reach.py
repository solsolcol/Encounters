# reach.py group=npz,npz ... : how far each part of a face goes from that face's own middle pose (mm, the mean of its points), blinks left out: the 50th and 95th of the pictures
import numpy as np, sys, warnings; warnings.filterwarnings('ignore'); import stats as Z
R={'forehead+brows':[9,107,336,105,334,70,300,66,296,69,299,108,337],'lower lids':[145,374,153,380,144,373,110,339],'cheeks':[205,425,50,280,118,347,101,330],'nose wings':[129,358,49,279,48,278],'upper lip':[0,37,267,39,269,164],'lower lip+chin':[17,84,314,152,199,200],'lip corners':[61,291,57,287]}
for a in sys.argv[1:]:
    g,fs=a.split('='); A={k:[] for k in R}; n_=0
    for x in fs.split(','):
        q=Z.load('npz/'+x+'.npz'); X=q['X']; c=Z.chans(q); f=q['fps']; n=len(X); nb=np.zeros(n,bool); fr=np.abs(q['yaw']-np.median(q['yaw']))<12
        for u in Z.blinks(c,f): i=int(u[0]*f); nb[max(0,i-int(u[1]*f)-2):i+int(u[3]*f)+3]=True
        m=~nb&fr&q['ok']; n_+=m.sum()
        for k,L in R.items(): d=X[m][:,L]; d=d-np.median(d,0); A[k].append(np.linalg.norm(d[...,:2],axis=2).mean(1))
    print(g.ljust(8),'%5.1f s'%(n_/30),' | '.join('%s %.1f / %.1f'%(k,*np.percentile(np.concatenate(v),(50,95))) for k,v in A.items()))
