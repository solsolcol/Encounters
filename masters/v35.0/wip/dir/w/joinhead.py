#!/usr/bin/env python3
"""joinhead.py <commit>: what the faces lane changed after the copy I joined (w/hsnap) and before it went live: laid into my whole copy, three ways"""
import os, subprocess, sys
S='/tmp/claude-0/s/917798009212/scratchpad/ag/'; T=S+'dir/tree/'; H=S+'dir/w/hsnap/'; W=S+'dir/w/m3/'; C=sys.argv[1]; os.makedirs(W,exist_ok=True)
rb=lambda p: open(p,'rb').read() if os.path.exists(p) else None
show=lambda f: (lambda q: q.stdout if q.returncode==0 else None)(subprocess.run(['git','show',C+':'+f],cwd='/home/user/Encounters',capture_output=True))
def wr(p,b): os.makedirs(os.path.dirname(p),exist_ok=True); open(p+'.n','wb').write(b); os.replace(p+'.n',p)
did=[];bad=[]
for d,_,fs in os.walk(H):
    for x in fs:
        f=os.path.relpath(os.path.join(d,x),H); o=rb(H+f); b=show(f); a=rb(T+f)
        if b is None: did.append('not live: '+f); continue
        if b==o or a==b: continue
        if a==o or a is None: wr(T+f,b); did.append('the live one: '+f); continue
        if f.endswith(('.gz','.npy')): bad.append(f); continue
        for n,y in (('a',a),('o',o),('b',b)): open(W+n,'wb').write(y)
        q=subprocess.run(['git','merge-file','-p',W+'a',W+'o',W+'b'],capture_output=True)
        if q.returncode: bad.append((f,q.returncode)); open(W+'273__'+f.replace('/','__'),'wb').write(q.stdout); continue
        if q.stdout!=a: wr(T+f,q.stdout); did.append('joined: '+f)
print('\n'.join(did)); print('TWO DISAGREE:',bad)
