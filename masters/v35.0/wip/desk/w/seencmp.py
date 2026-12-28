# seencmp.py <old folder glob> <new folder glob> <chapter> [who regex] : the motion check's rows with the pictures a player SEES in them, per film and person, today against new; and every seen row of the new one
import json,sys,re,glob
from collections import defaultdict
o,n,k=sys.argv[1:4]; W=re.compile(sys.argv[4] if len(sys.argv)>4 else '.')
def rd(d,f):
    g=glob.glob(f'{d}/**/{k}-{f}.json',recursive=True); J=json.load(open(g[0])); R=[]
    for film,v in J['films'].items():
        for r in v['faults']:
            if r['kind'] in ('still','lens') or r['who'] in ('the camera','his own eyes'): continue
            R.append((film,r))
    return R
for f in ('phone','desk'):
    A,B=rd(o,f),rd(n,f); S=defaultdict(lambda:[0,0,0,0])
    for i,R in ((0,A),(1,B)):
        for film,r in R:
            q=S[(film,r['who'])]; q[i]+=r['n']; q[2+i]+=(r.get('seen') or 0)
    print(f'== {k} {f}: pictures with a fault, SEEN today > new (all, seen or not)')
    w=defaultdict(lambda:[0,0,0,0])
    for (film,who),q in S.items():
        for i in range(4): w[who][i]+=q[i]
    print('   '+' · '.join(f'{who} {q[2]} > {q[3]} ({q[0]} > {q[1]})' for who,q in sorted(w.items(),key=lambda z:-z[1][2]) if W.search(who)))
    print('   worse than today where seen:')
    for (film,who),q in sorted(S.items()):
        if W.search(who) and q[3]>q[2]: print(f'     {film} {who}: seen {q[2]} > {q[3]}')
    print('   every seen row left (new), not walls:')
    for film,r in B:
        if W.search(r['who']) and (r.get('seen') or 0)>0 and r['kind'] not in ('wall','skin','door','apart'): print(f"     {film:7s}{r['who']:12s}{r['kind']:6s}{r['t0']:.2f} to {r['t1']:.2f} x{r['n']} worst {r['worst']} {r['note'][:40]} seen {r['seen']} [{r.get('state','')}]")
