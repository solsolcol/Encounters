import subprocess, os, sys, random, json, shutil
C='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/l-tools/w/p4/clone'; os.chdir(C)
sh=lambda c,i=None: subprocess.run(c,shell=True,capture_output=True,text=True,input=i)
def clean(): sh('git checkout -q -- . && git clean -fdq masters src')
same=lambda: sh('python3 -I tools/assemble.py --same --brief')
bad=0
def want(name, cond, say=''):
    global bad
    print(('ok   ' if cond else 'WRONG ')+name+(' | '+say if say else '')); bad+=not cond
import glob
conf={json.load(open(f))['key']:(f,json.load(open(f))) for f in glob.glob('masters/v*/chapter.json')+glob.glob('masters/up/*/chapter.json')}
clean(); r=same(); want('all 25 as they are', r.returncode==0, r.stdout.strip())
# C: one letter changed by hand in every chapter's file
for k,(f,J) in sorted(conf.items()):
    o=J['out']; b=open(o,encoding='utf-8').read().split('\n'); n=len(b)//2
    while len(b[n].strip())<20: n+=1
    b[n]=b[n]+' '; open(o,'w',encoding='utf-8').write('\n'.join(b)); r=same(); t=r.stdout
    ok = r.returncode==1 and ('THE FILE WAS CHANGED BY HAND' in t or (k=='e5c2' and 'holds it at' in t)) and ('line %d of it'%(n+1) in t or k=='e5c2') and t.count('IS NOT WHAT')==(0 if k=='e5c2' else 1) and '1 of 25 chapters REFUSED' in t
    want('a blank put at the end of line %d of %s'%(n+1,k), ok, '' if ok else t[:400]); clean()
