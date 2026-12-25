import sys,json; sys.path.insert(0,'.'); from listen import *
D={}
for k in ORDER:
    sp=OF.get(k[:2]); 
    if not sp: continue
    D[k]={w:(lambda f:[f[0][0],round(min(.6,f[0][1]*.55),2)] if f else ['calm',.4])(NOTE.get(k,{}).get('f',[]) if w==sp else own_mood(k,w)) for w in WHO}
json.dump(D,open('out/moods.json','w')); print(len(D), sorted({v[0] for q in D.values() for v in q.values()}))
