# rows.py <lab.json> <film> <who> <t0> <t1> [every]: one line a frame, short
import json,sys
J=json.load(open(sys.argv[1])); R=J['films'][sys.argv[2]]['R']; n=sys.argv[3]; a,b=float(sys.argv[4]),float(sys.argv[5]); st=int(sys.argv[6]) if len(sys.argv)>6 else 1; k=0
for i,r in enumerate(R):
    if not a<r['t']<b: continue
    k+=1
    if k%st: continue
    w=r['lib']['who'].get(n) or {}; q=r['laid'][n]; g=r['raw'][n]
    f=lambda v:' '.join('%.2f'%x for x in v)
    r0=' '.join('%.2f,%.3f,%.2f'%tuple(l[0]) for l in g['leg'])
    print(i,'%.2f'%r['t'],'raw',f(g['hips']),'| drawn',f(q['hips']),'| yaw %.2f late %.2f own %.2f sp %.2f rate %.2f'%(g['g'][3],w.get('late',0),w.get('own',0),w.get('speed',0),w.get('rate',0)),''.join('D' if x[0] else 'u' for x in (w.get('feet') or [])),'|',' '.join('%.2f,%.3f,%.2f'%tuple(l[0]) for l in q['leg']),'| raw balls',r0,'| k %.0f %.0f'%(q['leg'][0][2],q['leg'][1][2]),w.get('cur'),w.get('fits'),'k',w.get('k'),w.get('inView'))