# D: a part changed, not put together
for k in ('ch1','e2c4','e3c4','e4c1','e4c2','e4c5','e5c4','e5c5'):
    f,J=conf[k]; d=os.path.join(os.path.dirname(f),'parts'); p=sorted(os.listdir(d))[1]; s=open(d+'/'+p,encoding='utf-8').read(); i=s.index('\n',len(s)//2); open(d+'/'+p,'w',encoding='utf-8').write(s[:i]+'\n    /* planted */'+s[i:])
    r=same(); ok=r.returncode==1 and 'ITS PARTS WERE CHANGED' in r.stdout and p in r.stdout; want('a part of %s changed (%s) and not put together'%(k,p), ok, '' if ok else r.stdout[:500])
    r=sh('python3 -I tools/chapterparts.py take %s'%k); ok=r.returncode!=0 and 'work of their own' in r.stderr; want('  take refuses it', ok, r.stderr[:240] if not ok else '')
    w=sh('git status --porcelain | cut -c4- | python3 -I tools/assemble.py --touched'); r=same(); want('  put together by --touched, it passes', w.returncode==0 and r.returncode==0, '' if r.returncode==0 else (w.stdout+w.stderr+r.stdout)[:400]); clean()
# E: both changed
f,J=conf['ch5']; d=os.path.join(os.path.dirname(f),'parts'); s=open(d+'/films.js' if os.path.exists(d+'/films.js') else d+'/'+sorted(os.listdir(d))[0],encoding='utf-8').read(); q=d+'/films.js' if os.path.exists(d+'/films.js') else d+'/'+sorted(os.listdir(d))[0]
open(q,'w',encoding='utf-8').write(s.replace('\n','\n    /* mine in the part */\n',1)); o=J['out']; b=open(o,encoding='utf-8').read(); open(o,'w',encoding='utf-8').write(b.replace('\n','\n/* by hand in the file */\n',1))
r=same(); want('both changed: said', 'BOTH WERE CHANGED' in r.stdout, r.stdout[:300] if 'BOTH' not in r.stdout else '')
r=sh('python3 -I tools/chapterparts.py take ch5'); want('  take refuses, naming the line of the parts the file has not', r.returncode!=0 and 'mine in the part' in r.stderr, r.stderr[:300])
r=sh('python3 -I tools/assemble.py --chapter ch5'); want('  put together: the hand edit is said and kept', 'NOTE: ' in r.stdout and 'by hand in the file' in r.stdout, r.stdout[:420])
import re; m=re.search(r'--from (\S+)',r.stdout); want('  the kept file is there', bool(m) and os.path.exists(m[1]), m[1] if m else '')
r=same(); want('  and now it passes', r.returncode==0)
sh('git add -A masters src && git commit -qm x'); r=sh('python3 -I tools/chapterparts.py take ch5 --from %s'%m[1]); print('   ', r.stdout.strip()[:500], r.stderr.strip()[:500])
sh('git reset -q --hard HEAD~1'); clean()
# F: edges
for k in ('ch1','e3c5','e4c4'):
    f,J=conf[k]; o=J['out']; b=open(o,encoding='utf-8').read(); L=b.split('\n')
    def go(name,t,expect=0):
        open(o,'w',encoding='utf-8').write(t); r=sh('python3 -I tools/chapterparts.py take %s'%k); x=same(); ok=(r.returncode==0 and x.returncode==0) if expect==0 else r.returncode!=0
        want('%s: %s'%(k,name), ok, (r.stdout+r.stderr).strip()[-230:] if (not ok or expect) else r.stdout.strip().split('\n')[0]); clean()
    go('a line put in before the first','/* first */\n'+b); go('a line put in after the last',b+'/* last */\n'); go('the last line end gone',b.rstrip('\n'),1)
    parts=os.path.join(os.path.dirname(f),'parts'); 
f,J=conf['ch1']; o=J['out']; b=open(o,encoding='utf-8').read(); d=os.path.dirname(f)+'/parts/'; O=J['order']; a1=open(d+O[1],encoding='utf-8').read(); a2=open(d+O[2],encoding='utf-8').read(); k='ch1'
go('a line put in where two parts meet', b.replace(a1+a2, a1+'  /* between */\n'+a2,1)); go('the last three lines of one part and the first four of the next, one change', b.replace(a1+a2, '\n'.join(a1.split('\n')[:-4])+'\n  /* one for seven */\n'+'\n'.join(a2.split('\n')[4:]),1)); go('a whole part taken out', b.replace(a2,'',1))
# I, J, K, L
open('src/chapters/e5/e5c9.js','w').write('(function(){})();\n'); r=same(); want('a chapter nobody told of', r.returncode==1 and 'no chapter.json tells of src/chapters/e5/e5c9.js' in r.stdout, r.stdout[:220]); os.unlink('src/chapters/e5/e5c9.js')
shutil.rmtree('masters/up/e2c2/parts'); r=same(); want('its parts gone', r.returncode==1 and 'e2c2 has no parts yet' in r.stdout, r.stdout[:200]); clean()
open('masters/up/e2c2/parts/world_more.js','w').write('  /* more */\n'); r=same(); want('a part not in the order', r.returncode==1 and 'not in the order: world_more.js' in r.stdout, r.stdout[:260]); clean()
p='masters/up/e2c2/parts/world.js'; s=open(p,encoding='utf-8').read(); open(p,'w',encoding='utf-8').write(s.rstrip('\n')); r=same(); want('a part whose last line end was lost', r.returncode==1 and 'does not end with a line of its own' in r.stdout, r.stdout[:260]); clean()
p='masters/v32.0/chapter.json'; J=json.load(open(p)); 
import hashlib
pin=[x for x in glob.glob('masters/v32.0/pinned/*')][0]; s=open(pin,encoding='utf-8').read(); open(pin,'w',encoding='utf-8').write(s+'\n'); r=same(); want('a pinned file changed', r.returncode==1 and 'has changed (sha1' in r.stdout, r.stdout[:260]); clean()
print('PLANTED:', 'all as they should be' if not bad else '%d WRONG'%bad)
