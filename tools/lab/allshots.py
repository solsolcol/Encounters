# allshots.py <lab> <prefix> <film expr giving {T, X}> <keysOf name> [from] [to]: EVERY shot of a film photographed at its middle (a long one at a third and near its end too), read off the film's own keys: nothing left out by a list written from memory
import sys,json,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from hot import *
lab,pre,expr,name=sys.argv[1:5]; a0=float(sys.argv[5]) if len(sys.argv)>5 else -1; a1=float(sys.argv[6]) if len(sys.argv)>6 else 1e9; S=os.environ['LABHOME']+'/'
for i in range(60):
    if '2' in put(lab,'1+1',60): break
r=put(lab,"(()=>{ yaw.position.set(WORLD_AT.spawn.x, EYE, WORLD_AT.spawn.z); yaw.rotation.y = WORLD_AT.spawn.ry; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); const C = window.X0 || (window.X0 = F1.curFilm); const R = (%s); window.XF = R.X; window.XT = R.T; window.XOFF = 30; const K=(F1.keysOf||{})['%s']||[]; C.frame = (t) => R.X.frame(t - window.XOFF); C.begin = R.X.begin; filmLightSet(null); cabPeople(null); WORLD.cabAt(null); flLast = 0; R.X.begin(F1.api, F1.s); return JSON.stringify([R.T.end, K.map(q=>[+q.t.toFixed(2), q.cut?1:0, q.shot||q.name||q.s||''])]); })()"%(expr,name),120)
m=re.search(r'\[.*\]',r.replace('\\"','"')); end,K=json.loads(m.group(0)); K.sort(key=lambda q:q[0]); cuts=[q for q in K if q[1]]
shots=[]
for i,q in enumerate(cuts):
    t0=q[0]; t1=cuts[i+1][0] if i+1<len(cuts) else end; shots.append((q[2],t0,t1))
print(len(shots),'shots, the film',end,'s'); json.dump(shots,open(S+'lab/%s/pic/%sshots.json'%(lab,pre),'w'))
k=0
for i,(n,t0,t1) in enumerate(shots):
    if t1<a0 or t0>a1: continue
    L=t1-t0; at=[t0+L*0.5] if L<5 else [t0+min(1.6,L*0.3), t1-min(1.2,L*0.2)]
    for j,m_ in enumerate(at):
        k+=1; t=43.0+0.4*(k%2); put(lab,"(()=>{ window.XOFF = %g - %g; flLast = 0; return 'ok'; })()"%(t,m_),60)
        ask(lab,'xs',{'t':t},140); put(lab,"(()=>{ flLast = 0; return 'ok'; })()",60)   # (a frame drawn first: the shot's own light is asked for in one frame and eased in from the next)
        f='%s%02d%s-%s'%(pre,i,'ab'[j] if len(at)>1 else '',n); r=ask(lab,'xs',{'t':t,'out':S+'lab/%s/pic/%s.jpg'%(lab,f)},140); print(f,round(t0,1),round(t1,1),round(m_,1),r[:40],flush=True)
print('DONE',flush=True)
