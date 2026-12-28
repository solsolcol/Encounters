import subprocess, os, sys, json, shutil, glob, re
C='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/w/p4/clone'; os.chdir(C)
sh=lambda c,i=None: subprocess.run(c,shell=True,capture_output=True,text=True,input=i)
def clean():
    sh('git checkout -q -- . && git clean -fdq masters src'); 
    if os.path.exists('.git/enc-assembled.json'): os.unlink('.git/enc-assembled.json')
same=lambda: sh('python3 -I tools/assemble.py --same --brief'); rd=lambda f: open(f,encoding='utf-8').read(); bad=0
def wr(f,t): open(f,'w',encoding='utf-8').write(t)
def want(name, cond, say=''):
    global bad
    print(('ok   ' if cond else 'WRONG ')+name+(' | '+say if say else '')); bad+=not cond
conf={json.load(open(f))['key']:(f,json.load(open(f))) for f in glob.glob('masters/v*/chapter.json')+glob.glob('masters/up/*/chapter.json')}
def codeline(t,frac=0.5):      # a line of code by itself: ends with ; and does not stand in a comment
    L=t.split('\n'); n=int(len(L)*frac)
    while not re.match(r'^\s+(const|let) \w+ = [^`/*]*;$',L[n]): n+=1
    return n,L
part=lambda k,name=None: (lambda d: d+'/'+(name or max(os.listdir(d), key=lambda n: os.path.getsize(d+'/'+n))))(os.path.join(os.path.dirname(conf[k][0]),'parts'))
clean(); r=same(); want('all 25 as they are', r.returncode==0, r.stdout.strip())
for k in ('ch1','e2c4','e3c4','e4c1','e4c2','e4c5','e5c4','e5c5'):
    q=part(k); n,L=codeline(rd(q)); L[n]+=' '; wr(q,'\n'.join(L)); r=same(); ok=r.returncode==1 and 'ITS PARTS WERE CHANGED' in r.stdout and os.path.basename(q) in r.stdout; want('a part of %s changed (%s) and not put together'%(k,os.path.basename(q)), ok, '' if ok else r.stdout[:500])
    r=sh('python3 -I tools/chapterparts.py take %s'%k); want('  take says only the parts were changed', r.returncode!=0 and 'only its parts were changed' in r.stderr, '' if 'only its parts' in r.stderr else r.stderr[:300])
    w=sh('git status --porcelain | cut -c4- | python3 -I tools/assemble.py --touched'); r=same(); ok=w.returncode==0 and r.returncode==0; want('  put together by --touched, it passes', ok, '' if ok else (w.stdout+w.stderr+r.stdout)[:500])
    L[n]+=' '; wr(q,'\n'.join(L)); w=sh('python3 -I tools/assemble.py --chapter %s'%k); r=same(); ok=w.returncode==0 and r.returncode==0; want('  the same line changed again and put together: nothing in the way', ok, '' if ok else (w.stdout+w.stderr)[:400])
    sh('git checkout -q -- masters'); w=sh('python3 -I tools/assemble.py --chapter %s'%k); r=same(); ok=w.returncode==0 and r.returncode==0 and not sh('git status --porcelain').stdout.strip(); want('  the part put back and put together: as committed', ok, '' if ok else (w.stdout+w.stderr)[:400]); clean()
