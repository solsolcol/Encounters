# shots.py: from the scans: shots (between cuts) in which one face stays large for 2.5 s or more
import json, sys, glob, numpy as np
out=[]
for fn in sorted(glob.glob('scan-*.jsonl')):
    L=[]
    for l in open(fn):
        try: L.append(json.loads(l))
        except Exception: pass
    if not L: continue
    fps=L[0]['fps']; cuts=[0]+[q['cut'] for q in L if 'cut' in q]; end=max([q['n'] for q in L if 'n' in q] or [0]); cuts.append(end+1)
    S={q['n']:q['f'] for q in L if 'n' in q}
    for a,b in zip(cuts,cuts[1:]):
        ns=[n for n in sorted(S) if a<=n<b]
        if len(ns)<3: continue
        # follow tracks: nearest centre
        tr=[]
        for n in ns:
            for f in S[n]:
                cx,cy,w=(f[0]+f[2])/2,(f[1]+f[3])/2,f[2]-f[0]
                best=None
                for t in tr:
                    if n-t[-1][0]<=20 and abs(cx-t[-1][1])<w*0.7 and abs(cy-t[-1][2])<w*0.7: best=t
                if best is None: tr.append([(n,cx,cy,w,f)])
                else: best.append((n,cx,cy,w,f))
        for t in tr:
            d=(t[-1][0]-t[0][0])/fps; w=np.median([q[3] for q in t])
            if d>=2.5 and w>=110: out.append(dict(v=fn[5:-6],a=t[0][0],b=t[-1][0],secs=round(d,1),w=round(float(w)),cover=round(len(t)*5/max(1,(t[-1][0]-t[0][0]+5)),2),yaw=round(float(np.median([abs(q[4][4]) for q in t]))),pit=round(float(np.median([q[4][5] for q in t]))),lum=round(float(np.median([q[4][7] for q in t]))),cx=round(float(np.median([q[1] for q in t]))),cy=round(float(np.median([q[2] for q in t])))))
json.dump(out,open('shots.json','w'))
print(len(out),'candidates'); 
for q in sorted(out,key=lambda q:-q['w']): print(q)
