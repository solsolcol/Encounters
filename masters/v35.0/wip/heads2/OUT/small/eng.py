# eng.py : the faces' engine, its versions side by side in w/eng/<name>/ (H1 HEADS' first diff, H2 his newest, O the opening's, M1 mine of 270, T the tip's)
import subprocess,os,shutil
R='/home/user/Encounters'; S='/tmp/claude-0/s/917798009212/scratchpad/ag/'; W=S+'heads2/w/eng/'; env=dict(os.environ,GIT_OPTIONAL_LOCKS='0')
def git(*a,cwd=R,e=env): r=subprocess.run(['git',*a],cwd=cwd,capture_output=True,env=e); return r
i=dict(env,GIT_INDEX_FILE=S+'heads2/w/h1.index'); git('read-tree','--empty',e=i); print(git('read-tree','d99e0e16',e=i).stderr.decode()[:200]); r=git('apply','--cached','--whitespace=nowarn',S+'heads2/w/heads-piece.diff',e=i); print('apply',r.returncode,r.stderr.decode()[-300:] if r.returncode else ''); H1=git('write-tree',e=i).stdout.decode().strip(); H2=git('write-tree',cwd=S+'heads/tree').stdout.decode().strip(); print('H1',H1,'H2',H2)
F=['src/faces/%s.mjs'%n for n in 'ahead cast folk head index lids mix skin surface'.split()]+['src/light/index.mjs','docs/SEAMS.md','docs/FACE-STANDARD.md']+['tools/face/'+n for n in 'facecheck lates.mjs listpack.mjs mouthnew.mjs standard.json pass.json facefix.py facerig.py newface.sh'.split()]
V={'H1':H1,'H2':H2,'O':'4256680f2f1fa579572bfd62a475ad58d0d3ee6f','T':'HEAD'}; D={}
def name(f): return f.replace('/','_')
for k in list(V)+['M1']: os.makedirs(W+k,exist_ok=True)
for f in F:
    for k,t in V.items():
        r=git('show',t+':'+f); D[k,f]=r.stdout if r.returncode==0 else None
        if D[k,f] is not None: open(W+k+'/'+name(f),'wb').write(D[k,f])
    p=S+'heads2/w/old270/'+f; D['M1',f]=open(p,'rb').read() if os.path.exists(p) else None
    if D['M1',f] is not None: open(W+'M1/'+name(f),'wb').write(D['M1',f])
    e=lambda a,b: '-' if D[a,f] is None or D[b,f] is None else ('same' if D[a,f]==D[b,f] else 'DIFFER'); print('%-28s O-M1 %-7s H1-H2 %-7s O-tip %-7s H2-tip %-7s H1-M1 %s'%(f,e('O','M1'),e('H1','H2'),e('O','T'),e('H2','T'),e('H1','M1')))
