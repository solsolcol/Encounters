# the exam's files, and what of the parcel the tree has not got yet (w3: DESK B's cut with the leg)
import difflib
S='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed/'; R='/home/user/Encounters/'
out=open(S+'exam/exam-tools.patch',encoding='utf-8').read()
if not out.endswith('\n'): out+='\n'
for f in ('shell.html','soundtest.mjs','src/main.js'):
    a=open(R+f,encoding='utf-8').read().splitlines(1); b=open(S+'w3/'+f,encoding='utf-8').read().splitlines(1)
    d=''.join(difflib.unified_diff(a,b,'a/'+f,'b/'+f)); print(f,len(d))
    if d: out+=f'diff --git a/{f} b/{f}\n'+d
open(S+'exam/exam-and-bag4.patch','w',encoding='utf-8').write(out); print(len(out))
