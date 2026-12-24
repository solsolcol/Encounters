# ourtrue.py : what our code really asks of the brows and cheeks over every film, in mm on the face (shapes.py's measures), counted by the same counter as the footage
import json, numpy as np, stats as Z
J=json.load(open('ours.json')); N=J['names']; I={n:i for i,n in enumerate(N)}
for who in ('cheryl','zavier'):
    C={'speaking':[0,0,[],[],0],'not speaking':[0,0,[],[],0]}; ch={'speaking':0,'not speaking':0}; T={'speaking':0,'not speaking':0}; peak=0
    for fn,q in J['films'].items():
        if who not in q['who'] or fn in ('knockB2','mirrorBX'): continue
        z=q['who'][who]; V=np.array(z['V']); t=np.array(z['TALK'])>0; b=5.0*V[:,I['browUp']]+4.6*V[:,I['worry']]; k=1.7*V[:,I['smile']]+1.0*V[:,I['round']]+0.9*V[:,I['wide']]
        pad=lambda a:np.concatenate([[a[0]]*3,a,[a[-1]]*3])
        for nm,m in (('speaking',t),('not speaking',~t)): T[nm]+=m.sum()/30
        for tt,sz,up,dn in Z.events(b,30,1.0): nm='speaking' if t[min(len(t)-1,int(tt*30))] else 'not speaking'; C[nm][0]+=1; C[nm][2].append(abs(sz)); C[nm][3].append(up)
        for tt,sz,up,dn in Z.events(k,30,1.0): ch['speaking' if t[min(len(t)-1,int(tt*30))] else 'not speaking']+=1
    for nm in C: print(who,nm,round(T[nm]),'s: brow moves of 1 mm or more in 10 s %.2f'%(C[nm][0]/T[nm]*10),'size middle %.1f'%(np.median(C[nm][2]) if C[nm][2] else 0),'time %.2f'%(np.median(C[nm][3]) if C[nm][3] else 0),'| cheek %.2f'%(ch[nm]/T[nm]*10))
