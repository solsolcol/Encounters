# shut.py: on the head itself: are the lips shut on every p b m (the least gap within 80 ms after its mark), how wide on each vowel, how round on w/oo/sh, and shut in every pause
import json,numpy as np
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/b177/'; G=json.load(open(S+'gaps.json')); J=json.load(open(S+'rows-lips.json')); 
A={}; bad=[]; at=[]; V={}
for k,l in G.items():
    g=np.array(l['g'])
    for q in J[k]['say']['p']:
        i=int(q['t']*100)
        if i+9>=len(g): continue
        if q['p'] in 'PBM' and len(q['p'])==1:
            w=g[max(0,i-3):i+10]; A.setdefault(q['p'],[]).append(w.min()); at.append((int(np.argmin(w))-3)*10); (w.min()>0.8) and bad.append((k,q['word'],round(q['t'],2),round(float(w.min()),1)))
        elif q.get('stress',0) in (1,'1') : V.setdefault(q['p'],[]).append(g[i:i+14].max())
print('shut:',{p:(len(a),'median %.2f mm, worst %.2f'%(np.median(a),max(a))) for p,a in A.items()},'| the shutting comes %.0f ms after its mark (middle)'%np.median(at)); print('not shut:',len(bad),bad[:12])
print('stressed vowels, widest gap in mm (middle):',{p:round(float(np.median(a)),1) for p,a in sorted(V.items(),key=lambda x:-np.median(x[1]))})
