# lies.py <set folder> [patch laid first ...] : does the set lie on the tree as it is now (each file read out of the last commit), and which lines of each file it touches there
import os,re,subprocess,sys,time,difflib
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/'; O=sys.argv[1]; T=S+'plain-%d/'%int(time.time()); e=open(O+'/edits.py',encoding='utf-8').read(); G=lambda r: subprocess.run(['git','show','HEAD:'+r],cwd='/home/user/Encounters',capture_output=True)
files=sorted(set(re.findall(r"^edit\('([^']+)'",e,re.M))|{l[6:] for p in sys.argv[2:] for l in open(p,encoding='utf-8').read().split('\n') if l.startswith('+++ b/')})
for r in files:
    g=G(r)
    if g.returncode==0: os.makedirs(os.path.dirname(T+r) or T,exist_ok=True); open(T+r,'wb').write(g.stdout)
for p in sys.argv[2:]:
    q=subprocess.run(['git','apply','--whitespace=nowarn',p],cwd=T,capture_output=True,text=True); print(('laid ' if q.returncode==0 else 'DOES NOT LIE ')+os.path.basename(p),q.stderr[:200])
was={r:open(T+r,encoding='utf-8').read().split('\n') for r in files if os.path.exists(T+r)}
r=subprocess.run(['python3','-I',O+'/lay.py',T],capture_output=True,text=True); print('lies' if r.returncode==0 else 'DOES NOT LIE: '+(r.stdout+r.stderr).strip().split('\n')[-1][:300])
for f in files:
    now=open(T+f,encoding='utf-8').read().split('\n'); L=[(a,b) for t,a,b,c,d in difflib.SequenceMatcher(None,was[f],now,autojunk=False).get_opcodes() if t!='equal'] if f in was else []
    if L: print(f'  {f}: '+', '.join(f'{a+1}' if b-a<=1 else f'{a+1}-{b}' for a,b in L)[:330])
