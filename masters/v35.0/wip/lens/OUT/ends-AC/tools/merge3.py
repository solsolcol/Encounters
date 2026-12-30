# merge3.py: DIR's newest tree joined into mine, file by file, from the ground I took it at
import subprocess,os,sys
S='/tmp/claude-0/s/917798009212/scratchpad/ag/'; A=S+'lens/ac/'; D=S+'dir/tree/'; B=open(S+'lens/w/ac-base.tree').read().strip(); W=S+'lens/w/m3/'; os.makedirs(W,exist_ok=True)
os.chdir(D); L=[l[3:] for l in subprocess.run(['git','status','--porcelain','-z'],capture_output=True,text=True).stdout.split('\0') if l and not l[3:].startswith('node_modules')]
T=[]
for r in L:
    if os.path.isdir(D+r): 
        for dp,_,fs in os.walk(D+r): T+= [os.path.relpath(os.path.join(dp,f),D) for f in fs]
    elif os.path.exists(D+r): T.append(r)
bad=[]; took=merged=same=0
for r in sorted(set(T)):
    if r.startswith('src/chapters/'): continue
    d=open(D+r,'rb').read(); m=open(A+r,'rb').read() if os.path.exists(A+r) else None
    if m==d: same+=1; continue
    o=subprocess.run(['git','show',B+':'+r],cwd=A,capture_output=True); base=o.stdout if o.returncode==0 else None
    if base==d: continue                       # he has not touched it since: mine stays
    os.makedirs(os.path.dirname(A+r),exist_ok=True)
    if m is None or m==base:
        if r.endswith(('.glb','.webp','.mp3','.ogg','.gz','.npy')):
            if os.path.lexists(A+r): os.remove(A+r)
            os.link(D+r,A+r)
        else: open(A+r+'.n','wb').write(d); os.replace(A+r+'.n',A+r)
        took+=1; print('took',r); continue
    if r.endswith(('.glb','.webp','.mp3','.ogg','.gz','.npy')): print('BOTH HEAVY',r); bad.append(r); continue
    open(W+'a','wb').write(m); open(W+'o','wb').write(base or b''); open(W+'b','wb').write(d)
    q=subprocess.run(['git','merge-file','-p',W+'a',W+'o',W+'b'],capture_output=True)
    if q.returncode==0: open(A+r+'.n','wb').write(q.stdout); os.replace(A+r+'.n',A+r); merged+=1; print('joined',r)
    else: bad.append(r); open(W+r.replace('/','__'),'wb').write(q.stdout); print('CLASH',r,q.returncode)
print('same',same,'took',took,'joined',merged,'clash',bad)
