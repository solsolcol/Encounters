# table.py: with the script's own sounds and times: lips shut on every p b m (within 1 mm of the head's own rest, looked for from 150 ms before the sound to 30 ms after), f v close, and how wide and how fast
import sys; sys.path.insert(0,'port'); from lib import *
PH=json.load(open('out/align.json')); L5=lip55(); AK={i:Arkit(i) for i in ('Claire','James')}; HC,HZ=OurHead('p55cherylh'),OurHead('p55zavh'); ID={j['key']:j['id'] for f in ('out/jobs1.json','out/jobs2.json') for j in json.load(open(f))}; tot={}
def shut(g,t,P,rest=0): 
    r=[]
    for q in P:
        if q[0] in ('p','b','m'): m=(t>q[1]-0.15)&(t<q[1]+0.03); r.append(float(g[m].min()) if m.any() else 9)
    return r
for k in sys.argv[1:]:
    P=PH[k]['p']; idn=ID[k]; d='fin' if os.path.exists(f'out/fin/{k}.npz') else 'acc'; Z=np.load(f'out/{d}/{k}.npz'); t=np.arange(len(Z['w']))/60; A=AK[idn]; r0=A.gap(np.zeros((1,52)))[0]; G={'skin':(Z['lip']-Z['lip0'])*10,'52 as solved':A.gap(Z['w'])-r0}
    S=np.load(f'out/ship/{k}.npz'); G['ship']=A.gap(S['w'])-r0
    if k in L5: h=HC if k.startswith('ch') else HZ; W=ours(L5[k],t); G['ours now']=h.gap(W)-h.gap(np.zeros((1,4)))[0]
    o=[]
    for n,g in G.items(): r=shut(g,t,P); a=tot.setdefault(n,[0,0,[],[]]); a[0]+=sum(x<1.0 for x in r); a[1]+=len(r); a[2].append(np.percentile(g,95)); a[3].append(np.percentile(np.abs(np.diff(g))*60,95)); o.append(f'{n} {sum(x<1.0 for x in r)}/{len(r)} (worst {max(r) if r else 0:.1f}) opens {np.percentile(g,95):.1f}')
    print(f'{k:9s}',' | '.join(o))
for n,a in tot.items(): print(f'{n:14s} shut {a[0]} of {a[1]}  opens (95th) {np.mean(a[2]):.1f} mm  speed (95th) {np.mean(a[3]):.0f} mm a second')
