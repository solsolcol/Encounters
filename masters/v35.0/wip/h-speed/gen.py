# gen.py : from build 190's files and mine (tree/), the least set of edits by unique strings: hand/edits.py
import subprocess,difflib,sys,shutil
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/'
FILES=['src/main.js','src/faces/head.mjs','masters/v33.0/parts/b_world.js','masters/v33.0/parts/b_worldx_life.js']
def base(p): return subprocess.run(['git','-C','/home/user/Encounters','show','1b71c29a:'+p],capture_output=True,text=True).stdout
extra=[a for a in ('w55cuts.glb',) if __import__('os').path.exists(S+'hand/'+a)]
out=["# edits.py : read by lay.py. Each: the old words (found exactly once) and the new\nBASE_PATCHTHREE = 'b7aaeca33707986df0d47d728a08f4d4c8ca3f7f'\nFILES = [('patchthree.mjs', 'tools/patchthree.mjs')"+''.join(f", ({a!r}, 'assets/{a}')" for a in extra)+"]\n"]
n=0
for p in FILES:
    src=base(p); A=src.split('\n'); B=open(S+'tree/'+p,encoding='utf-8').read().split('\n'); pairs=[]
    for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
        if tag=='equal': continue
        k=0
        while not (i2>i1-k and src.count('\n'.join(A[i1-k:i2])+'\n')==1): k+=1
        pairs.append(('\n'.join(A[i1-k:i2])+'\n','\n'.join(A[i1-k:i1]+B[j1:j2])+'\n'))
    if pairs: out.append(f"edit({p!r}, [\n"+''.join(f"  ({a!r},\n   {b!r}),\n" for a,b in pairs)+"])\n"); n+=len(pairs)
open(S+'hand/edits.py','w',encoding='utf-8').write('\n'.join(out)); shutil.copyfile(S+'tree/tools/patchthree.mjs',S+'hand/patchthree.mjs'); print(n,'edits')
