# merge.py [--write] <agent> [agent ...]: the forks' parts laid into the chapter's own, file by file, three ways (base, ours, theirs; git merge-file). Without --write: into ag/try only, assembled and checked there.
import os,sys,subprocess,shutil,filecmp
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/'; R='/home/user/Encounters/'
a=sys.argv[1:]; write='--write' in a; a=[x for x in a if x!='--write']
T=S+'aboverows/parts/'; os.makedirs(S+'aboverows/t/src/chapters/e5',exist_ok=True); shutil.rmtree(T,ignore_errors=True); shutil.copytree(R+'masters/v33.0/parts',T); bad=0
for ag in a:
    P=S+ag+'/parts/'; n=0
    for f in sorted(os.listdir(P)):
        if not f.endswith('.js'): continue
        b,t,c=S+'base/'+f,P+f,T+f
        if not os.path.exists(b):
            if os.path.exists(c) and not filecmp.cmp(c,t,False): print('  CLASH new file',f); bad+=1
            shutil.copy(t,c); n+=1; print('  %s: new file %s (%d lines)'%(ag,f,sum(1 for _ in open(t,encoding='utf-8')))); continue
        if filecmp.cmp(b,t,False): continue
        r=subprocess.run(['git','merge-file','-p','--diff3','-L','ours','-L','base','-L',ag,c,b,t],capture_output=True,text=True)
        open(c,'w',encoding='utf-8').write(r.stdout); n+=1
        if r.returncode!=0: bad+=1; print('  %s: %d CONFLICT(S) in %s'%(ag,r.returncode,f))
        else: print('  %s: %s merged clean'%(ag,f))
    if not n: print('  %s: nothing changed yet'%ag)
if bad: print('CONFLICTS',bad); sys.exit(1)
r=subprocess.run(['python3','-I',R+'masters/v33.0/assemble.py','--out',S+'aboverows/t/src/chapters/e5/e5c5.js'],capture_output=True,text=True,env=dict(os.environ,ENC_PARTS=T)); print((r.stdout+r.stderr).strip().split('\n')[-1][:200])
for c in (['node','--check',S+'aboverows/t/src/chapters/e5/e5c5.js'],['node',R+'tools/shadowscan.mjs',S+'aboverows/t/src/chapters/e5/e5c5.js']):
    q=subprocess.run(c,capture_output=True,text=True,cwd=R); print(c[1].split('/')[-1],'exit',q.returncode,(q.stdout+q.stderr).strip()[-160:])
if write:
    for f in os.listdir(T): shutil.copy(T+f,R+'masters/v33.0/parts/'+f)
    print('WRITTEN to masters/v33.0/parts')
