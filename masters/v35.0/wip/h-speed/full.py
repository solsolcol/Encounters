# full.py <changed folder> <out.diff> : everything that differs from the commit, as git writes it (binary included)
import os,subprocess,sys,hashlib
T=sys.argv[1].rstrip('/')+'/'; O=sys.argv[2]; R='/home/user/Encounters'; I='/tmp/hs-index'; env=dict(os.environ,GIT_INDEX_FILE=I)
if os.path.exists(I): os.remove(I)
g=lambda *a,**k: subprocess.run(['git',*a],cwd=R,env=env,capture_output=True,check=True,**k).stdout
H=g('rev-parse',os.environ.get('BASEC','HEAD')).decode().strip()      # (one commit for the whole of it: the branch moves while this runs)
g('read-tree',H)
for d,_,fs in os.walk(T):
    for f in fs:
        p=os.path.join(d,f); r=os.path.relpath(p,T); h=g('hash-object','-w',p).decode().strip(); g('update-index','--add','--cacheinfo','100644,'+h+','+r)
b=g('diff','--cached','--binary',H); open(O,'wb').write(b); os.remove(I); print(len(b),'bytes;',g('--version').decode().strip() and ' '.join(l[6:].split(' b/')[1] if ' b/' in l else l for l in b.decode('utf-8','replace').split('\n') if l.startswith('diff --git')))
