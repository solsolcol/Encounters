# slip.py <lab.json> <who>: how far each hand is drawn from where the take has it against the hips (cm), by take
import json,sys,math
J=json.load(open(sys.argv[1])); n=sys.argv[2]; D={}
for f in J['films']:
    for q in J['films'][f]['R']:
        a,b=q['raw'].get(n),(q['laid'] or {}).get(n); w=q['lib']['who'].get(n)
        if not a or not b or not w or not w.get('inView') or w['how']['stand']<0.98: continue
        for i in (0,1): D.setdefault((a['cur'],i),[]).append((100*math.dist(a['hh'][i],b['hh'][i]),a['hh'][i],b['hh'][i]))
for (c,i),L in sorted(D.items()):
    s=sorted(x[0] for x in L); r=lambda k,j:100*(max(x[k][j] for x in L)-min(x[k][j] for x in L)); print('%-34s hand%d %5d frames | drawn off by %.1f mean, %.1f at the most | goes, in the hips own frame, as it is %.1f %.1f %.1f, laid %.1f %.1f %.1f'%(c,i,len(L),sum(s)/len(s),s[-1],r(1,0),r(1,1),r(1,2),r(2,0),r(2,1),r(2,2)))
