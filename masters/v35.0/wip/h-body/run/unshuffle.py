import json,sys
k=json.load(open(sys.argv[1])); n={'MINE':0,'LIVE':0,'SAME':0}
for l in open(sys.argv[2],encoding='utf-8'):
    p=[x.strip() for x in l.split('|')]
    if p[0] in k: a=p[1]; w='SAME' if a=='SAME' else 'MINE' if k[p[0]].get(a)=='B' else 'LIVE'; n[w]+=1; print(p[0], k[p[0]]['moment'].split(':0.45')[0].ljust(12), w, p[2][-1], '|', p[3][:170], '|', p[4][:170])
    else: print(l.strip()[:600])
print(n)
