#!/usr/bin/env python3
"""hands53.py <a copy's masters/v31.0/parts> : HIS OWN HANDS in episode 5 chapter 3 (MOVE, 28 Dec 2026): the part c_zzbhands.js whole (he greets the little house; he pushes the hotel's glass door and his room's; B: he draws his own door), and his way to those doors in c_zzahim.js, so that he is behind each as it opens. Alone it is all that the opening needs. Says what it did; run again it lays only what is missing."""
import sys, os, shutil
def lay(D, say):
    H=os.path.dirname(os.path.abspath(__file__)); n=os.path.join(D,'c_zzbhands.js'); shutil.copy(os.path.join(H,'c_zzbhands.js'), n+'.new'); os.replace(n+'.new', n); say.append('his hands: laid'); p=os.path.join(D,'c_zzahim.js')
    if not os.path.exists(p): say.append('NO c_zzahim.js: he is not in this chapter'); return
    s=open(p,encoding='utf-8').read()
    def rep(olds,new,w):
        nonlocal s
        if new in s: say.append(w+': there'); return
        for a in olds:
            if s.count(a)==1: s=s.replace(a,new); say.append(w+': laid'); return
        say.append(f'{w}: HIS WAY THERE IS ANOTHER ONE NOW (left as it is; look at him behind that door)')
    G='[16.7, 0.46, 63.0], [17.3, 0.42, 62.25], [19.05, 0.15, 59.75], [20.1, 0, 58.3]]'
    # (the opening as it was cut till 15:40: he comes along from the street; and the final cut: past her shoulder, from 15.0 on)
    if '[13.0, 3.35, 64.85]' in s: rep(['[13.0, 3.35, 64.85], [15.9, 0.5, 63.2], [17.05, 0.5, 62.15], [18.9, 0.15, 59.7], [20.0, 0, 58.3]]','[13.0, 3.35, 64.85], [16.0, 0.46, 63.38], [17.3, 0.42, 62.2], [19.1, 0.15, 59.7], [20.1, 0, 58.3]]'],'[13.0, 3.35, 64.85], [16.2, 0.52, 63.38], '+G,'he comes to the glass door as it opens')
    else: rep(['[15.0, 2.05, 64.2], [16.35, 0.5, 63.12], [17.05, 0.5, 62.15], [18.9, 0.15, 59.7], [20.0, 0, 58.3]]'],'[15.0, 2.05, 64.2], [16.3, 0.55, 63.32], '+G,'he comes to the glass door as it opens')
    rep(['[24.91, 0.42, -5.6], [25.5, 0.42, -5.6], [26.2, 1.05, -5.58], [26.95, 2.0, -5.15], [27.6, 2.58, -4.45],'],'[24.91, 0.42, -5.6], [25.12, 0.42, -5.6], [25.95, 1.05, -5.58], [26.8, 2.0, -5.15], [27.55, 2.58, -4.45],','he comes in behind his door')
    a='[T.ly53B2 - 0.29, { go: [[T.ly53B2 - 0.29, 2.95, -4.74], [T.ly53B2 + 0.72, 2.06, -4.74]],'; b='[T.ly53B2 - 0.29, { go: [[T.ly53B2 - 0.29, 2.75, -4.80], [T.ly53B2 + 0.86, 1.46, -4.94]],'
    if a in s or b in s: rep([a],b,'B: he goes up to his own door')
    else: say.append('B: he does not open it in this cut')
    open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p)
if __name__=='__main__':
    say=[]; lay(sys.argv[1], say); print('; '.join(say))
