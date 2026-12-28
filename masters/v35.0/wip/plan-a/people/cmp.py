# cmp.py <old rows.json> <new rows.json> [who regex] : per film, person and kind: pictures (seen) before > after, the worst, and the times of what is left or new
import json,sys,re
o,n=[json.load(open(a)) for a in sys.argv[1:3]]; W=re.compile(sys.argv[3] if len(sys.argv)>3 else '.'); T={}
for i,d in enumerate((o,n)):
    for f,v in d['films'].items():
        for r in v['faults']:
            if r['who'] in ('the camera','his own eyes') or not W.search(r['who']): continue
            k=(f,r['who'],r['kind']); T.setdefault(k,[[],[]])[i].append(r)
tot=[[0,0],[0,0]]
for k,(a,b) in sorted(T.items()):
    s=[(sum(r['n'] for r in x),sum((r.get('seen') if r.get('seen') is not None else r['n']) for r in x),max([abs(r['worst']) for r in x] or [0])) for x in (a,b)]
    for i in (0,1): tot[i][0]+=s[i][0]; tot[i][1]+=s[i][1]
    if [ (r['t0'],r['n']) for r in a]==[(r['t0'],r['n']) for r in b]: continue
    print('%-6s %-10s %-6s %4d (%3d seen, %6.1f) > %4d (%3d seen, %6.1f)  left: %s'%(k[0],k[1][:10],k[2],*s[0],*s[1],' '.join('%.2f-%.2f%s'%(r['t0'],r['t1'],'' if (r.get('seen') or 0)>0 else 'u') for r in b)[:150]))
print('ALL pictures (seen)',tot[0],'>',tot[1])
