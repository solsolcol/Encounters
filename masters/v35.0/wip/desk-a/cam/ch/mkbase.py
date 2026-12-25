# mkbase.py <key> [a diff to lay instead of PLAN-B's]: the chapter as it will be when PLAN-B's mends are in: ch/<key>/base (its parts), taken from the pushed tip with PLAN-B's newest final diff laid over it; and base.js, put together by the chapter's own assembler
import sys,os,subprocess,shutil,io,tarfile
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/'; L=S+'ag/desk-a/cam/'; R='/home/user/Encounters'; T='origin/claude/vigilant-maxwell-frsy11'; k=sys.argv[1]
V={'e5c4':'v32.0','e5c3':'v31.0','e5c2':'v30.0','e5c1':'v29.0','e4c5':'v28.0','e4c4':'v27.0','e4c3':'v26.0','e4c2':'v25.0','e4c1':'v24.0'}[k]; W=L+'mb'; shutil.rmtree(W,ignore_errors=True); os.makedirs(W)
b=subprocess.run(['git','-C',R,'archive',T,f'masters/{V}/parts',f'src/chapters/{k[:2]}/{k}.js'],capture_output=True,check=True).stdout; tarfile.open(fileobj=io.BytesIO(b)).extractall(W,filter='data')
D=sys.argv[2] if len(sys.argv)>2 else f'{S}ag/plan-b/mend/final/{k}.diff'
if D!='none':
    r=subprocess.run(['git','apply','--include=masters/*/parts/*',D],cwd=W,capture_output=True,text=True,env={**os.environ,'GIT_CEILING_DIRECTORIES':os.path.dirname(W)})
    if r.returncode: sys.exit('does not lay: '+r.stderr[:600])
C=f'{L}ch/{k}'; os.makedirs(C,exist_ok=True); shutil.rmtree(C+'/base',ignore_errors=True); shutil.copytree(f'{W}/masters/{V}/parts',C+'/base'); shutil.rmtree(W)
r=subprocess.run(['python3','-I','tools/assemble.py','--chapter',k,'--parts',C+'/base','--out',C+'/base.js'],cwd=R,capture_output=True,text=True); print((r.stdout+r.stderr)[-260:])
