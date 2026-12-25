# mkbase.py <key> [a diff to lay instead of PLAN-B's | none]: the chapter as it will be when that is in. A small tree of the pushed tip's own tools and the chapter's folder (its sounds and pictures left out) at /root/lcam/as-<key>, the diff laid on it WHOLE (its assembler and its lists too), and from it: ch/<key>/base (the parts) and base.js, put together BY THAT TREE'S OWN assembler. mk2.sh puts mine together there as well
import sys,os,subprocess,shutil
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/'; L=S+'ag/l-cam/'; R='/home/user/Encounters'; T='origin/claude/vigilant-maxwell-frsy11'; k=sys.argv[1]
V={'e5c4':'v32.0','e5c3':'v31.0','e5c2':'v30.0','e5c1':'v29.0','e4c5':'v28.0','e4c4':'v27.0','e4c3':'v26.0'}[k]; W='/root/lcam/as-'+k; shutil.rmtree(W,ignore_errors=True); os.makedirs(W)
D=sys.argv[2] if len(sys.argv)>2 else f'{S}ag/plan-b/mend/final/{k}.diff'
X=' '.join("--exclude='*.%s'"%e for e in ('mp3','wav','glb','png','jpg','webp','ogg','npz','npy','xlsx','bin','fbx','zip'))
r=subprocess.run(f"git -C {R} archive {T} tools build.py masters/{V} src/voicelines.js src/chapters/{k[:2]} docs/V35.0-{k.upper()}.md docs/inventory/{k}.json | tar x -C {W} {X}",shell=True,capture_output=True,text=True)
if r.returncode: sys.exit('the tree: '+r.stderr[:400])
os.symlink(R+'/node_modules',W+'/node_modules')
if D!='none':
    r=subprocess.run(['git','apply',D],cwd=W,capture_output=True,text=True,env={**os.environ,'GIT_CEILING_DIRECTORIES':'/root/lcam'})
    if r.returncode: sys.exit('does not lay: '+r.stderr[:600])
C=f'{L}ch/{k}'; os.makedirs(C,exist_ok=True); shutil.rmtree(C+'/base',ignore_errors=True); shutil.copytree(f'{W}/masters/{V}/parts',C+'/base')
if os.path.exists(C+'/base.js'): os.remove(C+'/base.js')
r=subprocess.run(['python3','-I','tools/assemble.py','--chapter',k,'--parts',C+'/base','--out',C+'/base.js'],cwd=W,capture_output=True,text=True); print((r.stdout+r.stderr)[-260:])
if not os.path.exists(C+'/base.js'): sys.exit('not put together')
