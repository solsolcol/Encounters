# set C: everything in treeC that is not in tip2 (the newest commit with sets A and B laid)
import difflib,os,shutil,subprocess
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/'
FILES=['tools/patchthree.mjs','src/main.js','masters/v33.0/parts/a_head.js','masters/v33.0/parts/b_world.js','masters/v33.0/parts/b_worldx_life.js','build.py','masters/v33.0/props/cuts.json','docs/WORKFLOW.md','docs/OPEN-ITEMS.md','docs/SEAMS.md','fixturetest.mjs']
B=os.environ.get('BASE',S+'baseC/')
out=["# edits.py : read by lay.py. Each: the old words (found exactly once) and the new. THE THIRD SET: laid on the first two\nFILES = [('w55cuts.glb', 'assets/w55cuts.glb')]\n"]; n=0; os.makedirs(S+'setC',exist_ok=True); D=''
for p in FILES:
    if not os.path.exists(os.environ.get('TREE',S+'treeD/')+p) or not os.path.exists(B+p): continue
    base=open(B+p,encoding='utf-8').read(); mine=open(os.environ.get('TREE',S+'treeD/')+p,encoding='utf-8').read(); A=base.split('\n'); M=mine.split('\n'); pairs=[]
    for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,M,autojunk=False).get_opcodes():
        if tag=='equal': continue
        k=0
        while not (i2>i1-k and base.count('\n'.join(A[i1-k:i2])+'\n')==1): k+=1
        pairs.append(('\n'.join(A[i1-k:i2])+'\n','\n'.join(A[i1-k:i1]+M[j1:j2])+'\n'))
    if pairs: out.append(f"edit({p!r}, [\n"+''.join(f"  ({a!r},\n   {b!r}),\n" for a,b in pairs)+"])\n"); n+=len(pairs); print(p,len(pairs)); D+=''.join(difflib.unified_diff(base.splitlines(True),mine.splitlines(True),'a/'+p,'b/'+p))
open(S+'setC/edits.py','w',encoding='utf-8').write('\n'.join(out)); open(S+'setC/patch.diff','w',encoding='utf-8').write(D); shutil.copyfile(S+'setB/lay.py',S+'setC/lay.py'); shutil.copyfile(S+'setA/lay.sh',S+'setC/lay.sh'); shutil.copyfile(S+'hand/w55cuts3.glb',S+'setC/w55cuts.glb'); print(n,'edits in the third set')
