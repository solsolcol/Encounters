# 14 and 15 without 16: every line of the late sound put back as HEAD has it
import sys,subprocess,re
p=sys.argv[1]+'src/main.js'; s=open(p,encoding='utf-8').read(); h=subprocess.run(['git','-C','/home/user/Encounters','show','HEAD:src/main.js'],capture_output=True,text=True).stdout
import difflib
A=h.split('\n'); B=s.split('\n'); out=[]; put=0
for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes() if False else []: pass
# (by hunks of git's own diff: a hunk that speaks of sndLate is taken back)
open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/t/a.js','w').write(h); open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/t/b.js','w').write(s)
d=subprocess.run(['git','diff','--no-index','--no-color','-U0','--','/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/t/a.js','/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/t/b.js'],capture_output=True,text=True).stdout
H=re.split(r'(?m)^(?=@@ )',d); R=[]
for x in H[1:]:
    m=re.match(r'@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@.*\n',x); a0=int(m[1]); an=int(m[2]) if m[2] is not None else 1; b0=int(m[3]); bn=int(m[4]) if m[4] is not None else 1; body=x[m.end():]
    late='sndLate' in body or 'SND_LATE' in body or 'never early and never lost' in body
    print(('TAKEN BACK ' if late else 'stays      ')+'line %d, %d for %d: %s'%(b0,bn,an,body.split('\n')[0][:150])); R.append((late,a0,an,b0,bn))
for late,a0,an,b0,bn in reversed(R):
    if not late: continue
    old=A[a0-1:a0-1+an] if an else []; B[(b0-1 if bn else b0):(b0-1 if bn else b0)+bn]=old; put+=1
s='\n'.join(B); assert 'sndLate' not in s and 'SND_LATE' not in s; open(p,'w',encoding='utf-8').write(s); print(put,'hunks of the late sound taken back')
