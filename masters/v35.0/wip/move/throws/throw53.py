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
i=s.index("return stubFilm('endB', keys,"); j=s.index("(t) => {",i); h="(t) => { if (THROW53 && THROW53.armsOff) THROW53.armsOff();"
if s[j:j+len(h)]!=h: s=s[:j]+h+s[j+len("(t) => {"):]; say.append("B's arms given back: laid")
else: say.append("B's arms given back: there")
rep("          talkF(cast.desmond, DSd.x, DSd.z, faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]), t, T, []);","          talkF(cast.desmond, DSd.x, DSd.z, faceTo(DSd.x, DSd.z, DAWN[0], DAWN[2]), t, T, []); if (THROW53 && THROW53.dawn) THROW53.dawn(t, T);      // (her hand that goes out to his arm)","B's morning")
open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p)
p=os.path.join(D,'c_zzahim.js')
if os.path.exists(p):
    s=open(p,encoding='utf-8').read()
    rep("[T.ly53B2 - 0.29, { go: [[T.ly53B2 - 0.29, 2.95, -4.74], [T.ly53B2 + 0.72, 2.06, -4.74]],","[T.ly53B2 - 0.29, { go: [[T.ly53B2 - 0.29, 2.75, -4.80], [T.ly53B2 + 0.86, 1.46, -4.94]],","he goes up to his own door")
    rep("[13.0, 3.35, 64.85], [15.9, 0.5, 63.2], [17.05, 0.5, 62.15], [18.9, 0.15, 59.7], [20.0, 0, 58.3]]","[13.0, 3.35, 64.85], [16.0, 0.46, 63.38], [17.3, 0.42, 62.2], [19.1, 0.15, 59.7], [20.1, 0, 58.3]]","he comes to the glass door as it opens")
    rep("[24.91, 0.42, -5.6], [25.5, 0.42, -5.6], [26.2, 1.05, -5.58], [26.95, 2.0, -5.15], [27.6, 2.58, -4.45],","[24.91, 0.42, -5.6], [25.12, 0.42, -5.6], [25.95, 1.05, -5.58], [26.8, 2.0, -5.15], [27.55, 2.58, -4.45],","he comes in behind his door")
    open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p)
print('; '.join(say))
