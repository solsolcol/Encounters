# flread.py · the flashes a player could see, out of the farm's words: place over a centimetre, turn over half a degree, a strength, a paint or a glow by a twentieth; anything shown, any colour
import glob,re,sys
N=r'-?\d+(?:\.\d+)?(?:e-?\d+)?'
seen={}
for f in sorted(glob.glob('/tmp/enc-farm/25074358-PLANCFL/files/*/*.txt')):
    k=f.split('/')[-1][:-4]
    if k=='words': continue
    for l in open(f,errors='ignore'):
        m=re.match(r'\s+(\S+)\s+(NEW|known)\s+flash (.*?)\s*([\d.]+) to ([\d.]+)\s+x(\d+)\s+worst 1\s+(\w+) (.*?), and (.*?) for one picture',l)
        if not m: continue
        film,_,who,t0,t1,n,what,a,b=m.groups(); A=[float(x) for x in re.findall(N,a)]; B=[float(x) for x in re.findall(N,b)]; ok=True
        if what in('place','turn') and len(A)==len(B): d=max(abs(x-y) for x,y in zip(A,B)); ok=d>(0.01 if what=='place' else 0.004)
        elif what in('strength','paint','glow','thick','light','lens','roll') and len(A)==len(B)==1: ok=abs(A[0]-B[0])>0.05*max(abs(A[0]),abs(B[0]),0.02 if what!='roll' else 1)
        if ok: seen.setdefault((k,film),[]).append((float(t0),who,what,a[:44],b[:44],n))
for (k,film),L in sorted(seen.items()):
    print('==',k,film); 
    for q in sorted(L)[:14]: print('   %6.2f  %-44s %-8s %s -> %s x%s'%(q[0],q[1][:44],q[2],q[3],q[4],q[5]))
    if len(L)>14: print('   and',len(L)-14,'more')
