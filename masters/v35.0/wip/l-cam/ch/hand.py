# hand.py: the hand-over's diffs, each with its allow file, and the whole stack of a chapter in one patch for the farm
import difflib,os,re
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/'; L=S+'ag/l-cam/'; H=L+'hand5/'; os.makedirs(H,exist_ok=True)
def new(path,f): t=open(f,encoding='utf-8').read(); t=t if t.endswith('\n') else t+'\n'; return 'diff --git a/%s b/%s\nnew file mode 100644\n'%(path,path)+''.join(difflib.unified_diff([],t.splitlines(True),'/dev/null','b/'+path))
rd=lambda f: open(f,encoding='utf-8').read()
seam=rd(L+'ch/e5c4/mends.diff'); l4=rd(L+'ch/e5c4/mine.diff')+new('tools/net/allow/e5c4-2.json',L+'allow/e5c4-2.json'); l3=rd(L+'ch/e5c3/mine.diff')+new('tools/net/allow/e5c3-2.json',L+'allow/e5c3-2.json')
open(H+'1-seam.diff','w').write(seam); open(H+'2-e5c4-life.diff','w').write(l4); open(H+'3-e5c3-life.diff','w').write(l3)
mv3=re.split(r'(?m)^(?=diff --git )',rd(S+'accepted/e5c3-move.diff')); ext=''.join(p for p in mv3 if p.startswith('diff --git a/tools/')); 
if not ext: # (a diff without "diff --git" heads)
    q=re.split(r'(?m)^(?=--- )',rd(S+'accepted/e5c3-move.diff')); ext=''.join(p for p in q if '+++ b/tools/' in p)
open(L+'all-e5c4.diff','w').write(seam+rd(L+'ch/e5c4/mover.diff')+l4); open(L+'all-e5c3.diff','w').write(seam+rd(L+'ch/e5c3/before.diff')+ext+l3); print(len(ext), [len(rd(L+f)) for f in ('all-e5c4.diff','all-e5c3.diff')])
