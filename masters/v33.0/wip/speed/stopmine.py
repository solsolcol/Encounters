# stop my own runs: the chain and whatever it started, by parentage, never by a name others share
import os,signal,subprocess
ps=subprocess.run(['ps','-eo','pid,ppid,args'],capture_output=True,text=True).stdout.split('\n')[1:]
T={}
for l in ps:
    q=l.split(None,2)
    if len(q)==3: T[int(q[0])]=(int(q[1]),q[2])
roots=[p for p,(pp,a) in T.items() if a.startswith('sh chain.sh')]
kids=list(roots); i=0
while i<len(kids):
    kids+=[p for p,(pp,_) in T.items() if pp==kids[i] and p not in kids]; i+=1
for p in kids:
    try: os.kill(p,signal.SIGTERM)
    except ProcessLookupError: pass
print('stopped',len(kids),'of mine')
