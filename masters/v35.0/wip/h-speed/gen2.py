# set B: everything of mine that is not in set A, as edits by unique strings, against set A laid on build 190's files (code) and on the tip (tools, build.py, the manual, the list of models)
import subprocess,difflib,os,shutil
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/'; R='/home/user/Encounters/'
def git(ref,p): return subprocess.run(['git','-C',R,'show',ref+':'+p],capture_output=True,text=True).stdout
E={}
def edit(p,pairs): E[p]=pairs
exec(open(S+'setA/edits.py',encoding='utf-8').read())
def lay(s,pairs):
    for a,b in pairs:
        assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
    return s
FILES=['src/faces/head.mjs','src/faces/mix.mjs','src/faces/surface.mjs','masters/v33.0/parts/b_world.js','masters/v33.0/parts/b_worldx_life.js','src/main.js']
TIPB=['tools/cutlists.mjs','build.py','docs/WORKFLOW.md','masters/v33.0/props/cuts.json','docs/OPEN-ITEMS.md']; BASE='2194072f9a001f69b9b513b75f7b75795365d6a6'
out=["# edits.py : read by lay.py. Each: the old words (found exactly once) and the new. THE SECOND SET: laid on the first\nBASE_PATCHTHREE = None\nFILES = [('w55cuts.glb', 'assets/w55cuts.glb')]\n"]; n=0
for p in FILES+TIPB:
    base=git(BASE,p) if p in TIPB else lay(git('1b71c29a',p),E.get(p,[])); mine=open(S+'tree/'+p,encoding='utf-8').read(); A=base.split('\n'); B=mine.split('\n'); pairs=[]
    for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        if tag=='equal': continue
        k=0
        while not (i2>i1-k and base.count('\n'.join(A[i1-k:i2])+'\n')==1): k+=1
        pairs.append(('\n'.join(A[i1-k:i2])+'\n','\n'.join(A[i1-k:i1]+B[j1:j2])+'\n'))
    if pairs: out.append(f"edit({p!r}, [\n"+''.join(f"  ({a!r},\n   {b!r}),\n" for a,b in pairs)+"])\n"); n+=len(pairs); print(p,len(pairs))
os.makedirs(S+'setB',exist_ok=True); open(S+'setB/edits.py','w',encoding='utf-8').write('\n'.join(out)); l=open(S+'setA/lay.py',encoding='utf-8').read(); a=l.index('three = hashlib'); b=l.index('for p, s in E.items()'); open(S+'setB/lay.py','w',encoding='utf-8').write(l[:a]+l[b:]); shutil.copyfile(S+'hand/w55cuts2.glb',S+'setB/w55cuts.glb'); print(n,'edits in the second set')
