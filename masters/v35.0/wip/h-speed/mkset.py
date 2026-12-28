# mkset.py <base folder> <changed folder> <set folder> <file> [file...] : the changes as edits by unique strings, with lay.py and lay.sh beside them, and a patch for reading
import difflib,os,shutil,sys
B,T,O=[x.rstrip('/')+'/' for x in sys.argv[1:4]]; S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-speed/'
os.makedirs(O,exist_ok=True); FL=os.environ.get("FL","[]"); out=["# edits.py : read by lay.py. Each: the old words (found exactly once) and the new\nFILES = "+FL+"\n"]; n=0; D=''
for p in sys.argv[4:]:
    base=open(B+p,encoding='utf-8').read(); mine=open(T+p,encoding='utf-8').read(); A=base.split('\n'); M=mine.split('\n'); pairs=[]
    for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,M,autojunk=False).get_opcodes():
        if tag=='equal': continue
        k=0
        while not (i2>i1-k and base.count('\n'.join(A[i1-k:i2])+'\n')==1): k+=1
        pairs.append(('\n'.join(A[i1-k:i2])+'\n','\n'.join(A[i1-k:i1]+M[j1:j2])+'\n'))
    if pairs: out.append(f"edit({p!r}, [\n"+''.join(f"  ({a!r},\n   {b!r}),\n" for a,b in pairs)+"])\n"); n+=len(pairs); D+=''.join(difflib.unified_diff(base.splitlines(True),mine.splitlines(True),'a/'+p,'b/'+p))
open(O+'edits.py','w',encoding='utf-8').write('\n'.join(out)); open(O+'patch.diff','w',encoding='utf-8').write(D); shutil.copyfile(S+'setC/lay.py',O+'lay.py'); print(n,'edits in',O)
