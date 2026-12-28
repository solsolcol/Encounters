#!/usr/bin/env python3
"""throw53.py <a copy's masters/v31.0/parts> : MOVE's three throws and Desmond's shield laid into it: the part c_zzbthrow.js whole, and Desmond's two lines in c_yfilm.js (desDoor). Says what it did."""
import sys, os, shutil
D=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__)); n=os.path.join(D,'c_zzbthrow.js'); shutil.copy(os.path.join(H,'c_zzbthrow.js'), n+'.new'); os.replace(n+'.new', n); p=os.path.join(D,'c_yfilm.js'); s=open(p,encoding='utf-8').read(); say=['the part: laid']
def rep(a,b,w):
    global s
    if b in s: say.append(w+': there'); return
    if s.count(a)!=1: raise SystemExit(f'{w}: found {s.count(a)} times')
    s=s.replace(a,b); say.append(w+': laid')
rep("      const u = t - T.hit;\n      if (u < 1.35) { const k = c01((u - 0.04) / 0.8)","      const u = t - T.hit;\n      if (THROW53 && THROW53.shield && THROW53.shield(P, t, T)) return;      // (his forearm before his face, two quick steps back, till 2.6 s: c_zzbthrow.js)\n      if (u < 1.35) { const k = c01((u - 0.04) / 0.8)","Desmond's shield")
rep("t0 = T.hit + 2.5, t1 = T.hit + 3.55;","t0 = T.hit + 2.62, t1 = T.hit + 3.65;",'and he comes to him again')
open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('; '.join(say))