for k in ('ch5','e3c3','e4c5','e5c4'):
    o=conf[k][1]['out']; q=part(k); n,L=codeline(rd(q),0.3); mine=L[n]+' /* mine in the part */'; L[n]=mine; wr(q,'\n'.join(L))
    # by hand in the file, somewhere else that a part owns
    F=rd(o).split('\n'); tr=json.loads(sh('python3 -I -c "import sys,json; sys.path.insert(0,\'tools\'); sys.dont_write_bytecode=True; import assemble as A; t=[]; A.assemble(A.config(\'%s\'),tests=False,trace=t); print(json.dumps(t))"'%k).stdout)
    m=next(i for i in range(int(len(F)*0.7),len(F)) if re.match(r'^\s+(const|let) \w+ = [^`/*]*;$',F[i]) and tr[i][0]); hand=F[m]+' /* by hand in the file */'; F[m]=hand; wr(o,'\n'.join(F))
    r=same(); want('%s: both changed: said'%k, 'BOTH WERE CHANGED' in r.stdout, '' if 'BOTH' in r.stdout else r.stdout[:300])
    r=sh('python3 -I tools/assemble.py --chapter %s'%k); want('  put together: it stops, naming the line that would be lost', r.returncode!=0 and 'by hand in the file' in r.stderr and rd(o)=='\n'.join(F), r.stderr.strip()[:260])
    r=sh('python3 -I tools/chapterparts.py take %s'%k); x=same(); t=rd(o); want('  take lays it on the parts as they are: the file has both', r.returncode==0 and x.returncode==0 and mine in t and hand in t and t.count('\n')==len(F)-1, (r.stdout+r.stderr).strip()[:420]); clean()
    # in one and the same place
    q=part(k); L=rd(q).split('\n'); wr(q,'\n'.join(L[:n]+[L[n]+' /* mine */']+L[n+1:])); i=next(i for i,t in enumerate(tr) if t==[os.path.basename(q),n]); F=rd(o).split('\n'); F[i]+=' /* theirs */'; wr(o,'\n'.join(F))
    r=sh('python3 -I tools/chapterparts.py take %s'%k); want('  one place changed in both: it stops and shows the place', r.returncode!=0 and '/* mine */' in r.stderr and '/* theirs */' in r.stderr or ('/* mine */' in r.stderr and 'one place' in r.stderr), r.stderr.strip()[:330])
    r=sh('python3 -I tools/chapterparts.py take %s --sure'%k); x=same(); want('  --sure: the file is right', r.returncode==0 and x.returncode==0 and '/* theirs */' in rd(q) and '/* mine */' not in rd(q)); clean()
# the parts ahead on purpose
k='e5c2'; o=conf[k][1]['out']; F=rd(o).split('\n'); m=next(i for i in range(int(len(F)*0.6),len(F)) if re.match(r'^\s+(const|let) \w+ = [^`/*]*;$',F[i])); F[m]+=' /* a mend of the live file */'; wr(o,'\n'.join(F)); r=same(); want('e5c2 changed while its parts are ahead: said', r.returncode==1 and 'WAS CHANGED while its parts are ahead' in r.stdout, r.stdout[:330])
r=sh('python3 -I tools/chapterparts.py take e5c2'); x=same(); g=sh('grep -l "a mend of the live file" masters/v30.0/parts/*').stdout.strip(); want('  take lays it on them too and the hold moves on', r.returncode==0 and x.returncode==0 and g!='' and rd(o)=='\n'.join(F), (r.stdout+r.stderr).strip()[-300:]+' | '+g); print('   ', sh('git diff --stat').stdout.strip().replace('\n',' ; ')); 
r=sh('python3 -I tools/assemble.py --chapter e5c2 --out /tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/w/p4/x.js'); want('  its parts still put together, ahead and with the mend', r.returncode==0, (r.stdout+r.stderr).strip()[:200]); clean()
# a hand change committed without its parts
k='e2c2'; o=conf[k][1]['out']; F=rd(o).split('\n'); n,_=codeline(rd(o)); F[n]+=' /* committed by hand */'; wr(o,'\n'.join(F)); sh('git commit -qam x'); r=same(); want('a hand change COMMITTED without its parts: said', 'THE FILE WAS CHANGED BY HAND' in r.stdout); r=sh('python3 -I tools/assemble.py --chapter e2c2'); want('  put together: it stops', r.returncode!=0 and 'committed by hand' in r.stderr, r.stderr[:200]); r=sh('python3 -I tools/chapterparts.py take e2c2'); x=same(); want('  take mends it', r.returncode==0 and x.returncode==0); sh('git reset -q --hard HEAD~1'); clean()
print('PLANTED:', 'all as they should be' if not bad else '%d WRONG'%bad)
