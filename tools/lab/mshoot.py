# mshoot.py <lab> <out dir> [film|street|hotel|rooms ...]: every view the street's agents asked for, taken in one go on the merged game (the same list on a phone's lab and a desktop's)
import sys,os; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad'); from hot import *
lab,O=sys.argv[1],sys.argv[2]; args=sys.argv[3:] or ['film','street','hotel','rooms']; want=[x.split('=')[0] for x in args]; ONLY={x.split('=')[0]:x.split('=')[1].split(',') for x in args if '=' in x}; os.makedirs(O,exist_ok=True)
FILM=[1.5,4,6,10,15,22,24.2,26.5,28.6,31,33.1,34.6,36.4,38.7,41,43.4]
V={'street':[('r1','-119,2.1,96.3','-60,8,104',62),('r2','-42,1.2,95.6','-44,4,117.5',45),('r3','-110,1.6,99','-118,4,89.5',50),('r4','-104,1.6,104','-92,9.5,89.5',66),('r5','-60,1.6,105','-69,8,117.5',66),('r6','45,1.6,103','62,9,89.5',62)],
   'hotel':[('t1','-14,1.6,115.5','0,16,83',62),('t3','-9,1.6,113','0,22,83',62),('p1','-3,1.65,98.5','0,3.6,83',66),('cafe','-9.1,1.5,88.6','-9.1,1.6,75',62),('v1','-40,1.7,95.3','-10,8.5,103.5',60),('v2','-8,1.6,90.5','12,10,103.5',65),('sig','24,1.5,95.2','36,3.6,97',62),('dir','-110,1.2,95.3','-60,5,99',60)],
   'rooms':[('a9','7.0,1.62,-25.7','40,-10,-25.7',62),('c9','7.3,1.62,-25.7','34,-9,50',62),('d9','7.3,1.62,-25.7','34,-9,-100',62),('g9','7.5,1.62,-25.7','14,-30,-25.7',70),('m9','4.6,1.62,-25.2','6.92,1.55,-27.72',50),('e12','-7.0,1.62,-84.7','-40,-10,-84.7',62),('h12','-7.3,1.62,-84.7','-34,-9,-150',62),('k12','-7.5,1.62,-84.7','-14,-30,-84.7',70)]}
HOOK=open('/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/view.py').read().split('put(lab,"""')[1].split('""",40)')[0]
def fs(t,out):
    if os.path.exists(out): os.unlink(out)
    for i in range(4):
        r=ask(lab,'fs',{'t':float(t)+i*0.0005,'out':out},200)
        if os.path.exists(out): break
    return r
if 'film' in want:
    for t in ([float(x) for x in ONLY['film']] if 'film' in ONLY else FILM): print('o%04.1f'%t,fs(t,'%s/o%04.1f.jpg'%(O,t))[:90],flush=True)
print('hook',put(lab,HOOK)[:80],flush=True)
for g in ('street','hotel','rooms'):
    if g not in want: continue
    t=43.0 if g=='rooms' else 22.0
    if g=='rooms': put(lab,"(()=>{ if(!window.LK0){ window.LK0=f1Look; f1Look=(n)=>window.LK0(window.LKO||n); } window.LKO='LAMPS'; flLast=0; return 'look'; })()",40)
    V[g]=[q for q in V[g] if g not in ONLY or q[0] in ONLY[g]]
    for n,e,l,f in V[g]:
        put(lab,"(()=>{ window.VIEW={e:[%s],l:[%s],f:%s,who:''}; flLast=0; return 'ok'; })()"%(e,l,f),40); fs(t,O+'/x.jpg') if n==V[g][0][0] else None; r=fs(t+0.001,'%s/%s.jpg'%(O,n)); print(n,r[:90],flush=True)
    put(lab,"(()=>{ window.VIEW=null; window.LKO=null; flLast=0; return 'ok'; })()",40)
print('SHOT')
