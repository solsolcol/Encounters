# trace.py <lab out.json> <film> <who> <t0> <t1> [step]
import json,sys,math
J=json.load(open(sys.argv[1])); F=J['films'][sys.argv[2]]['R']; n=sys.argv[3]; a,b=float(sys.argv[4]),float(sys.argv[5]); k=int(sys.argv[6]) if len(sys.argv)>6 else 1; i=0
print('   t   | raw: g.x g.z ry   toeL(x y z) toeR(x y z) knees | drawn: toeL toeR knees | lib speed phi feet hip')
for r in F:
    if not a<=r['t']<=b: continue
    i+=1
    if (i-1)%k: continue
    q=(r['raw'] or {}).get(n); d=(r['laid'] or {}).get(n); w=(r['lib'] or {}).get('who',{}).get(n) if r['lib'] else None
    if not q: print('%.2f -'%r['t']); continue
    s=lambda L:' '.join('%6.2f %5.3f %6.2f'%tuple(l[0]) for l in L['leg'])+' k%3.0f %3.0f'%(L['leg'][0][2],L['leg'][1][2])
    print('%6.2f | %5.2f %5.2f %5.2f  %s | %s | %.2f %.2f %s %.3f %s %s'%(r['t'],q['g'][0],q['g'][2],q['g'][3],s(q),s(d) if d else '-',w['speed'],w['phi'],['%s%s%.1f'%('D' if f[0] else 'u','o' if f[1] else '',f[2]) for f in (w['feet'] or [])],w['hip'],w['cur'][:9] if w['cur'] else None,[round(x,2) for x in (w['ease'] or [])]))
